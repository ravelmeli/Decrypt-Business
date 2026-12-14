T["whoosh"] = s(4) - 0.55
# 0-1 hook
T["ho_on"] = s(0, 0.1); T["ho_up"] = w(0, "lève"); T["ho_b"] = w(0, "douze")
kw(w(0, "barrière"), w(0, "douze"), "UNE BARRIÈRE, UN BRAS QUI SE LÈVE", "white"); kw(w(0, "douze"), w(0, "chiffre"), "12,8 MILLIARDS D'EUROS", "gold", cnt=dict(t0=w(0, "douze"), d=1.2, to=12.8, dec=1, pre="", suf=" MILLIARDS D'EUROS")); kw(w(0, "chiffre"), e(0, 0.4), "DE CHIFFRE D'AFFAIRES", "white")
kw(w(1, "total"), w(1, "selon"), "SOCIÉTÉS CONCESSIONNAIRES", "white"); kw(w(1, "selon"), e(1, 0.4), "SOURCE : ART", "gold")
# 2 peage
T["pe_a"] = s(2, 0.1); T["pe_b"] = w(2, "douze")
kw(w(2, "quatrevingt"), w(2, "viennent"), "97 %", "gold", cnt=dict(t0=w(2, "quatrevingt"), d=1.0, to=97, dec=0, pre="", suf=" %")); kw(w(2, "viennent"), w(2, "douze"), "VIENNENT DES PÉAGES", "white"); kw(w(2, "douze"), e(2, 0.4), "12,4 MILLIARDS", "gold", cnt=dict(t0=w(2, "douze"), d=1.0, to=12.4, dec=1, pre="", suf=" MILLIARDS"))
# 3 charges
T["ch_a"] = w(3, "trois"); T["ch_b"] = w(3, "dont")
kw(w(3, "charges"), w(3, "trois"), "CHARGES D'EXPLOITATION", "white"); kw(w(3, "trois"), w(3, "dont"), "3,7 MILLIARDS", "red", cnt=dict(t0=w(3, "trois"), d=1.0, to=3.7, dec=1, pre="", suf=" MILLIARDS")); kw(w(3, "dont"), e(3, 0.4), "DONT 1,5 D'IMPÔTS ET TAXES", "violet")
note(T["ch_b"], e(3, 0.2), "IMPÔTS ET TAXES", "white", "ch_b", 0, -60)
# 4 ebitda
T["eb_g"] = s(4, 0.1); T["eb_a"] = w(4, "neuf"); T["eb_b"] = w(4, "soixante")
kw(w(4, "reste"), w(4, "neuf"), "RESTE : L'EBITDA", "white"); kw(w(4, "neuf"), w(4, "soit"), "9,1 MILLIARDS", "green", cnt=dict(t0=w(4, "neuf"), d=1.0, to=9.1, dec=1, pre="", suf=" MILLIARDS")); kw(w(4, "soit"), e(4, 0.4), "≈ 70 % DU CHIFFRE D'AFFAIRES", "gold")
note(T["eb_b"], e(4, 0.2), "≈ 70 %", "gold", "eb_b", 0, -60)
# 5 net
T["ne_g"] = s(5, 0.1); T["ne_a"] = w(5, "quatre")
kw(w(5, "après"), w(5, "résultat"), "APRÈS IMPÔTS ET INTÉRÊTS", "white"); kw(w(5, "résultat"), w(5, "quatre"), "RÉSULTAT NET", "white"); kw(w(5, "quatre"), e(5, 0.4), "4,3 MILLIARDS", "green", cnt=dict(t0=w(5, "quatre"), d=1.0, to=4.3, dec=1, pre="", suf=" MILLIARDS"))
# 6 divid
T["di_a"] = w(6, "quatre"); T["di_b"] = w(6, "soixantesept")
kw(w(6, "actionnaires"), w(6, "quatre"), "LES ACTIONNAIRES REÇOIVENT", "white"); kw(w(6, "quatre"), w(6, "soit"), "4,4 MILLIARDS DE DIVIDENDES", "gold", cnt=dict(t0=w(6, "quatre"), d=1.0, to=4.4, dec=1, pre="", suf=" MILLIARDS DE DIVIDENDES")); kw(w(6, "soit"), e(6, 0.4), "67,7 % DES FLUX DE TRÉSORERIE", "green", cnt=dict(t0=w(6, "soixantesept"), d=1.0, to=67.7, dec=1, pre="", suf=" % DES FLUX DE TRÉSORERIE"))
note(T["di_a"], e(6, 0.2), "DIVIDENDES", "gold", "di_a", 0, -60)
# 7 invest
T["iv_g"] = s(7, 0.1); T["iv_a"] = w(7, "élèvent")
kw(w(7, "investissements"), w(7, "élèvent"), "LES INVESTISSEMENTS", "white"); kw(w(7, "élèvent"), w(7, "surtout"), "1,3 MILLIARD", "violet", cnt=dict(t0=w(7, "élèvent"), d=0.9, to=1.3, dec=1, pre="", suf=" MILLIARD")); kw(w(7, "surtout"), e(7, 0.4), "SURTOUT DU RENOUVELLEMENT", "white")
# 8 fin
T["fi_a"] = w(8, "fin"); T["fi_b"] = w(8, "trente", 0); T["fi_c"] = w(8, "trentesix")
kw(w(8, "mais"), w(8, "fin"), "PAS UN REVENU ÉTERNEL", "red"); kw(w(8, "fin"), w(8, "trente", 0), "FIN DES CONTRATS HISTORIQUES", "white"); kw(w(8, "trente", 0), w(8, "réseau"), "ENTRE 2031 ET 2036", "gold"); kw(w(8, "réseau"), e(8, 0.4), "RÉSEAU REMIS GRATUITEMENT", "green")
# 9-10 tri
T["tr_a"] = s(9, 0.3); T["tr_n"] = w(9, "estimé"); T["tr_b"] = w(9, "cinq")
kw(w(9, "vrai"), w(9, "taux"), "LE VRAI ENJEU : LA DURÉE", "gold"); kw(w(9, "taux"), w(9, "estimé"), "TAUX DE RENTABILITÉ INTERNE", "white"); kw(w(9, "estimé"), w(9, "moyenne"), "7,9 % EN MOYENNE", "gold", cnt=dict(t0=w(9, "estimé"), d=1.0, to=7.9, dec=1, pre="", suf=" % EN MOYENNE")); kw(w(9, "moyenne"), w(9, "cinq"), "7 CONCESSIONS HISTORIQUES PRIVÉES", "white"); kw(w(9, "cinq"), e(9, 0.4), "DE 5,0 % À 9,2 %", "gold")
note(T["tr_n"], e(9, 0.2), "MOYENNE 7,9 %", "gold", "tr_a", 0, -60); note(T["tr_b"], e(9, 0.2), "5,0 %", "blue", "tr_l", 0, -60); note(T["tr_b"] + 0.6, e(9, 0.2), "9,2 %", "green", "tr_r", 0, -60)
kw(w(10, "autorité"), w(10, "difficile"), "L'ART PRÉCISE", "white"); kw(w(10, "difficile"), e(10, 0.4), "DIFFICILE DE PARLER DE SUR OU SOUS-RENTABILITÉ", "red")
# 11 attention
T["at_a"] = s(11, 0.1); T["at_b"] = w(11, "bénéfice")
kw(w(11, "attention"), w(11, "chiffres"), "ATTENTION", "red"); kw(w(11, "chiffres"), w(11, "chiffre", 1), "CHIFFRES DE 2024", "white"); kw(w(11, "chiffre", 1), w(11, "bénéfice"), "UN CHIFFRE D'AFFAIRES N'EST PAS", "white"); kw(w(11, "bénéfice"), e(11, 0.4), "UN BÉNÉFICE", "gold")
# 12 retenez
T["rt_a"] = w(12, "péage"); T["rt_b"] = w(12, "limitée")
kw(w(12, "retenez"), w(12, "mais"), "LE PÉAGE RAPPORTE BEAUCOUP", "gold"); kw(w(12, "mais"), w(12, "fin"), "MAIS C'EST UN CONTRAT LIMITÉ", "white"); kw(w(12, "fin"), e(12, 0.4), "UNE FIN PROGRAMMÉE", "red")
note(T["rt_a"], e(12, 0.2), "PÉAGE", "gold", "rt_a", 0, -60); note(T["rt_b"], e(12, 0.2), "FIN DU CONTRAT", "red", "rt_b", 0, -60)
# cta
T["bubble_on"] = s(13, 0.2); T["button_on"] = w(14, "abonnez"); T["press"] = w(14, "decrypt")
note(w(13, "autoroutes"), e(13, 0.1), "ET VOUS ?", "gold", "bubble", 0, -70); kw(w(13, "dites"), e(13, 0.5), "COMMENTEZ", "gold")
kw(T["button_on"], e(14, 0.4), "ABONNEZ-VOUS", "red")
T["brand"] = e(14, -0.9)
