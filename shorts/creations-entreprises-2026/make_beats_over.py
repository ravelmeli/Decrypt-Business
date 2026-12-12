T["whoosh"] = s(5) - 0.55
# 0 hook
T["ho_on"] = s(0, 0.1); T["ho_a"] = w(0, "douze")
kw(w(0, "créations"), w(0, "augmentent"), "LES CRÉATIONS D'ENTREPRISES", "gold"); kw(w(0, "augmentent"), w(0, "mais"), "+12 % EN UN AN", "green"); kw(w(0, "mais"), e(0, 0.4), "SURTOUT DES MICRO-ENTREPRENEURS", "white")
note(T["ho_a"], e(0, 0.2), "+12 %", "green", "ho_a", 0, -60)
# 1 octobre
T["oc_d"] = w(1, "insee"); T["oc_n"] = w(1, "cent")
kw(w(1, "publication"), w(1, "créé"), "INSEE : 18 NOVEMBRE 2026", "gold"); kw(w(1, "créé"), w(1, "octobre"), "113 082 CRÉATIONS", "white", cnt=dict(t0=w(1, "cent"), d=1.4, to=113082, dec=0, pre="", suf=" CRÉATIONS")); kw(w(1, "octobre"), e(1, 0.4), "EN OCTOBRE 2026", "gold")
note(T["oc_d"], e(1, 0.2), "INSEE", "white", "oc_a", 0, -60)
# 2 repli
T["re_p"] = s(2, 0.1); T["re_a"] = w(2, "repli"); T["re_b"] = w(2, "cent")
kw(w(2, "repli"), w(2, "sur"), "REPLI DE −4,5 %", "red", cnt=dict(t0=w(2, "quatre"), d=0.9, to=4.5, dec=1, pre="REPLI DE −", suf=" %")); kw(w(2, "sur"), w(2, "après"), "SUR UN MOIS", "white"); kw(w(2, "après"), e(2, 0.4), "APRÈS 2 MOIS DE HAUSSE", "gold")
note(T["re_b"], e(2, 0.2), "−4,5 %", "red", "re_b", 0, -60)
# 3 douze
T["dz_a"] = w(3, "novembre"); T["dz_b"] = w(3, "progresse")
kw(w(3, "mais"), w(3, "novembre"), "SUR 12 MOIS", "white"); kw(w(3, "novembre"), w(3, "octobre"), "NOV. 2025 À OCT. 2026", "gold"); kw(w(3, "octobre"), w(3, "progresse"), "NOMBRE DE CRÉATIONS", "white"); kw(w(3, "progresse"), e(3, 0.4), "+12,1 %", "green", cnt=dict(t0=w(3, "douze", 1), d=1.0, to=12.1, dec=1, pre="+", suf=" %"))
note(T["dz_b"], e(3, 0.2), "+12,1 %", "green", "dz_b", 0, -60)
# 4 micro
T["mi_c"] = s(4, 0.1); T["mi_a"] = w(4, "micro"); T["mi_b"] = w(4, "quinze")
kw(w(4, "micro"), w(4, "vont"), "MICRO-ENTREPRENEURS", "gold"); kw(w(4, "vont"), w(4, "quinze"), "ENCORE PLUS VITE", "white"); kw(w(4, "quinze"), e(4, 0.4), "+15,2 %", "green", cnt=dict(t0=w(4, "quinze"), d=1.0, to=15.2, dec=1, pre="+", suf=" %"))
note(T["mi_c"] + 0.4, e(4, 0.2), "TOTAL +12,1 %", "white", "mi_a", 0, -60); note(T["mi_b"], e(4, 0.2), "MICRO +15,2 %", "gold", "mi_b", 0, -60)
# 5 part
T["pa_a"] = w(5, "soixante"); T["pa_b"] = w(5, "soit")
kw(w(5, "pèsent"), w(5, "sur"), "75 039 CRÉATIONS", "gold", cnt=dict(t0=w(5, "soixante"), d=1.4, to=75039, dec=0, pre="", suf=" CRÉATIONS")); kw(w(5, "sur"), w(5, "soit"), "SUR 113 000", "white"); kw(w(5, "soit"), e(5, 0.4), "2 SUR 3", "gold")
note(T["pa_b"], e(5, 0.2), "2 SUR 3", "gold", "pa_a", 0, -60)
# 6 reste
T["rs_a"] = w(6, "vingt"); T["rs_b"] = w(6, "onze", 1)
kw(w(6, "reste"), w(6, "onze", 1), "27 011 SOCIÉTÉS", "blue", cnt=dict(t0=w(6, "vingt"), d=1.2, to=27011, dec=0, pre="", suf=" SOCIÉTÉS")); kw(w(6, "onze", 1), e(6, 0.4), "11 032 INDIVIDUELLES", "violet", cnt=dict(t0=w(6, "onze", 1), d=1.0, to=11032, dec=0, pre="", suf=" INDIVIDUELLES"))
note(T["rs_a"], e(6, 0.2), "SOCIÉTÉS", "blue", "rs_a", 0, -60); note(T["rs_b"], e(6, 0.2), "EI CLASSIQUES", "violet", "rs_b", 0, -60)
# 7 evol
T["ev_a"] = w(7, "cinq"); T["ev_b"] = w(7, "neuf")
kw(w(7, "sur"), w(7, "sociétés"), "SUR 12 MOIS", "white"); kw(w(7, "sociétés"), w(7, "cinq"), "SOCIÉTÉS", "blue"); kw(w(7, "cinq"), w(7, "entreprises"), "+5,4 %", "green", cnt=dict(t0=w(7, "cinq"), d=0.9, to=5.4, dec=1, pre="+", suf=" %")); kw(w(7, "entreprises"), w(7, "neuf"), "ENTREPRISES INDIVIDUELLES", "violet"); kw(w(7, "neuf"), e(7, 0.4), "+9,3 %", "green", cnt=dict(t0=w(7, "neuf"), d=0.9, to=9.3, dec=1, pre="+", suf=" %"))
note(T["ev_a"], e(7, 0.2), "+5,4 %", "green", "ev_a", 0, -60); note(T["ev_b"], e(7, 0.2), "+9,3 %", "green", "ev_b", 0, -60)
# 8 simple
T["si_a"] = w(8, "hausse"); T["si_b"] = w(8, "statut")
kw(w(8, "hausse"), w(8, "mais"), "LA HAUSSE EST RÉELLE", "green"); kw(w(8, "mais"), w(8, "statut"), "MAIS ELLE VIENT D'ABORD", "white"); kw(w(8, "statut"), e(8, 0.4), "DU STATUT LE PLUS SIMPLE", "gold")
note(T["si_b"], e(8, 0.2), "STATUT SIMPLE", "gold", "si_a", 0, -60)
# 9 attention
T["at_a"] = w(9, "créations"); T["at_f"] = w(9, "durent")
kw(w(9, "attention"), w(9, "compte"), "ATTENTION", "red"); kw(w(9, "compte"), w(9, "pas"), "L'INSEE COMPTE DES CRÉATIONS", "white"); kw(w(9, "pas"), w(9, "emplois"), "PAS DES ENTREPRISES QUI DURENT", "gold"); kw(w(9, "emplois"), e(9, 0.4), "NI DES EMPLOIS", "red")
note(T["at_f"], e(9, 0.2), "ET APRÈS ?", "gold", "at_q", 0, -60)
# 10 provisoire
T["pr_a"] = w(10, "chiffres"); T["pr_b"] = w(10, "révisé")
kw(w(10, "chiffres"), w(10, "septembre"), "CHIFFRES PROVISOIRES", "gold"); kw(w(10, "septembre"), w(10, "révisé"), "SEPTEMBRE 2026", "white"); kw(w(10, "révisé"), e(10, 0.4), "DÉJÀ RÉVISÉ", "red")
stamp(w(10, "provisoires"), w(10, "septembre"), "PROVISOIRE", "gold", 540, 1180)
# 11 retenez
T["rt_g"] = w(11, "micro"); T["rt_b"] = w(11, "sociétés")
kw(w(11, "retenez"), w(11, "tirée"), "LA VAGUE DE CRÉATIONS", "white"); kw(w(11, "tirée"), w(11, "pas"), "TIRÉE PAR LA MICRO-ENTREPRISE", "gold"); kw(w(11, "pas"), e(11, 0.4), "PAS PAR LES SOCIÉTÉS", "blue")
note(T["rt_g"], e(11, 0.2), "MICRO", "gold", "rt_a", 0, -60); note(T["rt_b"], e(11, 0.2), "SOCIÉTÉS", "blue", "rt_b", 0, -60)
# cta
T["bubble_on"] = s(12, 0.2); T["button_on"] = w(13, "abonnez"); T["press"] = w(13, "decrypt")
note(w(12, "suffit"), e(12, 0.1), "ET VOUS ?", "gold", "bubble", 0, -70); kw(w(12, "dites"), e(12, 0.5), "COMMENTEZ", "gold")
kw(T["button_on"], e(13, 0.4), "ABONNEZ-VOUS", "red")
T["brand"] = e(13, -0.9)
