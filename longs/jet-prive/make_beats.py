"""v3 beat sheet. ONE continuous camera journey (no cuts, no flashes). Every overlay is anchored on the exact spoken word (offset 0)."""
import json, math, re
D = "voice/"
lines = json.load(open(D + "lines.json")); WD = json.load(open(D + "words.json")); CHN = json.load(open("script_ch.json"))
norm = lambda t: re.sub(r"[^\w%]", "", t.lower().replace("’", "'"))
byl = {}
for x in WD: byl.setdefault(x["line"], []).append(x)
s = lambda i, o=0.0: round(lines[i]["start"] + o, 2)
e = lambda i, o=0.0: round(lines[i]["end"] + o, 2)
def w(i, word, which=0, o=0.0):
    hits = [x for x in byl[i] if norm(word) in norm(x["t"])]
    if len(hits) <= which: raise SystemExit(f"{word!r}#{which} not in line {i}: {[x['t'] for x in byl[i]]}")
    return round(hits[which]["s"] + o, 2)
LOOP = 2.4
DUR = round(lines[-1]["end"] + 0.75 + LOOP, 2)
SPACING = 46
ORDER = ["ouverture", "achat", "fixes", "variables", "valeur", "options", "gagnants", "reflexes", "cta"]
import math as _m
N_ = len(ORDER); RR = SPACING * N_ / (2 * _m.pi)
POS = {n: [round(RR * _m.sin(2 * _m.pi * i / N_), 2), round(-RR * (1 - _m.cos(2 * _m.pi * i / N_)), 2)] for i, n in enumerate(ORDER)}
B = {"pos": POS, "ringC": [0, round(-RR, 2)], "loop": LOOP, "dur": DUR, "times": {}, "heroes": {}, "notes": [], "kws": [], "panels": [], "stamps": [], "cuts": [], "order": ORDER, "spacing": SPACING}
T = B["times"]
def hero(name, a, b): B["heroes"].setdefault(name, []).append([a, b])
def note(t0, t1, text, kind, anchor, dx=0, dy=-95): B["notes"].append(dict(t0=t0, t1=t1, text=text, kind=kind, anchor=anchor, dx=dx, dy=dy))
def kw(t0, t1, text, color="gold", rot=-2, cnt=None):
    d = dict(t0=t0, t1=t1, text=text, color=color, rot=rot)
    if cnt: d["cnt"] = dict(cnt)
    B["kws"].append(d)
def panel(t0, t1, pid, y=760, o=None): B["panels"].append(dict(t0=t0, t1=t1, id=pid, y=y, o=o))
def stamp(t0, t1, text, kind, x=540, y=470, rot=-3): B["stamps"].append(dict(t0=t0, t1=t1, text=text, kind=kind, x=x, y=y, rot=rot))

# ---- heroes (one per place = one chapter) ----
FIRSTL = {n: min(i for i, c in enumerate(CHN) if c == k + 1) for k, n in enumerate(ORDER)}
LASTL = {n: max(i for i, c in enumerate(CHN) if c == k + 1) for k, n in enumerate(ORDER)}
for n in ORDER: hero(n, 0.0 if n == ORDER[0] else s(FIRSTL[n]), e(LASTL[n], 0.1) if n != ORDER[-1] else DUR - LOOP + 0.4)
hero(ORDER[0], DUR - LOOP - 0.6, DUR + 3)
ORB = {n: (0.4, -0.4, 22, 18, 8, 7, 3.4) for n in ORDER}
ORB["cta"] = (0.3, -0.3, 22, 18, 7.5, 6.5, 4.2)
START = {n: (0.0 if n == ORDER[0] else s(FIRSTL[n])) for n in ORDER}
END = {n: (START[ORDER[i + 1]] if i + 1 < len(ORDER) else DUR - LOOP) for i, n in enumerate(ORDER)}
# duel pans: the look-at (and the camera) slide sideways to the object being named
FOCUS = {}
def focus(name, *keys): FOCUS[name] = list(keys)
def foc(name, t):
    prev = (0.0, 0.0, 0.0); cur = (0.0, 0.0, 0.0)
    for k in FOCUS.get(name, []):
        if t < k[0]: break
        u = min(1, (t - k[0]) / 0.9); u = u * u * (3 - 2 * u)
        cur = tuple(prev[q] + (k[1 + q] - prev[q]) * u for q in range(3)); prev = tuple(k[1:4])
    return cur
def state(name, t):
    a0, a1, r0, r1, h0, h1, ty = ORB[name]; r0, r1, h0, h1 = r0 * 0.82, r1 * 0.82, h0 * 0.9, h1 * 0.9; u = min(1, max(0, (t - START[name]) / max(0.01, END[name] - START[name])))
    k = u * u * (3 - 2 * u) * 0.35 + u * 0.65          # almost-linear, soft ends
    cx, cz = POS[name]; a = a0 + (a1 - a0) * k; r = r0 + (r1 - r0) * k; h = h0 + (h1 - h0) * k
    fx, fy, fz = foc(name, t)
    return (cx + fx * 0.8 + r * math.sin(a), h + fy * 0.5, cz + fz * 0.8 + r * math.cos(a)), (cx + fx, ty + fy, cz + fz)
