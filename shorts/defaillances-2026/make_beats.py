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
ORDER = ["entre", "chiffre", "hausse", "tribunal", "micro", "constr", "resto", "causes", "creations", "emplois", "retenez", "cta"]
FIRST = {"entre": 0, "chiffre": 1, "hausse": 2, "tribunal": 3, "micro": 4, "constr": 5, "resto": 6, "causes": 7, "creations": 8, "emplois": 9, "retenez": 10, "cta": 11}
LAST = {"entre": 0, "chiffre": 1, "hausse": 2, "tribunal": 3, "micro": 4, "constr": 5, "resto": 6, "causes": 7, "creations": 8, "emplois": 9, "retenez": 10, "cta": 12}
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
for n in ORDER: hero(n, 0.0 if n == "entre" else s(FIRST[n]), e(LAST[n], 0.1) if n != "cta" else DUR - LOOP + 0.4)
hero("entre", DUR - LOOP - 0.6, DUR + 3)
_o = (0.5, -0.4, 25, 20, 9, 9, 3.6)
ORB = {n: _o for n in ORDER}
ORB["cta"] = (0.3, -0.3, 22, 16, 7, 7, 5.5)
START = {n: (0.0 if n == "entre" else s(FIRST[n])) for n in ORDER}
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
# 0 entre
T["en_on"] = s(0, 0.1); T["en_x"] = w(0, "défaillance")
kw(w(0, "soixante"), w(0, "entreprises"), "PLUS DE 71 000", "gold"); kw(w(0, "entreprises"), w(0, "défaillance"), "ENTREPRISES", "white"); kw(w(0, "défaillance"), w(0, "chiffre"), "EN DÉFAILLANCE", "red"); kw(w(0, "chiffre"), e(0, 0.4), "TRÈS ÉLEVÉ", "red")
note(T["en_x"], e(0, 0.2), "EN UN AN", "gold", "en_a", 0, -60)
# 1 chiffre
T["ch_d"] = s(1, 0.1); T["ch_b"] = w(1, "soixante")
stamp(w(1, "banque"), w(1, "fin"), "BANQUE DE FRANCE", "blue", 540, 1180)
kw(w(1, "fin"), w(1, "compte"), "FIN SEPT. 2026", "white"); kw(w(1, "compte"), w(1, "défaillances"), "71 139", "gold"); kw(w(1, "défaillances"), e(1, 0.4), "SUR 12 MOIS", "white")
note(T["ch_d"], e(1, 0.2), "BANQUE DE FRANCE", "white", "ch_d", 0, -60); note(T["ch_b"], e(1, 0.2), "71 139", "red", "ch_b", 0, -60)
# 2 hausse
T["ha_a0"] = s(2, 0.1); T["ha_b0"] = w(2, "quatre"); T["ha_m0"] = w(2, "vingt")
kw(w(2, "quatre"), w(2, "quun"), "+4,4 %", "red"); kw(w(2, "quun"), w(2, "environ"), "SUR UN AN", "white"); kw(w(2, "vingt"), w(2, "moyenne"), "≈ +20 %", "gold"); kw(w(2, "moyenne"), e(2, 0.4), "VS MOYENNE 2010-2019", "white")
note(T["ha_a0"], e(2, 0.2), "SEPT. 2025", "white", "ha_a", 0, -60); note(T["ha_b0"], e(2, 0.2), "SEPT. 2026", "red", "ha_b", 0, -60); note(T["ha_m0"], e(2, 0.2), "MOY. 2010-2019", "white", "ha_m", 0, -60)
# 3 tribunal
T["tb_on"] = s(3, 0.1); T["tb_d"] = w(3, "demande")
kw(w(3, "défaillance"), w(3, "entreprise"), "UNE DÉFAILLANCE", "gold"); kw(w(3, "demande"), w(3, "tribunal"), "UNE PROCÉDURE", "white"); kw(w(3, "tribunal"), e(3, 0.4), "TRIBUNAL DE COMMERCE", "red")
note(T["tb_d"], e(3, 0.2), "PROCÉDURE", "white", "tb_d", 0, -60); note(w(3, "tribunal"), e(3, 0.2), "TRIBUNAL", "red", "tb_t", 0, -60)
# 4 micro
T["mi_p"] = s(4, 0.2); T["mi_n"] = w(4, "soixantecinq"); T["mi_s"] = w(4, "petites")
kw(w(4, "toutes"), w(4, "plus"), "TOUTES PETITES STRUCTURES", "white"); kw(w(4, "soixantecinq"), w(4, "sont"), "65 633", "gold"); kw(w(4, "microentreprises"), w(4, "taille"), "MICROENTREPRISES", "white"); kw(w(4, "taille"), e(4, 0.4), "OU TAILLE INDÉTERMINÉE", "white")
note(T["mi_n"], e(4, 0.2), "65 633 SUR 71 139", "red", "mi_p", 0, -60)
# 5 constr
T["co_on"] = s(5, 0.1); T["co_b"] = w(5, "quatorze"); T["co_a"] = w(5, "recule")
kw(w(5, "construction"), w(5, "quatorze"), "LA CONSTRUCTION", "white"); kw(w(5, "quatorze"), w(5, "mais"), "14 380", "gold"); kw(w(5, "recule"), w(5, "deux"), "ELLE RECULE", "white"); kw(w(5, "deux"), e(5, 0.4), "−2,7 %", "green")
note(T["co_b"], e(5, 0.2), "14 380", "gold", "co_b", 0, -60); note(T["co_a"], e(5, 0.2), "−2,7 %", "green", "co_a", 0, -60)
# 6 resto
T["rs_on"] = s(6, 0.1); T["rs_b"] = w(6, "dix"); T["rs_a"] = w(6, "neuf")
kw(w(6, "hébergement"), w(6, "restauration"), "HÉBERGEMENT", "white"); kw(w(6, "restauration"), w(6, "progressent"), "RESTAURATION", "white"); kw(w(6, "neuf"), w(6, "avec"), "+9 %", "red"); kw(w(6, "dix"), e(6, 0.4), "≈ 10 000", "gold")
note(T["rs_a"], e(6, 0.2), "+9 %", "red", "rs_a", 0, -60); note(T["rs_b"], e(6, 0.2), "≈ 10 000", "gold", "rs_b", 0, -60)
# 7 causes
T["ca_on"] = s(7, 0.1); T["ca_s"] = w(7, "chocs"); T["ca_f"] = w(7, "fragilisé")
kw(w(7, "niveau"), w(7, "conjoncture"), "NIVEAU ÉLEVÉ", "white"); kw(w(7, "conjoncture"), w(7, "chocs"), "CONJONCTURE DÉGRADÉE", "gold"); kw(w(7, "chocs"), w(7, "fragilisé"), "CHOCS SUCCESSIFS", "red"); kw(w(7, "fragilisé"), e(7, 0.4), "ENTREPRISES FRAGILISÉES", "white")
note(T["ca_s"], e(7, 0.2), "CHOCS", "red", "ca_s", 0, -60); note(T["ca_f"], e(7, 0.2), "FRAGILISÉE", "white", "ca_x", 0, -60)
# 8 creations
T["cr_on"] = w(8, "créations"); T["cr_b"] = w(8, "douze"); T["cr_a"] = w(8, "progressé")
kw(w(8, "créations"), w(8, "progressé"), "CRÉATIONS", "green"); kw(w(8, "douze"), w(8, "sur"), "+12,2 %", "green"); kw(w(8, "sur"), w(8, "selon"), "SUR 12 MOIS", "white"); kw(w(8, "selon"), e(8, 0.4), "MÊME PUBLICATION", "white")
note(T["cr_on"], e(8, 0.2), "CRÉATIONS", "green", "cr_s", 0, -60); note(T["cr_b"], e(8, 0.2), "+12,2 %", "green", "cr_b", 0, -60)
# 9 emplois
T["em_on"] = s(9, 0.1); T["em_q"] = w(9, "emplois")
kw(w(9, "attention"), w(9, "chiffre"), "ATTENTION", "red"); kw(w(9, "combien"), w(9, "sont"), "COMBIEN D'EMPLOIS ?", "gold"); kw(w(9, "trouvé"), e(9, 0.4), "DONNÉE NON TROUVÉE", "white")
note(T["em_q"], e(9, 0.2), "NON TROUVÉ", "gold", "em_q", 0, -60)
# 10 retenez
T["rt_on"] = w(10, "défaillances"); T["rt_f0"] = w(10, "mais")
kw(w(10, "défaillances"), w(10, "mais"), "NOMBRE ÉLEVÉ", "red"); kw(w(10, "très"), e(10, 0.4), "TRÈS PETITES ENTREPRISES", "gold")
note(T["rt_f0"], e(10, 0.2), "PEU DE GRANDES", "white", "rt_f", 0, -60)
# cta
T["bubble_on"] = s(11, 0.2); T["button_on"] = w(12, "abonnez"); T["press"] = w(12, "decrypt")
note(w(11, "fermé"), e(11, 0.1), "ET VOUS ?", "gold", "bubble", 0, -70); kw(w(11, "dites"), e(11, 0.5), "COMMENTEZ", "gold")
kw(T["button_on"], e(12, 0.4), "ABONNEZ-VOUS", "red")
T["brand"] = e(12, -0.9)
B["cam"] = []; t = 0.0
while t <= DUR + 1e-6:
    p, l = cam(t); B["cam"].append([round(t, 3)] + [round(x, 3) for x in p + l]); t += 1 / 30
B["fov"] = 42
open("video/assets/beats.js", "w").write("window.BEATS=" + json.dumps(B, ensure_ascii=False) + ";")
json.dump(B, open("video/assets/beats.json", "w"), ensure_ascii=False)
print("dur", DUR, "cam keys", len(B["cam"]), "notes", len(B["notes"]), "kws", len(B["kws"]), "whoosh", T["whoosh"])
