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
ORDER = ["vitrine", "cotation", "ecart", "source", "frais", "revente", "us", "fourchettes", "amf", "baisses", "retenez", "cta"]
FIRST = {"vitrine": 0, "cotation": 1, "ecart": 2, "source": 3, "frais": 4, "revente": 5, "us": 6, "fourchettes": 7, "amf": 8, "baisses": 9, "retenez": 10, "cta": 11}
LAST = {"vitrine": 0, "cotation": 1, "ecart": 2, "source": 3, "frais": 4, "revente": 5, "us": 6, "fourchettes": 7, "amf": 8, "baisses": 9, "retenez": 10, "cta": 12}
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
for n in ORDER: hero(n, 0.0 if n == "vitrine" else s(FIRST[n]), e(LAST[n], 0.1) if n != "cta" else DUR - LOOP + 0.4)
hero("vitrine", DUR - LOOP - 0.6, DUR + 3)
_o = (0.5, -0.4, 25, 20, 9, 9, 3.6)
ORB = {n: _o for n in ORDER}
ORB["cta"] = (0.3, -0.3, 22, 16, 7, 7, 5.5)
START = {n: (0.0 if n == "vitrine" else s(FIRST[n])) for n in ORDER}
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
T["whoosh"] = s(4) - 0.55
# 0 vitrine
T["vi_on"] = s(0, 0.1); T["vi_q"] = w(0, "combien")
kw(w(0, "diamant"), w(0, "bijouterie"), "UN DIAMANT", "gold"); kw(w(0, "bijouterie"), w(0, "revendu"), "ACHETÉ EN BIJOUTERIE", "white"); kw(w(0, "revendu"), w(0, "combien"), "REVENDU LE JOUR MÊME", "red"); kw(w(0, "combien"), e(0, 0.4), "COMBIEN RÉCUPÈRE-T-ON ?", "gold")
note(w(0, "bijouterie"), e(0, 0.2), "BIJOUTERIE", "white", "vi_g", 0, -60)
# 1 cotation
T["co_on"] = s(1, 0.1); T["co_q"] = w(1, "aucun")
kw(w(1, "aucun"), w(1, "selon"), "AUCUN PRIX OFFICIEL", "red"); stamp(w(1, "boursorama"), w(1, "bénéficie"), "BOURSORAMA", "blue", 540, 1180); kw(w(1, "cotation"), e(1, 0.4), "AUCUNE COTATION", "white")
note(T["co_q"], e(1, 0.2), "PAS DE PRIX AFFICHÉ", "gold", "co_q", 0, -60)
# 2 ecart
T["ec_a"] = w(2, "achat"); T["ec_r"] = w(2, "revente"); T["ec_g"] = w(2, "trente")
kw(w(2, "article"), w(2, "écart"), "ARTICLE DE MAI 2026", "white"); kw(w(2, "écart"), w(2, "trente"), "L'ÉCART ACHAT / REVENTE", "gold"); kw(w(2, "trente"), e(2, 0.4), "30 À 50 %", "red")
note(T["ec_a"], e(2, 0.2), "PRIX D'ACHAT", "gold", "ec_a", 0, -60); note(T["ec_g"], e(2, 0.2), "ÉCART", "red", "ec_r", 0, -60)
# 3 source
T["so_d"] = s(3, 0.1); T["so_q"] = w(3, "aucune")
kw(w(3, "chiffre"), w(3, "aucune"), "CE CHIFFRE", "white"); kw(w(3, "aucune"), w(3, "ordre"), "AUCUNE SOURCE PRÉCISE", "red"); kw(w(3, "ordre"), e(3, 0.4), "ORDRE DE GRANDEUR", "gold")
note(T["so_q"], e(3, 0.2), "SANS SOURCE", "red", "so_q", 0, -60)
# 4 frais
T["fr_on"] = s(4, 0.1); T["fr_1"] = w(4, "marge"); T["fr_2"] = w(4, "certification"); T["fr_3"] = w(4, "assurance"); T["fr_4"] = w(4, "garde"); T["fr_5"] = w(4, "commission")
kw(w(4, "pourquoi"), w(4, "marge"), "POURQUOI CET ÉCART ?", "white"); kw(w(4, "marge"), w(4, "certification"), "MARGE DU VENDEUR", "red"); kw(w(4, "certification"), w(4, "assurance"), "CERTIFICATION", "gold"); kw(w(4, "assurance"), w(4, "garde"), "ASSURANCE", "white"); kw(w(4, "garde"), w(4, "commission"), "GARDE", "gold"); kw(w(4, "commission"), e(4, 0.4), "COMMISSION", "red")
note(T["fr_1"], e(4, 0.2), "MARGE", "red", "fr_1", 150, -30); note(T["fr_2"], e(4, 0.2), "CERTIFICAT", "gold", "fr_2", -150, -30); note(T["fr_3"], e(4, 0.2), "ASSURANCE", "white", "fr_3", 150, -30); note(T["fr_4"], e(4, 0.2), "GARDE", "gold", "fr_4", -150, -30); note(T["fr_5"], e(4, 0.2), "COMMISSION", "red", "fr_5", 150, -30)
# 5 revente
T["rv_on"] = s(5, 0.05); T["rv_x"] = w(5, "retrouve")
kw(w(5, "revente"), w(5, "retrouve"), "À LA REVENTE", "white"); kw(w(5, "retrouve"), w(5, "rien"), "ON NE RETROUVE", "red"); kw(w(5, "rien"), e(5, 0.4), "RIEN DE TOUT CELA", "red")
note(T["rv_x"], e(5, 0.2), "FRAIS NON RÉCUPÉRÉS", "red", "rv_g", 0, -60)
# 6 us
T["us_a"] = s(6, 0.1); T["us_r"] = w(6, "vingtcinq")
stamp(w(6, "américain"), w(6, "vendeurs"), "SITE AMÉRICAIN", "gold", 540, 1180)
kw(w(6, "naturels"), w(6, "vingtcinq"), "DIAMANTS NATURELS", "white"); kw(w(6, "vingtcinq"), w(6, "leur"), "25 À 50 %", "gold"); kw(w(6, "détail"), e(6, 0.4), "DU PRIX DE DÉTAIL", "white")
note(T["us_a"], e(6, 0.2), "PRIX DE DÉTAIL", "gold", "us_a", 0, -60); note(T["us_r"], e(6, 0.2), "25 À 50 %", "gold", "us_r", 0, -60)
# 7 fourchettes
T["fo_a"] = w(7, "deux"); T["fo_b"] = w(7, "fourchettes"); T["fo_q"] = w(7, "étude")
kw(w(7, "deux"), w(7, "identiques"), "DEUX FOURCHETTES", "white"); kw(w(7, "identiques"), w(7, "aucune"), "PAS IDENTIQUES", "red"); kw(w(7, "aucune"), e(7, 0.4), "AUCUNE ÉTUDE INDÉPENDANTE", "red")
note(T["fo_a"], e(7, 0.2), "BOURSORAMA", "white", "fo_a", 0, -60); note(T["fo_b"], e(7, 0.2), "SITE AMÉRICAIN", "gold", "fo_b", 0, -60)
# 8 amf
T["am_d"] = s(8, 0.1); T["am_q"] = w(8, "comment")
stamp(w(8, "autorité"), w(8, "conseille"), "AMF", "blue", 540, 1180)
kw(w(8, "autorité"), w(8, "comment"), "L'AMF CONSEILLE", "gold"); kw(w(8, "comment"), w(8, "renseigner"), "LA VALEUR : COMMENT ?", "white"); kw(w(8, "renseigner"), w(8, "conditions"), "SE RENSEIGNER", "white"); kw(w(8, "conditions"), e(8, 0.4), "CONDITIONS DE REVENTE", "gold")
note(T["am_q"], e(8, 0.2), "VALEUR ?", "gold", "am_q", 0, -60)
# 9 baisses
T["ba_a"] = w(9, "baisses")
kw(w(9, "elle"), w(9, "baisses"), "ELLE RAPPELLE", "white"); kw(w(9, "baisses"), w(9, "connaîtra"), "DES BAISSES", "red"); kw(w(9, "connaîtra"), e(9, 0.4), "ET ENCORE", "red")
note(T["ba_a"], e(9, 0.2), "BAISSES", "red", "ba_a", 0, -60)
# 10 retenez
T["rt_a"] = w(10, "vend"); T["rt_b"] = w(10, "rachète")
kw(w(10, "cher", 0), w(10, "mais"), "CHER EN VITRINE", "gold"); kw(w(10, "mais"), w(10, "bien"), "MAIS SE RACHÈTE", "white"); kw(w(10, "bien"), e(10, 0.4), "BIEN MOINS CHER", "red")
note(T["rt_a"], e(10, 0.2), "VITRINE", "gold", "rt_a", 0, -60); note(T["rt_b"], e(10, 0.2), "RACHAT", "red", "rt_b", 0, -60)
# cta
T["bubble_on"] = s(11, 0.2); T["button_on"] = w(12, "abonnez"); T["press"] = w(12, "decrypt")
note(w(11, "diamant"), e(11, 0.1), "ET VOUS ?", "gold", "bubble", 0, -70); kw(w(11, "dites"), e(11, 0.5), "COMMENTEZ", "gold")
kw(T["button_on"], e(12, 0.4), "ABONNEZ-VOUS", "red")
T["brand"] = e(12, -0.9)
B["cam"] = []; t = 0.0
while t <= DUR + 1e-6:
    p, l = cam(t); B["cam"].append([round(t, 3)] + [round(x, 3) for x in p + l]); t += 1 / 30
B["fov"] = 42
open("video/assets/beats.js", "w").write("window.BEATS=" + json.dumps(B, ensure_ascii=False) + ";")
json.dump(B, open("video/assets/beats.json", "w"), ensure_ascii=False)
print("dur", DUR, "cam keys", len(B["cam"]), "notes", len(B["notes"]), "kws", len(B["kws"]), "whoosh", T["whoosh"])
