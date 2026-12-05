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
ORDER = ["hook", "modele", "swrve", "baleine", "play", "etudes", "delta", "anciennes", "retenez", "cta"]
FIRST = {"hook": 0, "modele": 1, "swrve": 2, "baleine": 4, "play": 5, "etudes": 6, "delta": 7, "anciennes": 9, "retenez": 10, "cta": 11}
LAST = {"hook": 0, "modele": 1, "swrve": 3, "baleine": 4, "play": 5, "etudes": 6, "delta": 8, "anciennes": 9, "retenez": 10, "cta": 12}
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
T["whoosh"] = s(4) - 0.55
# 0 hook
T["ho_on"] = s(0, 0.1); T["ho_c"] = w(0, "joueurs"); T["ho_a"] = w(0, "paient")
kw(w(0, "jeu"), w(0, "mais"), "LE JEU EST GRATUIT", "gold"); kw(w(0, "mais"), w(0, "paient"), "MAIS TRÈS PEU DE JOUEURS", "white"); kw(w(0, "paient"), e(0, 0.4), "PAIENT POUR TOUS LES AUTRES", "red")
note(T["ho_on"] + 0.4, e(0, 0.2), "JEU GRATUIT", "gold", "ho_p", 0, -60); note(T["ho_a"], e(0, 0.2), "UN SEUL PAYE", "red", "ho_g", 0, -60)
# 1 modele
T["mo_on"] = s(1, 0.1); T["mo_g"] = w(1, "achats")
kw(w(1, "gratuit"), w(1, "argent"), "« FREE TO PLAY »", "white"); kw(w(1, "argent"), w(1, "achats"), "SON ARGENT VIENT", "gold"); kw(w(1, "achats"), e(1, 0.4), "DES ACHATS DANS LE JEU", "gold")
note(T["mo_g"], e(1, 0.2), "ACHATS INTÉGRÉS", "gold", "mo_g", 0, -60)
# 2-3 swrve
T["sw_on"] = w(2, "swrve"); T["sw_g"] = w(2, "dépensé"); T["sw_p"] = w(3, "moitié")
stamp(w(2, "swrve"), w(2, "seulement"), "SWRVE 2014", "blue", 540, 1180)
kw(w(2, "rapport"), w(2, "seulement"), "RAPPORT SWRVE", "white"); kw(w(2, "seulement"), w(2, "dépensé"), "SEULEMENT 1,5 %", "red", cnt=dict(t0=w(2, "seulement"), d=1.2, to=1.5, dec=1, pre="SEULEMENT ", suf=" %")); kw(w(2, "dépensé"), e(2, 0.4), "DES JOUEURS ONT PAYÉ", "gold")
kw(w(3, "zéro"), w(3, "moitié"), "0,15 % DES JOUEURS", "gold"); kw(w(3, "moitié"), e(3, 0.4), "= LA MOITIÉ DES ACHATS", "green")
note(T["sw_g"], e(3, 0.2), "1,5 % : LES PAYANTS", "gold", "sw_c", 0, -60); note(T["sw_p"], e(3, 0.2), "50 % DES ACHATS", "green", "sw_p", 0, -60)
# 4 baleine
T["ba_on"] = w(4, "baleines"); T["ba_c"] = w(4, "dépensiers")
kw(w(4, "appelle"), w(4, "baleines"), "ON LES APPELLE", "white"); kw(w(4, "baleines"), w(4, "plus"), "LES BALEINES", "gold"); kw(w(4, "plus"), e(4, 0.4), "LES PLUS GROS DÉPENSIERS", "red")
note(T["ba_on"], e(4, 0.2), "BALEINE", "gold", "ba_w", 0, -60)
# 5 play
T["pl_on"] = w(5, "playnomics"); T["pl_g"] = w(5, "payants"); T["pl_p"] = w(5, "tiers")
stamp(w(5, "playnomics"), w(5, "trouve"), "PLAYNOMICS 2013", "blue", 540, 1180)
kw(w(5, "étude"), w(5, "payants"), "AUTRE ÉTUDE", "white"); kw(w(5, "payants"), w(5, "tiers"), "1 % DES JOUEURS PAYANTS", "gold"); kw(w(5, "tiers"), e(5, 0.4), "≈ UN TIERS DU CA", "green")
note(T["pl_g"], e(5, 0.2), "1 % DES PAYANTS", "gold", "pl_c", 0, -60); note(T["pl_p"], e(5, 0.2), "≈ 1/3 DU CA", "green", "pl_p", 0, -60)
# 6 etudes
T["et_a"] = w(6, "études"); T["et_b"] = w(6, "mesurent"); T["et_c"] = w(6, "chiffres"); T["et_q"] = w(6, "comparables")
kw(w(6, "attention"), w(6, "mesurent"), "ATTENTION", "red"); kw(w(6, "mesurent"), w(6, "chiffres"), "PAS LA MÊME CHOSE", "white"); kw(w(6, "chiffres"), e(6, 0.4), "PAS COMPARABLES", "red")
note(T["et_a"], e(6, 0.2), "ÉTUDE 1", "white", "et_a", 0, -60); note(T["et_b"], e(6, 0.2), "ÉTUDE 2", "white", "et_b", 0, -60); note(T["et_c"], e(6, 0.2), "ÉTUDE 3", "white", "et_c", 0, -60)
# 7-8 delta
T["de_on"] = s(7, 0.2); T["de_a"] = w(7, "quatre"); T["de_b"] = w(7, "quarantetrois"); T["de_s"] = w(8, "petits")
stamp(w(7, "deltadna"), w(7, "huit"), "DELTADNA", "blue", 540, 1180)
kw(w(7, "récemment"), w(7, "quatre"), "PLUS RÉCENT", "white"); kw(w(7, "quatre"), w(7, "quarantetrois"), "4,02 % EN AMÉRIQUE DU NORD", "gold"); kw(w(7, "quarantetrois"), e(7, 0.4), "2,43 % EN EUROPE", "white")
kw(w(8, "ajoute"), w(8, "petits"), "LA SOCIÉTÉ AJOUTE", "white"); kw(w(8, "petits"), e(8, 0.4), "DAVANTAGE DE PETITS PAYEURS", "gold")
note(T["de_a"], e(8, 0.2), "AMÉRIQUE DU NORD", "gold", "de_a", 0, -60); note(T["de_b"], e(8, 0.2), "EUROPE", "white", "de_b", 0, -60); note(T["de_s"], e(8, 0.2), "PETITS PAYEURS", "gold", "de_s", 0, -60)
# 9 anciennes
T["an_on"] = s(9, 0.1); T["an_1"] = w(9, "treize"); T["an_2"] = w(9, "dixhuit"); T["an_q"] = w(9, "récentes")
kw(w(9, "études"), w(9, "treize"), "CES ÉTUDES DATENT", "white"); kw(w(9, "treize"), w(9, "dixhuit"), "DE 2013", "gold"); kw(w(9, "dixhuit"), w(9, "trouvé"), "À 2018", "gold"); kw(w(9, "trouvé"), e(9, 0.4), "PAS DE DONNÉES RÉCENTES", "red")
note(T["an_1"], e(9, 0.2), "2013", "gold", "an_1", 0, -60); note(T["an_2"], e(9, 0.2), "2018", "gold", "an_2", 0, -60); note(T["an_q"], e(9, 0.2), "AUJOURD'HUI ?", "red", "an_q", 0, -60)
# 10 retenez
T["rt_on"] = w(10, "minorité"); T["rt_g"] = w(10, "paient")
kw(w(10, "retenez"), w(10, "minorité"), "UN JEU GRATUIT REPOSE", "white"); kw(w(10, "minorité"), w(10, "mais"), "SUR UNE MINORITÉ QUI PAIE", "gold"); kw(w(10, "mais"), e(10, 0.4), "PART EXACTE : VARIABLE", "red")
note(T["rt_g"], e(10, 0.2), "QUI PAIENT", "gold", "rt_g", 0, -60); note(T["rt_g"] + 0.2, e(10, 0.2), "RECETTES", "gold", "rt_c", 0, -60)
# cta
T["bubble_on"] = s(11, 0.2); T["button_on"] = w(12, "abonnez"); T["press"] = w(12, "decrypt")
note(w(11, "payé"), e(11, 0.1), "ET VOUS ?", "gold", "bubble", 0, -70); kw(w(11, "dites"), e(11, 0.5), "COMMENTEZ", "gold")
kw(T["button_on"], e(12, 0.4), "ABONNEZ-VOUS", "red")
T["brand"] = e(12, -0.9)
B["cam"] = []; t = 0.0
while t <= DUR + 1e-6:
    p, l = cam(t); B["cam"].append([round(t, 3)] + [round(x, 3) for x in p + l]); t += 1 / 30
B["fov"] = 42
open("video/assets/beats.js", "w").write("window.BEATS=" + json.dumps(B, ensure_ascii=False) + ";")
json.dump(B, open("video/assets/beats.json", "w"), ensure_ascii=False)
print("dur", DUR, "cam keys", len(B["cam"]), "notes", len(B["notes"]), "kws", len(B["kws"]), "whoosh", T["whoosh"])
