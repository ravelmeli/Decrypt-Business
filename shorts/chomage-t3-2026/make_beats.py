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
ORDER = ["taux", "trim", "an", "million", "jeunes", "adultes", "seniors", "longue", "marge", "retenez", "cta"]
FIRST = {"taux": 0, "trim": 1, "an": 2, "million": 3, "jeunes": 4, "adultes": 5, "seniors": 6, "longue": 7, "marge": 8, "retenez": 9, "cta": 10}
LAST = {"taux": 0, "trim": 1, "an": 2, "million": 3, "jeunes": 4, "adultes": 5, "seniors": 6, "longue": 7, "marge": 8, "retenez": 9, "cta": 11}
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
for n in ORDER: hero(n, 0.0 if n == "taux" else s(FIRST[n]), e(LAST[n], 0.1) if n != "cta" else DUR - LOOP + 0.4)
hero("taux", DUR - LOOP - 0.6, DUR + 3)
_o = (0.5, -0.4, 25, 20, 9, 9, 3.6)
ORB = {n: _o for n in ORDER}
ORB["cta"] = (0.3, -0.3, 22, 16, 7, 7, 5.5)
START = {n: (0.0 if n == "taux" else s(FIRST[n])) for n in ORDER}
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
# 0 taux
T["ta_on"] = w(0, "huit")
kw(w(0, "chômage"), w(0, "huit"), "LE CHÔMAGE", "white"); kw(w(0, "huit"), w(0, "mais"), "8,2 %", "gold"); kw(w(0, "écarts"), e(0, 0.4), "DES ÉCARTS ÉNORMES", "red")
note(T["ta_on"], e(0, 0.2), "8,2 %", "gold", "ta_s", 0, -60)
# 1 trim
T["tr_b0"] = s(1, 0.3); T["tr_l"] = w(1, "huit"); T["tr_a0"] = w(1, "précédent")
stamp(w(1, "insee"), w(1, "troisième"), "INSEE", "blue", 540, 1180)
kw(w(1, "troisième"), w(1, "huit"), "3E TRIMESTRE 2026", "white"); kw(w(1, "huit"), w(1, "soit"), "8,2 %", "gold"); kw(w(1, "soit"), e(1, 0.4), "−0,1 POINT", "white")
note(T["tr_l"], e(1, 0.2), "T3 : 8,2 %", "red", "tr_b", 0, -60); note(T["tr_a0"], e(1, 0.2), "T2 : 8,3 %", "white", "tr_a", 0, -60)
# 2 an
T["an_a0"] = s(2, 0.1); T["an_b0"] = w(2, "hausse"); T["an_p"] = w(2, "cent")
kw(w(2, "sur"), w(2, "hausse"), "SUR UN AN", "white"); kw(w(2, "hausse"), w(2, "représente"), "+0,4 POINT", "red"); kw(w(2, "cent"), w(2, "chômeurs"), "≈ 150 000", "gold"); kw(w(2, "chômeurs"), e(2, 0.4), "CHÔMEURS DE PLUS", "white")
note(T["an_a0"], e(2, 0.2), "2025 : 7,8 %", "white", "an_a", -45, -60); note(T["an_b0"], e(2, 0.2), "2026 : 8,2 %", "red", "an_b", 45, -60); note(T["an_p"], e(2, 0.2), "+150 000", "gold", "an_c", 0, -60)
# 3 million
T["mi_on"] = w(3, "deux")
kw(w(3, "deux"), w(3, "millions"), "2,6", "gold"); kw(w(3, "millions"), w(3, "personnes"), "MILLIONS", "gold"); kw(w(3, "personnes"), e(3, 0.4), "DE PERSONNES AU CHÔMAGE", "white")
note(s(3, 0.3), e(3, 0.2), "1 ICÔNE ≈ 100 000", "white", "mi_a", 0, -60)
# 4 jeunes
T["je_g"] = s(4, 0.1); T["je_b"] = w(4, "vingt", 1)
kw(w(4, "quinze"), w(4, "taux"), "15-24 ANS", "white"); kw(w(4, "vingt", 1), w(4, "hausse"), "21,0 %", "red"); kw(w(4, "hausse"), e(4, 0.4), "+1,6 POINT SUR UN AN", "gold")
note(T["je_g"], e(4, 0.2), "TOUS ÂGES : 8,2 %", "white", "je_r", 0, -60); note(T["je_b"], e(4, 0.2), "15-24 ANS", "red", "je_a", 0, -60)
# 5 adultes
T["ad_g"] = s(5, 0.1); T["ad_b"] = w(5, "sept")
kw(w(5, "vingtcinq"), w(5, "sept"), "25-49 ANS", "white"); kw(w(5, "sept"), e(5, 0.4), "7,3 %", "gold")
note(T["ad_g"], e(5, 0.2), "TOUS ÂGES : 8,2 %", "white", "ad_r", 0, -60); note(T["ad_b"], e(5, 0.2), "25-49 ANS", "gold", "ad_a", 0, -60)
# 6 seniors
T["se_g"] = s(6, 0.1); T["se_b"] = w(6, "cinq", 1); T["se_d"] = w(6, "depuis")
stamp(w(6, "insee"), e(6, 0.1), "INSEE", "blue", 540, 1180)
kw(w(6, "cinquante"), w(6, "cinq", 1), "50 ANS ET PLUS", "white"); kw(w(6, "cinq", 1), w(6, "haut"), "5,6 %", "blue"); kw(w(6, "haut"), w(6, "depuis"), "PLUS HAUT NIVEAU", "gold"); kw(w(6, "depuis"), w(6, "selon"), "DEPUIS DÉBUT 2022", "white")
note(T["se_b"], e(6, 0.2), "50 ANS ET PLUS", "blue", "se_a", 0, -60); note(T["se_d"], e(6, 0.2), "DEPUIS 2022", "gold", "se_d", 0, -60)
# 7 longue
T["lo_on"] = w(7, "longue"); T["lo_b"] = w(7, "deux"); T["lo_p"] = w(7, "six")
kw(w(7, "chômage"), w(7, "stabilise"), "LONGUE DURÉE", "white"); kw(w(7, "deux"), w(7, "soit"), "2,1 %", "green"); kw(w(7, "six"), e(7, 0.4), "≈ 680 000", "gold")
note(T["lo_b"], e(7, 0.2), "2,1 %", "green", "lo_b", 0, -60); note(T["lo_p"], e(7, 0.2), "≈ 680 000", "gold", "lo_p", 0, -60)
# 8 marge
T["ma_on"] = w(8, "taux"); T["ma_band"] = w(8, "plus")
kw(w(8, "attention"), w(8, "insee"), "ATTENTION", "red"); kw(w(8, "plus"), w(8, "près"), "± 0,3 POINT", "gold"); kw(w(8, "quasi"), e(8, 0.4), "QUASI-STABILITÉ", "white")
note(T["ma_band"], e(8, 0.2), "± 0,3 POINT", "gold", "ma_b", 0, -60)
# 9 retenez
T["rt_m0"] = w(9, "moyen"); T["rt_r"] = w(9, "situations"); T["rt_o"] = w(9, "différentes")
kw(w(9, "chômage"), w(9, "cache"), "UN TAUX MOYEN", "white"); kw(w(9, "cache"), w(9, "selon"), "CACHE DES ÉCARTS", "red"); kw(w(9, "âge"), e(9, 0.4), "SELON L'ÂGE", "gold")
note(T["rt_m0"], e(9, 0.2), "MOYENNE 8,2 %", "white", "rt_m", 0, -60); note(T["rt_r"], e(9, 0.2), "15-24 ANS", "red", "rt_a", 0, -60); note(T["rt_o"] + 0.1, e(9, 0.2), "25-49 ANS", "gold", "rt_b", 0, -60); note(T["rt_o"] + 0.35, e(9, 0.2), "50 ANS ET PLUS", "blue", "rt_c", 0, -60)
# cta
T["bubble_on"] = s(10, 0.2); T["button_on"] = w(11, "abonnez"); T["press"] = w(11, "decrypt")
note(w(10, "chômage"), e(10, 0.1), "ET VOUS ?", "gold", "bubble", 0, -70); kw(w(10, "dites"), e(10, 0.5), "COMMENTEZ", "gold")
kw(T["button_on"], e(11, 0.4), "ABONNEZ-VOUS", "red")
T["brand"] = e(11, -0.9)
B["cam"] = []; t = 0.0
while t <= DUR + 1e-6:
    p, l = cam(t); B["cam"].append([round(t, 3)] + [round(x, 3) for x in p + l]); t += 1 / 30
B["fov"] = 42
open("video/assets/beats.js", "w").write("window.BEATS=" + json.dumps(B, ensure_ascii=False) + ";")
json.dump(B, open("video/assets/beats.json", "w"), ensure_ascii=False)
print("dur", DUR, "cam keys", len(B["cam"]), "notes", len(B["notes"]), "kws", len(B["kws"]), "whoosh", T["whoosh"])
