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
