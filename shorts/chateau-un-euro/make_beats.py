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
ORDER = ["annonce", "encheres", "depart", "facture", "entretien", "belgique", "villedieu", "pont", "charge", "retenez", "cta"]
FIRST = {"annonce": 0, "encheres": 1, "depart": 2, "facture": 3, "entretien": 4, "belgique": 5, "villedieu": 6, "pont": 7, "charge": 8, "retenez": 9, "cta": 10}
LAST = {"annonce": 0, "encheres": 1, "depart": 2, "facture": 3, "entretien": 4, "belgique": 5, "villedieu": 6, "pont": 7, "charge": 8, "retenez": 9, "cta": 11}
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
for n in ORDER: hero(n, 0.0 if n == "annonce" else s(FIRST[n]), e(LAST[n], 0.1) if n != "cta" else DUR - LOOP + 0.4)
hero("annonce", DUR - LOOP - 0.6, DUR + 3)
_o = (0.5, -0.4, 25, 20, 9, 9, 3.6)
ORB = {n: _o for n in ORDER}
ORB["cta"] = (0.3, -0.3, 22, 16, 7, 7, 5.5)
START = {n: (0.0 if n == "annonce" else s(FIRST[n])) for n in ORDER}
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
# 0 annonce
T["an_on"] = s(0, 0.1); T["sg_on"] = w(0, "euro")
kw(w(0, "château"), w(0, "euro"), "UN CHÂTEAU", "white"); kw(w(0, "euro"), w(0, "existe"), "À 1 €", "gold"); kw(w(0, "existe"), e(0, 0.4), "L'ANNONCE EXISTE", "red")
note(s(0, 0.7), e(0, 0.2), "CHÂTEAU", "white", "an_c", 0, -60); note(T["sg_on"], e(0, 0.2), "1 €", "gold", "an_s", 0, -60)
# 1 encheres
T["en_g"] = w(1, "enchères"); T["en_lo"] = w(1, "mise"); T["en_hi"] = w(1, "affiché")
kw(w(1, "blancafort"), w(1, "enchères"), "BLANCAFORT", "white"); kw(w(1, "enchères"), w(1, "mise"), "AUX ENCHÈRES", "gold"); kw(w(1, "mise"), w(1, "alors"), "MISE À PRIX : 1 €", "green"); kw(w(1, "alors"), e(1, 0.4), "AFFICHÉ : 4,95 M€", "red")
note(T["en_lo"], e(1, 0.2), "1 €", "green", "en_a", 0, -60); note(T["en_hi"], e(1, 0.2), "4,95 M€", "red", "en_b", 0, -60)
# 2 depart
T["dp_on"] = w(2, "mise"); T["dp_doc"] = w(2, "résultat")
kw(w(2, "attention"), w(2, "euro"), "ATTENTION", "red"); kw(w(2, "euro"), w(2, "pas"), "1 € = MISE DE DÉPART", "gold"); kw(w(2, "pas"), w(2, "résultat"), "PAS LE PRIX FINAL", "red"); kw(w(2, "résultat"), e(2, 0.4), "RÉSULTAT INTROUVABLE", "white")
note(T["dp_on"], e(2, 0.2), "MISE DE DÉPART", "gold", "dp_c", 0, -60); note(T["dp_doc"], e(2, 0.2), "RÉSULTAT ?", "white", "dp_d", 0, -60)
# 3 facture
T["fa_c"] = w(3, "prix"); T["fa_t"] = w(3, "début")
kw(w(3, "prix"), w(3, "début"), "PRIX D'ACHAT", "gold"); kw(w(3, "début"), e(3, 0.4), "LE DÉBUT DE LA FACTURE", "red")
note(T["fa_c"], e(3, 0.2), "ACHAT", "gold", "fa_a", 0, -60); note(T["fa_t"], e(3, 0.2), "FACTURE", "red", "fa_b", 0, -60)
# 4 entretien
T["et_lo"] = w(4, "vingt"); T["et_hi"] = w(4, "cent")
stamp(w(4, "seloger"), w(4, "entretien"), "SELOGER 2020", "blue", 540, 1180)
kw(w(4, "entretien"), w(4, "entre"), "L'ENTRETIEN", "white"); kw(w(4, "entre"), w(4, "cent"), "DE 20 000 €", "green"); kw(w(4, "cent"), e(4, 0.4), "À 150 000 € PAR AN", "red")
note(T["et_lo"], e(4, 0.2), "20 000 €", "green", "et_a", 0, -60); note(T["et_hi"], e(4, 0.2), "150 000 €", "red", "et_b", 0, -60)
# 5 belgique
T["be_tw"] = w(5, "château", 0); T["be_h"] = w(5, "quatre"); T["be_t"] = w(5, "quarante")
stamp(w(5, "rtbf"), w(5, "château"), "RTBF 2025", "blue", 540, 1180)
kw(w(5, "belgique"), w(5, "environ"), "BELGIQUE", "white"); kw(w(5, "environ"), w(5, "quarante"), "CHAUFFAGE : ≈ 4 000 €", "gold"); kw(w(5, "quarante"), e(5, 0.4), "TOIT D'UNE TOURELLE : 40 000 €", "red")
note(T["be_h"], e(5, 0.2), "4 000 €", "gold", "be_a", 0, -60); note(T["be_t"], e(5, 0.2), "40 000 €", "red", "be_b", 0, -60)
# 6 villedieu
T["vi_r"] = w(6, "château"); T["vi_c"] = w(6, "acheté"); T["vi_k"] = w(6, "dix")
kw(w(6, "villedieusurindre"), w(6, "acheté"), "VILLEDIEU-SUR-INDRE", "white"); kw(w(6, "acheté"), w(6, "toits"), "EN RUINE POUR 100 €", "gold"); kw(w(6, "toits"), w(6, "moins"), "TOITS DÉTRUITS", "red"); kw(w(6, "moins"), e(6, 0.4), "10 ANS DE TRAVAUX", "red")
note(T["vi_c"], e(6, 0.2), "100 €", "gold", "vi_a", 0, -60); note(T["vi_k"], e(6, 0.2), "10 ANS", "red", "vi_b", 0, -60)
# 7 pont
T["po_br"] = w(7, "pont"); T["po_pie"] = w(7, "aide")
kw(w(7, "restaurer"), w(7, "million"), "RESTAURER UN PONT", "white"); kw(w(7, "million"), w(7, "aide"), "≈ 1 M€", "red"); kw(w(7, "aide"), w(7, "mais"), "AIDE JUSQU'À 75 %", "green"); kw(w(7, "mais"), w(7, "ouvert"), "SI CLASSÉ", "gold"); kw(w(7, "ouvert"), e(7, 0.4), "ET OUVERT AU PUBLIC", "gold")
note(T["po_br"], e(7, 0.2), "1 M€", "red", "po_a", 0, -60); note(T["po_pie"], e(7, 0.2), "75 %", "green", "po_b", 0, -60)
# 8 charge
T["ch_on"] = s(8, 0.1)
kw(w(8, "sans"), w(8, "tout"), "SANS REVENUS", "red"); kw(w(8, "abord"), e(8, 0.4), "UNE CHARGE", "gold")
note(w(8, "charge"), e(8, 0.2), "CHARGE", "red", "ch_a", 0, -60)
# 9 retenez
T["rt_k"] = w(9, "ticket"); T["rt_y"] = w(9, "chaque")
kw(w(9, "prix"), w(9, "ticket"), "PRIX D'ACHAT", "white"); kw(w(9, "ticket"), w(9, "vrai"), "= TICKET D'ENTRÉE", "gold"); kw(w(9, "vrai"), e(9, 0.4), "LE VRAI PRIX : CHAQUE ANNÉE", "red")
note(T["rt_k"], e(9, 0.2), "TICKET", "gold", "rt_a", 0, -60); note(T["rt_y"], e(9, 0.2), "CHAQUE ANNÉE", "red", "rt_b", 0, -60)
# cta
T["bubble_on"] = s(10, 0.2); T["button_on"] = w(11, "abonnez"); T["press"] = w(11, "decrypt")
note(w(10, "prendriez"), e(10, 0.1), "ET VOUS ?", "gold", "bubble", 0, -70); kw(w(10, "dites"), e(10, 0.5), "COMMENTEZ", "gold")
kw(T["button_on"], e(11, 0.4), "ABONNEZ-VOUS", "red")
T["brand"] = e(11, -0.9)
B["cam"] = []; t = 0.0
while t <= DUR + 1e-6:
    p, l = cam(t); B["cam"].append([round(t, 3)] + [round(x, 3) for x in p + l]); t += 1 / 30
B["fov"] = 42
open("video/assets/beats.js", "w").write("window.BEATS=" + json.dumps(B, ensure_ascii=False) + ";")
json.dump(B, open("video/assets/beats.json", "w"), ensure_ascii=False)
print("dur", DUR, "cam keys", len(B["cam"]), "notes", len(B["notes"]), "kws", len(B["kws"]), "whoosh", T["whoosh"])
