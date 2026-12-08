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
ORDER = ["ouverture", "budget", "jouets", "prix", "reveillon", "colis", "sapin", "gagnants", "reflexes", "cta"]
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
    KWt(A(i, word, 0, o) if word else s(i, 0.05), E(i, 0.3), text, color)
# ---- CH1 : ouverture ----
l = 0; T["ou_581"] = A(l, "cinq"); T["ou_90"] = A(l, "quatre-vingt-dix"); KCt(A(l, "cinq"), A(l, "quatre-vingt-dix"), "BUDGET MOYEN : 581 €", "gold", 581, "BUDGET MOYEN : ", " €", 0.7); KWt(A(l, "quatre-vingt-dix"), E(l, 0.3), "+ 90 € VS 2025", "green"); Nt(A(l, "cinq"), E(l, 0.3), "BUDGET MOYEN", "gold", "ou_bar"); Nt(A(l, "quatre-vingt-dix"), E(l, 0.3), "+ 90 €", "green", "ou_up")
l = 1; T["ou_g7"] = A(l, "sept"); T["ou_g9"] = A(l, "neuf"); KWt(A(l, "sept"), A(l, "neuf"), "7 CADEAUX EN 2026", "gold"); KWt(A(l, "neuf"), E(l, 0.3), "CONTRE 9 EN 2025", "red"); Nt(A(l, "sept"), E(l, 0.3), "2026", "gold", "ou_g7"); Nt(A(l, "neuf"), E(l, 0.3), "2025", "white", "ou_g9")
l = 2; T["ou_q"] = A(l, "différence"); KWt(s(l, 0.05), E(l, 0.3), "OÙ PASSE LA DIFFÉRENCE ?", "gold"); Nt(A(l, "différence"), E(l, 0.3), "?", "gold", "ou_q")
l = 3; KWl(l, "SUIVRE L'ARGENT DE NOËL", "gold", "suit")
l = 4; KWl(l, "QUATRE RÉFLEXES", "green", "réflexes")
# ---- CH2 : budget ----
l = 5; T["bu_avg"] = A(l, "cinq"); KCt(A(l, "cinq"), E(l, 0.3), "≈ 581 €", "gold", 581, "≈ ", " €", 0.7); Nt(A(l, "cinq"), E(l, 0.3), "MOYENNE", "gold", "bu_av")
l = 6; T["bu_src"] = A(l, "Cofidis"); STt(A(l, "Cofidis"), E(l, 0.2), "BAROMÈTRE COFIDIS · CSA", "blue"); KWt(A(l, "mille"), E(l, 0.3), "≈ 1 000 PERSONNES", "gold")
l = 7; KWl(l, "UNE MOYENNE CACHE BEAUCOUP", "gold", "cache")
l = 8; T["bu_med"] = A(l, "quatre"); KCt(A(l, "quatre"), E(l, 0.3), "MÉDIANE : 400 €", "blue", 400, "MÉDIANE : ", " €", 0.6); Nt(A(l, "quatre"), E(l, 0.3), "MÉDIANE", "blue", "bu_me")
l = 9; T["bu_split"] = A(l, "coupe"); KWt(A(l, "coupe"), E(l, 0.3), "MOITIÉ MOINS, MOITIÉ PLUS", "gold"); Nt(A(l, "coupe"), E(l, 0.3), "MÉDIANE", "blue", "bu_sp")
l = 10; T["bu_few"] = A(l, "gros"); KWt(A(l, "gros"), E(l, 0.3), "QUELQUES GROS BUDGETS", "red"); Nt(A(l, "gros"), E(l, 0.3), "GROS BUDGETS", "red", "bu_rich")
l = 11; T["bu_old"] = A(l, "quatre-vingt-onze"); KCt(A(l, "quatre-vingt-onze"), E(l, 0.3), "2025 : 491 €", "white", 491, "2025 : ", " €", 0.6); Nt(A(l, "quatre-vingt-onze"), E(l, 0.3), "2025", "white", "bu_ol"); STt(A(l, "2017"), E(l, 0.2), "PLUS BAS DEPUIS 2017", "gold")
l = 12; T["bu_reb"] = A(l, "rebond"); KWl(l, "EN PARTIE UN REBOND", "gold", "rebond")
l = 13; T["bu_p63"] = A(l, "soixante-trois"); KCt(A(l, "soixante-trois"), E(l, 0.3), "63 % : ÇA PÈSE LOURD", "red", 63, "", " % : ÇA PÈSE LOURD", 0.6); Nt(A(l, "soixante-trois"), E(l, 0.3), "63 %", "red", "bu_p63")
l = 14; T["bu_third"] = A(l, "tiers"); KWt(A(l, "tiers"), E(l, 0.3), "UN TIERS DÉPENSERA MOINS", "red"); Nt(A(l, "tiers"), E(l, 0.3), "1 SUR 3", "gold", "bu_p33")
# ---- CH3 : jouets ----
T["ju_a"] = s(16, 0.0); T["ju_b"] = s(19, 0.0); T["ju_c"] = s(23, 0.0); T["ju_d"] = s(27, 0.0)
l = 15; KWt(s(l, 0.05), E(l, 0.3), "OÙ VA L'ARGENT ?", "gold")
l = 16; T["ju_340"] = A(l, "trois"); T["ju_297"] = A(l, "deux"); KCt(A(l, "trois"), A(l, "contre"), "CADEAUX : 340 €", "gold", 340, "CADEAUX : ", " €", 0.6); KCt(A(l, "deux"), E(l, 0.3), "297 € EN 2025", "white", 297, "", " € EN 2025", 0.6); Nt(A(l, "trois"), E(l, 0.3), "340 €", "gold", "ju_340"); Nt(A(l, "deux"), E(l, 0.3), "297 €", "white", "ju_297")
l = 17; T["ju_49"] = A(l, "quarante-neuf"); T["ju_33"] = A(l, "trente-trois"); STt(A(l, "calcul"), A(l, "quarante-neuf"), "CALCUL APPROXIMATIF", "gold"); KCt(A(l, "quarante-neuf"), A(l, "contre"), "≈ 49 € PAR CADEAU", "gold", 49, "≈ ", " € PAR CADEAU", 0.5); KCt(A(l, "trente-trois"), E(l, 0.3), "CONTRE 33 €", "white", 33, "CONTRE ", " €", 0.5); Nt(A(l, "quarante-neuf"), E(l, 0.3), "49 €", "gold", "ju_49"); Nt(A(l, "trente-trois"), E(l, 0.3), "33 €", "white", "ju_33")
l = 18; T["ju_p30"] = A(l, "trente"); KCt(A(l, "trente"), E(l, 0.3), "30 % : MOINS, MAIS MIEUX", "green", 30, "", " % : MOINS, MAIS MIEUX", 0.6); Nt(A(l, "trente"), E(l, 0.3), "MOINS, MAIS MIEUX", "green", "ju_p30")
l = 19; STt(A(l, "Circana"), E(l, 0.2), "CIRCANA", "blue"); KWl(l, "LES JOUETS : MÊME TENDANCE", "gold", "jouets")
l = 20; T["ju_11"] = A(l, "onze"); STt(A(l, "huit"), A(l, "onze"), "AU 8 NOVEMBRE", "blue"); KCt(A(l, "onze"), E(l, 0.3), "MARCHÉ : + 11 %", "green", 11, "MARCHÉ : + ", " %", 0.6); Nt(A(l, "onze"), E(l, 0.3), "+ 11 %", "green", "ju_arrow")
l = 21; T["ju_5"] = A(l, "cinq"); KCt(A(l, "cinq"), E(l, 0.3), "≈ 5 MD € ?", "gold", 5, "≈ ", " MD € ?", 0.6); Nt(A(l, "cinq"), E(l, 0.3), "5 MD €", "gold", "ju_sign")
l = 22; T["ju_proj"] = A(l, "projection"); KWt(A(l, "projection"), E(l, 0.3), "UNE PROJECTION", "red"); Nt(A(l, "projection"), E(l, 0.3), "PAS UN RÉSULTAT", "red", "ju_qm")
l = 23; KWl(l, "LE CALENDRIER", "gold", "calendrier")
l = 24; T["ju_nov"] = A(l, "Novembre"); T["ju_43"] = A(l, "quarante-trois"); KCt(A(l, "quarante-trois"), E(l, 0.3), "43 % DES VENTES", "red", 43, "", " % DES VENTES", 0.6); Nt(A(l, "quarante-trois"), E(l, 0.3), "43 %", "red", "ju_p43"); Nt(A(l, "Novembre"), E(l, 0.3), "NOV · DÉC", "gold", "ju_cal")
l = 25; KWt(A(l, "huit"), E(l, 0.3), "EN HUIT SEMAINES", "gold")
l = 26; KWl(l, "NOËL SE PRÉPARE DÈS L'ÉTÉ", "gold", "été")
l = 27; T["ju_lic"] = A(l, "tiers"); KCt(A(l, "tiers"), A(l, "hausse"), "LICENCES : 33 % DU CA", "gold", 33, "LICENCES : ", " % DU CA", 0.6); KWt(A(l, "hausse"), E(l, 0.3), "HAUSSE : ≈ 25 %", "green"); Nt(A(l, "tiers"), E(l, 0.3), "LICENCES", "gold", "ju_lic")
l = 28; T["ju_card"] = A(l, "cinquante-neuf"); KCt(A(l, "cinquante-neuf"), E(l, 0.3), "CARTES : + 59 %", "green", 59, "CARTES : + ", " %", 0.6); Nt(A(l, "cinquante-neuf"), E(l, 0.3), "+ 59 %", "green", "ju_card")
l = 29; T["ju_12"] = A(l, "tiers"); KWt(A(l, "tiers"), E(l, 0.3), "1/3 : 12 ANS ET PLUS", "gold"); Nt(A(l, "douze"), E(l, 0.3), "12 ANS ET +", "gold", "ju_12")
l = 30; T["ju_spe"] = A(l, "quarante-huit"); KCt(A(l, "quarante-huit"), E(l, 0.3), "SPÉCIALISTES : 48 %", "gold", 48, "SPÉCIALISTES : ", " %", 0.6); Nt(A(l, "quarante-huit"), E(l, 0.3), "≈ 48 %", "gold", "ju_spe")
l = 31; KWt(A(l, "douze"), A(l, "neuf"), "SPÉCIALISTES : + 12 %", "green"); KWt(A(l, "neuf"), E(l, 0.3), "GRANDES SURFACES : + 9 %", "gold")
# ---- CH4 : prix ----
l = 32; T["pr_tag"] = A(l, "quarante"); KWt(A(l, "quarante"), E(l, 0.3), "QUI TOUCHE QUOI ?", "gold")
l = 33; T["pr_none"] = A(l, "aucune"); STt(A(l, "aucune"), E(l, 0.2), "AUCUNE DONNÉE PUBLIÉE", "red"); KWt(A(l, "aucune"), E(l, 0.3), "PAS DE DÉCOMPOSITION", "red")
l = 34; STt(A(l, "Institut"), E(l, 0.2), "INSTITUT NATIONAL DE LA CONSOMMATION", "blue"); KWl(l, "LA MÉCANIQUE SEULEMENT", "gold", "mécanique")
l = 35; T["pr_fab"] = A(l, "fabricant"); KWt(A(l, "fabricant"), E(l, 0.3), "PRIX D'ACHAT HORS TAXES", "gold"); Nt(A(l, "fabricant"), E(l, 0.3), "FABRICANT", "white", "pr_fab")
l = 36; T["pr_dis"] = A(l, "distributeur"); KWt(A(l, "frais"), E(l, 0.3), "FRAIS PUIS MARGE", "gold"); Nt(A(l, "distributeur"), E(l, 0.3), "DISTRIBUTEUR", "gold", "pr_dis")
l = 37; T["pr_vat"] = A(l, "TVA"); KCt(A(l, "vingt"), E(l, 0.3), "TVA : 20 %", "red", 20, "TVA : ", " %", 0.5); Nt(A(l, "TVA"), E(l, 0.3), "TVA", "red", "pr_tva")
l = 38; T["pr_calc"] = A(l, "six"); STt(A(l, "arithmétique"), E(l, 0.2), "SIMPLE ARITHMÉTIQUE", "gold"); KCt(A(l, "six"), E(l, 0.3), "≈ 6,67 € DE TVA", "red", 6.67, "≈ ", " € DE TVA", 0.6, 2)
l = 39; T["pr_rest"] = A(l, "trente-trois"); KCt(A(l, "trente-trois"), E(l, 0.3), "33 € À SE PARTAGER", "gold", 33, "", " € À SE PARTAGER", 0.6); Nt(A(l, "trente-trois"), E(l, 0.3), "33 €", "gold", "pr_rest")
l = 40; T["pr_q"] = A(l, "contrats"); KWt(A(l, "contrats"), E(l, 0.3), "CONTRATS NON PUBLICS", "red"); Nt(A(l, "contrats"), E(l, 0.3), "?", "gold", "pr_q")
# ---- CH5 : reveillon ----
l = 41; STt(A(l, "Choisir"), E(l, 0.2), "QUE CHOISIR · OBSERVATOIRE", "blue"); KWl(l, "LE RÉVEILLON", "gold", "réveillon")
l = 42; KWt(A(l, "cinq"), E(l, 0.3), "≈ 5 500 DRIVES RELEVÉS", "gold")
l = 43; T["re_cart"] = A(l, "trois"); KCt(A(l, "trois"), E(l, 0.3), "PANIER : + 3,4 %", "red", 3.4, "PANIER : + ", " %", 0.6, 1); Nt(A(l, "trois"), E(l, 0.3), "+ 3,4 %", "red", "re_cart")
l = 44; KWl(l, "DE GRANDS ÉCARTS", "gold", "écarts")
l = 45; T["re_fr"] = A(l, "fruits"); T["re_leg"] = A(l, "légumes"); T["re_poi"] = A(l, "poissons"); T["re_via"] = A(l, "viandes"); KWt(A(l, "fruits"), A(l, "légumes"), "FRUITS : + 19 %", "red"); KWt(A(l, "légumes"), A(l, "poissons"), "LÉGUMES : + 9 %", "red"); KWt(A(l, "poissons"), A(l, "viandes"), "POISSONS : + 8 %", "red"); KWt(A(l, "viandes"), E(l, 0.3), "VIANDES : + 6 %", "red"); Nt(A(l, "fruits"), E(l, 0.3), "FRUITS", "red", "re_fr"); Nt(A(l, "légumes"), E(l, 0.3), "LÉGUMES", "red", "re_leg"); Nt(A(l, "poissons"), E(l, 0.3), "POISSONS", "red", "re_poi"); Nt(A(l, "viandes"), E(l, 0.3), "VIANDES", "red", "re_via")
l = 46; T["re_down"] = A(l, "baissent"); KWt(A(l, "baissent"), E(l, 0.3), "FOIE GRAS : − 1 %", "green"); Nt(A(l, "baissent"), E(l, 0.3), "FOIE GRAS", "green", "re_foie")
l = 47; T["re_cho"] = A(l, "chocolats"); T["re_buc"] = A(l, "bûche"); T["re_cha"] = A(l, "champagne"); KWt(A(l, "chocolats"), A(l, "bûche"), "CHOCOLATS : + 1 %", "gold"); KWt(A(l, "bûche"), A(l, "champagne"), "BÛCHE : + 2 %", "gold"); KWt(A(l, "champagne"), E(l, 0.3), "CHAMPAGNE : + 1 %", "gold"); Nt(A(l, "chocolats"), E(l, 0.3), "CHOCOLATS", "gold", "re_cho"); Nt(A(l, "bûche"), E(l, 0.3), "BÛCHE", "gold", "re_buc"); Nt(A(l, "champagne"), E(l, 0.3), "CHAMPAGNE", "gold", "re_cha")
l = 48; T["re_why"] = A(l, "Pourquoi"); T["re_mo"] = A(l, "Moyen-Orient"); T["re_sun"] = A(l, "canicule"); KWt(A(l, "Pourquoi"), A(l, "conflit"), "POURQUOI CES HAUSSES ?", "gold"); Nt(A(l, "Moyen-Orient"), E(l, 0.3), "MOYEN-ORIENT", "red", "re_mo"); Nt(A(l, "canicule"), E(l, 0.3), "CANICULE", "gold", "re_sun")
l = 49; T["re_ten"] = A(l, "dix"); KWt(A(l, "dix"), E(l, 0.3), "± 1 % SUR 10 SEMAINES", "gold")
l = 50; KWt(s(l, 0.05), E(l, 0.3), "INUTILE D'ATTENDRE", "gold")
l = 51; KWl(l, "BUDGETS TRÈS VARIABLES", "red", "varient")
T["re_cof"] = s(52, 0.0)
l = 52; T["re_a"] = A(l, "trente-deux"); T["re_b"] = A(l, "quatre-vingts"); KCt(A(l, "trente-deux"), A(l, "autre"), "COFIDIS : 132 €", "gold", 132, "COFIDIS : ", " €", 0.5); KCt(A(l, "quatre-vingts"), E(l, 0.3), "AUTRE ÉTUDE : 180 €", "blue", 180, "AUTRE ÉTUDE : ", " €", 0.5); Nt(A(l, "trente-deux"), E(l, 0.3), "132 €", "gold", "re_a"); Nt(A(l, "quatre-vingts"), E(l, 0.3), "180 €", "blue", "re_b")
l = 53; T["re_neq"] = A(l, "périmètres"); KWt(A(l, "périmètres"), E(l, 0.3), "PÉRIMÈTRES DIFFÉRENTS", "red"); Nt(A(l, "périmètres"), E(l, 0.3), "≠", "red", "re_neq")
# ---- CH6 : colis ----
T["co_a"] = s(54, 0.0); T["co_b"] = s(57, 0.0); T["co_c"] = s(60, 0.0)
l = 54; KWl(l, "LA LIVRAISON", "gold", "livraison")
l = 55; T["co_195"] = A(l, "cent"); T["co_pct"] = A(l, "huit"); STt(A(l, "AFP"), A(l, "cent"), "DÉPÊCHE AFP · 26 NOVEMBRE", "blue"); KCt(A(l, "cent"), A(l, "huit"), "≈ 195 M DE COLIS", "gold", 195, "≈ ", " M DE COLIS", 0.7); KWt(A(l, "huit"), E(l, 0.3), "+ 8,3 % VS 2025", "green"); Nt(A(l, "huit"), E(l, 0.3), "+ 8,3 %", "green", "co_up")
l = 56; T["co_prev"] = A(l, "prévisions"); KWt(A(l, "prévisions"), E(l, 0.3), "DES PRÉVISIONS", "red")
l = 57; T["co_ren"] = A(l, "trois"); T["co_plus"] = A(l, "cinq", 1); KWt(A(l, "trois"), A(l, "cinq", 1), "3 500 RENFORTS", "gold"); KWt(A(l, "cinq", 1), E(l, 0.3), "+ 500 VS 2025", "green"); Nt(A(l, "trois"), E(l, 0.3), "3 500 RENFORTS", "gold", "co_ren")
l = 58; T["co_17"] = A(l, "dix-sept"); KCt(A(l, "dix-sept"), E(l, 0.3), "≈ 17 M · COLISSIMO", "gold", 17, "≈ ", " M · COLISSIMO", 0.6); Nt(A(l, "dix-sept"), E(l, 0.3), "SEMAINE DE PIC", "red", "co_17")
l = 59; T["co_rel"] = A(l, "vingt-deux"); KCt(A(l, "vingt-deux"), E(l, 0.3), "RELAIS : + 22 %", "green", 22, "RELAIS : + ", " %", 0.6); Nt(A(l, "vingt-deux"), E(l, 0.3), "+ 22 %", "green", "co_rel")
l = 60; T["co_eu"] = A(l, "cinq"); KCt(A(l, "cinq"), E(l, 0.3), "> 500 M AVEC L'EUROPE", "gold", 500, "> ", " M AVEC L'EUROPE", 0.7); Nt(A(l, "cinq"), E(l, 0.3), "> 500 M", "gold", "co_beu"); Nt(s(l, 0.3), A(l, "cinq"), "FRANCE : ≈ 195 M", "white", "co_bfr")
l = 61; T["co_chain"] = A(l, "chaîne"); KWt(A(l, "chaîne"), E(l, 0.3), "UNE CHAÎNE LOGISTIQUE", "gold")
# ---- CH7 : sapin ----
l = 62; T["sa_on"] = A(l, "sapin"); KWl(l, "LE SAPIN", "gold", "sapin")
l = 63; T["sa_m"] = A(l, "quatre"); STt(A(l, "Kantar"), A(l, "quatre"), "KANTAR · FRANCEAGRIMER", "blue"); KCt(A(l, "quatre"), E(l, 0.3), "≈ 4,5 M DE SAPINS NATURELS", "gold", 4.5, "≈ ", " M DE SAPINS NATURELS", 0.7, 1); Nt(A(l, "quatre"), E(l, 0.3), "4,5 M EN 2025", "gold", "sa_m")
l = 64; T["sa_n"] = A(l, "Nordmann"); T["sa_35"] = A(l, "trente-cinq"); T["sa_p"] = A(l, "quatre-vingts"); KCt(A(l, "trente-cinq"), A(l, "quatre-vingts"), "NORDMANN : ≈ 35 €", "gold", 35, "NORDMANN : ≈ ", " €", 0.6); KCt(A(l, "quatre-vingts"), E(l, 0.3), "≈ 80 % CULTIVÉS EN FRANCE", "green", 80, "≈ ", " % CULTIVÉS EN FRANCE", 0.6); Nt(A(l, "trente-cinq"), E(l, 0.3), "35 €", "gold", "sa_35"); Nt(A(l, "quatre-vingts"), E(l, 0.3), "80 %", "green", "sa_p")
l = 65; T["sa_old"] = A(l, "datent"); KWt(A(l, "datent"), E(l, 0.3), "CHIFFRES DE 2025", "red"); STt(A(l, "bilan"), E(l, 0.2), "PAS DE BILAN 2026", "gold")
# ---- CH8 : gagnants ----
l = 66; T["ga_on"] = A(l, "gagne"); KWt(s(l, 0.05), E(l, 0.3), "QUI GAGNE VRAIMENT ?", "gold")
l = 67; T["ga_fab"] = A(l, "fabricants"); T["ga_tra"] = A(l, "transporteurs"); T["ga_mag"] = A(l, "magasins"); KWt(A(l, "semaines"), A(l, "chaîne"), "QUELQUES SEMAINES", "gold"); KWt(A(l, "chaîne"), E(l, 0.3), "TOUTE UNE CHAÎNE", "green"); Nt(A(l, "fabricants"), E(l, 0.3), "FABRICANTS", "white", "ga_fab"); Nt(A(l, "transporteurs"), E(l, 0.3), "TRANSPORTEURS", "gold", "ga_tra"); Nt(A(l, "magasins"), E(l, 0.3), "MAGASINS", "blue", "ga_mag")
l = 68; T["ga_q"] = A(l, "marge"); STt(A(l, "aucune"), E(l, 0.2), "AUCUNE DONNÉE FIABLE", "red"); KWt(A(l, "marge"), E(l, 0.3), "QUI GARDE QUELLE MARGE ?", "red"); Nt(A(l, "marge"), E(l, 0.3), "MARGES : INCONNUES", "red", "ga_q")
l = 69; T["ga_arb"] = A(l, "arbitrage"); KWt(A(l, "arbitrage"), E(l, 0.3), "MOINS, MAIS PLUS CHER", "gold"); Nt(A(l, "arbitrage"), E(l, 0.3), "ARBITRAGE", "gold", "ga_gift")
# ---- CH9 : reflexes ----
T["rf_on"] = s(70, 0.0)
l = 70; KWt(A(l, "Quatre"), E(l, 0.3), "QUATRE RÉFLEXES", "green")
l = 71; T["rf1"] = A(l, "Un"); KWt(A(l, "fixez"), E(l, 0.3), "1 · UN BUDGET PAR POSTE", "gold"); Nt(A(l, "budget"), E(l, 0.3), "CADEAUX · REPAS · TRANSPORT", "blue", "rf_1")
l = 72; T["rf2"] = A(l, "Deux"); KWt(A(l, "comparez"), E(l, 0.3), "2 · PRIX PAR PERSONNE", "gold"); Nt(A(l, "personne"), E(l, 0.3), "PAR PERSONNE", "green", "rf_2")
l = 73; T["rf3"] = A(l, "Trois"); KWt(A(l, "privilégiez"), E(l, 0.3), "3 · LES PRIX STABLES", "gold"); Nt(A(l, "foie"), E(l, 0.3), "STABLE", "green", "rf_3a"); Nt(A(l, "surveillez"), E(l, 0.3), "EN HAUSSE", "red", "rf_3b")
l = 74; T["rf4"] = A(l, "Quatre"); KWt(A(l, "anticipez"), E(l, 0.3), "4 · ANTICIPEZ LES COLIS", "gold"); Nt(A(l, "colis"), E(l, 0.3), "PIC AVANT NOËL", "red", "rf_4")
# ---- CH10 : cta ----
l = 75; T["sum_on"] = A(l, "résumé"); KWt(A(l, "plus"), E(l, 0.3), "PLUS CHER, EN MOYENNE", "gold"); Nt(A(l, "résumé"), E(l, 0.3), "BILAN", "gold", "ct_coin")
l = 76; T["bubble_on"] = A(l, "vous"); KWt(A(l, "poste"), E(l, 0.3), "ET VOUS ?", "gold"); Nt(A(l, "vous"), E(l, 0.3), "COMMENTAIRE", "white", "bubble")
l = 77; KWt(s(l, 0.0), E(l, 0.3), "EN COMMENTAIRE", "gold")
l = 78; T["button_on"] = A(l, "Abonnez"); T["press"] = A(l, "Abonnez", 0, 0.6); T["brand"] = A(l, "Decrypt"); Nt(A(l, "Abonnez"), E(l, 0.3), "S'ABONNER", "red", "button")
B["cam"] = []; t = 0.0
while t <= DUR + 1e-6:
    p, l = cam(t); B["cam"].append([round(t, 3)] + [round(x, 3) for x in p + l]); t += 1 / 30
B["fov"] = 40
open("video/assets/beats.js", "w").write("window.BEATS=" + json.dumps(B, ensure_ascii=False) + ";")
json.dump(B, open("video/assets/beats.json", "w"), ensure_ascii=False)
print("dur", DUR, "cam keys", len(B["cam"]), "notes", len(B["notes"]), "kws", len(B["kws"]), "stamps", len(B["stamps"]))
