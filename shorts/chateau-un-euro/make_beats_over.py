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
