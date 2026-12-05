T["whoosh"] = s(5) - 0.55
# 0 hook
T["ho_a"] = w(0, "robinet"); T["ho_b"] = w(0, "bouteille")
kw(w(0, "litre"), w(0, "robinet"), "UN LITRE D'EAU", "white"); kw(w(0, "robinet"), w(0, "bouteille"), "DU ROBINET : ≈ 0,5 CENTIME", "gold"); kw(w(0, "bouteille"), w(0, "quarante"), "EN BOUTEILLE ?", "white"); kw(w(0, "quarante"), e(0, 0.4), "PLUS DE 40 FOIS PLUS", "red")
note(T["ho_a"], e(0, 0.2), "ROBINET", "white", "ho_a", 0, -60); note(T["ho_b"], e(0, 0.2), "BOUTEILLE", "gold", "ho_b", 0, -60)
# 1-2 robinet
T["ro_d"] = w(1, "observatoire"); T["ro_c"] = w(1, "cube"); T["ro_p"] = w(2, "demicentime")
stamp(w(1, "observatoire"), w(1, "prix"), "SISPEA", "blue", 540, 1180)
kw(w(1, "prix"), w(1, "quatre", 0), "PRIX MOYEN DU ROBINET", "white"); kw(w(1, "quatre", 0), w(1, "cube"), "≈ 4,70 À 4,90 € LE M³", "gold"); kw(w(1, "cube"), e(1, 0.4), "ASSAINISSEMENT COMPRIS", "white")
kw(w(2, "mille"), w(2, "demicentime"), "1 M³ = 1 000 LITRES", "white"); kw(w(2, "demicentime"), e(2, 0.4), "≈ 0,5 CENTIME LE LITRE", "green")
note(T["ro_d"], e(2, 0.2), "OBSERVATOIRE", "white", "ro_d", 0, -60); note(T["ro_c"], e(2, 0.2), "1 M³", "white", "ro_c", 0, -60); note(T["ro_p"], e(2, 0.2), "0,5 CENTIME", "green", "ro_p", 0, -60)
# 3-4 bouteilles
T["bo_a"] = w(3, "vingt"); T["bo_b"] = w(3, "premium"); T["bo_q"] = w(4, "sources")
kw(w(3, "comparatifs"), w(3, "vingt"), "DES COMPARATIFS", "white"); kw(w(3, "vingt"), w(3, "premium"), "DE 0,20 € LE LITRE (PREMIER PRIX)", "gold"); kw(w(3, "premium"), e(3, 0.4), "À PLUS DE 1,50 € (PREMIUM)", "gold")
kw(w(4, "comparatifs"), w(4, "sources"), "SANS SOURCES CITÉES", "red"); kw(w(4, "sources"), e(4, 0.4), "ORDRES DE GRANDEUR", "white")
note(T["bo_a"], e(4, 0.2), "PREMIER PRIX", "white", "bo_a", 0, -60); note(T["bo_b"], e(4, 0.2), "PREMIUM", "gold", "bo_b", 0, -60); note(T["bo_q"], e(4, 0.2), "SOURCES ?", "red", "bo_q", 0, -60)
# 5 ecart
T["ec_b"] = w(5, "vingt"); T["ec_t"] = w(5, "robinet"); 
kw(w(5, "bouteille"), w(5, "robinet"), "BOUTEILLE À 0,20 €", "gold"); kw(w(5, "robinet"), w(5, "quarante"), "VS ROBINET", "white"); kw(w(5, "quarante"), w(5, "calcul"), "PLUS DE 40 FOIS", "red"); kw(w(5, "calcul"), e(5, 0.4), "C'EST MON CALCUL", "white")
note(T["ec_b"], e(5, 0.2), "BOUTEILLE", "gold", "ec_b", 0, -60); note(T["ec_t"], e(5, 0.2), "ROBINET", "white", "ec_a", 0, -60)
# 6-7 conso
T["co_on"] = w(6, "cent"); T["co_c"] = w(7, "vingtsept"); T["co_o"] = w(7, "moins")
kw(w(6, "français"), w(6, "cent"), "LES FRANÇAIS BOIRAIENT", "white"); kw(w(6, "cent"), w(6, "selon"), "135 LITRES PAR AN", "gold"); kw(w(6, "selon"), e(6, 0.4), "ESTIMATION JEAN-JAURÈS", "white")
kw(w(7, "vingt"), w(7, "vingtsept"), "À 0,20 € LE LITRE", "white"); kw(w(7, "vingtsept"), w(7, "contre"), "≈ 27 € PAR AN", "red"); kw(w(7, "contre"), e(7, 0.4), "CONTRE < 1 € AU ROBINET", "green")
note(T["co_on"], e(6, 0.2), "135 LITRES", "gold", "co_b", 0, -60); note(T["co_c"], e(7, 0.2), "27 €", "red", "co_c", 0, -60); note(T["co_o"], e(7, 0.2), "< 1 €", "green", "co_o", 0, -60)
# 8 pourquoi
T["po_a"] = w(8, "emballage"); T["po_b"] = w(8, "transport"); T["po_c"] = w(8, "marketing"); T["po_q"] = w(8, "décomposition")
kw(w(8, "pourquoi"), w(8, "emballage"), "POURQUOI CET ÉCART ?", "white"); kw(w(8, "emballage"), w(8, "transport"), "L'EMBALLAGE ?", "gold"); kw(w(8, "transport"), w(8, "marketing"), "LE TRANSPORT ?", "gold"); kw(w(8, "marketing"), w(8, "décomposition"), "LE MARKETING ?", "gold"); kw(w(8, "décomposition"), e(8, 0.4), "AUCUNE DÉCOMPOSITION TROUVÉE", "red")
note(T["po_a"], e(8, 0.2), "EMBALLAGE", "gold", "po_a", 0, -60); note(T["po_b"], e(8, 0.2), "TRANSPORT", "gold", "po_b", 0, -60); note(T["po_c"], e(8, 0.2), "MARKETING", "gold", "po_c", 0, -60); note(T["po_q"], e(8, 0.2), "ON AVANCE", "red", "po_q", 0, -60)
# 9 plastique
T["pl_on"] = s(9, 0.1); T["pl_p"] = w(9, "cinquantehuit")
stamp(w(9, "ademe"), w(9, "trois"), "ADEME", "blue", 540, 1180)
kw(w(9, "plastique"), w(9, "trois"), "CÔTÉ PLASTIQUE", "white"); kw(w(9, "trois"), w(9, "dont"), "350 000 TONNES PAR AN", "gold"); kw(w(9, "dont"), e(9, 0.4), "58 % COLLECTÉES EN 2024", "green")
note(T["pl_p"], e(9, 0.2), "58 % COLLECTÉES", "green", "pl_p", 0, -60); note(T["pl_on"] + 0.4, e(9, 0.2), "BOUTEILLES PLASTIQUE (TOUTES BOISSONS)", "white", "pl_b", 0, -60)
# 10 limites
T["li_a"] = w(10, "robinet"); T["li_b"] = w(10, "bouteille")
kw(w(10, "attention"), w(10, "robinet"), "ORDRES DE GRANDEUR", "red"); kw(w(10, "robinet"), w(10, "bouteille"), "ROBINET : SELON LES COMMUNES", "white"); kw(w(10, "bouteille"), e(10, 0.4), "BOUTEILLE : SELON LA MARQUE", "gold")
note(T["li_a"], e(10, 0.2), "SELON LA COMMUNE", "white", "li_a", 0, -60); note(T["li_b"], e(10, 0.2), "SELON LA MARQUE", "gold", "li_b", 0, -60)
# 11 retenez
T["rt_a"] = w(11, "robinet"); T["rt_q"] = w(11, "détail")
kw(w(11, "retenez"), w(11, "dizaines"), "EN BOUTEILLE", "white"); kw(w(11, "dizaines"), w(11, "mais"), "DES DIZAINES DE FOIS PLUS CHER", "red"); kw(w(11, "mais"), e(11, 0.4), "DÉTAIL DU PRIX : INTROUVABLE", "gold")
note(T["rt_a"], e(11, 0.2), "ROBINET", "white", "rt_a", 0, -60); note(T["rt_q"], e(11, 0.2), "DÉTAIL ?", "gold", "rt_q", 0, -60)
# cta
T["bubble_on"] = s(12, 0.2); T["button_on"] = w(13, "abonnez"); T["press"] = w(13, "decrypt")
note(w(12, "semaine"), e(12, 0.1), "ET VOUS ?", "gold", "bubble", 0, -70); kw(w(12, "dites"), e(12, 0.5), "COMMENTEZ", "gold")
kw(T["button_on"], e(13, 0.4), "ABONNEZ-VOUS", "red")
T["brand"] = e(13, -0.9)
