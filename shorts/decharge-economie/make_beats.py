"""v3 beat sheet. ONE continuous camera journey (no cuts, no flashes). Every overlay is anchored on the exact spoken word (offset 0)."""
import json, math, re
D = "voice/"
lines = json.load(open(D + "lines.json")); WD = json.load(open(D + "words.json"))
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
ORDER = ["hook", "taxe", "indexee", "cout", "incin", "biogaz", "duree", "energie", "tarif", "piege", "suivi", "retenez", "cta"]
FIRST = {"hook": 0, "taxe": 1, "indexee": 2, "cout": 3, "incin": 4, "biogaz": 5, "duree": 6, "energie": 7, "tarif": 8, "piege": 9, "suivi": 10, "retenez": 11, "cta": 12}
LAST = {"hook": 0, "taxe": 1, "indexee": 2, "cout": 3, "incin": 4, "biogaz": 5, "duree": 6, "energie": 7, "tarif": 8, "piege": 9, "suivi": 10, "retenez": 11, "cta": 13}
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

# ---- heroes (one per place) ----
for n in ORDER: hero(n, 0.0 if n == "hook" else s(FIRST[n]), e(LAST[n], 0.1) if n != "cta" else DUR - LOOP + 0.4)
hero("hook", DUR - LOOP - 0.6, DUR + 3)
_o = (0.5, -0.4, 25, 20, 9, 9, 3.6)
ORB = {n: _o for n in ORDER}
ORB["cta"] = (0.3, -0.3, 22, 16, 7, 7, 5.5)
START = {n: (0.0 if n == "hook" else s(FIRST[n])) for n in ORDER}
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
    a0, a1, r0, r1, h0, h1, ty = ORB[name]; u = min(1, max(0, (t - START[name]) / max(0.01, END[name] - START[name])))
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
T["whoosh"] = s(5) - 0.55
# 0 hook
T["ho_on"] = s(0, 0.1); T["ho_a"] = w(0, "gaz")
kw(w(0, "décharge"), w(0, "recevoir"), "UNE DÉCHARGE EST PAYÉE", "gold"); kw(w(0, "recevoir"), w(0, "revendre"), "POUR RECEVOIR VOS DÉCHETS", "white"); kw(w(0, "revendre"), e(0, 0.4), "PUIS REVEND LE GAZ", "green")
note(T["ho_a"], e(0, 0.2), "LE GAZ", "green", "ho_a", 0, -60)
# 1 taxe
T["tx_a"] = w(1, "taxée"); T["tx_b"] = w(1, "soixante")
kw(w(1, "mais"), w(1, "taxée"), "CHAQUE TONNE EST", "white"); kw(w(1, "taxée"), w(1, "soixante"), "TAXÉE", "red"); kw(w(1, "soixante"), w(1, "tonne", 1), "65 € PAR TONNE", "red", cnt=dict(t0=w(1, "soixante"), d=1.0, to=65, dec=0, pre="", suf=" € PAR TONNE")); kw(w(1, "tonne", 1), e(1, 0.4), "EN 2025", "gold")
note(T["tx_b"], e(1, 0.2), "65 €/T", "red", "tx_a", 0, -60)
# 2 indexee
T["ix_a"] = w(2, "indexée"); T["ix_b"] = w(2, "inflation")
kw(w(2, "taxe"), w(2, "inflation"), "TAXE INDEXÉE", "gold"); kw(w(2, "inflation"), w(2, "premier"), "SUR L'INFLATION", "red"); kw(w(2, "premier"), e(2, 0.4), "DEPUIS LE 1ER JANVIER 2026", "white")
# 3 cout
T["co_a"] = w(3, "cent")
kw(w(3, "côté"), w(3, "cent"), "COÛT MOYEN (ADEME)", "white"); kw(w(3, "cent"), w(3, "d'après"), "122 € PAR TONNE", "red", cnt=dict(t0=w(3, "cent"), d=1.2, to=122, dec=0, pre="", suf=" € PAR TONNE")); kw(w(3, "d'après"), e(3, 0.4), "VIA WAGA ENERGY (2025)", "gold")
note(T["co_a"], e(3, 0.2), "ENFOUISSEMENT", "red", "co_a", 0, -60)
# 4 incin
T["in_p"] = s(4, 0.1); T["in_b"] = w(4, "cent")
kw(w(4, "comparaison"), w(4, "cent"), "L'INCINÉRATION", "blue"); kw(w(4, "cent"), e(4, 0.4), "106 € PAR TONNE", "blue", cnt=dict(t0=w(4, "cent"), d=1.0, to=106, dec=0, pre="", suf=" € PAR TONNE"))
note(T["in_b"], e(4, 0.2), "INCINÉRATION", "blue", "in_b", 0, -60)
# 5 biogaz
T["bg_a"] = w(5, "matière"); T["bg_b"] = w(5, "biogaz")
kw(w(5, "alors"), w(5, "dans"), "OÙ EST LE REVENU ?", "gold"); kw(w(5, "dans"), w(5, "décompose"), "DANS LES DÉCHETS ENFOUIS", "white"); kw(w(5, "décompose"), w(5, "biogaz"), "LA MATIÈRE SE DÉCOMPOSE", "red"); kw(w(5, "biogaz"), e(5, 0.4), "BIOGAZ : RICHE EN MÉTHANE", "green")
note(T["bg_b"], e(5, 0.2), "BIOGAZ", "green", "bg_a", 0, -60)
# 6 duree
T["du_a"] = w(6, "démarre"); T["du_b"] = w(6, "diminue")
kw(w(6, "démarre"), w(6, "après"), "DÉMARRE : 6 À 12 MOIS", "gold"); kw(w(6, "après"), w(6, "diminue"), "APRÈS L'ENFOUISSEMENT", "white"); kw(w(6, "diminue"), w(6, "selon"), "PUIS BAISSE SUR 30 À 50 ANS", "green"); kw(w(6, "selon"), e(6, 0.4), "SOURCE ACADÉMIQUE", "white")
note(T["du_a"], e(6, 0.2), "6 À 12 MOIS", "gold", "du_a", 0, -60); note(T["du_b"], e(6, 0.2), "30 À 50 ANS", "green", "du_b", 0, -60)
# 7 energie
T["en_a"] = w(7, "capté"); T["en_b"] = w(7, "second")
kw(w(7, "capté"), w(7, "énergie"), "LE GAZ CAPTÉ", "green"); kw(w(7, "énergie"), w(7, "second"), "PRODUIT DE L'ÉNERGIE", "gold"); kw(w(7, "second"), e(7, 0.4), "UN SECOND REVENU", "gold")
note(T["en_b"], e(7, 0.2), "REVENU", "gold", "en_b", 0, -60)
# 8 tarif
T["ta_a"] = w(8, "tarif"); T["ta_b"] = w(8, "valorisé")
kw(w(8, "depuis"), w(8, "tarif"), "DEPUIS 2025", "white"); kw(w(8, "tarif"), w(8, "même"), "LE TARIF DE LA TAXE", "gold"); kw(w(8, "même"), e(8, 0.4), "LE MÊME, GAZ VALORISÉ OU NON", "green")
note(T["ta_b"], e(8, 0.2), "VALORISÉ", "green", "ta_a", 0, -60); note(T["ta_b"] + 0.5, e(8, 0.2), "NON VALORISÉ", "white", "ta_b", 0, -60)
# 9 piege
T["pg_a"] = s(9, 0.1); T["pg_b"] = w(9, "disparaît")
kw(w(9, "reste"), w(9, "quand"), "LE PIÈGE", "red"); kw(w(9, "quand"), w(9, "disparaît"), "QUAND ELLE FERME", "white"); kw(w(9, "disparaît"), e(9, 0.4), "LE SITE RESTE", "gold")
# 10 suivi
T["su_d"] = w(10, "surveiller"); T["su_a"] = s(10, 0.1)
kw(w(10, "surveiller"), w(10, "arrêté"), "PENDANT DES DÉCENNIES", "red"); kw(w(10, "arrêté"), w(10, "vingt"), "ARRÊTÉ DE 2016 : SUIVI APRÈS FERMETURE", "white"); kw(w(10, "vingt"), e(10, 0.4), "20 ANS OU PLUS", "gold", cnt=dict(t0=w(10, "vingt"), d=1.0, to=20, dec=0, pre="", suf=" ANS OU PLUS"))
# 11 retenez
T["rt_a"] = w(11, "encaisse"); T["rt_b"] = w(11, "facture")
kw(w(11, "retenez"), w(11, "encaisse"), "UNE DÉCHARGE", "white"); kw(w(11, "encaisse"), w(11, "mais"), "ENCAISSE AUJOURD'HUI", "green"); kw(w(11, "mais"), e(11, 0.4), "GARDE LA FACTURE DE DEMAIN", "red")
note(T["rt_a"], e(11, 0.2), "AUJOURD'HUI", "green", "rt_a", 0, -60); note(T["rt_b"], e(11, 0.2), "DEMAIN", "red", "rt_b", 0, -60)
# cta
T["bubble_on"] = s(12, 0.2); T["button_on"] = w(13, "abonnez"); T["press"] = w(13, "decrypt")
note(w(12, "payer"), e(12, 0.1), "ET VOUS ?", "gold", "bubble", 0, -70); kw(w(12, "dites"), e(12, 0.5), "COMMENTEZ", "gold")
kw(T["button_on"], e(13, 0.4), "ABONNEZ-VOUS", "red")
T["brand"] = e(13, -0.9)
B["cam"] = []; t = 0.0
while t <= DUR + 1e-6:
    p, l = cam(t); B["cam"].append([round(t, 3)] + [round(x, 3) for x in p + l]); t += 1 / 30
B["fov"] = 42
open("video/assets/beats.js", "w").write("window.BEATS=" + json.dumps(B, ensure_ascii=False) + ";")
json.dump(B, open("video/assets/beats.json", "w"), ensure_ascii=False)
print("dur", DUR, "cam keys", len(B["cam"]), "notes", len(B["notes"]), "kws", len(B["kws"]), "whoosh", T["whoosh"])
