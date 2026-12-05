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
ORDER = ["record", "us", "monde", "sources", "master", "france", "credoc", "bonial", "prix", "retenez", "cta"]
FIRST = {"record": 0, "us": 1, "monde": 3, "sources": 4, "master": 5, "france": 7, "credoc": 8, "bonial": 9, "prix": 10, "retenez": 11, "cta": 12}
LAST = {"record": 0, "us": 2, "monde": 3, "sources": 4, "master": 6, "france": 7, "credoc": 8, "bonial": 9, "prix": 10, "retenez": 11, "cta": 13}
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
for n in ORDER: hero(n, 0.0 if n == "record" else s(FIRST[n]), e(LAST[n], 0.1) if n != "cta" else DUR - LOOP + 0.4)
hero("record", DUR - LOOP - 0.6, DUR + 3)
_o = (0.5, -0.4, 25, 20, 9, 9, 3.6)
ORB = {n: _o for n in ORDER}
ORB["cta"] = (0.3, -0.3, 22, 16, 7, 7, 5.5)
START = {n: (0.0 if n == "record" else s(FIRST[n])) for n in ORDER}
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
# 0 record
T["re_on"] = s(0, 0.1); T["re_b"] = w(0, "record"); T["re_q"] = w(0, "apprend")
kw(w(0, "black"), w(0, "record"), "BLACK FRIDAY", "gold"); kw(w(0, "record"), w(0, "aux"), "UN RECORD", "green"); kw(w(0, "aux"), w(0, "apprend"), "EN LIGNE, AUX ÉTATS-UNIS", "white"); kw(w(0, "apprend"), e(0, 0.4), "CE QU'ON EN APPREND", "gold")
note(T["re_b"], e(0, 0.2), "RECORD", "gold", "re_b", 0, -60)
# 1-2 us
T["us_b"] = w(1, "treize"); T["us_a"] = w(2, "onze"); T["us_g"] = w(2, "plus", 0); T["us_f"] = w(2, "adobe")
kw(w(1, "premières"), w(1, "treize"), "PREMIÈRES DONNÉES", "white"); kw(w(1, "treize"), w(2, "onze"), "13,1 MD$", "gold", cnt=dict(t0=w(1, "treize"), d=1.4, to=13.1, dec=1, suf=" MD$"))
kw(w(2, "onze"), w(2, "adobe"), "+11,1 %", "green", cnt=dict(t0=w(2, "onze"), d=1.0, to=11.1, dec=1, pre="+", suf=" %")); kw(w(2, "adobe"), e(2, 0.4), "+200 M$ VS PRÉVISION", "gold")
note(T["us_b"], e(2, 0.2), "2026", "gold", "us_b", 0, -60); note(T["us_a"], e(2, 0.2), "2025", "white", "us_a", 0, -60); note(T["us_f"], e(2, 0.2), "PRÉVISION ADOBE", "white", "us_f", 130, -40)
# 3 monde
T["mo_on"] = s(3, 0.1); T["mo_g"] = w(3, "neuf")
kw(w(3, "monde"), w(3, "quatrevingtdeux"), "DANS LE MONDE", "white"); kw(w(3, "quatrevingtdeux"), w(3, "soit"), "82,7 MD$", "gold", cnt=dict(t0=w(3, "quatrevingtdeux"), d=1.4, to=82.7, dec=1, suf=" MD$")); kw(w(3, "soit"), e(3, 0.4), "+4,9 % (SALESFORCE)", "green")
note(T["mo_g"], e(3, 0.2), "+4,9 %", "green", "mo_a", 0, -60)
# 4 sources
T["so_a"] = s(4, 0.1); T["so_b"] = w(4, "sources"); T["so_x"] = w(4, "additionner")
kw(w(4, "montants"), w(4, "sources"), "CES MONTANTS", "white"); kw(w(4, "sources"), w(4, "additionner"), "SOURCES DIFFÉRENTES", "gold"); kw(w(4, "additionner"), e(4, 0.4), "ON NE LES ADDITIONNE PAS", "red")
note(T["so_a"], e(4, 0.2), "SOURCE 1", "white", "so_a", 0, -60); note(T["so_b"], e(4, 0.2), "SOURCE 2", "gold", "so_b", 0, -60)
# 5-6 master
T["ma_a"] = w(5, "ligne"); T["ma_b"] = w(5, "magasin"); T["ma_m"] = w(6, "internet")
stamp(w(5, "mastercard"), w(5, "ligne"), "MASTERCARD", "blue", 540, 1180)
kw(w(5, "ligne"), w(5, "contre"), "+13,4 % EN LIGNE", "gold"); kw(w(5, "contre"), w(5, "magasin"), "CONTRE", "white"); kw(w(5, "magasin"), e(5, 0.4), "+3,8 % EN MAGASIN", "red")
kw(s(6, 0.0), w(6, "internet"), "LE BLACK FRIDAY SE JOUE", "white"); kw(w(6, "internet"), e(6, 0.4), "SUR INTERNET", "gold")
note(T["ma_a"], e(6, 0.2), "EN LIGNE", "gold", "ma_a", 0, -60); note(T["ma_b"], e(5, 0.2), "MAGASIN", "white", "ma_b", 0, -60)
# 7 france
T["fr_on"] = s(7, 0.1); T["fr_q"] = w(7, "pas")
kw(w(7, "france"), w(7, "pas"), "ET EN FRANCE ?", "white"); kw(w(7, "pas"), e(7, 0.4), "PAS DE BILAN COMPLET", "red")
note(T["fr_q"], e(7, 0.2), "BILAN ?", "gold", "fr_q", 0, -60)
# 8 credoc
T["cr_b"] = w(8, "cinquantequatre"); T["cr_a"] = w(8, "quarantequatre")
stamp(w(8, "intentions"), w(8, "crédoc"), "INTENTIONS", "gold", 540, 1180)
kw(w(8, "crédoc"), w(8, "cinquantequatre"), "SELON LE CRÉDOC", "white"); kw(w(8, "cinquantequatre"), w(8, "contre"), "54 % ENVISAGEAIENT D'EN PROFITER", "gold"); kw(w(8, "contre"), e(8, 0.4), "CONTRE 44 % EN 2023", "white")
note(T["cr_b"], e(8, 0.2), "2026 : 54 %", "gold", "cr_b", 0, -60); note(T["cr_a"], e(8, 0.2), "2023 : 44 %", "white", "cr_a", 0, -60)
# 9 bonial
T["bo_a"] = w(9, "trois"); T["bo_b"] = w(9, "vingtquatre"); T["bo_g"] = w(9, "quarantesept")
kw(w(9, "bonial"), w(9, "trois"), "SELON BONIAL", "white"); kw(w(9, "trois"), w(9, "soit"), "BUDGET MOYEN : 341 €", "gold", cnt=dict(t0=w(9, "trois"), d=1.3, to=341, dec=0, pre="BUDGET : ", suf=" €")); kw(w(9, "soit"), e(9, 0.4), "47 € DE MOINS QU'EN 2024", "red")
note(T["bo_a"], e(9, 0.2), "2026 : 341 €", "white", "bo_a", 0, -60); note(T["bo_b"], e(9, 0.2), "2024 : 388 €", "gold", "bo_b", 0, -60); note(T["bo_g"], e(9, 0.2), "−47 €", "red", "bo_g", 0, -50)
# 10 prix
T["pr_a"] = w(10, "dépenser"); T["pr_b"] = w(10, "acheter"); T["pr_p"] = w(10, "prix")
kw(w(10, "attention"), w(10, "dépenser"), "ATTENTION", "red"); kw(w(10, "dépenser"), w(10, "acheter"), "DÉPENSER PLUS", "gold"); kw(w(10, "acheter"), w(10, "notamment"), "≠ ACHETER PLUS", "white"); kw(w(10, "notamment"), e(10, 0.4), "SI LES PRIX AUGMENTENT", "red")
note(T["pr_a"], e(10, 0.2), "DÉPENSES", "gold", "pr_a", 0, -60); note(T["pr_b"], e(10, 0.2), "PRODUITS", "white", "pr_b", 0, -60); note(T["pr_p"], e(10, 0.2), "PRIX", "red", "pr_p", 130, -40)
# 11 retenez
T["rt_a"] = w(11, "record"); T["rt_b"] = w(11, "réelles")
kw(w(11, "record"), w(11, "mais"), "RECORD EN LIGNE AUX ÉTATS-UNIS", "gold"); kw(w(11, "mais"), w(11, "réelles"), "MAIS EN FRANCE", "white"); kw(w(11, "réelles"), e(11, 0.4), "DÉPENSES RÉELLES INCONNUES", "red")
note(T["rt_a"], e(11, 0.2), "ÉTATS-UNIS", "gold", "rt_a", 0, -60); note(T["rt_b"], e(11, 0.2), "FRANCE ?", "white", "rt_b", 0, -60)
# cta
T["bubble_on"] = s(12, 0.2); T["button_on"] = w(13, "abonnez"); T["press"] = w(13, "decrypt")
note(w(12, "acheté"), e(12, 0.1), "ET VOUS ?", "gold", "bubble", 0, -70); kw(w(12, "dites"), e(12, 0.5), "COMMENTEZ", "gold")
kw(T["button_on"], e(13, 0.4), "ABONNEZ-VOUS", "red")
T["brand"] = e(13, -0.9)
B["cam"] = []; t = 0.0
while t <= DUR + 1e-6:
    p, l = cam(t); B["cam"].append([round(t, 3)] + [round(x, 3) for x in p + l]); t += 1 / 30
B["fov"] = 42
open("video/assets/beats.js", "w").write("window.BEATS=" + json.dumps(B, ensure_ascii=False) + ";")
json.dump(B, open("video/assets/beats.json", "w"), ensure_ascii=False)
print("dur", DUR, "cam keys", len(B["cam"]), "notes", len(B["notes"]), "kws", len(B["kws"]), "whoosh", T["whoosh"])
