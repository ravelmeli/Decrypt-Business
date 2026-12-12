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
ORDER = ["hook", "octobre", "repli", "douze", "micro", "part", "reste", "evol", "simple", "attention", "provisoire", "retenez", "cta"]
FIRST = {"hook": 0, "octobre": 1, "repli": 2, "douze": 3, "micro": 4, "part": 5, "reste": 6, "evol": 7, "simple": 8, "attention": 9, "provisoire": 10, "retenez": 11, "cta": 12}
LAST = {"hook": 0, "octobre": 1, "repli": 2, "douze": 3, "micro": 4, "part": 5, "reste": 6, "evol": 7, "simple": 8, "attention": 9, "provisoire": 10, "retenez": 11, "cta": 13}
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
T["ho_on"] = s(0, 0.1); T["ho_a"] = w(0, "douze")
kw(w(0, "créations"), w(0, "augmentent"), "LES CRÉATIONS D'ENTREPRISES", "gold"); kw(w(0, "augmentent"), w(0, "mais"), "+12 % EN UN AN", "green"); kw(w(0, "mais"), e(0, 0.4), "SURTOUT DES MICRO-ENTREPRENEURS", "white")
note(T["ho_a"], e(0, 0.2), "+12 %", "green", "ho_a", 0, -60)
# 1 octobre
T["oc_d"] = w(1, "insee"); T["oc_n"] = w(1, "cent")
kw(w(1, "publication"), w(1, "créé"), "INSEE : 18 NOVEMBRE 2026", "gold"); kw(w(1, "créé"), w(1, "octobre"), "113 082 CRÉATIONS", "white", cnt=dict(t0=w(1, "cent"), d=1.4, to=113082, dec=0, pre="", suf=" CRÉATIONS")); kw(w(1, "octobre"), e(1, 0.4), "EN OCTOBRE 2026", "gold")
note(T["oc_d"], e(1, 0.2), "INSEE", "white", "oc_a", 0, -60)
# 2 repli
T["re_p"] = s(2, 0.1); T["re_a"] = w(2, "repli"); T["re_b"] = w(2, "cent")
kw(w(2, "repli"), w(2, "sur"), "REPLI DE −4,5 %", "red", cnt=dict(t0=w(2, "quatre"), d=0.9, to=4.5, dec=1, pre="REPLI DE −", suf=" %")); kw(w(2, "sur"), w(2, "après"), "SUR UN MOIS", "white"); kw(w(2, "après"), e(2, 0.4), "APRÈS 2 MOIS DE HAUSSE", "gold")
note(T["re_b"], e(2, 0.2), "−4,5 %", "red", "re_b", 0, -60)
# 3 douze
T["dz_a"] = w(3, "novembre"); T["dz_b"] = w(3, "progresse")
kw(w(3, "mais"), w(3, "novembre"), "SUR 12 MOIS", "white"); kw(w(3, "novembre"), w(3, "octobre"), "NOV. 2025 À OCT. 2026", "gold"); kw(w(3, "octobre"), w(3, "progresse"), "NOMBRE DE CRÉATIONS", "white"); kw(w(3, "progresse"), e(3, 0.4), "+12,1 %", "green", cnt=dict(t0=w(3, "douze", 1), d=1.0, to=12.1, dec=1, pre="+", suf=" %"))
note(T["dz_b"], e(3, 0.2), "+12,1 %", "green", "dz_b", 0, -60)
# 4 micro
T["mi_c"] = s(4, 0.1); T["mi_a"] = w(4, "micro"); T["mi_b"] = w(4, "quinze")
kw(w(4, "micro"), w(4, "vont"), "MICRO-ENTREPRENEURS", "gold"); kw(w(4, "vont"), w(4, "quinze"), "ENCORE PLUS VITE", "white"); kw(w(4, "quinze"), e(4, 0.4), "+15,2 %", "green", cnt=dict(t0=w(4, "quinze"), d=1.0, to=15.2, dec=1, pre="+", suf=" %"))
note(T["mi_c"] + 0.4, e(4, 0.2), "TOTAL +12,1 %", "white", "mi_a", 0, -60); note(T["mi_b"], e(4, 0.2), "MICRO +15,2 %", "gold", "mi_b", 0, -60)
# 5 part
T["pa_a"] = w(5, "soixante"); T["pa_b"] = w(5, "soit")
kw(w(5, "pèsent"), w(5, "sur"), "75 039 CRÉATIONS", "gold", cnt=dict(t0=w(5, "soixante"), d=1.4, to=75039, dec=0, pre="", suf=" CRÉATIONS")); kw(w(5, "sur"), w(5, "soit"), "SUR 113 000", "white"); kw(w(5, "soit"), e(5, 0.4), "2 SUR 3", "gold")
note(T["pa_b"], e(5, 0.2), "2 SUR 3", "gold", "pa_a", 0, -60)
# 6 reste
T["rs_a"] = w(6, "vingt"); T["rs_b"] = w(6, "onze", 1)
kw(w(6, "reste"), w(6, "onze", 1), "27 011 SOCIÉTÉS", "blue", cnt=dict(t0=w(6, "vingt"), d=1.2, to=27011, dec=0, pre="", suf=" SOCIÉTÉS")); kw(w(6, "onze", 1), e(6, 0.4), "11 032 INDIVIDUELLES", "violet", cnt=dict(t0=w(6, "onze", 1), d=1.0, to=11032, dec=0, pre="", suf=" INDIVIDUELLES"))
note(T["rs_a"], e(6, 0.2), "SOCIÉTÉS", "blue", "rs_a", 0, -60); note(T["rs_b"], e(6, 0.2), "EI CLASSIQUES", "violet", "rs_b", 0, -60)
# 7 evol
T["ev_a"] = w(7, "cinq"); T["ev_b"] = w(7, "neuf")
kw(w(7, "sur"), w(7, "sociétés"), "SUR 12 MOIS", "white"); kw(w(7, "sociétés"), w(7, "cinq"), "SOCIÉTÉS", "blue"); kw(w(7, "cinq"), w(7, "entreprises"), "+5,4 %", "green", cnt=dict(t0=w(7, "cinq"), d=0.9, to=5.4, dec=1, pre="+", suf=" %")); kw(w(7, "entreprises"), w(7, "neuf"), "ENTREPRISES INDIVIDUELLES", "violet"); kw(w(7, "neuf"), e(7, 0.4), "+9,3 %", "green", cnt=dict(t0=w(7, "neuf"), d=0.9, to=9.3, dec=1, pre="+", suf=" %"))
note(T["ev_a"], e(7, 0.2), "+5,4 %", "green", "ev_a", 0, -60); note(T["ev_b"], e(7, 0.2), "+9,3 %", "green", "ev_b", 0, -60)
# 8 simple
T["si_a"] = w(8, "hausse"); T["si_b"] = w(8, "statut")
kw(w(8, "hausse"), w(8, "mais"), "LA HAUSSE EST RÉELLE", "green"); kw(w(8, "mais"), w(8, "statut"), "MAIS ELLE VIENT D'ABORD", "white"); kw(w(8, "statut"), e(8, 0.4), "DU STATUT LE PLUS SIMPLE", "gold")
note(T["si_b"], e(8, 0.2), "STATUT SIMPLE", "gold", "si_a", 0, -60)
# 9 attention
T["at_a"] = w(9, "créations"); T["at_f"] = w(9, "durent")
kw(w(9, "attention"), w(9, "compte"), "ATTENTION", "red"); kw(w(9, "compte"), w(9, "pas"), "L'INSEE COMPTE DES CRÉATIONS", "white"); kw(w(9, "pas"), w(9, "emplois"), "PAS DES ENTREPRISES QUI DURENT", "gold"); kw(w(9, "emplois"), e(9, 0.4), "NI DES EMPLOIS", "red")
note(T["at_f"], e(9, 0.2), "ET APRÈS ?", "gold", "at_q", 0, -60)
# 10 provisoire
T["pr_a"] = w(10, "chiffres"); T["pr_b"] = w(10, "révisé")
kw(w(10, "chiffres"), w(10, "septembre"), "CHIFFRES PROVISOIRES", "gold"); kw(w(10, "septembre"), w(10, "révisé"), "SEPTEMBRE 2026", "white"); kw(w(10, "révisé"), e(10, 0.4), "DÉJÀ RÉVISÉ", "red")
stamp(w(10, "provisoires"), w(10, "septembre"), "PROVISOIRE", "gold", 540, 1180)
# 11 retenez
T["rt_g"] = w(11, "micro"); T["rt_b"] = w(11, "sociétés")
kw(w(11, "retenez"), w(11, "tirée"), "LA VAGUE DE CRÉATIONS", "white"); kw(w(11, "tirée"), w(11, "pas"), "TIRÉE PAR LA MICRO-ENTREPRISE", "gold"); kw(w(11, "pas"), e(11, 0.4), "PAS PAR LES SOCIÉTÉS", "blue")
note(T["rt_g"], e(11, 0.2), "MICRO", "gold", "rt_a", 0, -60); note(T["rt_b"], e(11, 0.2), "SOCIÉTÉS", "blue", "rt_b", 0, -60)
# cta
T["bubble_on"] = s(12, 0.2); T["button_on"] = w(13, "abonnez"); T["press"] = w(13, "decrypt")
note(w(12, "suffit"), e(12, 0.1), "ET VOUS ?", "gold", "bubble", 0, -70); kw(w(12, "dites"), e(12, 0.5), "COMMENTEZ", "gold")
kw(T["button_on"], e(13, 0.4), "ABONNEZ-VOUS", "red")
T["brand"] = e(13, -0.9)
B["cam"] = []; t = 0.0
while t <= DUR + 1e-6:
    p, l = cam(t); B["cam"].append([round(t, 3)] + [round(x, 3) for x in p + l]); t += 1 / 30
B["fov"] = 42
open("video/assets/beats.js", "w").write("window.BEATS=" + json.dumps(B, ensure_ascii=False) + ";")
json.dump(B, open("video/assets/beats.json", "w"), ensure_ascii=False)
print("dur", DUR, "cam keys", len(B["cam"]), "notes", len(B["notes"]), "kws", len(B["kws"]), "whoosh", T["whoosh"])
