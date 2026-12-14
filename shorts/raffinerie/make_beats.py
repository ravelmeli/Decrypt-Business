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
ORDER = ["hook", "crack", "ormuz", "deficit", "gazole", "brent", "hausse", "attention", "retenez", "cta"]
FIRST = {"hook": 0, "crack": 1, "ormuz": 3, "deficit": 5, "gazole": 6, "brent": 8, "hausse": 9, "attention": 10, "retenez": 11, "cta": 12}
LAST = {"hook": 0, "crack": 2, "ormuz": 4, "deficit": 5, "gazole": 7, "brent": 8, "hausse": 9, "attention": 10, "retenez": 11, "cta": 13}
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
T["whoosh"] = s(3) - 0.55
# 0 hook
T["ho_on"] = s(0, 0.1); T["ho_a"] = w(0, "écart")
kw(w(0, "raffinerie"), w(0, "revenu"), "NE GAGNE PAS D'ABORD SUR LE PÉTROLE", "white"); kw(w(0, "revenu"), w(0, "écart"), "SON REVENU DÉPEND", "gold"); kw(w(0, "écart"), e(0, 0.4), "DE L'ÉCART", "gold")
note(T["ho_a"], e(0, 0.2), "L'ÉCART", "gold", "ho_a", 0, -60)
# 1 crack
T["cr_b"] = s(1, 0.2); T["cr_p"] = w(1, "différence"); T["cr_g"] = w(1, "gazole")
kw(w(1, "appelle"), w(1, "différence"), "LE CRACK SPREAD", "gold"); kw(w(1, "différence"), e(1, 0.4), "PRODUIT RAFFINÉ MOINS BRUT", "white")
note(T["cr_g"], e(1, 0.2), "CRACK SPREAD", "gold", "cr_g", 0, -60)
# 2 coûts / tensions
kw(w(2, "selon"), w(2, "reflète"), "SELON LA BANQUE DE FRANCE", "white"); kw(w(2, "coût"), w(2, "aussi"), "COÛT DE TRANSFORMATION", "gold"); kw(w(2, "tensions"), e(2, 0.4), "TENSIONS OFFRE ET DEMANDE", "red")
# 3 ormuz
T["or_a"] = w(3, "fermeture"); T["or_on"] = s(3, 0.1)
kw(w(3, "tensions"), w(3, "fermeture"), "LES TENSIONS ONT EXPLOSÉ", "red"); kw(w(3, "fermeture"), w(3, "conflit"), "DÉTROIT D'ORMUZ FERMÉ", "gold"); kw(w(3, "conflit"), w(3, "réduit"), "CONFLIT ÉTATS-UNIS–IRAN", "white"); kw(w(3, "réduit"), e(3, 0.4), "MOINS D'EXPORTATIONS", "red")
note(T["or_a"], e(3, 0.2), "ORMUZ", "red", "or_a", 0, -60)
# 4 russes
T["or_c"] = w(4, "attaques")
kw(w(4, "attaques"), w(4, "limité"), "ATTAQUES SUR LES INFRASTRUCTURES RUSSES", "red"); kw(w(4, "limité"), e(4, 0.4), "MOINS DE PRODUITS RAFFINÉS", "gold")
note(T["or_c"] + 0.4, e(4, 0.2), "RAFFINERIES", "red", "or_c", 0, -60)
# 5 deficit
T["de_a"] = s(5, 0.2); T["de_b"] = w(5, "soit")
kw(w(5, "mars"), w(5, "environ", 0), "DE MARS À AOÛT", "white"); kw(w(5, "environ", 0), w(5, "barils"), "-4,4 M DE BARILS/JOUR", "red", cnt=dict(t0=w(5, "quatre", 0), d=1.2, to=4.4, dec=1, pre="-", suf=" M DE BARILS/JOUR")); kw(w(5, "barils"), w(5, "soit"), "PAR RAPPORT À 2025", "white"); kw(w(5, "soit"), e(5, 0.4), "≈ 4 % DE LA CONSOMMATION", "gold", cnt=dict(t0=w(5, "quatre", 2), d=0.8, to=4, dec=0, pre="≈ ", suf=" % DE LA CONSOMMATION"))
note(T["de_b"], e(5, 0.2), "4 %", "red", "de_b", 0, -60)
# 6 gazole
T["ga_a"] = s(6, 0.3); T["ga_n"] = w(6, "cinquante"); T["ga_b"] = w(6, "soixante")
kw(w(6, "europe"), w(6, "cinquante"), "GAZOLE : EUROPE DU NORD-OUEST", "white"); kw(w(6, "cinquante"), w(6, "puis"), "≈ 50 $ LE BARIL", "gold", cnt=dict(t0=w(6, "cinquante"), d=0.9, to=50, dec=0, pre="≈ ", suf=" $ LE BARIL")); kw(w(6, "puis"), e(6, 0.4), "PUIS PLUS DE 70 $ EN JUILLET", "red")
note(T["ga_n"], e(6, 0.2), "AVRIL-JUIN", "gold", "ga_a", 0, -60); note(T["ga_b"], e(6, 0.2), "JUILLET", "red", "ga_b", 0, -60)
# 7 essence
T["es_a"] = w(7, "quarante")
kw(w(7, "essence"), w(7, "atteint"), "ESSENCE : NÉGATIF EN AVRIL", "white"); kw(w(7, "atteint"), e(7, 0.4), "40 $ EN JUILLET", "blue", cnt=dict(t0=w(7, "quarante"), d=0.8, to=40, dec=0, pre="", suf=" $ EN JUILLET"))
note(T["es_a"], e(7, 0.2), "ESSENCE", "blue", "es_a", 0, -60)
# 8 brent
T["br_a"] = w(8, "cinquante"); T["br_b"] = w(8, "vingtcinq")
kw(w(8, "entre"), w(8, "cinquante"), "FIN AVRIL À FIN JUIN", "white"); kw(w(8, "cinquante"), w(8, "contre"), "BRENT : -51 $ LE BARIL", "blue", cnt=dict(t0=w(8, "cinquante"), d=0.9, to=51, dec=0, pre="BRENT : -", suf=" $ LE BARIL")); kw(w(8, "contre"), e(8, 0.4), "ESSENCE : -25 $ SEULEMENT", "red", cnt=dict(t0=w(8, "vingtcinq"), d=0.8, to=25, dec=0, pre="ESSENCE : -", suf=" $ SEULEMENT"))
note(T["br_a"], e(8, 0.2), "BRENT", "blue", "br_a", 0, -60); note(T["br_b"], e(8, 0.2), "ESSENCE", "red", "br_b", 0, -60)
# 9 hausse
T["ha_a"] = w(9, "vingtsix"); T["ha_b"] = w(9, "quinze")
kw(w(9, "france"), w(9, "vingtsix"), "EN FRANCE : PRODUITS PÉTROLIERS", "white"); kw(w(9, "vingtsix"), w(9, "entre"), "+26 %", "red", cnt=dict(t0=w(9, "vingtsix"), d=0.9, to=26, dec=0, pre="+", suf=" %")); kw(w(9, "entre"), w(9, "quinze"), "FÉVRIER À AOÛT", "white"); kw(w(9, "quinze"), w(9, "soit"), "15 POINTS : CRACK SPREAD", "gold", cnt=dict(t0=w(9, "quinze"), d=0.9, to=15, dec=0, pre="", suf=" POINTS : CRACK SPREAD")); kw(w(9, "soit"), e(9, 0.4), "≈ 60 % DE LA HAUSSE", "gold")
note(T["ha_b"], e(9, 0.2), "CRACK SPREAD", "gold", "ha_b", 0, -60)
# 10 attention
T["at_a"] = s(10, 0.1); T["at_b"] = w(10, "aucune")
kw(w(10, "attention"), w(10, "bénéfice"), "ATTENTION", "red"); kw(w(10, "bénéfice"), w(10, "aucune"), "UN ÉCART N'EST PAS UN PROFIT", "white"); kw(w(10, "aucune"), e(10, 0.4), "AUCUNE DONNÉE SUR LES PROFITS", "gold")
# 11 retenez
T["rt_a"] = w(11, "pompe"); T["rt_b"] = w(11, "transformer")
kw(w(11, "retenez"), w(11, "dépend"), "LE PRIX À LA POMPE", "white"); kw(w(11, "dépend"), w(11, "transformer"), "DÉPEND DE LA CAPACITÉ", "gold"); kw(w(11, "transformer"), w(11, "pas"), "À TRANSFORMER LE BRUT", "green"); kw(w(11, "pas"), e(11, 0.4), "PAS SEULEMENT DU BARIL", "red")
note(T["rt_a"], e(11, 0.2), "POMPE", "gold", "rt_a", 0, -60); note(T["rt_b"], e(11, 0.2), "RAFFINAGE", "blue", "rt_b", 0, -60)
# cta
T["bubble_on"] = s(12, 0.2); T["button_on"] = w(13, "abonnez"); T["press"] = w(13, "decrypt")
note(w(12, "pompe"), e(12, 0.1), "ET VOUS ?", "gold", "bubble", 0, -70); kw(w(12, "dites"), e(12, 0.5), "COMMENTEZ", "gold")
kw(T["button_on"], e(13, 0.4), "ABONNEZ-VOUS", "red")
T["brand"] = e(13, -0.9)
B["cam"] = []; t = 0.0
while t <= DUR + 1e-6:
    p, l = cam(t); B["cam"].append([round(t, 3)] + [round(x, 3) for x in p + l]); t += 1 / 30
B["fov"] = 42
open("video/assets/beats.js", "w").write("window.BEATS=" + json.dumps(B, ensure_ascii=False) + ";")
json.dump(B, open("video/assets/beats.json", "w"), ensure_ascii=False)
print("dur", DUR, "cam keys", len(B["cam"]), "notes", len(B["notes"]), "kws", len(B["kws"]), "whoosh", T["whoosh"])