GL = 1.2   # glide length
def smooth5(g): return g * g * g * (g * (g * 6 - 15) + 10)
def cam(t):
    tL0 = DUR - LOOP
    if t >= tL0 - 0.2:   # loop: glide from the last place back to the opening shot (frame 0)
        pn, ln = state(ORDER[-1], min(t, END[ORDER[-1]])); p0, l0 = state(ORDER[0], 0.0)
        g = smooth5(min(1, max(0, (t - (tL0 - 0.2)) / (LOOP - 0.15))))
        p = tuple(pn[q] + (p0[q] - pn[q]) * g for q in range(3)); l = tuple(ln[q] + (l0[q] - ln[q]) * g for q in range(3))
        return (p[0], p[1] + 9.0 * math.sin(math.pi * g), p[2]), l
    i = 0
    for j, n in enumerate(ORDER):
        if t >= START[n] - GL + 0.35: i = j
    n = ORDER[i]; p, l = state(n, t)
    if i > 0:
        pn, ln = state(ORDER[i - 1], min(t, END[ORDER[i - 1]]))
        g = smooth5(min(1, max(0, (t - (START[n] - GL + 0.35)) / GL)))
        p = tuple(pn[q] + (p[q] - pn[q]) * g for q in range(3)); l = tuple(ln[q] + (l[q] - ln[q]) * g for q in range(3))
        p = (p[0], p[1] + 9.0 * math.sin(math.pi * g), p[2])   # aerial hump
    return p, l

# ======== overlays, all exactly on the spoken word ========
wi = lambda i, k, o=0.0: round(byl[i][k]["s"] + o, 2)
SL = [l.split() for l in open("script.txt", encoding="utf-8").read().split("\n") if l.strip()]
nrm = lambda t: re.sub(r"[^\w]", "", t.lower().replace("’", "'"))
def F(i, word, n=0):
    h = [k for k, tk in enumerate(SL[i]) if nrm(tk) == nrm(word)] or [k for k, tk in enumerate(SL[i]) if nrm(word) in nrm(tk)]
    if len(h) <= n: raise SystemExit(f"{word!r}#{n} not in line {i}: {SL[i]}")
    return h[n]
A = lambda i, word, n=0, o=0.0: wi(i, F(i, word, n), o)
def Li(prefix):
    h = [i for i, l in enumerate(SL) if " ".join(l).startswith(prefix)]
    if len(h) != 1: raise SystemExit(f"line prefix {prefix!r}: {len(h)} hits")
    return h[0]
def cn(to, pre="", suf="", t0=0.0, d=0.7, dec=0): return dict(to=to, pre=pre, suf=suf, t0=t0, d=d, dec=dec)
def KWt(t0, t1, text, color="gold", rot=-2): kw(t0, t1, text, color, rot)
def KCt(t0, t1, text, color, to, pre="", suf="", d=0.7, dec=0): kw(t0, t1, text, color, cnt=cn(to, pre, suf, t0, d, dec))
def Nt(t0, t1, text, kind, anchor, dx=0, dy=-70): note(t0, t1, text, kind, anchor, dx, dy)
def STt(t0, t1, text, kind): stamp(t0, t1, text, kind, 960, 770)
E = lambda i, o=0.3: e(i, o)
def KWl(i, text, color="gold", word=None, o=0.0):   # keyword over a whole line (from `word` if given)
    KWt(A(i, word, 0, o) if word else s(i, 0.05), E(i, 0.3), text, color)# ---- CH1 : ouverture ----
