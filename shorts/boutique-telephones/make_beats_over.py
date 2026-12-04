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
