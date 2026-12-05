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
ORDER = ["hook", "insee", "deux", "def", "course", "causes", "activite", "epargne", "limites", "retenez", "cta"]
FIRST = {"hook": 0, "insee": 1, "deux": 2, "def": 3, "course": 4, "causes": 6, "activite": 7, "epargne": 8, "limites": 9, "retenez": 10, "cta": 11}
LAST = {"hook": 0, "insee": 1, "deux": 2, "def": 3, "course": 5, "causes": 6, "activite": 7, "epargne": 8, "limites": 9, "retenez": 10, "cta": 12}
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
T["ho_on"] = s(0, 0.1); T["ho_a"] = w(0, "reculer")
kw(w(0, "pouvoir"), w(0, "reculer"), "LE POUVOIR D'ACHAT", "gold"); kw(w(0, "reculer"), w(0, "voici"), "DEVRAIT RECULER", "red"); kw(w(0, "voici"), e(0, 0.4), "CE QUE PRÉVOIT L'INSEE", "white")
note(T["ho_a"], e(0, 0.2), "EN BAISSE", "red", "ho_a", 0, -60)
# 1 insee
T["in_d"] = s(1, 0.1); T["in_a"] = w(1, "baisse")
kw(w(1, "note"), w(1, "septembre"), "NOTE DE CONJONCTURE", "white"); kw(w(1, "septembre"), w(1, "insee"), "SEPTEMBRE 2026", "gold"); kw(w(1, "insee"), w(1, "zéro"), "POUVOIR D'ACHAT DES MÉNAGES", "white"); kw(w(1, "zéro"), e(1, 0.4), "−0,4 % EN 2026", "red", cnt=dict(t0=w(1, "zéro"), d=1.0, to=0.4, dec=1, pre="−", suf=" % EN 2026"))
stamp(w(1, "insee"), w(1, "zéro"), "PRÉVISION", "gold", 540, 1180)
note(T["in_d"], e(1, 0.2), "INSEE", "white", "in_d", 0, -60); note(T["in_a"], e(1, 0.2), "−0,4 %", "red", "in_a", 0, -60)
# 2 deux
T["de_b"] = w(2, "deuxième"); T["de_a"] = w(2, "reculé")
kw(w(2, "deuxième"), w(2, "reculé"), "2E ANNÉE DE SUITE", "red"); kw(w(2, "reculé"), e(2, 0.4), "DÉJÀ −0,4 % EN 2025", "gold")
note(T["de_a"], e(2, 0.2), "2025", "white", "de_a", 0, -60); note(T["de_b"], e(2, 0.2), "2026", "red", "de_b", 0, -60)
# 3 def
T["df_c"] = w(3, "revenus"); T["df_b"] = w(3, "acheter"); T["df_p"] = w(3, "prix")
kw(w(3, "pouvoir"), w(3, "revenus"), "LE POUVOIR D'ACHAT", "gold"); kw(w(3, "revenus"), w(3, "acheter"), "CE QUE LES REVENUS PERMETTENT", "white"); kw(w(3, "acheter"), w(3, "prix"), "D'ACHETER", "gold"); kw(w(3, "prix"), e(3, 0.4), "PRIX COMPRIS", "red")
note(T["df_c"], e(3, 0.2), "REVENUS", "gold", "df_c", 0, -60); note(T["df_b"], e(3, 0.2), "PRODUITS", "white", "df_b", 0, -60); note(T["df_p"], e(3, 0.2), "PRIX", "red", "df_p", 0, -60)
# 4-5 course
T["co_a"] = w(4, "revenu"); T["co_b"] = w(5, "prix"); T["co_g"] = w(5, "vite")
kw(w(4, "revenu"), w(4, "progresserait"), "REVENU DISPONIBLE", "white"); kw(w(4, "progresserait"), e(4, 0.4), "+1,5 %", "green", cnt=dict(t0=w(4, "progresserait"), d=1.0, to=1.5, dec=1, pre="+", suf=" %"))
kw(w(5, "prix"), w(5, "vite"), "MAIS LES PRIX", "white"); kw(w(5, "vite"), e(5, 0.4), "+2,0 % : PLUS VITE", "red", cnt=dict(t0=w(5, "vite"), d=1.0, to=2.0, dec=1, pre="+", suf=" % : PLUS VITE"))
note(T["co_a"], e(5, 0.2), "REVENU +1,5 %", "green", "co_a", 0, -60); note(T["co_b"], e(5, 0.2), "PRIX +2,0 %", "red", "co_b", 0, -60)
# 6 causes
T["ca_on"] = s(6, 0.1); T["ca_p"] = w(6, "carburant"); T["ca_e"] = w(6, "emploi")
kw(w(6, "deux"), w(6, "hausse"), "DEUX CAUSES", "white"); kw(w(6, "hausse"), w(6, "carburant"), "LA HAUSSE DES PRIX", "red"); kw(w(6, "carburant"), w(6, "baisse"), "NOTAMMENT DU CARBURANT", "gold"); kw(w(6, "baisse"), e(6, 0.4), "BAISSE DE L'EMPLOI SALARIÉ", "red")
note(T["ca_p"], e(6, 0.2), "CARBURANT", "gold", "ca_p", 0, -60); note(T["ca_e"], e(6, 0.2), "MOINS D'EMPLOIS", "red", "ca_e", 0, -60)
# 7 activite
T["ac_on"] = s(7, 0.1); T["ac_d"] = w(7, "reculeraient"); 
kw(w(7, "revenus"), w(7, "reculeraient"), "LES REVENUS D'ACTIVITÉ", "white"); kw(w(7, "reculeraient"), w(7, "première"), "RECULERAIENT EN TERMES RÉELS", "red"); kw(w(7, "première"), w(7, "hors"), "PREMIÈRE FOIS DEPUIS 1993", "gold"); kw(w(7, "hors"), e(7, 0.4), "HORS CRISE SANITAIRE", "white")
note(T["ac_d"], e(7, 0.2), "EN RECUL", "red", "ac_a", 0, -60)
# 8 epargne
T["ep_p"] = w(8, "puiseraient"); T["ep_a"] = w(8, "dixsept", 0); T["ep_b"] = w(8, "dixsept", 1)
kw(w(8, "ménages"), w(8, "épargne"), "ILS PUISERAIENT", "red"); kw(w(8, "épargne"), w(8, "dixsept", 0), "DANS LEUR ÉPARGNE", "gold"); kw(w(8, "dixsept", 0), w(8, "dixsept", 1), "TAUX D'ÉPARGNE : 17,8 %", "white"); kw(w(8, "dixsept", 1), e(8, 0.4), "PUIS 17,3 %", "red")
note(T["ep_a"], e(8, 0.2), "17,8 %", "gold", "ep_a", 0, -60); note(T["ep_b"], e(8, 0.2), "17,3 %", "white", "ep_b", 0, -60)
# 9 limites
T["li_d"] = w(9, "prévisions"); T["li_c"] = w(9, "moyenne")
kw(w(9, "attention"), w(9, "prévisions"), "ATTENTION", "red"); kw(w(9, "prévisions"), w(9, "pas"), "PRÉVISIONS DE SEPTEMBRE", "gold"); kw(w(9, "pas"), w(9, "moyenne"), "PAS DES MESURES DÉFINITIVES", "white"); kw(w(9, "moyenne"), e(9, 0.4), "UNE MOYENNE, PAS CHAQUE FOYER", "red")
note(T["li_d"], e(9, 0.2), "PRÉVISION", "gold", "li_d", 0, -60); note(T["li_c"], e(9, 0.2), "MÉNAGES", "white", "li_c", 0, -60)
# 10 retenez
T["rt_p"] = w(10, "prix"); T["rt_r"] = w(10, "revenus")
kw(w(10, "prix"), w(10, "revenus"), "LES PRIX AUGMENTERAIENT", "red"); kw(w(10, "revenus"), w(10, "deux"), "PLUS VITE QUE LES REVENUS", "white"); kw(w(10, "deux"), e(10, 0.4), "DEUX ANS DE SUITE", "gold")
note(T["rt_p"], e(10, 0.2), "PRIX", "red", "rt_b", 0, -60); note(T["rt_r"], e(10, 0.2), "REVENUS", "green", "rt_a", 0, -60)
# cta
T["bubble_on"] = s(11, 0.2); T["button_on"] = w(12, "abonnez"); T["press"] = w(12, "decrypt")
note(w(11, "noël"), e(11, 0.1), "ET VOUS ?", "gold", "bubble", 0, -70); kw(w(11, "dites"), e(11, 0.5), "COMMENTEZ", "gold")
kw(T["button_on"], e(12, 0.4), "ABONNEZ-VOUS", "red")
T["brand"] = e(12, -0.9)
B["cam"] = []; t = 0.0
while t <= DUR + 1e-6:
    p, l = cam(t); B["cam"].append([round(t, 3)] + [round(x, 3) for x in p + l]); t += 1 / 30
B["fov"] = 42
open("video/assets/beats.js", "w").write("window.BEATS=" + json.dumps(B, ensure_ascii=False) + ";")
json.dump(B, open("video/assets/beats.json", "w"), ensure_ascii=False)
print("dur", DUR, "cam keys", len(B["cam"]), "notes", len(B["notes"]), "kws", len(B["kws"]), "whoosh", T["whoosh"])
