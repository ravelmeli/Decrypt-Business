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
ORDER = ["ouverture", "argent", "partage", "plafond", "comptes", "valeur", "gagnants", "reflexes", "cta"]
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
l = Li("Une écurie de Formule 1 a le droit"); T["ou_cap"] = A(l, "deux"); KCt(A(l, "deux"), E(l), "PLAFOND : 215 M$", "gold", 215, "PLAFOND : ", " M$", 0.7); Nt(A(l, "deux"), E(l), "215 M$", "gold", "ou_cap")
l = Li("Selon le magazine Forbes"); T["ou_val"] = A(l, "neuf"); KWt(A(l, "valeur"), E(l), "FERRARI : 9,5 MD$", "red"); Nt(A(l, "Ferrari"), E(l), "FERRARI", "red", "ou_car"); Nt(A(l, "neuf"), E(l), "9,5 MD$ (ESTIMATION)", "gold", "ou_val")
l = Li("Pourtant, sur huit"); T["ou_eight"] = A(l, "huit"); KWt(A(l, "huit"), A(l, "quatre"), "8 ÉCURIES", "gold"); KWt(A(l, "quatre"), E(l), "4 EN PERTE EN 2025", "red"); Nt(A(l, "quatre"), E(l), "EN PERTE", "red", "ou_loss")
l = Li("Alors comment une activité"); T["ou_q"] = A(l, "autant"); KWl(l, "ÇA VAUT AUTANT ?", "gold", "valoir"); Nt(A(l, "autant"), E(l), "?", "gold", "ou_q")
l = Li("Dans cette vidéo"); KWl(l, "SUIVRE L'ARGENT DE LA F1", "gold", "suit")
l = Li("Et à la fin"); KWl(l, "VALEUR D'UNE ENTREPRISE", "green", "valeur")
# ---- CH2 : argent ----
l = Li("Commençons par la source"); T["ar_a"] = s(l, 0.0); KWl(l, "LA SOURCE : LA F1 ELLE-MÊME", "gold", "source")
l = Li("La discipline appartient"); STt(A(l, "Liberty"), E(l, 0.2), "LIBERTY MEDIA", "blue")
l = Li("En deux mille vingt-cinq, elle a encaissé"); T["ar_total"] = A(l, "trois"); KCt(A(l, "trois"), A(l, "hausse"), "REVENUS 2025 : 3,87 MD$", "gold", 3.87, "REVENUS 2025 : ", " MD$", 0.7, 2); KCt(A(l, "quatorze"), E(l), "+ 14 %", "green", 14, "+ ", " %", 0.5); Nt(A(l, "trois"), E(l), "3,87 MD$", "white", "ar_tot")
l = Li("Ce chiffre se répartit"); KWl(l, "QUATRE GRANDES LIGNES", "gold", "quatre")
l = Li("Les droits de diffusion"); T["ar_tv"] = A(l, "droits"); KCt(A(l, "milliard"), E(l), "DROITS TV : 1,21 MD$", "blue", 1.21, "DROITS TV : ", " MD$", 0.6, 2); Nt(A(l, "droits"), E(l), "DROITS TV", "blue", "ar_tv")
l = Li("Les frais payés par les circuits"); T["ar_cir"] = A(l, "frais"); KCt(A(l, "milliard"), E(l), "CIRCUITS : 1,03 MD$", "gold", 1.03, "CIRCUITS : ", " MD$", 0.6, 2); Nt(A(l, "circuits"), E(l), "GRANDS PRIX", "gold", "ar_cir")
l = Li("Le sponsoring de la Formule 1"); T["ar_spo"] = A(l, "sponsoring"); KCt(A(l, "huit"), A(l, "contre"), "SPONSORING : 840 M$", "gold", 840, "SPONSORING : ", " M$", 0.6); KCt(A(l, "contre"), E(l), "634 M$ EN 2024", "white", 634, "", " M$ EN 2024", 0.6); Nt(A(l, "sponsoring"), E(l), "SPONSORING", "gold", "ar_spo")
l = Li("Et le reste"); T["ar_oth"] = A(l, "reste"); KCt(A(l, "sept"), E(l), "RESTE : 786 M$", "violet", 786, "RESTE : ", " M$", 0.6); Nt(A(l, "hospitalité"), E(l), "HOSPITALITÉ · FRET", "blue", "ar_spo")
l = Li("Les droits télé et les frais"); KWt(A(l, "moitié"), E(l), "PLUS DE LA MOITIÉ", "gold"); STt(A(l, "calcul"), E(l, 0.2), "CALCUL DE LA CHAÎNE", "gold")
l = Li("Le sponsoring, lui"); KWt(A(l, "trente-deux"), E(l), "SPONSORING : + 32 %", "green"); STt(A(l, "calculs"), E(l, 0.2), "NOS CALCULS", "gold")
l = Li("Du côté des coûts"); T["ar_cost"] = A(l, "coûts"); KCt(A(l, "deux"), E(l), "COÛTS : 2,58 MD$", "red", 2.58, "COÛTS : ", " MD$", 0.6, 2); Nt(A(l, "coûts"), E(l), "COÛTS", "red", "ar_cos")
l = Li("Au bout du compte"); T["ar_op"] = A(l, "six"); KCt(A(l, "six"), E(l), "RÉSULTAT : 632 M$", "green", 632, "RÉSULTAT : ", " M$", 0.6); Nt(A(l, "six"), E(l), "RÉSULTAT", "green", "ar_op")
l = Li("Retenez ce chiffre"); KWl(l, "LE BÉNÉFICE DE L'ORGANISATEUR", "green", "bénéfice")
l = Li("Et une partie de cet argent"); T["ar_teams"] = A(l, "repart"); KWl(l, "VERS LES DIX ÉCURIES", "gold", "dix")
l = Li("Selon Liberty Media, un milliard"); KCt(A(l, "milliard"), E(l), "1,4 MD$ AUX ÉCURIES", "gold", 1.4, "", " MD$ AUX ÉCURIES", 0.6, 1); Nt(A(l, "milliard"), E(l), "1,4 MD$", "gold", "ar_teams")
l = Li("Un point de vigilance"); T["ar_third"] = A(l, "tiers"); KWt(A(l, "quarante-cinq"), A(l, "calcul"), "ARTICLE : 45 %", "white"); KWt(A(l, "tiers"), E(l), "CALCUL : ≈ UN TIERS", "gold"); Nt(A(l, "tiers"), E(l), "≈ 36 %", "gold", "ar_pie")
l = Li("Les bonus expliquent"); KWl(l, "AUCUN DÉTAIL PUBLIC", "red", "personne")
l = Li("Le montant total est donc"); STt(A(l, "secrète"), E(l, 0.2), "PARTAGE : EN PARTIE SECRET", "red")
# ---- CH3 : partage ----
l = Li("Passons au partage"); T["pa_a"] = s(l, 0.0); KWl(l, "LE CŒUR DU SYSTÈME", "gold", "cœur")
l = Li("Le contrat qui lie"); T["pa_conc"] = A(l, "Concorde"); STt(A(l, "Concorde"), E(l, 0.2), "ACCORD CONCORDE", "blue"); KWt(A(l, "confidentiels"), E(l), "TERMES CONFIDENTIELS", "red"); Nt(A(l, "Concorde"), E(l), "CONFIDENTIEL", "red", "pa_conc")
l = Li("On sait quand même"); KWl(l, "CALCULS DE LA PRESSE", "gold", "presse")
l = Li("Première couche"); T["pa_l1"] = A(l, "Première"); KWt(A(l, "cinq"), E(l), "FERRARI : ≈ 5 % DE BASE", "red"); Nt(A(l, "Ferrari"), E(l), "PAIEMENT SPÉCIAL", "red", "pa_fer")
l = Li("Deuxième couche"); T["pa_l2"] = A(l, "Deuxième"); KWt(A(l, "dix"), E(l), "10 DERNIÈRES SAISONS", "gold"); Nt(A(l, "primes"), E(l), "PRIMES", "gold", "pa_fer", 0, -20)
l = Li("Troisième couche"); T["pa_l3"] = A(l, "Troisième"); KCt(A(l, "milliard"), E(l), "CAGNOTTE : 1,05 MD$", "blue", 1.05, "CAGNOTTE : ", " MD$", 0.6, 2); Nt(A(l, "cagnotte"), E(l), "CAGNOTTE", "blue", "pa_pool")
l = Li("Elle est répartie"); KWl(l, "SELON LE CLASSEMENT PRÉCÉDENT", "gold", "classement")
l = Li("En deux mille vingt-cinq, McLaren"); KWt(A(l, "quatorze"), E(l), "McLAREN : ≈ 14 %", "gold"); Nt(A(l, "McLaren"), E(l), "McLAREN", "gold", "pa_mcl")
l = Li("La dixième, Sauber"); KCt(A(l, "soixante-trois"), E(l), "SAUBER : 63 M$", "white", 63, "SAUBER : ", " M$", 0.6)
l = Li("Voici ce que donne"); T["pa_b"] = s(l, 0.0); STt(A(l, "estimations"), E(l, 0.2), "ESTIMATIONS · PAS OFFICIEL", "gold"); KWt(A(l, "PlanetF1"), E(l), "SELON PLANETF1", "blue")
l = Li("Ferrari en tête"); KCt(A(l, "deux"), E(l), "FERRARI : 277,7 M$", "red", 277.7, "FERRARI : ", " M$", 0.6, 1); Nt(A(l, "Ferrari"), E(l), "FERRARI", "red", "pa_first")
l = Li("Mercedes : deux cent"); KCt(A(l, "deux"), E(l), "MERCEDES : 231 M$", "white", 231, "MERCEDES : ", " M$", 0.6)
l = Li("Red Bull : deux"); KCt(A(l, "deux"), E(l), "RED BULL : 203 M$", "blue", 203, "RED BULL : ", " M$", 0.6)
l = Li("McLaren : cent"); KCt(A(l, "cent"), E(l), "McLAREN : 166 M$", "gold", 166, "McLAREN : ", " M$", 0.6)
l = Li("Tout en bas, Williams"); KWt(A(l, "Williams"), E(l), "WILLIAMS 77 · SAUBER 63", "white"); Nt(A(l, "Sauber"), E(l), "SAUBER", "white", "pa_last")
l = Li("Entre la première"); KWt(A(l, "quatre"), E(l), "ÉCART : 1 À 4,4", "red")
l = Li("C'est un calcul de la chaîne"); STt(A(l, "calcul"), E(l, 0.2), "CALCUL DE LA CHAÎNE", "gold"); KWt(A(l, "gagnent"), E(l), "LE PASSÉ RAPPORTE", "gold")
l = Li("McLaren a gagné les deux"); KWt(A(l, "quatrième"), E(l), "CHAMPIONNE, MAIS 4e", "red")
l = Li("Car les primes"); KWl(l, "SUR LE PASSÉ", "gold", "passé")
l = Li("Autre information utile"); T["pa_c"] = s(l, 0.0); KWl(l, "CADILLAC : ONZIÈME ÉCURIE", "gold", "Cadillac"); Nt(A(l, "Cadillac"), E(l), "CADILLAC", "white", "pa_cad")
l = Li("Un droit d'entrée"); T["pa_fee"] = A(l, "quatre"); KCt(A(l, "quatre"), A(l, "soit"), "DROIT D'ENTRÉE : 450 M$", "gold", 450, "DROIT D'ENTRÉE : ", " M$", 0.7); KCt(A(l, "quarante-cinq"), E(l), "45 M$ PAR ÉCURIE", "green", 45, "", " M$ PAR ÉCURIE", 0.6); Nt(A(l, "quatre"), E(l), "450 M$", "gold", "pa_fee")
l = Li("Et à partir de deux mille vingt-six, la cagnotte"); KWt(A(l, "onze"), E(l), "CAGNOTTE ÷ 11", "red")
l = Li("La part de chacun"); KWl(l, "ELLE A PAYÉ POUR ENTRER", "gold", "payé")
# ---- CH4 : plafond ----
l = Li("Voyons maintenant"); T["pl_a"] = s(l, 0.0); KWl(l, "CE QU'ELLES PEUVENT DÉPENSER", "gold", "dépenser")
l = Li("Avant cela"); KWl(l, "AUCUNE LIMITE AVANT", "red", "aucune")
l = Li("Le plafond budgétaire est arrivé"); T["pl_145"] = A(l, "cent"); STt(A(l, "vingt"), E(l, 0.2), "PLAFOND EN 2021", "blue"); KCt(A(l, "cent"), E(l), "2021 : 145 M$", "white", 145, "2021 : ", " M$", 0.6); Nt(A(l, "cent"), E(l), "2021", "white", "pl_145")
l = Li("Il est ensuite descendu"); T["pl_140"] = A(l, "quarante"); T["pl_135"] = A(l, "trente-cinq"); KWt(A(l, "quarante"), A(l, "trente-cinq"), "PUIS 140 M$", "white"); KWt(A(l, "trente-cinq"), E(l), "PUIS 135 M$ + INFLATION", "white")
l = Li("En deux mille vingt-six, il monte"); T["pl_215"] = A(l, "deux"); KCt(A(l, "deux"), E(l), "2026 : 215 M$", "gold", 215, "2026 : ", " M$", 0.7); Nt(A(l, "deux"), E(l), "2026", "gold", "pl_215")
l = Li("Attention : ce n'est pas"); T["pl_neu"] = A(l, "vraie"); KWl(l, "PAS UNE VRAIE HAUSSE", "red", "vraie")
l = Li("La Formule 1 explique"); KWt(A(l, "neutre"), E(l), "EFFET À PEU PRÈS NEUTRE", "blue"); Nt(A(l, "neutre"), E(l), "≈ NEUTRE", "blue", "pl_neu")
l = Li("Par exemple, l'amortissement"); KWl(l, "AMORTISSEMENT : COMPTÉ", "gold", "amortissement")
l = Li("Que contient ce plafond"); T["pl_b"] = s(l, 0.0); KWl(l, "CE QUI EST DEDANS", "green", "contient")
l = Li("Tout ce qui améliore"); T["pl_in"] = A(l, "améliore"); KWl(l, "LA PERFORMANCE DE LA VOITURE", "green", "performance"); Nt(A(l, "pièces"), E(l), "DANS LE PLAFOND", "green", "pl_in")
l = Li("Mais d'autres dépenses"); KWl(l, "D'AUTRES RESTENT DEHORS", "red", "dehors")
l = Li("Les salaires des pilotes"); T["pl_out"] = A(l, "pilotes"); KWt(A(l, "pilotes"), E(l), "PILOTES : HORS PLAFOND", "red"); Nt(A(l, "pilotes"), E(l), "HORS PLAFOND", "red", "pl_out")
l = Li("Les salaires des trois"); KWt(A(l, "trois"), E(l), "3 MIEUX PAYÉS : DEHORS", "red")
l = Li("Les frais de déplacement"); KWt(A(l, "marketing"), E(l), "MARKETING · DÉPLACEMENTS", "red")
l = Li("C'est ici que se trouve"); KWl(l, "LIMITE LA VOITURE, PAS L'ENTREPRISE", "gold", "limite")
l = Li("Il existe aussi un plafond séparé"); T["pl_c"] = s(l, 0.0); T["pl_eng"] = A(l, "quatre-vingt-quinze"); T["pl_eng2"] = A(l, "cent"); KCt(A(l, "quatre-vingt-quinze"), A(l, "puis"), "MOTEUR : 95 M$", "violet", 95, "MOTEUR : ", " M$", 0.6); KCt(A(l, "cent"), E(l), "PUIS 190 M$ EN 2026", "gold", 190, "PUIS ", " M$ EN 2026", 0.6); Nt(A(l, "quatre-vingt-quinze"), E(l), "MOTEUR", "violet", "pl_eng")
l = Li("Et une équipe peut reporter"); T["pl_rule"] = A(l, "reporter"); KCt(A(l, "deux"), E(l), "REPORT : 2 M$ MAX", "blue", 2, "REPORT : ", " M$ MAX", 0.5); Nt(A(l, "reporter"), E(l), "REPORT", "blue", "pl_rule")
l = Li("Autre règle"); KWt(A(l, "salaire"), E(l), "TOUT LE SALAIRE COMPTE", "gold")
l = Li("Les dépenses de santé"); KWl(l, "SANTÉ · SÉCURITÉ : DEHORS", "red", "santé")
l = Li("Et pour les équipes installées"); KWt(A(l, "Audi"), E(l), "AUDI : COMPENSATION SALAIRES", "blue")
l = Li("Le but affiché"); KWl(l, "ÉGALISER LES CHANCES", "green", "empêcher")
l = Li("La Formule 1 compare"); KWt(A(l, "ligues"), E(l), "COMME LES LIGUES US", "blue")
l = Li("Mais un plafond de dépense"); KWl(l, "RIEN SUR LA RENTABILITÉ", "red", "rentabilité")
# ---- CH5 : comptes ----
l = Li("Alors regardons les comptes"); T["co_a"] = s(l, 0.0); KWl(l, "LES COMPTES DÉPOSÉS", "gold", "comptes")
l = Li("Le site RacingNews365"); STt(A(l, "RacingNews365"), E(l, 0.2), "RACINGNEWS365 · 2025 · £", "blue")
l = Li("Mercedes domine"); T["co_mer"] = A(l, "Mercedes"); KCt(A(l, "cent"), A(l, "bénéfice"), "CA : 633 M£", "white", 633, "CA : ", " M£", 0.6); KCt(A(l, "bénéfice"), E(l), "BÉNÉFICE : 133 M£", "green", 133, "BÉNÉFICE : ", " M£", 0.6); Nt(A(l, "Mercedes"), E(l), "MERCEDES", "green", "co_mer")
l = Li("À elle seule"); KWt(A(l, "cinq"), E(l), "5 × RED BULL + ALPINE + HAAS", "green")
l = Li("Red Bull affiche"); T["co_rb"] = A(l, "Red"); KCt(A(l, "neuf"), E(l), "RED BULL : + 9 M£", "green", 9, "RED BULL : + ", " M£", 0.5); Nt(A(l, "Red"), E(l), "RED BULL", "green", "co_rb")
l = Li("Alpine fait"); T["co_alp"] = A(l, "Alpine"); KCt(A(l, "huit"), A(l, "après"), "ALPINE : + 8 M£", "green", 8, "ALPINE : + ", " M£", 0.5); KWt(A(l, "quatorze"), E(l), "APRÈS − 14 M£", "red"); Nt(A(l, "Alpine"), E(l), "ALPINE", "green", "co_alp")
l = Li("Haas gagne"); T["co_haa"] = A(l, "Haas"); KWt(A(l, "sept"), E(l), "HAAS : + 7 M£", "green"); Nt(A(l, "Haas"), E(l), "HAAS", "green", "co_haa")
l = Li("En face, McLaren"); T["co_mcl"] = A(l, "McLaren"); KCt(A(l, "dix-sept"), E(l), "McLAREN : − 17 M£", "red", 17, "McLAREN : − ", " M£", 0.5); Nt(A(l, "McLaren"), E(l), "McLAREN", "red", "co_mcl")
l = Li("Pourtant, l'année précédente"); KWt(A(l, "cinquante"), E(l), "2024 : + 50 M£", "green")
l = Li("Son chiffre d'affaires, lui"); KWt(A(l, "onze"), E(l), "CA : ≈ + 11 %", "green"); STt(A(l, "sources"), E(l, 0.2), "DEUX SOURCES", "gold")
l = Li("L'article explique"); T["co_loan"] = A(l, "remboursement"); KCt(A(l, "cent"), E(l), "PRÊTS COVID : 179 M£", "gold", 179, "PRÊTS COVID : ", " M£", 0.7); Nt(A(l, "prêts"), E(l), "PRÊTS À REMBOURSER", "gold", "co_loan")
l = Li("Aston Martin a perdu"); T["co_end"] = s(l, -0.1); T["co_ast"] = A(l, "Aston"); T["co_wil"] = A(l, "Williams"); KWt(A(l, "Aston"), A(l, "Williams"), "ASTON : − 28 M£", "red"); KWt(A(l, "Williams"), E(l), "WILLIAMS : − 25 M£", "red"); Nt(A(l, "Aston"), E(l), "ASTON MARTIN", "red", "co_ast"); Nt(A(l, "Williams"), E(l), "WILLIAMS", "red", "co_wil")
l = Li("Ces deux pertes"); KWt(A(l, "faibles"), E(l), "PERTES PLUS FAIBLES", "green")
l = Li("Cadillac, qui prépare"); T["co_cad"] = A(l, "Cadillac"); KCt(A(l, "cent"), E(l), "CADILLAC : − 122 M£", "red", 122, "CADILLAC : − ", " M£", 0.6); Nt(A(l, "Cadillac"), E(l), "CADILLAC", "red", "co_cad")
l = Li("Résultat : quatre"); KWt(A(l, "quatre"), E(l), "4 GAGNENT · 4 PERDENT", "gold")
l = Li("Attention aux limites"); STt(A(l, "limites"), E(l, 0.2), "8 ÉCURIES SEULEMENT", "red")
l = Li("Ferrari, Audi et Racing Bulls"); KWt(A(l, "Ferrari"), E(l), "FERRARI · AUDI · RACING BULLS : ABSENTS", "red")
l = Li("Et le chiffre d'affaires est ici"); KWl(l, "CA = PART F1 + COMMERCIAL", "gold", "défini")
# ---- CH6 : valeur ----
l = Li("Mais alors, pourquoi"); T["va_a"] = s(l, 0.0); KWl(l, "POURQUOI TANT DE VALEUR ?", "gold", "valent-elles")
l = Li("Chaque année, Forbes"); STt(A(l, "Forbes"), E(l, 0.2), "FORBES · ESTIMATIONS", "gold")
l = Li("Pour deux mille vingt-six"); T["va_fer"] = A(l, "Ferrari"); T["va_mer"] = A(l, "Mercedes"); KWt(A(l, "Ferrari"), A(l, "Mercedes"), "FERRARI : 9,5 MD$", "red"); KWt(A(l, "Mercedes"), E(l), "MERCEDES : 9,2 MD$", "white"); Nt(A(l, "Ferrari"), A(l, "Mercedes"), "FERRARI", "red", "va_fer"); Nt(A(l, "Mercedes"), E(l), "MERCEDES", "white", "va_mer")
l = Li("McLaren sept milliards"); T["va_mcl"] = A(l, "McLaren"); T["va_red"] = A(l, "Red"); KWt(A(l, "McLaren"), A(l, "Red"), "McLAREN : 7,6 MD$", "gold"); KWt(A(l, "Red"), E(l), "RED BULL : 6,6 MD$", "blue"); Nt(A(l, "McLaren"), A(l, "Red"), "McLAREN", "gold", "va_mcl"); Nt(A(l, "Red"), E(l), "RED BULL", "blue", "va_red")
l = Li("Tout en bas, Haas"); T["va_haas"] = A(l, "Haas"); KWt(A(l, "Haas"), E(l), "HAAS : 2,8 MD$", "white"); Nt(A(l, "Haas"), E(l), "HAAS", "white", "va_haas")
l = Li("En moyenne, la valeur"); T["va_avg"] = A(l, "bondi"); T["va_up"] = A(l, "bondi"); KCt(A(l, "quarante-sept"), E(l), "VALEUR MOYENNE : + 47 %", "green", 47, "VALEUR MOYENNE : + ", " %", 0.6); Nt(A(l, "bondi"), E(l), "3,6 → 5,2 MD$", "green", "va_avg")
l = Li("Haas a presque doublé"); KWt(A(l, "quatre-vingt-sept"), E(l), "HAAS : + 87 %", "green")
l = Li("McLaren gagne"); KWt(A(l, "soixante-treize"), E(l), "McLAREN : + 73 %", "green")
l = Li("Mercedes et McLaren devraient"); KWt(A(l, "milliard"), E(l), "> 1 MD$ DE CA EN 2026", "gold"); STt(A(l, "Forbes"), E(l, 0.2), "PRÉVISION FORBES", "gold")
l = Li("Forbes estime aussi"); KCt(A(l, "cinq"), E(l), "CA MOYEN : 530 M$", "gold", 530, "CA MOYEN : ", " M$", 0.6)
l = Li("Une écurie vaut donc"); T["va_b"] = s(l, 0.0); T["va_mult"] = A(l, "dix"); KWt(A(l, "dix"), E(l), "≈ 10 × LE CHIFFRE D'AFFAIRES", "gold"); KWt(A(l, "deux"), E(l), "2 × EN 2019", "white")
l = Li("Ce sont des estimations"); T["va_est"] = A(l, "estimations"); STt(A(l, "estimations"), E(l, 0.2), "PAS DES PRIX DE VENTE", "red")
l = Li("D'ailleurs, deux sources"); T["va_div"] = A(l, "divergent"); KWt(A(l, "divergent"), A(l, "milliard"), "FORBES ≠ SPORTICO", "red"); KCt(A(l, "milliard"), E(l), "ÉCART : 1,3 MD$", "gold", 1.3, "ÉCART : ", " MD$", 0.6, 1); Nt(A(l, "Ferrari"), E(l), "FERRARI", "red", "va_div")
l = Li("Autre repère"); KWt(A(l, "Mark"), E(l), "CADILLAC : ≥ 3 MD$ (SPORTICO)", "gold")
l = Li("Voilà le paradoxe"); T["va_c"] = s(l, 0.0); KWl(l, "LE PARADOXE", "red", "paradoxe")
l = Li("Une écurie peut perdre"); KWt(A(l, "perdre"), E(l), "PERD DE L'ARGENT, VAUT PLUS", "gold")
l = Li("Pourquoi ? Parce que"); T["va_slot"] = A(l, "place"); KWt(A(l, "place"), E(l), "ON ACHÈTE UNE PLACE", "gold")
l = Li("Il y a seulement onze"); KWt(A(l, "onze"), E(l), "11 PLACES SUR LA GRILLE", "gold"); Nt(A(l, "onze"), E(l), "11 PLACES", "gold", "va_slot")
l = Li("Les revenus de la Formule 1"); KWl(l, "LES REVENUS PROGRESSENT", "green", "progressent")
l = Li("Et un investisseur"); KWl(l, "ON PARIE SUR L'AVENIR", "gold", "parie")
# ---- CH7 : gagnants ----
l = Li("Alors, qui gagne vraiment"); T["ga_a"] = s(l, 0.0); KWl(l, "QUI GAGNE VRAIMENT ?", "gold", "gagne")
l = Li("D'abord, celui qui organise"); T["ga_org"] = A(l, "organise"); KWt(A(l, "six"), E(l), "ORGANISATEUR : + 600 M$", "green"); Nt(A(l, "organise"), E(l), "L'ORGANISATEUR", "green", "ga_org")
l = Li("Ensuite, quelques écuries"); T["ga_mer"] = A(l, "Mercedes"); KWt(A(l, "Mercedes"), E(l), "QUELQUES ÉCURIES", "gold"); Nt(A(l, "Mercedes"), E(l), "MERCEDES", "white", "ga_mer")
l = Li("Enfin, les propriétaires"); T["ga_own"] = A(l, "propriétaires"); KWt(A(l, "papier"), E(l), "GAIN SUR LE PAPIER", "gold"); Nt(A(l, "propriétaires"), E(l), "PROPRIÉTAIRES", "gold", "ga_own")
l = Li("Mais attention : cette valeur"); KWt(A(l, "vend"), E(l), "RÉALISÉ SEULEMENT À LA VENTE", "red")
l = Li("Les petites équipes"); T["ga_small"] = A(l, "petites"); KWt(A(l, "Williams"), E(l), "WILLIAMS PERD · HAAS : À PEINE", "red"); Nt(A(l, "Williams"), E(l), "WILLIAMS", "red", "ga_wil"); Nt(A(l, "Haas"), E(l), "HAAS", "white", "ga_haa")
l = Li("Et personne ne publie"); T["ga_q"] = A(l, "marges"); STt(A(l, "personne"), E(l, 0.2), "AUCUNE MARGE PUBLIÉE", "red"); Nt(A(l, "marges"), E(l), "MARGES : INCONNUES", "red", "ga_q")
l = Li("Ce que l'on sait"); KWl(l, "UN SYSTÈME TRÈS INÉGAL", "gold", "inégal")
l = Li("Ce que l'on ne sait pas"); KWl(l, "CONCORDE · COMPTES INCOMPLETS", "red", "Concorde")
# ---- CH8 : réflexes ----
l = Li("Alors, que retenir"); T["rf_on"] = s(l, 0.0); KWl(l, "QUATRE RÉFLEXES", "green", "retenir")
l = Li("Un : une valorisation"); T["rf1"] = A(l, "Un"); KWt(A(l, "valorisation"), E(l), "1 · VALEUR ≠ BÉNÉFICE", "gold"); Nt(A(l, "valorisation"), E(l), "VALEUR vs BÉNÉFICE", "blue", "rf_1")
l = Li("Une entreprise qui perd"); KWl(l, "ON PARIE SUR L'AVENIR", "gold", "avenir")
l = Li("Deux : regardez"); T["rf2"] = A(l, "Deux"); KWt(A(l, "règles"), E(l), "2 · QUI FIXE LES RÈGLES", "gold"); Nt(A(l, "règles"), E(l), "LES RÈGLES", "blue", "rf_2")
l = Li("Ici, c'est la Formule 1"); KWl(l, "ELLE RÉPARTIT ET LIMITE", "gold", "répartit")
l = Li("Trois : méfiez-vous"); T["rf3"] = A(l, "Trois"); KWt(A(l, "méfiez"), E(l), "3 · CHIFFRES SANS SOURCE", "gold"); Nt(A(l, "sans"), E(l), "ESTIMATION ?", "red", "rf_3")
l = Li("Dans ce sujet"); KWl(l, "BEAUCOUP D'ESTIMATIONS", "gold", "estimations")
l = Li("Quatre : comparez"); T["rf4"] = A(l, "Quatre"); KWt(A(l, "comparez"), E(l), "4 · COMPAREZ LES CHIFFRES", "gold"); Nt(A(l, "comparez"), E(l), "COMPARER", "blue", "rf_4")
l = Li("Un plafond de deux cent quinze"); KWt(A(l, "quinze"), E(l), "215 M$ : PAS TOUT", "gold")
l = Li("En résumé"); T["sum_on"] = A(l, "résumé"); KWt(A(l, "rare"), E(l), "UNE PLACE RARE", "gold") if False else KWt(A(l, "résumé"), E(l), "EN RÉSUMÉ", "gold"); Nt(A(l, "résumé"), E(l), "BILAN", "gold", "ct_coin")
# ---- CH9 : cta ----
l = Li("Et vous, une écurie"); T["bubble_on"] = A(l, "vous"); KWt(A(l, "bonne"), E(l), "BONNE AFFAIRE OU BULLE ?", "gold"); Nt(A(l, "vous"), E(l), "COMMENTAIRE", "white", "bubble")
l = Li("Dites-le-moi"); KWt(s(l, 0.0), E(l), "EN COMMENTAIRE", "gold")
l = Li("Abonnez-vous"); T["button_on"] = A(l, "Abonnez"); T["press"] = A(l, "Abonnez", 0, 0.6); T["brand"] = A(l, "Decrypt"); Nt(A(l, "Abonnez"), E(l), "S'ABONNER", "red", "button")
B["cam"] = []; t = 0.0
while t <= DUR + 1e-6:
    p, l = cam(t); B["cam"].append([round(t, 3)] + [round(x, 3) for x in p + l]); t += 1 / 30
B["fov"] = 40
open("video/assets/beats.js", "w").write("window.BEATS=" + json.dumps(B, ensure_ascii=False) + ";")
json.dump(B, open("video/assets/beats.json", "w"), ensure_ascii=False)
print("dur", DUR, "cam keys", len(B["cam"]), "notes", len(B["notes"]), "kws", len(B["kws"]), "stamps", len(B["stamps"]))
