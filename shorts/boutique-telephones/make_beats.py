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
ORDER = ["vedette", "smart", "access", "sources", "logique", "compare", "comptoir", "offerts", "suggere", "retenez", "cta"]
FIRST = {"vedette": 0, "smart": 1, "access": 2, "sources": 3, "logique": 4, "compare": 5, "comptoir": 6, "offerts": 7, "suggere": 8, "retenez": 9, "cta": 10}
LAST = {"vedette": 0, "smart": 1, "access": 2, "sources": 3, "logique": 4, "compare": 5, "comptoir": 6, "offerts": 7, "suggere": 8, "retenez": 9, "cta": 11}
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
for n in ORDER: hero(n, 0.0 if n == "vedette" else s(FIRST[n]), e(LAST[n], 0.1) if n != "cta" else DUR - LOOP + 0.4)
hero("vedette", DUR - LOOP - 0.6, DUR + 3)
_o = (0.5, -0.4, 25, 20, 9, 9, 3.6)
ORB = {n: _o for n in ORDER}
ORB["cta"] = (0.3, -0.3, 22, 16, 7, 7, 5.5)
START = {n: (0.0 if n == "vedette" else s(FIRST[n])) for n in ORDER}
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
# 0 vedette
T["ve_b"] = s(0, 0.1); T["ve_p"] = w(0, "produit"); T["ve_q"] = w(0, "rapporte")
kw(w(0, "boutique"), w(0, "produit"), "BOUTIQUE DE TÉLÉPHONES", "white"); kw(w(0, "produit"), w(0, "pas"), "LE PRODUIT VEDETTE", "gold"); kw(w(0, "pas"), e(0, 0.4), "PAS LE PLUS RENTABLE", "red")
note(T["ve_p"], e(0, 0.2), "VEDETTE", "gold", "ve_p", 0, -60)
# 1 smart
T["sm_p"] = s(1, 0.1); T["sm_b"] = w(1, "faible")
kw(w(1, "selon"), w(1, "marge"), "SELON PLUSIEURS SITES", "white"); kw(w(1, "marge"), w(1, "faible"), "MARGE DU REVENDEUR", "white"); kw(w(1, "faible"), e(1, 0.4), "FAIBLE", "red")
note(T["sm_p"], e(1, 0.2), "SMARTPHONE NEUF", "white", "sm_p", 0, -60); note(T["sm_b"], e(1, 0.2), "FAIBLE", "red", "sm_b", 0, -60)
# 2 access
T["ac_on"] = s(2, 0.1); T["ac_c"] = w(2, "coques"); T["ac_e"] = w(2, "écouteurs"); T["ac_h"] = w(2, "chargeurs"); T["ac_b"] = w(2, "nettement")
kw(w(2, "accessoires"), w(2, "coques"), "SUR LES ACCESSOIRES", "white"); kw(w(2, "serait"), w(2, "nettement"), "ELLE SERAIT", "white"); kw(w(2, "nettement"), e(2, 0.4), "NETTEMENT PLUS ÉLEVÉE", "green")
note(T["ac_on"], e(2, 0.2), "SMARTPHONE", "white", "ac_g", 0, -60); note(T["ac_b"], e(2, 0.2), "PLUS ÉLEVÉE (SERAIT)", "green", "ac_b", 0, -60)
# 3 sources
T["so_d"] = s(3, 0.1); T["so_q"] = w(3, "concordent"); T["so_x"] = w(3, "aucun")
kw(w(3, "source"), w(3, "concordent"), "AUCUNE SOURCE", "red"); kw(w(3, "concordent"), w(3, "cite"), "CHIFFRES DIVERGENTS", "gold"); kw(w(3, "aucun"), e(3, 0.4), "AUCUN CHIFFRE CITÉ", "white")
note(T["so_d"], e(3, 0.2), "SITES PRO", "white", "so_d", 0, -60); note(T["so_q"], e(3, 0.2), "NE CONCORDENT PAS", "gold", "so_q", 0, -60)
# 4 logique
T["lo_p"] = w(4, "téléphone"); T["lo_c"] = w(4, "client"); T["lo_a"] = w(4, "accessoire"); T["lo_m"] = w(4, "marge")
kw(w(4, "téléphone"), w(4, "client"), "LE TÉLÉPHONE FAIT VENIR", "white"); kw(w(4, "client"), w(4, "accessoire"), "LE CLIENT", "gold"); kw(w(4, "accessoire"), w(4, "marge"), "L'ACCESSOIRE FAIT", "white"); kw(w(4, "marge"), e(4, 0.4), "LA MARGE", "gold")
note(T["lo_p"], e(4, 0.2), "TÉLÉPHONE", "white", "lo_p", 0, -60); note(T["lo_c"], e(4, 0.2), "CLIENT", "gold", "lo_c", 0, -60); note(T["lo_m"], e(4, 0.2), "MARGE", "gold", "lo_m", 0, -60)
# 5 compare
T["cm_p"] = s(5, 0.1); T["cm_m"] = w(5, "compare")
kw(w(5, "compare"), w(5, "laisse"), "COMPARÉ PARTOUT EN LIGNE", "white"); kw(w(5, "peu"), w(5, "manoeuvre"), "PEU DE MARGE", "red"); kw(w(5, "manoeuvre"), e(5, 0.4), "DE MANOEUVRE", "red")
note(T["cm_m"], e(5, 0.2), "COMPARÉ EN LIGNE", "white", "cm_m", 0, -60)
# 6 comptoir
T["cp_on"] = s(6, 0.1); T["cp_a"] = w(6, "comptoir"); T["cp_p"] = w(6, "moment")
kw(w(6, "beaucoup"), w(6, "propose"), "COMPARÉ BEAUCOUP MOINS", "white"); kw(w(6, "propose"), w(6, "moment"), "PROPOSÉ AU COMPTOIR", "gold"); kw(w(6, "moment"), e(6, 0.4), "AU MOMENT DE PAYER", "red")
note(T["cp_a"], e(6, 0.2), "AU COMPTOIR", "gold", "cp_c", 0, -60)
# 7 offerts
T["of_p"] = s(7, 0.1); T["of_g"] = w(7, "offrent")
stamp(w(7, "site"), w(7, "relève"), "SITE DE NÉGOCIATION", "blue", 540, 1180)
kw(w(7, "offrent"), w(7, "fin"), "OFFERTS FACILEMENT", "green"); kw(w(7, "fin"), w(7, "pour"), "EN FIN DE DISCUSSION", "white"); kw(w(7, "conclure"), e(7, 0.4), "POUR CONCLURE LA VENTE", "gold")
note(T["of_g"], e(7, 0.2), "OFFERT", "green", "of_g", 0, -60)
# 8 suggere
T["su_b"] = w(8, "confortable"); T["su_q"] = w(8, "chiffrer")
kw(w(8, "suggère"), w(8, "confortable"), "CELA SUGGÈRE", "white"); kw(w(8, "confortable"), w(8, "sans"), "MARGE CONFORTABLE", "green"); kw(w(8, "sans"), e(8, 0.4), "SANS LA CHIFFRER", "red")
note(T["su_q"], e(8, 0.2), "NON CHIFFRÉ", "gold", "su_q", 0, -60)
# 9 retenez
T["rt_p"] = s(9, 0.1); T["rt_a"] = w(9, "autour")
kw(w(9, "téléphone"), w(9, "autour"), "LE TÉLÉPHONE ATTIRE", "white"); kw(w(9, "autour"), w(9, "serait"), "AUTOUR DE LUI", "gold"); kw(w(9, "serait"), e(9, 0.4), "SERAIT PLUS FORTE", "green")
note(T["rt_a"], e(9, 0.2), "ACCESSOIRES", "gold", "rt_p", 0, -60)
# cta
T["bubble_on"] = s(10, 0.2); T["button_on"] = w(11, "abonnez"); T["press"] = w(11, "decrypt")
note(w(10, "accessoires"), e(10, 0.1), "ET VOUS ?", "gold", "bubble", 0, -70); kw(w(10, "dites"), e(10, 0.5), "COMMENTEZ", "gold")
kw(T["button_on"], e(11, 0.4), "ABONNEZ-VOUS", "red")
T["brand"] = e(11, -0.9)
B["cam"] = []; t = 0.0
while t <= DUR + 1e-6:
    p, l = cam(t); B["cam"].append([round(t, 3)] + [round(x, 3) for x in p + l]); t += 1 / 30
B["fov"] = 42
open("video/assets/beats.js", "w").write("window.BEATS=" + json.dumps(B, ensure_ascii=False) + ";")
json.dump(B, open("video/assets/beats.json", "w"), ensure_ascii=False)
print("dur", DUR, "cam keys", len(B["cam"]), "notes", len(B["notes"]), "kws", len(B["kws"]), "whoosh", T["whoosh"])
