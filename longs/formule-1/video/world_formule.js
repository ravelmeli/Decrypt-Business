      /* =====================================================================
         FORMULE 1 : 9 places (one per chapter), same engine as Black Friday / Noël
         ===================================================================== */
      const barG = (b, t, t0, h, d = 0.9, t1 = null) => { const k = eOut(prog(t, t0, d)) * (t1 == null ? 1 : 1 - eOut(prog(t, t1, 0.3))); b.visible = k > 0.01; b.scale.y = Math.max(0.001, h * k); };
      const ghostify = (g, op = 0.3) => g.traverse((o) => { if (o.material) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = op; } });
      // low-poly F1 car, length along X
      const carB = (p, col = "#e8483c", s = 1) => { const g = grp(p); g.scale.setScalar(s); const bm = mat(col, { roughness: 0.3, metalness: 0.35 }); const dk = mat("#10262b", { roughness: 0.5 });
        put(g, rb(3.4, 0.5, 1.0, col, 0.2, bm), 0, 0.55, 0); put(g, rb(1.6, 0.34, 0.7, col, 0.15, bm), 2.2, 0.48, 0); put(g, rb(1.0, 0.5, 0.8, "#10262b", 0.2, dk), -0.2, 0.95, 0);
        put(g, rb(0.35, 0.12, 2.0, "#f4f7f6", 0.04, mat("#f4f7f6", { roughness: 0.4 })), 3.0, 0.26, 0); put(g, rb(0.3, 0.9, 1.7, col, 0.05, bm), -1.8, 1.15, 0); put(g, rb(0.35, 0.1, 1.9, "#f4f7f6", 0.04, mat("#f4f7f6", { roughness: 0.4 })), -1.9, 1.62, 0);
        [[1.5, 0.45], [-1.2, 0.45]].forEach(([x]) => [-0.8, 0.8].forEach((z) => { const w_ = cyl(0.5, 0.5, 0.42, "#10262b", 18, mat("#10262b", { roughness: 0.8 })); w_.rotation.x = Math.PI / 2; w_.position.set(x, 0.5, z); g.add(w_); })); return g; };
      const trophy = (p, s = 1) => { const g = grp(p); g.scale.setScalar(s); put(g, cyl(0.9, 1.1, 0.4, P.gold, 20, GOLD()), 0, 0.2, 0); put(g, cyl(0.25, 0.25, 1.4, P.gold, 12, GOLD()), 0, 1.1, 0); put(g, cyl(1.3, 0.55, 1.5, P.gold, 20, GOLD()), 0, 2.5, 0); return g; };
      const tvB = (p, s = 1) => { const g = grp(p); g.scale.setScalar(s); put(g, rb(5.0, 3.0, 0.4, "#10262b", 0.2, mat("#10262b", { roughness: 0.4 })), 0, 1.4, 0); put(g, rb(4.5, 2.5, 0.1, "#4db8ff", 0.1, emis("#4db8ff", 0.5)), 0, 1.4, 0.22); put(g, rb(1.4, 1.2, 0.8, "#10262b", 0.1, mat("#10262b", { roughness: 0.5 })), 0, -0.1, 0); return g; };
      const circuitB = (p, s = 1) => { const g = grp(p); g.scale.setScalar(s); const r = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.45, 8, 40), mat("#3a5a64", { roughness: 0.6 })); r.rotation.x = Math.PI / 2; r.scale.set(1.5, 1, 1); r.position.y = 0.45; g.add(r); flagTri(g, 0, 0, -2.6); return g; };
      const TEAM = ["#e8483c", "#43e0a6", "#4db8ff", "#ff9a4a", "#8f86ff", "#ff9fc2", "#ffd84a", "#c8d2d6", "#2f9e5a", "#f4f7f6"];

      /* ------------------------------------------------ 1 · ouverture : plafond 215 M$, Ferrari 9,5 Md$, 8 équipes dont 4 en perte */
      const h1 = grp(PL.ouverture);
      const o1cap = barC(h1, -8.6, 2.6, 2.6, "#ffd84a"), o1val = barC(h1, -4.6, 2.6, 2.6, "#e8483c"); const o1car = carB(h1, "#e8483c", 1.0); o1car.position.set(2.8, 0, -3.8);
      const o1t = []; for (let i = 0; i < 8; i++) { const c = carB(h1, i < 4 ? "#43e0a6" : "#ff6b5e", 0.55); c.position.set(0.6 + (i % 4) * 2.4, 0, 2.4 + Math.floor(i / 4) * 2.2); o1t.push(c); }
      const q1 = questionMark(h1, 0.9); q1.position.set(9.2, 0, 0.2);
      ANCH.ou_cap = () => V(-8.6, 6.0, 0); ANCH.ou_val = () => V(-4.6, 8.4, 0); ANCH.ou_car = () => V(2.8, 3.2, -3.8); ANCH.ou_win = () => V(1.8, 2.4, 2.4); ANCH.ou_loss = () => V(6.6, 2.4, 4.6); ANCH.ou_q = () => V(9.2, 4.8, 0.2); wrapAnch(["ou_cap", "ou_val", "ou_car", "ou_win", "ou_loss", "ou_q"], PL.ouverture); lampAt(h1, 0, 13, 6, 55);
      upd((t) => { showHero("ouverture", h1, t); barG(o1cap, t, K("ou_cap"), 215 * 0.02); barG(o1val, t, K("ou_val"), 9.5 * 0.85); popO(o1car, t, K("ou_val") + 0.2, 0.5, 1.0); o1car.position.y = Math.sin(t * 2) * 0.06; o1t.forEach((c, i) => popO(c, t, K("ou_eight") + i * 0.12, 0.4, 0.55)); show(q1, t, K("ou_q"), null, 0.5); q1.rotation.y = t * 0.8; });

      /* ------------------------------------------------ 2 · argent : 3,87 Md$ de revenus, 4 lignes, coûts, résultat, 1,4 Md$ aux écuries */
      const h2 = grp(PL.argent); const U2 = 1.45;
      const gA2 = grp(h2), gB2 = grp(h2);
      const tv2 = tvB(gA2, 0.7); tv2.position.set(-9.2, 0, 4.2); const cc2 = circuitB(gA2, 0.7); cc2.position.set(-4.0, 0, 4.4); const sp2 = tagB(gA2, "SPONSORS", P.gold, "#071c20", 0.55, 110); sp2.position.set(1.4, 3.0, 4.4); const hs2 = tagB(gA2, "HOSPITALITÉ", "#4db8ff", "#071c20", 0.55, 100); hs2.position.set(7.2, 3.0, 4.4);
      const rv = [barC(h2, -9.0, 2.0, 2.0, "#4db8ff"), barC(h2, -6.4, 2.0, 2.0, "#ff9a4a"), barC(h2, -3.8, 2.0, 2.0, "#ffd84a"), barC(h2, -1.2, 2.0, 2.0, "#8f86ff")];
      const rtot = barC(h2, 3.2, 2.4, 2.4, "#f4f7f6"), rcos = barC(h2, 6.2, 2.4, 2.4, "#ff6b5e"), rop = barC(h2, 9.2, 2.4, 2.4, "#43e0a6");
      const cs2 = coinStack(gB2, 14, 1.3); cs2.g.position.set(-6.0, 0, -4.6); const pie2 = pieMake(gB2, [[0.362, P.gold], [0.638, "#3a5a64"]], 2.2, 0.3); pie2.g.position.set(3.0, 0, -4.6);
      ANCH.ar_tv = () => V(-9.2, 4.2, 4.2); ANCH.ar_cir = () => V(-4.0, 3.4, 4.4); ANCH.ar_spo = () => V(-1.2, 5.8, 0); ANCH.ar_tot = () => V(3.2, 6.8, 0); ANCH.ar_cos = () => V(6.2, 4.8, 0); ANCH.ar_op = () => V(9.2, 2.6, 0); ANCH.ar_teams = () => V(-6.0, 4.4, -4.6); ANCH.ar_pie = () => V(3.0, 3.0, -4.6); wrapAnch(["ar_tv", "ar_cir", "ar_spo", "ar_tot", "ar_cos", "ar_op", "ar_teams", "ar_pie"], PL.argent); lampAt(h2, 0, 13, 6, 55);
      upd((t) => { showHero("argent", h2, t); show(gA2, t, K("ar_a"), K("ar_cost") - 0.1, 0.5); popO(tv2, t, K("ar_a") + 0.3, 0.5, 0.7); popO(cc2, t, K("ar_cir"), 0.5, 0.7); popO(sp2, t, K("ar_spo"), 0.5, 0.55); popO(hs2, t, K("ar_oth"), 0.5, 0.55);
        const rvt = [K("ar_tv"), K("ar_cir"), K("ar_spo"), K("ar_oth")], rvh = [1.21, 1.03, 0.84, 0.786]; rv.forEach((b, i) => barG(b, t, rvt[i], rvh[i] * U2)); barG(rtot, t, K("ar_total"), 3.87 * U2); barG(rcos, t, K("ar_cost"), 2.581 * U2); barG(rop, t, K("ar_op"), 0.632 * U2);
        show(gB2, t, K("ar_teams"), null, 0.5); dropStack(cs2, t, K("ar_teams"), 0.05, 2); show(pie2.g, t, K("ar_third"), null, 0.5); });

      /* ------------------------------------------------ 3 · partage : Concorde, 3 couches, totaux par écurie, Cadillac */
      const h3 = grp(PL.partage); const U3 = 0.0125;
      const gL = grp(h3), gT = grp(h3), gC3 = grp(h3);
      const sl1 = rb(7, 0.9, 3.4, "#e8483c", 0.15, mat("#e8483c", { roughness: 0.4 })), sl2 = rb(7, 0.9, 3.4, "#ffd84a", 0.15, mat("#ffd84a", { roughness: 0.4 })), sl3 = rb(7, 1.8, 3.4, "#4db8ff", 0.15, mat("#4db8ff", { roughness: 0.4 }));
      [[sl1, -3.0, 3.6], [sl2, -3.0, 1.8], [sl3, -3.0, 0.0]].forEach(([m, x, y]) => { m.position.set(x, y, 0); gL.add(m); }); const cn3 = propM("clipboard", 3.2, gL); cn3.position.set(5.6, 0, 0.6);
      const tb = []; const tv = [277.7, 230.8, 202.9, 165.8, 109.3, 99.9, 91.5, 82, 77.2, 63.1];
      for (let i = 0; i < 10; i++) { const b = barC(gT, -9.0 + i * 2.0, 1.6, 1.6, TEAM[i]); tb.push(b); }
      const cad3 = carB(gC3, "#c8d2d6", 0.9); cad3.position.set(-5.6, 0, 3.6); const cs3 = coinStack(gC3, 10, 1.4); cs3.g.position.set(0.4, 0, 3.6); const tg3 = tagB(gC3, "450 M$", P.gold, "#071c20", 0.8, 130); tg3.position.set(5.6, 4.0, 3.6);
      ANCH.pa_conc = () => V(5.6, 3.6, 0.6); ANCH.pa_fer = () => V(-3.0, 5.4, 0); ANCH.pa_pool = () => V(-3.0, 3.2, 0); ANCH.pa_first = () => V(-9.0, 4.6, 0); ANCH.pa_mcl = () => V(-3.0, 3.0, 0); ANCH.pa_last = () => V(9.0, 2.0, 0); ANCH.pa_cad = () => V(-5.6, 2.8, 3.6); ANCH.pa_fee = () => V(5.6, 5.8, 3.6); wrapAnch(["pa_conc", "pa_fer", "pa_pool", "pa_first", "pa_mcl", "pa_last", "pa_cad", "pa_fee"], PL.partage); lampAt(h3, 0, 13, 6, 55);
      upd((t) => { showHero("partage", h3, t); show(gL, t, K("pa_a"), K("pa_b") - 0.1, 0.5); popO(sl1, t, K("pa_l1"), 0.45); popO(sl2, t, K("pa_l2"), 0.45); popO(sl3, t, K("pa_l3"), 0.45); popO(cn3, t, K("pa_a") + 0.3, 0.5);
        show(gT, t, K("pa_b"), K("pa_c") - 0.1, 0.5); tb.forEach((b, i) => barG(b, t, K("pa_b") + 0.4 + i * 0.35, tv[i] * 0.026)); show(gC3, t, K("pa_c"), null, 0.5); popO(cad3, t, K("pa_c") + 0.2, 0.5, 0.9); dropStack(cs3, t, K("pa_fee"), 0.05, 2); show(tg3, t, K("pa_fee"), null, 0.5); tg3.position.y = 4.0 + Math.sin(t * 2) * 0.12; });

      /* ------------------------------------------------ 4 · plafond : 145/140/135 puis 215 M$, inclus / exclus, plafond moteur */
      const h4 = grp(PL.plafond); const U4 = 0.02;
      const gP = grp(h4), gI = grp(h4), gM = grp(h4);
      const cp = [barC(gP, -9.0, 2.2, 2.2, "#8aa0a6"), barC(gP, -6.0, 2.2, 2.2, "#8aa0a6"), barC(gP, -3.0, 2.2, 2.2, "#8aa0a6"), barC(gP, 2.0, 2.6, 2.6, "#ffd84a")]; const cpv = [145, 140, 135, 215];
      const ar4 = arrowUp(gP, P.green, 1.2); ar4.position.set(-0.4, 0, 0); const rl4 = propM("clipboard", 3.2, gP); rl4.position.set(8.4, 0, 3.4); const ne4 = grp(gP, 6.4, 3.0, 0); label(ne4, "≈ NEUTRE", 6.0, 1.8, "#4db8ff", "#071c20", 120);
      const car4 = carB(gI, "#e8483c", 1.0); car4.position.set(-6.4, 0, 0); const rg4 = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.12, 8, 48), emis(P.gold, 1.2)); rg4.rotation.x = Math.PI / 2; rg4.position.set(-6.4, 0.2, 0); gI.add(rg4);
      const ex4 = []; const dr4 = px(1, "#ffd84a", 1.1); gI.add(dr4.g); dr4.g.position.set(1.2, 0, -2.0); ex4.push(dr4.g); const bs4 = px(3, "#4db8ff", 1.1); gI.add(bs4.g); bs4.g.position.set(3.4, 0, -2.0); ex4.push(bs4.g); const mk4 = tagB(gI, "MARKETING", "#ff9fc2", "#071c20", 0.55, 100); mk4.position.set(7.0, 2.6, -2.0); ex4.push(mk4);
      const e1 = barC(gM, -4.2, 2.4, 2.4, "#8f86ff"), e2 = barC(gM, 0.4, 2.4, 2.4, "#ffd84a"); const sc4 = propM("clipboard", 3.2, gM); sc4.position.set(7.0, 0, 0.4);
      ANCH.pl_145 = () => V(-9.0, 3.6, 0); ANCH.pl_215 = () => V(2.0, 5.4, 0); ANCH.pl_neu = () => V(6.4, 4.6, 0); ANCH.pl_in = () => V(-6.4, 3.0, 0); ANCH.pl_out = () => V(3.4, 3.6, -2.0); ANCH.pl_eng = () => V(-4.2, 3.2, 0); ANCH.pl_eng2 = () => V(0.4, 5.2, 0); ANCH.pl_rule = () => V(7.0, 3.6, 0.4); wrapAnch(["pl_145", "pl_215", "pl_neu", "pl_in", "pl_out", "pl_eng", "pl_eng2", "pl_rule"], PL.plafond); lampAt(h4, 0, 13, 6, 55);
      upd((t) => { showHero("plafond", h4, t); show(gP, t, K("pl_a"), K("pl_b") - 0.1, 0.5); const pt = [K("pl_145"), K("pl_140"), K("pl_135"), K("pl_215")]; cp.forEach((b, i) => barG(b, t, pt[i], cpv[i] * U4)); popO(rl4, t, K("pl_a") + 0.3, 0.5); popO(ar4, t, K("pl_215"), 0.5, 1.2); ar4.position.y = Math.sin(t * 2.5) * 0.15; show(ne4, t, K("pl_neu"), null, 0.5);
        show(gI, t, K("pl_b"), K("pl_c") - 0.1, 0.5); popO(car4, t, K("pl_in"), 0.5, 1.0); show(rg4, t, K("pl_in"), null, 0.5); ex4.forEach((o, i) => popO(o, t, K("pl_out") + i * 0.5, 0.5, o === mk4 ? 0.55 : 1.1));
        show(gM, t, K("pl_c"), null, 0.5); barG(e1, t, K("pl_eng"), 95 * U4); barG(e2, t, K("pl_eng2"), 190 * U4); popO(sc4, t, K("pl_rule"), 0.5); });

      /* ------------------------------------------------ 5 · comptes : 8 écuries, 4 bénéfices, 4 pertes (millions de livres) */
      const h5 = grp(PL.comptes); const U5 = 0.03;
      const gP5 = grp(h5), gQ5 = grp(h5);
      const ac = [["MERCEDES", 133.1, 1], ["RED BULL", 9.4, 1], ["ALPINE", 8.0, 1], ["HAAS", 6.7, 1], ["MCLAREN", 17.4, 0], ["ASTON MARTIN", 28.5, 0], ["WILLIAMS", 25.1, 0], ["CADILLAC", 121.9, 0]];
      const cb5 = ac.map((a, i) => barC(gP5, -8.4 + i * 2.4, 1.7, 1.7, a[2] ? "#43e0a6" : "#ff6b5e"));
      const cc5 = []; for (let i = 0; i < 8; i++) { const c = carB(gP5, a_col(i), 0.42); c.position.set(-8.4 + i * 2.4, 0, 3.6); cc5.push(c); }
      const ls5 = coinStack(gQ5, 12, 1.3, P.red); ls5.g.position.set(-5.4, 0, -3.8); const ms5 = grp(gQ5, -1.2, 5.0, -3.8); label(ms5, "179 M£", 4.6, 1.6, "#ffd84a", "#071c20", 120);
      ANCH.co_mer = () => V(-8.4, 5.2, 0); ANCH.co_rb = () => V(-6.0, 1.8, 0); ANCH.co_alp = () => V(-3.6, 1.6, 0); ANCH.co_haa = () => V(-1.2, 1.5, 0); ANCH.co_mcl = () => V(1.2, 2.0, 0); ANCH.co_ast = () => V(3.6, 2.6, 0); ANCH.co_wil = () => V(6.0, 2.4, 0); ANCH.co_cad = () => V(8.4, 5.0, 0); ANCH.co_loan = () => V(-1.2, 6.2, -3.8); wrapAnch(["co_mer", "co_rb", "co_alp", "co_haa", "co_mcl", "co_ast", "co_wil", "co_cad", "co_loan"], PL.comptes); lampAt(h5, 0, 13, 6, 55);
      function a_col(i) { return TEAM[[0, 2, 3, 6, 3, 1, 4, 7][i]]; }
      upd((t) => { showHero("comptes", h5, t); show(gP5, t, K("co_a"), null, 0.5); const ct = [K("co_mer"), K("co_rb"), K("co_alp"), K("co_haa"), K("co_mcl"), K("co_ast"), K("co_wil"), K("co_cad")]; cb5.forEach((b, i) => barG(b, t, ct[i], ac[i][1] * U5)); cc5.forEach((c, i) => popO(c, t, K("co_a") + 0.3 + i * 0.25, 0.4, 0.42));
        show(gQ5, t, K("co_loan"), K("co_end") - 0.1, 0.5); dropStack(ls5, t, K("co_loan"), 0.05, 2); });

      /* ------------------------------------------------ 6 · valeur : Forbes 2026, +47 %, 10 fois le CA, 11 places */
      const h6 = grp(PL.valeur); const U6 = 0.85;
      const gV = grp(h6), gX = grp(h6), gS = grp(h6);
      const vb = [barC(gV, -9.0, 2.0, 2.0, "#e8483c"), barC(gV, -6.4, 2.0, 2.0, "#c8d2d6"), barC(gV, -3.8, 2.0, 2.0, "#ff9a4a"), barC(gV, -1.2, 2.0, 2.0, "#4db8ff"), barC(gV, 1.4, 2.0, 2.0, "#f4f7f6")]; const vv = [9.5, 9.2, 7.6, 6.6, 2.8];
      const av6 = barC(gV, 6.2, 2.2, 2.2, "#ffd84a"), av0 = barC(gV, 9.0, 2.2, 2.2, "#8aa0a6"); const ar6 = arrowUp(gV, P.green, 1.3); ar6.position.set(7.6, 0, 3.2);
      const tr6 = trophy(gV, 0.9); tr6.position.set(1.4, 0, 4.2); const mu6 = grp(gX, -3.0, 5.0, -3.8); label(mu6, "10 × LE CA", 6.4, 2.0, "#ffd84a", "#071c20", 130); const qq6 = questionMark(gX, 0.9); qq6.position.set(5.0, 0, -3.8); const cq6 = coinStack(gX, 10, 1.2); cq6.g.position.set(5.0, 0, -3.8); ghostify(cq6.g, 0.35);
      const sl = []; for (let i = 0; i < 11; i++) { const d = cyl(1.0, 1.0, 0.25, "#0f3d45", 24, mat("#0f3d45", { roughness: 0.5 })); d.position.set(-9.0 + i * 1.8, 0.13, 0); gS.add(d); sl.push(d); }
      const sc6 = []; for (let i = 0; i < 11; i++) { const c = carB(gS, i === 10 ? "#c8d2d6" : TEAM[i % 10], 0.36); c.position.set(-9.0 + i * 1.8, 0.2, 0); sc6.push(c); }
      ANCH.va_fer = () => V(-9.0, 8.8, 0); ANCH.va_mer = () => V(-6.4, 8.5, 0); ANCH.va_mcl = () => V(-3.8, 7.0, 0); ANCH.va_red = () => V(-1.2, 6.2, 0); ANCH.va_haas = () => V(1.4, 3.6, 0); ANCH.va_avg = () => V(6.2, 5.2, 0); ANCH.va_up = () => V(7.6, 4.6, 3.2); ANCH.va_est = () => V(-3.0, 7.2, -3.8); ANCH.va_div = () => V(5.0, 4.8, -3.8); ANCH.va_slot = () => V(-0.0, 2.6, 0); wrapAnch(["va_fer", "va_mer", "va_mcl", "va_red", "va_haas", "va_avg", "va_up", "va_est", "va_div", "va_slot"], PL.valeur); lampAt(h6, 0, 13, 6, 55);
      upd((t) => { showHero("valeur", h6, t); show(gV, t, K("va_a"), K("va_b") - 0.1, 0.5); popO(tr6, t, K("va_a") + 0.3, 0.5, 0.9); tr6.rotation.y = t * 0.8; const vt = [K("va_fer"), K("va_mer"), K("va_mcl"), K("va_red"), K("va_haas")]; vb.forEach((b, i) => barG(b, t, vt[i], vv[i] * U6)); barG(av0, t, K("va_avg") - 0.2, 3.6 * U6); barG(av6, t, K("va_avg"), 5.2 * U6); popO(ar6, t, K("va_up"), 0.5, 1.3); ar6.position.y = Math.sin(t * 2.5) * 0.15;
        show(gX, t, K("va_b"), K("va_c") - 0.1, 0.5); show(mu6, t, K("va_mult"), null, 0.5); show(qq6, t, K("va_div"), null, 0.5); qq6.rotation.y = t; show(cq6.g, t, K("va_div"), null, 0.5);
        show(gS, t, K("va_c"), null, 0.5); sl.forEach((d, i) => popO(d, t, K("va_c") + 0.2 + i * 0.1, 0.35)); sc6.forEach((c, i) => popO(c, t, K("va_slot") + i * 0.12, 0.4, 0.36)); });

      /* ------------------------------------------------ 7 · gagnants : l'organisateur, quelques écuries, les propriétaires, les petites équipes */
      const h7 = grp(PL.gagnants);
      const ped7 = pedestal(h7, 2.6); ped7.position.set(-8.0, 0, 0); const cs7 = coinStack(h7, 14, 1.2); cs7.g.position.set(-8.0, 0.5, 0); const tr7 = trophy(h7, 0.9); tr7.position.set(-8.0, 3.4, 0);
      const mer7 = carB(h7, "#c8d2d6", 1.0); mer7.position.set(-1.2, 0, 0); const cs7b = coinStack(h7, 8, 1.0); cs7b.g.position.set(-1.2, 0, 3.4);
      const ow7 = factoryB(h7); ow7.scale.setScalar(0.5); ow7.position.set(6.4, 0, -0.4); const pg7 = grp(h7, 6.4, 5.4, -0.4); label(pg7, "SUR LE PAPIER", 6.4, 1.6, "#ffd84a", "#071c20", 110);
      const sm7 = []; const w7 = carB(h7, "#4db8ff", 0.6); w7.position.set(-2.8, 0, -4.6); sm7.push(w7); const h7c = carB(h7, "#f4f7f6", 0.6); h7c.position.set(1.4, 0, -4.6); sm7.push(h7c); const q7 = questionMark(h7, 0.9); q7.position.set(8.8, 0, -4.6);
      ANCH.ga_org = () => V(-8.0, 7.4, 0); ANCH.ga_mer = () => V(-1.2, 3.2, 0); ANCH.ga_own = () => V(6.4, 5.2, -0.4); ANCH.ga_wil = () => V(-2.8, 2.4, -4.6); ANCH.ga_haa = () => V(1.4, 2.4, -4.6); ANCH.ga_q = () => V(8.8, 4.8, -4.6); wrapAnch(["ga_org", "ga_mer", "ga_own", "ga_wil", "ga_haa", "ga_q"], PL.gagnants); lampAt(h7, 0, 13, 6, 55);
      upd((t) => { showHero("gagnants", h7, t); show(ped7, t, K("ga_a"), null, 0.5); dropStack(cs7, t, K("ga_org"), 0.05, 2); popO(tr7, t, K("ga_org") + 0.8, 0.5, 0.9); tr7.rotation.y = t * 0.8; popO(mer7, t, K("ga_mer"), 0.5, 1.0); dropStack(cs7b, t, K("ga_mer") + 0.2, 0.05, 2); popO(ow7, t, K("ga_own"), 0.5, 0.5); show(pg7, t, K("ga_own") + 0.4, null, 0.5); sm7.forEach((c, i) => popO(c, t, K("ga_small") + i * 0.3, 0.45, 0.6)); show(q7, t, K("ga_q"), null, 0.5); q7.rotation.y = t; });

      /* ------------------------------------------------ 8 · réflexes : quatre réflexes */
      const h8 = grp(PL.reflexes); const sp8 = [-9.0, -3.0, 3.0, 9.0]; const nb8 = sp8.map((x, i) => { const d = cyl(2.6, 2.6, 0.3, "#0f3d45", 28, mat("#0f3d45", { roughness: 0.5 })); d.position.set(x, 0.15, -1.5); h8.add(d); const l = label(h8, String(i + 1), 1.6, 1.6, "#ffd84a", "#071c20", 170); l.position.set(x, 0.5, 1.5); l.rotation.x = -0.9; return d; });
      const vb8 = barC(h8, sp8[0] - 0.9, 1.4, 1.4, "#ffd84a"), pb8 = barC(h8, sp8[0] + 0.9, 1.4, 1.4, "#43e0a6"); vb8.position.z = pb8.position.z = -1.5;
      const cb8 = propM("clipboard", 3.2, h8); cb8.position.set(sp8[1] - 1.0, 0.3, -1.5); const fl8 = flagTri(h8, sp8[1] + 1.4, 0.3, -1.5);
      const ts8 = tagB(h8, "ESTIMATION", P.orange, "#071c20", 0.6, 100); ts8.position.set(sp8[2], 4.2, -1.5); const cq8 = coinStack(h8, 6, 1.0); cq8.g.position.set(sp8[2], 0.3, -1.5); const q8 = questionMark(h8, 0.6); q8.position.set(sp8[2] + 2.0, 0.8, -1.5);
      const b215 = barC(h8, sp8[3] - 1.0, 1.4, 1.4, "#ffd84a"), b2 = barC(h8, sp8[3] + 1.0, 1.4, 1.4, "#8aa0a6"); b215.position.z = b2.position.z = -1.5; const ne8 = grp(h8, sp8[3], 6.2, -1.5); label(ne8, "≠", 1.8, 1.8, "#ff6b5e", "#ffffff", 170);
      const tk8 = sp8.map((x) => { const t_ = tick(h8, P.green, 0.5); t_.position.set(x, 5.0, -1.5); return t_; });
      ANCH.rf_1 = () => V(sp8[0], 6.0, -1.5); ANCH.rf_2 = () => V(sp8[1], 4.4, -1.5); ANCH.rf_3 = () => V(sp8[2], 5.4, -1.5); ANCH.rf_4 = () => V(sp8[3], 7.4, -1.5); wrapAnch(["rf_1", "rf_2", "rf_3", "rf_4"], PL.reflexes); lampAt(h8, 0, 13, 6, 55);
      upd((t) => { showHero("reflexes", h8, t); nb8.forEach((d, i) => popO(d, t, K("rf_on") + 0.3 + i * 0.2, 0.4)); barG(vb8, t, K("rf1"), 4.6, 0.9); barG(pb8, t, K("rf1") + 0.4, 0.9, 0.9); popO(cb8, t, K("rf2"), 0.5); popO(fl8, t, K("rf2") + 0.3, 0.5);
        popO(ts8, t, K("rf3"), 0.5, 0.6); dropStack(cq8, t, K("rf3") + 0.2, 0.06, 2); show(q8, t, K("rf3") + 0.6, null, 0.5); q8.rotation.y = t; barG(b215, t, K("rf4"), 4.6, 0.9); barG(b2, t, K("rf4") + 0.4, 2.2, 0.9); show(ne8, t, K("rf4") + 0.9, null, 0.5);
        [K("rf1"), K("rf2"), K("rf3"), K("rf4")].forEach((t0, i) => popO(tk8[i], t, t0 + 1.8, 0.45, 0.5)); });

      /* ------------------------------------------------ 9 · cta : bilan, commentaire, abonnement */
      const h9 = grp(PL.cta); pedestal(h9, 9); const rc = [coinStack(h9, 12, 1.2), coinStack(h9, 9, 1.2, P.red), coinStack(h9, 7, 1.2, "#4db8ff")]; rc.forEach((c, i) => c.g.position.set(-5.5 + i * 4.0, 0, 3.4));
      const car9 = carB(h9, "#e8483c", 1.2); car9.position.set(-6.4, 0, -3.8); const tr9 = trophy(h9, 0.8); tr9.position.set(-2.8, 0, -4.0);
      const bub = grp(h9, -2.8, 9.0, 0); { put(bub, rb(5.6, 3.8, 1.2, P.cream, 0.5, mat("#f4f7f6", { roughness: 0.18 })), 0, -3.8, 0); const tail = new THREE.Mesh(new THREE.ConeGeometry(1.0, 1.8, 4), mat("#f4f7f6", { roughness: 0.18 })); tail.rotation.z = Math.PI; tail.position.set(-1.4, -4.1, 0); tail.castShadow = true; bub.add(tail); }
      const dots = [0, 1, 2].map((i) => { const d = sph(0.5, P.navy, 14, mat("#0f3a3f", { roughness: 0.3 })); d.position.set(-1.3 + i * 1.3, -1.9, 0.7); bub.add(d); return d; });
      const btn = grp(h9, 6.5, 6.4, 3); { put(btn, rb(4.4, 2.2, 1.2, P.red, 0.6, mat("#e8483c", { roughness: 0.18 })), 0, -1.1, 0); const tri = new THREE.Mesh(new THREE.ConeGeometry(0.8, 1.2, 3), mat("#ffffff", { roughness: 0.3 })); tri.rotation.z = -Math.PI / 2; tri.position.set(-1.4, -1.1, 0.7); btn.add(tri); put(btn, rb(2.2, 0.3, 0.2, P.white, 0.05), 0.8, -1.1, 0.7); }
      ANCH.ct_car = () => V(-6.4, 3.4, -3.8); ANCH.ct_coin = () => V(-1.5, 4.0, 3.4); ANCH.bubble = () => V(-2.8, 10.2, 0); ANCH.button = () => V(6.5, 8.6, 3); wrapAnch(["ct_car", "ct_coin", "bubble", "button"], PL.cta); lampAt(h9, 0, 13, 6, 55);
      upd((t) => { showHero("cta", h9, t); popO(car9, t, K("sum_on"), 0.5, 1.2); popO(tr9, t, K("sum_on") + 0.3, 0.5, 0.8); rc.forEach((c, i) => dropStack(c, t, K("sum_on") + 0.5 + i * 0.3, 0.05)); const b = pop(t, K("bubble_on"), 0.6); bub.scale.setScalar(b); bub.position.y = 9.0 + Math.sin(t * 2) * 0.2; dots.forEach((d, i) => { d.scale.setScalar(0.6 + 0.5 * Math.max(0, Math.sin(t * 5 - i * 0.9))); });
        const s = pop(t, K("button_on"), 0.6); const press = 1 - 0.12 * Math.max(0, Math.sin(clamp((t - K("press")) / 0.35) * Math.PI)); btn.scale.setScalar(s * press); btn.rotation.z = Math.sin(t * 2.4) * 0.05; });
