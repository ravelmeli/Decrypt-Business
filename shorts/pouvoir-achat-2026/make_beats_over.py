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
