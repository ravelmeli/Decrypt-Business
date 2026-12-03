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