l = Li("Un jet privé léger coûte"); T["ou_fix"] = A(l, "quatre"); KCt(A(l, "quatre"), E(l), "PLUS DE 480 k$ PAR AN", "red", 480, "PLUS DE ", " k$ PAR AN", 0.7); Nt(A(l, "quatre"), E(l), "COÛTS FIXES", "red", "ou_fix")
l = Li("Même s'il ne décolle"); KWl(l, "MÊME À L'ARRÊT", "red", "décolle")
l = Li("Et un jet de ce type"); T["ou_pri"] = A(l, "onze"); KCt(A(l, "onze"), E(l), "NEUF : ≈ 11 M$", "gold", 11, "NEUF : ≈ ", " M$", 0.7); Nt(A(l, "onze"), E(l), "11 M$", "gold", "ou_pri")
l = Li("Pourtant, beaucoup"); KWl(l, "POURQUOI NE PAS L'ACHETER ?", "gold", "conseillent")
l = Li("Alors, que coûte vraiment"); T["ou_q"] = A(l, "vraiment"); KWl(l, "LE PRIX RÉEL ?", "gold", "vraiment"); Nt(A(l, "vraiment"), E(l), "?", "gold", "ou_q")
l = Li("Dans cette vidéo"); KWl(l, "SUIVRE L'ARGENT D'UN JET", "gold", "suit")
l = Li("Et à la fin"); KWl(l, "COÛTS CACHÉS", "green", "coûts")
# ---- CH2 : achat ----
l = Li("Commençons par le prix"); T["pr_a"] = s(l, 0.0); KWl(l, "LE PRIX D'ACHAT", "gold", "prix")
l = Li("Un jet se vend"); KWl(l, "SELON LA TAILLE", "gold", "taille")
l = Li("D'après un guide"); T["pr_l"] = A(l, "Phenom"); STt(A(l, "BlackJet"), E(l, 0.2), "BLACKJET · VENDEUR", "blue"); KWt(A(l, "entre"), E(l), "PHENOM 300E : 10,5 À 11,5 M$", "blue"); Nt(A(l, "Phenom"), E(l), "LÉGER", "blue", "pr_l")
l = Li("Un Praetor six cent"); T["pr_s"] = A(l, "Praetor"); KWt(A(l, "vingt"), E(l), "PRAETOR 600 : 21 À 23 M$", "gold"); Nt(A(l, "Praetor"), E(l), "SUPER-INTERMÉDIAIRE", "gold", "pr_s")
l = Li("Un Challenger"); T["pr_g"] = A(l, "Challenger"); KWt(A(l, "vingt-sept"), E(l), "CHALLENGER : 27 À 29 M$", "violet"); Nt(A(l, "Challenger"), E(l), "GRAND JET", "violet", "pr_g")
l = Li("Et un Gulfstream"); T["pr_u"] = A(l, "Gulfstream"); KWt(A(l, "soixante-dix"), E(l), "G650ER : 70 À 75 M$", "red"); Nt(A(l, "Gulfstream"), E(l), "TRÈS LONG RAYON", "red", "pr_u")
l = Li("Ces prix sont des fourchettes"); STt(A(l, "fourchettes"), E(l, 0.2), "SANS DATE · VENDEUR", "red")
l = Li("Prenez-les comme"); KWl(l, "ORDRE DE GRANDEUR", "gold", "ordre")
l = Li("Même le plus petit"); T["pr_b"] = s(l, 0.0); KWl(l, "MÊME LE PLUS PETIT", "gold", "petit")
l = Li("Dans un article de deux mille vingt"); T["pr_cir"] = A(l, "deux", 1); KCt(A(l, "deux", 1), E(l), "CIRRUS : ≈ 2 M$", "white", 2, "CIRRUS : ≈ ", " M$", 0.6); Nt(A(l, "Cirrus"), E(l), "CIRRUS", "white", "pr_cir")
l = Li("Et environ six millions"); T["pr_cj"] = A(l, "six"); KCt(A(l, "six"), E(l), "CJ4 OCCASION : ≈ 6,5 M$", "gold", 6.5, "CJ4 OCCASION : ≈ ", " M$", 0.6, 1); Nt(A(l, "Cessna"), E(l), "CITATION CJ4", "gold", "pr_cj")
l = Li("Ces chiffres ont six ans"); STt(A(l, "six"), E(l, 0.2), "CHIFFRES DE 2020", "red")
l = Li("Ce marché est aussi"); T["pr_c"] = s(l, 0.0); KWl(l, "UN MARCHÉ BIEN RÉEL", "gold", "marché")
l = Li("En deux mille vingt-cinq, selon"); T["pr_m"] = A(l, "huit"); STt(A(l, "GAMA"), E(l, 0.2), "GAMA · 2025", "blue"); KCt(A(l, "douze"), A(l, "huit"), "+ 12 %", "green", 12, "+ ", " %", 0.5); KCt(A(l, "huit"), E(l), "854 JETS LIVRÉS", "gold", 854, "", " JETS LIVRÉS", 0.7)
l = Li("Gulfstream en a livré"); T["pr_g1"] = A(l, "Gulfstream"); T["pr_g2"] = A(l, "Bombardier"); KWt(A(l, "Gulfstream"), A(l, "Bombardier"), "GULFSTREAM : 158", "gold"); KWt(A(l, "Bombardier"), E(l), "BOMBARDIER : 157", "blue"); Nt(A(l, "Gulfstream"), A(l, "Bombardier"), "GULFSTREAM", "gold", "pr_g1"); Nt(A(l, "Bombardier"), E(l), "BOMBARDIER", "blue", "pr_g2")
l = Li("Et la facturation"); T["pr_bil"] = A(l, "dix"); KCt(A(l, "dix"), A(l, "hausse"), "GULFSTREAM : 10 MD$", "gold", 10, "GULFSTREAM : ", " MD$", 0.6); KWt(A(l, "vingt"), E(l), "+ 20 %", "green"); Nt(A(l, "facturation"), E(l), "10 MD$", "gold", "pr_bil")
l = Li("Mais acheter l'avion"); KWl(l, "UN PREMIER CHÈQUE", "gold", "premier")
l = Li("Le plus gros coût"); KWl(l, "LE GROS DU COÛT : APRÈS", "red", "gros")
# ---- CH3 : fixes ----
l = Li("Voyons d'abord"); T["fx_a"] = s(l, 0.0); KWl(l, "À L'ARRÊT AU HANGAR", "gold", "reste")
l = Li("Ce sont les coûts fixes"); KWl(l, "LES COÛTS FIXES", "red", "fixes")
l = Li("Pour estimer ces coûts"); STt(A(l, "CRAFT"), E(l, 0.2), "MODÈLE CRAFT · MÉDIANES", "blue")
l = Li("Il s'appuie sur"); KWl(l, "VALEURS MÉDIANES", "gold", "médiane")
l = Li("Un point de méthode"); STt(A(l, "intérêt"), E(l, 0.2), "SOURCE INTÉRESSÉE", "red")
l = Li("Je vous les donne"); KWl(l, "ORDRES DE GRANDEUR", "gold", "ordres")
l = Li("Pour un jet léger, le premier"); T["fx_crew"] = A(l, "équipage"); KCt(A(l, "trois"), E(l), "ÉQUIPAGE : 311 k$", "blue", 311, "ÉQUIPAGE : ", " k$", 0.6); Nt(A(l, "équipage"), E(l), "ÉQUIPAGE", "blue", "fx_crew")
l = Li("Il faut en général"); KWl(l, "2 PILOTES", "gold", "deux")
l = Li("Le modèle utilise"); KWt(A(l, "quarante-trois"), E(l), "+ 43 % D'AVANTAGES", "white")
l = Li("Et plus l'avion est gros"); KWt(A(l, "million"), E(l), "TRÈS LONG RAYON : > 1 M$", "red")
l = Li("Ensuite, la formation"); T["fx_tr"] = A(l, "formation"); KCt(A(l, "trente-huit"), E(l), "FORMATION : 38 k$", "violet", 38, "FORMATION : ", " k$", 0.6); Nt(A(l, "formation"), E(l), "FORMATION", "violet", "fx_tr")
l = Li("Les cours de remise"); KWt(A(l, "treize"), E(l), "13 À 23 k$ PAR PILOTE", "white")
l = Li("Le hangar, pour mettre"); T["fx_han"] = A(l, "hangar"); KCt(A(l, "trente-neuf"), E(l), "HANGAR : 39 k$", "gold", 39, "HANGAR : ", " k$", 0.6); Nt(A(l, "hangar"), E(l), "HANGAR", "gold", "fx_han")
l = Li("L'assurance : environ"); T["fx_ins"] = A(l, "assurance"); KCt(A(l, "quatorze"), E(l), "ASSURANCE : 14 k$", "green", 14, "ASSURANCE : ", " k$", 0.6); Nt(A(l, "assurance"), E(l), "ASSURANCE", "green", "fx_ins")
l = Li("Un autre site, Boltflight"); KWl(l, "1 À 3 % DE LA VALEUR", "gold", "règle")
l = Li("Sur un jet de onze millions"); KWt(A(l, "cent"), E(l), "110 À 330 k$ SUR 11 M$", "red")
l = Li("La société de gestion"); T["fx_man"] = A(l, "gestion"); KCt(A(l, "quarante-cinq"), E(l), "GESTION : 45 k$", "violet", 45, "GESTION : ", " k$", 0.6); Nt(A(l, "gestion"), E(l), "GESTION", "violet", "fx_man")
l = Li("Selon Boltflight, ses frais"); KWt(A(l, "dix"), E(l), "10 À 15 % DES DÉPENSES", "white")
l = Li("Et divers frais fixes"); T["fx_oth"] = A(l, "divers"); KCt(A(l, "quarante"), E(l), "AUTRES : 40 k$", "white", 40, "AUTRES : ", " k$", 0.6); Nt(A(l, "divers"), E(l), "AUTRES", "white", "fx_oth")
l = Li("Au total, environ quatre cent"); T["fx_tot"] = A(l, "total"); KCt(A(l, "quatre"), E(l), "TOTAL FIXE : 487 k$", "red", 487, "TOTAL FIXE : ", " k$", 0.8); Nt(A(l, "total"), E(l), "487 k$ / AN", "red", "fx_tot")
l = Li("Pour un jet de taille intermédiaire, la facture"); T["fx_b"] = s(l, 0.0); T["fx_mid"] = A(l, "intermédiaire"); KCt(A(l, "six"), E(l), "INTERMÉDIAIRE : 618 k$", "white", 618, "INTERMÉDIAIRE : ", " k$", 0.6); Nt(A(l, "intermédiaire"), E(l), "INTERMÉDIAIRE", "white", "fx_mid")
l = Li("Et pour un jet super"); T["fx_sup"] = A(l, "super-intermédiaire"); KCt(A(l, "sept"), E(l), "SUPER-INTERM. : 750 k$", "gold", 750, "SUPER-INTERM. : ", " k$", 0.6); Nt(A(l, "super-intermédiaire"), E(l), "SUPER-INTERM.", "gold", "fx_sup")
l = Li("Pour un jet à très long rayon d'action, à plus"); T["fx_ulr"] = A(l, "très"); KWt(A(l, "million"), E(l), "TRÈS LONG RAYON : > 1,7 M$", "red"); Nt(A(l, "très"), E(l), "TRÈS LONG RAYON", "red", "fx_ulr")
l = Li("Ce sont des estimations médianes"); STt(A(l, "estimations"), E(l, 0.2), "AVANT PRIX D'ACHAT", "gold")
l = Li("Le lieu change beaucoup"); T["fx_loc"] = A(l, "New"); KWt(A(l, "New"), E(l), "NEW YORK · MIAMI : × PLUSIEURS", "red")
l = Li("Et ces coûts tombent"); KWl(l, "MÊME À L'ARRÊT", "red", "même")
# ---- CH4 : variables ----
l = Li("Maintenant, faisons voler"); T["va_a"] = s(l, 0.0); KWl(l, "ON FAIT VOLER L'AVION", "gold", "voler")
l = Li("Chaque heure de vol"); KWl(l, "COÛTS VARIABLES", "green", "variables")
l = Li("Pour le même jet léger"); T["va_fuel"] = A(l, "carburant"); KCt(A(l, "mille"), E(l), "CARBURANT : 1 490 $/H", "red", 1490, "CARBURANT : ", " $/H", 0.7); Nt(A(l, "carburant"), E(l), "CARBURANT", "red", "va_fuel")
l = Li("Il fixe le prix"); KWt(A(l, "sept"), A(l, "précise"), "KÉROSÈNE : 7,66 $/GALLON", "gold"); STt(A(l, "précise"), E(l, 0.2), "PAR CONTRAT : MOINS CHER", "blue")
l = Li("Ensuite, la maintenance"); T["va_mai"] = A(l, "maintenance"); KCt(A(l, "huit"), E(l), "MAINTENANCE : 800 $/H", "blue", 800, "MAINTENANCE : ", " $/H", 0.6); Nt(A(l, "maintenance"), E(l), "MAINTENANCE", "blue", "va_mai")
l = Li("Cette ligne grimpe"); KWt(A(l, "mille"), E(l), "1 050 · 1 300 $/H", "white")
l = Li("La réserve pour les moteurs"); T["va_eng"] = A(l, "moteurs"); KCt(A(l, "six"), E(l), "RÉSERVE MOTEUR : 600 $/H", "violet", 600, "RÉSERVE MOTEUR : ", " $/H", 0.6); Nt(A(l, "moteurs"), E(l), "MOTEURS", "violet", "va_eng")
l = Li("Les frais d'aéroport"); T["va_fee"] = A(l, "frais"); KCt(A(l, "quatre"), E(l), "FRAIS : 400 $/H", "gold", 400, "FRAIS : ", " $/H", 0.6); Nt(A(l, "frais"), E(l), "FRAIS", "gold", "va_fee")
l = Li("Et quelques frais divers"); T["va_oth"] = A(l, "divers"); KCt(A(l, "cent"), E(l), "DIVERS : 110 $/H", "white", 110, "DIVERS : ", " $/H", 0.6); Nt(A(l, "divers"), E(l), "DIVERS", "white", "va_oth")
l = Li("Au total, environ trois mille"); T["va_tot"] = A(l, "total"); KCt(A(l, "trois"), E(l), "TOTAL : 3 370 $/H", "red", 3370, "TOTAL : ", " $/H", 0.8); Nt(A(l, "total"), E(l), "3 370 $/H", "red", "va_tot")
l = Li("Pour un jet intermédiaire, le total"); T["va_cls"] = s(l, 0.0); T["va_c1"] = A(l, "quatre"); KWt(A(l, "quatre"), E(l), "INTERMÉDIAIRE : 4 350 $/H", "white")
l = Li("Pour un super-intermédiaire"); T["va_c2"] = A(l, "cinq"); KWt(A(l, "cinq"), E(l), "SUPER-INTERM. : 5 240 $/H", "gold")
l = Li("Pour un grand jet, environ six"); T["va_c3"] = A(l, "six"); KWt(A(l, "six"), E(l), "GRAND JET : 6 640 $/H", "blue")
l = Li("Et pour un jet à très long rayon d'action, environ huit"); T["va_c4"] = A(l, "huit"); KWt(A(l, "huit"), E(l), "TRÈS LONG RAYON : 8 865 $/H", "red")
l = Li("Voyons ce que cela donne"); T["va_b"] = s(l, 0.0); KWl(l, "SUR UNE ANNÉE", "gold", "année")
l = Li("Si le jet vole deux cents"); T["va_y1"] = A(l, "un"); KCt(A(l, "un"), E(l), "LÉGER : 1,16 M$ / AN", "blue", 1.16, "LÉGER : ", " M$ / AN", 0.7, 2)
l = Li("Pour un jet de taille intermédiaire, environ"); T["va_y2"] = A(l, "un", 1); KCt(A(l, "un", 1), E(l), "INTERMÉDIAIRE : 1,5 M$", "white", 1.5, "INTERMÉDIAIRE : ", " M$", 0.7, 1)
l = Li("Pour un jet super"); T["va_y3"] = A(l, "un", 1); KCt(A(l, "un", 1), E(l), "SUPER-INTERM. : 1,8 M$", "gold", 1.8, "SUPER-INTERM. : ", " M$", 0.7, 1)
l = Li("Pour un grand jet, environ deux"); T["va_y4"] = A(l, "deux"); KCt(A(l, "deux"), E(l), "GRAND JET : 2,4 M$", "violet", 2.4, "GRAND JET : ", " M$", 0.7, 1)
l = Li("Et pour un jet à très long rayon d'action, environ trois"); T["va_y5"] = A(l, "trois"); KCt(A(l, "trois"), E(l), "TRÈS LONG RAYON : 3,5 M$", "red", 3.5, "TRÈS LONG RAYON : ", " M$", 0.7, 1)
l = Li("Ce qui compte, c'est le prix"); T["va_d"] = s(l, 0.0); KWl(l, "LE PRIX DE L'HEURE RÉEL", "gold", "heure")
l = Li("Avec cent heures"); T["va_h1"] = A(l, "cent"); KCt(A(l, "huit"), E(l), "100 H : 8 300 $/H", "red", 8300, "100 H : ", " $/H", 0.7); Nt(A(l, "cent"), E(l), "100 H", "red", "va_h1")
l = Li("Avec deux cents heures, environ"); T["va_h2"] = A(l, "deux"); KCt(A(l, "cinq"), E(l), "200 H : 5 870 $/H", "gold", 5870, "200 H : ", " $/H", 0.7); Nt(A(l, "deux"), E(l), "200 H", "gold", "va_h2")
l = Li("Avec quatre cents heures"); T["va_h3"] = A(l, "quatre"); KCt(A(l, "quatre", 1), E(l), "400 H : 4 600 $/H", "green", 4600, "400 H : ", " $/H", 0.7); Nt(A(l, "quatre"), E(l), "400 H", "green", "va_h3")
l = Li("Ce n'est pas l'avion"); KWl(l, "LES COÛTS FIXES SE DILUENT", "gold", "fixes")
l = Li("À deux cents heures, ils"); T["va_fix"] = A(l, "quarante"); KWt(A(l, "quarante"), E(l), "FIXES : 40 À 50 %", "gold"); Nt(A(l, "quarante"), E(l), "FIXES", "gold", "va_pie")
l = Li("Et ces chiffres ne comptent"); KWl(l, "SANS L'ACHAT DE L'AVION", "red", "achat")
l = Li("Autrement dit"); KWl(l, "MOINS ON VOLE, PLUS ÇA COÛTE", "gold", "peu")
l = Li("C'est la règle"); KWl(l, "LA RÈGLE QUI DÉCIDE", "green", "règle")
# ---- CH5 : valeur ----
l = Li("Reste la ligne"); T["dp_a"] = s(l, 0.0); KWl(l, "LA PERTE DE VALEUR", "red", "perte")
l = Li("Un avion perd de la valeur"); KWl(l, "CHAQUE ANNÉE", "gold", "chaque")
l = Li("Un article diffusé"); T["dp_35"] = A(l, "trente-cinq"); STt(A(l, "BlackJet"), E(l, 0.2), "BLACKJET · VENDEUR", "red"); KCt(A(l, "trente-cinq"), E(l), "− 35 % EN 5 ANS", "red", 35, "− ", " % EN 5 ANS", 0.6); Nt(A(l, "valeur"), E(l), "VALEUR NEUVE", "gold", "dp_val")
l = Li("Cette estimation renvoie"); STt(A(l, "vérifier"), E(l, 0.2), "NON VÉRIFIÉ", "red")
l = Li("Mais faisons le calcul"); KWl(l, "ORDRE DE GRANDEUR", "gold", "grandeur")
l = Li("Trente-cinq pour cent d'un"); T["dp_loss"] = A(l, "trois"); KCt(A(l, "trois"), E(l), "≈ 3,8 M$ PERDUS", "red", 3.8, "≈ ", " M$ PERDUS", 0.7, 1); Nt(A(l, "trois"), E(l), "PERTE", "red", "dp_loss")
l = Li("Répartis sur cinq ans"); T["dp_yr"] = A(l, "sept"); KCt(A(l, "sept"), E(l), "≈ 770 k$ PAR AN", "red", 770, "≈ ", " k$ PAR AN", 0.7); Nt(A(l, "sept"), E(l), "770 k$ / AN", "red", "dp_yr")
l = Li("Ce calcul est de la chaîne"); STt(A(l, "chaîne"), E(l, 0.2), "CALCUL DE LA CHAÎNE", "gold")
l = Li("Ajoutez-le aux quelque"); T["dp_ex"] = A(l, "un"); KCt(A(l, "un"), E(l), "EXPLOITATION : 1,16 M$", "blue", 1.16, "EXPLOITATION : ", " M$", 0.7, 2); Nt(A(l, "Ajoutez"), E(l), "EXPLOITATION", "blue", "dp_ex")
l = Li("On approche alors"); T["dp_tot"] = A(l, "deux"); KCt(A(l, "deux"), A(l, "soit"), "≈ 2 M$ PAR AN", "red", 2, "≈ ", " M$ PAR AN", 0.7); KCt(A(l, "neuf"), E(l), "≈ 9 500 $/H", "red", 9500, "≈ ", " $/H", 0.7); Nt(A(l, "deux"), E(l), "≈ 2 M$ / AN", "red", "dp_tot")
l = Li("Là encore, c'est un"); STt(A(l, "devis"), E(l, 0.2), "PAS UN DEVIS", "red")
l = Li("Et il manque encore"); T["dp_opp"] = A(l, "onze"); KWt(A(l, "opportunité"), E(l), "COÛT D'OPPORTUNITÉ", "gold"); Nt(A(l, "onze"), E(l), "11 M$ IMMOBILISÉS", "gold", "dp_opp")
l = Li("Il faut aussi ajouter"); T["dp_ren"] = A(l, "rénovations"); KWt(A(l, "rénovations"), E(l), "RÉNOVATIONS : DES MILLIONS", "red")
# ---- CH6 : options ----
l = Li("Si posséder coûte"); T["al_a"] = s(l, 0.0); KWl(l, "LES ALTERNATIVES", "gold", "alternatives")
l = Li("La première est l'affrètement"); T["al_ch"] = A(l, "affrètement"); KWt(A(l, "affrètement"), E(l), "1 · LE CHARTER", "blue"); Nt(A(l, "charter"), E(l), "CHARTER", "blue", "al_ch")
l = Li("On ne paie que le vol"); KWl(l, "ON PAIE QUE LE VOL", "gold", "vol")
l = Li("En deux mille vingt, le site"); T["al_q"] = A(l, "vingt", 1); KCt(A(l, "vingt", 1), A(l, "passagers"), "WEEK-END CHARTER : 21 k$", "blue", 21, "WEEK-END CHARTER : ", " k$", 0.7); Nt(A(l, "vingt", 1), A(l, "passagers"), "5 PASSAGERS", "blue", "al_q")
l = Li("Le même voyage"); T["al_fc"] = A(l, "quinze"); KCt(A(l, "quinze"), E(l), "1RE CLASSE : ≈ 15 %", "green", 15, "1RE CLASSE : ≈ ", " %", 0.6); Nt(A(l, "première"), E(l), "1RE CLASSE", "green", "al_fc")
l = Li("Ce n'est donc pas"); KWl(l, "UN SERVICE AU TEMPS", "gold", "service")
l = Li("La deuxième est la carte"); T["al_card"] = A(l, "deuxième"); KWt(A(l, "deuxième"), E(l), "2 · CARTE DE JET", "gold"); Nt(A(l, "carte"), E(l), "CARTE", "gold", "al_card")
l = Li("La troisième est la propriété"); T["al_fr"] = A(l, "troisième"); KWt(A(l, "troisième"), E(l), "3 · PROPRIÉTÉ PARTAGÉE", "violet"); Nt(A(l, "propriété"), E(l), "PART D'AVION", "violet", "al_fr")
l = Li("Selon le site Jettly"); STt(A(l, "Jettly"), E(l, 0.2), "JETTLY · VENDEUR", "red"); KWt(A(l, "huitième"), E(l), "1/8 ≈ 100 H · 1/16 ≈ 50 H", "gold")
l = Li("Les prix d'entrée"); KWt(A(l, "trois"), E(l), "PARTS : 300 k$ À > 3 M$", "white")
l = Li("Là encore, ce sont des estimations"); STt(A(l, "estimations"), E(l, 0.2), "ESTIMATIONS DE VENDEUR", "red")
l = Li("Où se situe"); T["al_b"] = s(l, 0.0); KWl(l, "LE POINT D'ÉQUILIBRE", "gold", "équilibre")
l = Li("Selon CRAFT, en dessous"); T["al_lo"] = A(l, "cent"); KWt(A(l, "dessous"), E(l), "SOUS 150-200 H : LOUER", "blue"); Nt(A(l, "cent"), E(l), "150-200 H", "blue", "al_lo")
l = Li("Et au-dessus de trois"); T["al_hi"] = A(l, "trois"); KWt(A(l, "trois"), E(l), "AU-DESSUS DE 300-400 H : POSSÉDER", "green"); Nt(A(l, "trois"), E(l), "300-400 H", "green", "al_hi")
l = Li("La règle de pouce"); STt(A(l, "NBAA"), E(l, 0.2), "NBAA · SOURCE SECONDAIRE", "gold")
l = Li("Ces sources vendent"); KWl(l, "SEUILS INDICATIFS", "red", "indicatifs")
l = Li("Il existe un contrepoids"); KWt(A(l, "revendent"), E(l), "LE JET REVENDU EN CHARTER", "gold")
l = Li("Mais cela ne change pas"); KWl(l, "SANS HEURES : UNE DÉPENSE", "red", "dépense")
# ---- CH7 : gagnants ----
l = Li("Alors, qui gagne vraiment"); T["ga_a"] = s(l, 0.0); KWl(l, "QUI GAGNE VRAIMENT ?", "gold", "gagne")
l = Li("D'abord les constructeurs"); T["ga_con"] = A(l, "constructeurs"); KWt(A(l, "constructeurs"), E(l), "1 · LES CONSTRUCTEURS", "green"); Nt(A(l, "constructeurs"), E(l), "CONSTRUCTEURS", "green", "ga_con")
l = Li("Par exemple, Bombardier"); T["ga_bk"] = A(l, "dix-sept"); KCt(A(l, "dix-sept"), E(l), "CARNET BOMBARDIER : 17,5 MD$", "gold", 17.5, "CARNET BOMBARDIER : ", " MD$", 0.7, 1)
l = Li("Ensuite, les sociétés"); T["ga_man"] = A(l, "sociétés"); KWt(A(l, "gèrent"), E(l), "2 · LES SOCIÉTÉS DE GESTION", "blue"); Nt(A(l, "sociétés"), E(l), "GESTIONNAIRES", "blue", "ga_man")
l = Li("Elles gagnent sur"); KWl(l, "REVENDENT LE TEMPS LIBRE", "gold", "temps")
l = Li("Et enfin, les entreprises"); T["ga_cha"] = A(l, "entreprises"); KWt(A(l, "entreprises"), E(l), "3 · LES VENDEURS D'HEURES", "violet"); Nt(A(l, "entreprises"), E(l), "VENDEURS D'HEURES", "violet", "ga_cha")
l = Li("Le propriétaire, lui"); T["ga_own"] = A(l, "propriétaire"); KWt(A(l, "finance"), E(l), "LE PROPRIÉTAIRE PAIE TOUT", "red"); Nt(A(l, "propriétaire"), E(l), "PROPRIÉTAIRE", "red", "ga_own")
l = Li("Et c'est lui qui prend"); T["ga_q"] = A(l, "revente"); KWt(A(l, "risque"), E(l), "RISQUE DE REVENTE", "red"); Nt(A(l, "revente"), E(l), "REVENTE ?", "red", "ga_q")
# ---- CH8 : réflexes ----
l = Li("Retenons quatre"); T["rf_on"] = s(l, 0.0); KWl(l, "QUATRE RÉFLEXES", "green", "quatre")
l = Li("Un : ne regardez"); T["rf1"] = A(l, "Un"); KWt(A(l, "regardez"), E(l), "1 · PAS LE PRIX D'ACHAT SEUL", "gold"); Nt(A(l, "Un"), E(l), "ACHAT vs COÛTS", "blue", "rf_1")
l = Li("Un jet à onze millions"); KWt(A(l, "plusieurs"), E(l), "PLUSIEURS CENTAINES DE k$ / AN", "red")
l = Li("Deux : regardez"); T["rf2"] = A(l, "Deux"); KWt(A(l, "taux"), E(l), "2 · LE TAUX D'UTILISATION", "gold"); Nt(A(l, "Deux"), E(l), "UTILISATION", "blue", "rf_2")
l = Li("Plus un actif"); KWl(l, "INUTILISÉ = CHER", "red", "inutilisé")
l = Li("Trois : demandez"); T["rf3"] = A(l, "Trois"); KWt(A(l, "demandez"), E(l), "3 · QUI PUBLIE LE CHIFFRE ?", "gold"); Nt(A(l, "Trois"), E(l), "SOURCE ?", "red", "rf_3")
l = Li("Dans ce sujet"); KWl(l, "SOURCES : DES VENDEURS", "red", "vendent")
l = Li("Quatre : comptez"); T["rf4"] = A(l, "Quatre"); KWt(A(l, "comptez"), E(l), "4 · COÛT D'OPPORTUNITÉ", "gold"); Nt(A(l, "Quatre"), E(l), "ARGENT IMMOBILISÉ", "blue", "rf_4")
l = Li("En résumé"); T["sum_on"] = A(l, "résumé"); KWt(A(l, "résumé"), E(l), "EN RÉSUMÉ", "gold"); Nt(A(l, "résumé"), E(l), "BILAN", "gold", "ct_coin")
# ---- CH9 : cta ----
l = Li("Et vous, posséder"); T["bubble_on"] = A(l, "vous"); KWt(A(l, "luxe"), E(l), "LUXE OU DÉPENSE ?", "gold"); Nt(A(l, "vous"), E(l), "COMMENTAIRE", "white", "bubble")
l = Li("Dites-le-moi"); KWt(s(l, 0.0), E(l), "EN COMMENTAIRE", "gold")
l = Li("Abonnez-vous"); T["button_on"] = A(l, "Abonnez"); T["press"] = A(l, "Abonnez", 0, 0.6); T["brand"] = A(l, "Decrypt"); Nt(A(l, "Abonnez"), E(l), "S'ABONNER", "red", "button")
B["cam"] = []; t = 0.0
while t <= DUR + 1e-6:
    p, l = cam(t); B["cam"].append([round(t, 3)] + [round(x, 3) for x in p + l]); t += 1 / 30
B["fov"] = 40
open("video/assets/beats.js", "w").write("window.BEATS=" + json.dumps(B, ensure_ascii=False) + ";")
json.dump(B, open("video/assets/beats.json", "w"), ensure_ascii=False)
print("dur", DUR, "cam keys", len(B["cam"]), "notes", len(B["notes"]), "kws", len(B["kws"]), "stamps", len(B["stamps"]))
