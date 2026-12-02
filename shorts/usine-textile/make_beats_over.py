T["whoosh"] = s(3) - 0.55
# 0 tshirt
T["ts_on"] = s(0, 0.1); T["tg_on"] = w(0, "vingtneuf")
kw(w(0, "t-shirt"), w(0, "vingtneuf"), "UN T-SHIRT", "white"); kw(w(0, "vingtneuf"), w(0, "combien"), "29 €", "gold"); kw(w(0, "combien"), e(0, 0.4), "QUI TOUCHE QUOI ?", "red")
note(s(0, 0.7), e(0, 0.2), "T-SHIRT", "white", "ts_s", 0, -60); note(T["tg_on"], e(0, 0.2), "29 €", "gold", "ts_t", 0, -60)
# 1 detail
T["de_on"] = s(1, 0.3); T["de_seg"] = w(1, "soixante")
stamp(w(1, "statista"), w(1, "repris"), "STATISTA 2022", "blue", 540, 1180)
kw(w(1, "fabriqué"), w(1, "vendu"), "FABRIQUÉ AU BANGLADESH", "white"); kw(w(1, "vendu"), w(1, "commerce"), "VENDU 29 €", "gold"); kw(w(1, "commerce"), w(1, "soixante"), "LE COMMERCE DE DÉTAIL", "white"); kw(w(1, "soixante"), e(1, 0.4), "≈ 60 % DU PRIX", "red")
note(T["de_on"], e(1, 0.2), "BOUTIQUE", "white", "de_s", 0, -60); note(T["de_seg"], e(1, 0.2), "≈ 60 %", "red", "de_c", 0, -60)
# 2 repart
T["rp_m"] = w(2, "marque"); T["rp_p"] = w(2, "matières"); T["rp_t"] = w(2, "transport")
kw(w(2, "marque"), w(2, "matières"), "MARQUE : 12 %", "gold"); kw(w(2, "matières"), w(2, "transport"), "MATIÈRES : 12 %", "white"); kw(w(2, "transport"), e(2, 0.4), "TRANSPORT : 8 %", "white")
note(T["rp_m"], e(2, 0.2), "MARQUE", "gold", "rp_a", 0, -60); note(T["rp_p"], e(2, 0.2), "MATIÈRES", "white", "rp_b", 0, -60); note(T["rp_t"], e(2, 0.2), "TRANSPORT", "white", "rp_c", 0, -60)
# 3 usine
T["us_b"] = w(3, "bénéfice"); T["us_s"] = w(3, "salaires")
stamp(w(3, "selon"), w(3, "campaign"), "CLEAN CLOTHES CAMPAIGN", "blue", 540, 1180)
kw(w(3, "bénéfice"), w(3, "salaires"), "USINE : 5 %", "gold"); kw(w(3, "salaires"), w(3, "selon"), "SALAIRES : 0,6 %", "red")
note(T["us_b"], e(3, 0.2), "USINE 5 %", "gold", "us_a", 0, -60); note(T["us_s"], e(3, 0.2), "SALAIRES 0,6 %", "red", "us_c", 0, -60)
# 4 rapport
T["ra_on"] = s(4, 0.1)
stamp(w(4, "public"), w(4, "publié"), "PUBLIC EYE + CCC", "blue", 540, 1180)
kw(w(4, "rapport"), w(4, "publié"), "UN RAPPORT", "white"); kw(w(4, "publié"), w(4, "donne"), "MAI 2026", "gold"); kw(w(4, "donne"), e(4, 0.4), "UN AUTRE ANGLE", "white")
note(T["ra_on"], e(4, 0.2), "RAPPORT 2026", "gold", "ra_d", 0, -60)
# 5 prix
T["pr_on"] = s(5, 0.2); T["pr_a"] = w(5, "passé"); T["pr_b"] = w(5, "à")
kw(w(5, "prix"), w(5, "passé"), "IMPORT UE : T-SHIRT COTON", "white"); kw(w(5, "passé"), w(5, "à"), "2001 : 2,15 $", "gold"); kw(w(5, "à"), e(5, 0.4), "2024 : 2,67 $", "red")
note(T["pr_a"], e(5, 0.2), "2001", "gold", "pr_x", 0, -60); note(T["pr_b"], e(5, 0.2), "2024", "red", "pr_y", 0, -60)
# 6 bangla
T["ba_p"] = w(6, "soixante"); T["ba_b"] = w(6, "à")
kw(w(6, "bangladesh"), w(6, "soixante"), "BANGLADESH", "gold"); kw(w(6, "soixante"), w(6, "à"), "61 % DES IMPORTS", "red"); kw(w(6, "à"), e(6, 0.4), "2,06 $ EN MOYENNE", "white")
note(T["ba_p"], e(6, 0.2), "61 %", "red", "ba_a", 0, -60); note(T["ba_b"], e(6, 0.2), "2,06 $", "white", "ba_c", 0, -60)
# 7 salaires
T["sa_c"] = w(7, "salaires"); T["sa_s"] = w(7, "douze"); T["sa_k"] = w(7, "salaire", 1); T["sa_d"] = w(7, "marques"); T["sa_x"] = w(7, "contestent")
kw(w(7, "salaires"), w(7, "douze"), "LES SALAIRES", "white"); kw(w(7, "douze"), w(7, "salaire", 1), "12 % DU PRIX D'EXPORT", "red"); kw(w(7, "salaire", 1), w(7, "marques"), "MINIMUM ≈ 105 $ / MOIS", "gold"); kw(w(7, "marques"), w(7, "sauf"), "LES MARQUES CONTESTENT", "red"); kw(w(7, "sauf"), e(7, 0.4), "SAUF FAST RETAILING", "white")
note(T["sa_s"], e(7, 0.2), "12 %", "red", "sa_a", 0, -60); note(T["sa_k"], e(7, 0.2), "105 $ / MOIS", "gold", "sa_b", 0, -60); note(T["sa_x"], e(7, 0.2), "CONTESTÉ", "red", "sa_d", 0, -60)
# 8 bases
T["bs_a"] = w(8, "lun"); T["bs_b"] = w(8, "lautre")
kw(w(8, "deux"), w(8, "pas"), "DEUX POURCENTAGES", "white"); kw(w(8, "pas"), w(8, "lun"), "PAS LA MÊME BASE", "red"); kw(w(8, "lun"), w(8, "lautre"), "0,6 % DU PRIX EN MAGASIN", "gold"); kw(w(8, "lautre"), e(8, 0.4), "12 % DU PRIX D'EXPORT", "green")
note(T["bs_a"], e(8, 0.2), "MAGASIN", "gold", "bs_x", 0, -60); note(T["bs_b"], e(8, 0.2), "SORTIE D'USINE", "green", "bs_y", 0, -60)
# 9 apres
T["ap_on"] = w(9, "valeur"); T["ap_s"] = w(9, "après")
kw(w(9, "essentiel"), w(9, "joue"), "L'ESSENTIEL DE LA VALEUR", "gold"); kw(w(9, "joue"), w(9, "après"), "SE JOUE", "white"); kw(w(9, "après"), e(9, 0.4), "APRÈS L'USINE", "red")
note(T["ap_on"], e(9, 0.2), "USINE", "white", "ap_f", 0, -60); note(T["ap_s"], e(9, 0.2), "MARQUE + VENTE", "gold", "ap_b", 0, -60)
# 10 retenez
T["rt_c"] = s(10, 0.3); T["rt_t"] = w(10, "étiquette"); T["rt_a"] = w(10, "cousent")
kw(w(10, "sur"), w(10, "part"), "SUR UNE ÉTIQUETTE", "white"); kw(w(10, "ceux"), w(10, "plus"), "CEUX QUI COUSENT", "gold"); kw(w(10, "plus"), e(10, 0.4), "LA PLUS PETITE PART", "red")
note(T["rt_a"], e(10, 0.2), "SALAIRES", "red", "rt_s", 0, -60)
# cta
T["bubble_on"] = s(11, 0.2); T["button_on"] = w(12, "abonnez"); T["press"] = w(12, "decrypt")
note(w(11, "ouvrier"), e(11, 0.1), "ET VOUS ?", "gold", "bubble", 0, -70); kw(w(11, "dites"), e(11, 0.5), "COMMENTEZ", "gold")
kw(T["button_on"], e(12, 0.4), "ABONNEZ-VOUS", "red")
T["brand"] = e(12, -0.9)
