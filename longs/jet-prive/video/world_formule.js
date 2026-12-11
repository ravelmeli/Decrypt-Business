      /* =====================================================================
         JET PRIVÉ : 9 places (one per chapter), same engine as Black Friday / Noël / Formule 1
         ===================================================================== */
      const barG = (b, t, t0, h, d = 0.9, t1 = null) => { const k = eOut(prog(t, t0, d)) * (t1 == null ? 1 : 1 - eOut(prog(t, t1, 0.3))); b.visible = k > 0.01; b.scale.y = Math.max(0.001, h * k); };
      const ghostify = (g, op = 0.3) => g.traverse((o) => { if (o.material) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = op; } });
      // low-poly business jet, length along X
      const jetB = (p, col = "#f4f7f6", s = 1, acc = "#4db8ff") => { const g = grp(p); g.scale.setScalar(s); const bm = mat(col, { roughness: 0.25, metalness: 0.3 }), dk = mat("#10262b", { roughness: 0.5 }), wm = mat("#c8d2d6", { roughness: 0.4 });
        put(g, rb(5.2, 1.0, 1.0, col, 0.45, bm), 0, 1.0, 0); const nose = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.4, 16), bm); nose.rotation.z = -Math.PI / 2; nose.position.set(3.3, 1.0, 0); nose.castShadow = true; g.add(nose);
        put(g, rb(1.3, 0.12, 5.6, "#c8d2d6", 0.05, wm), 0.3, 0.85, 0); put(g, rb(0.9, 1.5, 0.14, acc, 0.05, mat(acc, { roughness: 0.4 })), -2.3, 1.9, 0); put(g, rb(0.7, 0.1, 2.0, col, 0.04, bm), -2.4, 2.6, 0);
        [-0.75, 0.75].forEach((z) => { const e_ = cyl(0.3, 0.3, 1.2, "#10262b", 14, dk); e_.rotation.z = Math.PI / 2; e_.position.set(-1.9, 1.2, z); g.add(e_); });
        [-1.2, -0.4, 0.4, 1.2].forEach((x) => [-0.51, 0.51].forEach((z) => put(g, rb(0.3, 0.24, 0.06, "#10262b", 0.04, dk), x, 1.15, z))); return g; };
      const JC = ["#4db8ff", "#ffd84a", "#8f86ff", "#ff6b5e"];

      /* ------------------------------------------------ 1 · ouverture : coûts fixes 487 k$, 11 M$ neuf, pourquoi ne pas l'acheter ? */
      const h1 = grp(PL.ouverture);
      const o1fix = barC(h1, -8.6, 2.6, 2.6, "#ff6b5e"), o1pri = barC(h1, -4.6, 2.6, 2.6, "#ffd84a"); const o1jet = jetB(h1, "#f4f7f6", 1.1); o1jet.position.set(3.2, 0.2, -3.6);
      const q1 = questionMark(h1, 0.9); q1.position.set(9.2, 0, 0.2); const o1c = coinStack(h1, 8, 1.2, P.red); o1c.g.position.set(3.2, 0, 3.8);
      ANCH.ou_fix = () => V(-8.6, 6.6, 0); ANCH.ou_pri = () => V(-4.6, 9.0, 0); ANCH.ou_jet = () => V(3.2, 4.2, -3.6); ANCH.ou_q = () => V(9.2, 4.8, 0.2); wrapAnch(["ou_fix", "ou_pri", "ou_jet", "ou_q"], PL.ouverture); lampAt(h1, 0, 13, 6, 55);
      upd((t) => { showHero("ouverture", h1, t); barG(o1fix, t, K("ou_fix"), 5.5); barG(o1pri, t, K("ou_pri"), 8.2); popO(o1jet, t, K("ou_pri") + 0.2, 0.5, 1.1); o1jet.position.y = 0.2 + Math.sin(t * 2) * 0.1; dropStack(o1c, t, K("ou_fix") + 0.3, 0.05, 2); show(q1, t, K("ou_q"), null, 0.5); q1.rotation.y = t * 0.8; });

      /* ------------------------------------------------ 2 · prix d'achat : 4 tailles, vieux prix 2020, marché 854 jets */
      const h2 = grp(PL.achat);
      const gA2 = grp(h2), gB2 = grp(h2), gC2 = grp(h2);
      const pbx = [-9.0, -5.5, -2.0, 1.5]; const pbv = [11.5, 23, 29, 75], pbc = ["#4db8ff", "#ffd84a", "#8f86ff", "#ff6b5e"]; const pb2 = pbx.map((x, i) => barC(gA2, x, 2.2, 2.2, pbc[i])); const pj2 = pbx.map((x, i) => { const j = jetB(gA2, "#f4f7f6", [0.28, 0.34, 0.4, 0.62][i], pbc[i]); j.position.set(x, 0, 4.2); return j; });
      const cb2 = [barC(gB2, -9.0, 2.0, 2.0, "#8aa0a6"), barC(gB2, -5.5, 2.0, 2.0, "#8aa0a6")]; const cbv = [2, 6.5]; const cj2 = jetB(gB2, "#f4f7f6", 0.3, "#8aa0a6"); cj2.position.set(-9.0, 0, -4.6 + 6.5); const cl2 = propM("clipboard", 3.0, gB2); cl2.position.set(1.6, 0, -4.6);
      const gu2 = barC(gC2, 3.0, 2.2, 2.2, "#ffd84a"), bo2 = barC(gC2, 6.0, 2.2, 2.2, "#4db8ff"); const tg2 = tagB(gC2, "854 JETS", P.gold, "#071c20", 0.8, 130); tg2.position.set(-1.0, 4.6, -2.0); const bl2 = coinStack(gC2, 10, 1.3); bl2.g.position.set(-1.6, 0, 4.0);
      ANCH.pr_l = () => V(-9.0, 3.2, 0); ANCH.pr_s = () => V(-5.5, 4.8, 0); ANCH.pr_g = () => V(-2.0, 5.4, 0); ANCH.pr_u = () => V(1.5, 9.8, 0); ANCH.pr_cir = () => V(-9.0, 3.4, -4.6); ANCH.pr_cj = () => V(-5.5, 5.4, -4.6); ANCH.pr_g1 = () => V(3.0, 8.4, 0); ANCH.pr_g2 = () => V(6.0, 8.4, 0); ANCH.pr_bil = () => V(-1.6, 4.6, 4.0); wrapAnch(["pr_l", "pr_s", "pr_g", "pr_u", "pr_cir", "pr_cj", "pr_g1", "pr_g2", "pr_bil"], PL.achat); lampAt(h2, 0, 13, 6, 55);
      upd((t) => { showHero("achat", h2, t); show(gA2, t, K("pr_a"), K("pr_b") - 0.1, 0.5); [K("pr_l"), K("pr_s"), K("pr_g"), K("pr_u")].forEach((t0, i) => { barG(pb2[i], t, t0, pbv[i] * 0.1); popO(pj2[i], t, K("pr_a") + 0.4 + i * 0.4, 0.5, [0.28, 0.34, 0.4, 0.62][i]); });
        show(gB2, t, K("pr_b"), K("pr_c") - 0.1, 0.5); barG(cb2[0], t, K("pr_cir"), cbv[0] * 0.5); barG(cb2[1], t, K("pr_cj"), cbv[1] * 0.5); popO(cl2, t, K("pr_b") + 0.3, 0.5); popO(cj2, t, K("pr_cir"), 0.5, 0.3);
        show(gC2, t, K("pr_c"), null, 0.5); show(tg2, t, K("pr_m"), null, 0.5); tg2.position.y = 4.6 + Math.sin(t * 2) * 0.12; barG(gu2, t, K("pr_g1"), 158 * 0.045); barG(bo2, t, K("pr_g2"), 157 * 0.045); dropStack(bl2, t, K("pr_bil"), 0.05, 2); });

      /* ------------------------------------------------ 3 · coûts fixes : équipage 311 k$, formation, hangar, assurance, gestion, autres = 487 k$ */
      const h3 = grp(PL.fixes); const U3 = 0.016;
      const gF = grp(h3), gG = grp(h3);
      const fx = [["#4db8ff", 311], ["#8f86ff", 38], ["#ffd84a", 39], ["#43e0a6", 14], ["#ff9fc2", 45], ["#8aa0a6", 40]]; const fb = fx.map((a, i) => barC(gF, -9.6 + i * 2.4, 1.8, 1.8, a[0])); const ftot = barC(gF, 7.0, 2.8, 2.8, "#ff6b5e");
      const pil3a = px(1, "#4db8ff", 1.0); gF.add(pil3a.g); pil3a.g.position.set(-9.6, 0, 3.6); const pil3b = px(3, "#4db8ff", 1.0); gF.add(pil3b.g); pil3b.g.position.set(-8.4, 0, 3.6); const jf3 = jetB(gF, "#f4f7f6", 0.5); jf3.position.set(7.0, 0, 4.4);
      const mb = [barC(gG, -3.0, 2.2, 2.2, "#ffd84a"), barC(gG, 0.0, 2.2, 2.2, "#ff9a4a"), barC(gG, 3.0, 2.2, 2.2, "#ff6b5e")]; const mbv = [618, 750, 1713]; const hg3 = shopB(gG, 9, 5, 4.6); hg3.scale.setScalar(0.4); hg3.position.set(8.0, 0, -4.6); const ny3 = tagB(gG, "NEW YORK · MIAMI", P.red, "#ffffff", 0.7, 120); ny3.position.set(8.0, 3.8, -4.6);
      ANCH.fx_crew = () => V(-9.6, 6.6, 0); ANCH.fx_tr = () => V(-7.2, 2.0, 0); ANCH.fx_han = () => V(-4.8, 2.0, 0); ANCH.fx_ins = () => V(-2.4, 1.6, 0); ANCH.fx_man = () => V(0.0, 2.2, 0); ANCH.fx_oth = () => V(2.4, 2.1, 0); ANCH.fx_tot = () => V(7.0, 9.4, 0); ANCH.fx_mid = () => V(-3.0, 4.2, -4.6); ANCH.fx_sup = () => V(0.0, 4.8, -4.6); ANCH.fx_ulr = () => V(3.0, 9.0, -4.6); wrapAnch(["fx_crew", "fx_tr", "fx_han", "fx_ins", "fx_man", "fx_oth", "fx_tot", "fx_mid", "fx_sup", "fx_ulr"], PL.fixes); lampAt(h3, 0, 13, 6, 55);
      upd((t) => { showHero("fixes", h3, t); show(gF, t, K("fx_a"), K("fx_b") - 0.1, 0.5); const ft = [K("fx_crew"), K("fx_tr"), K("fx_han"), K("fx_ins"), K("fx_man"), K("fx_oth")]; fb.forEach((b, i) => barG(b, t, ft[i], fx[i][1] * U3)); barG(ftot, t, K("fx_tot"), 487 * U3); popO(pil3a.g, t, K("fx_a") + 0.3, 0.4, 1.0); popO(pil3b.g, t, K("fx_a") + 0.5, 0.4, 1.0); popO(jf3, t, K("fx_a") + 0.7, 0.5, 0.5);
        show(gG, t, K("fx_b"), null, 0.5); const mt = [K("fx_mid"), K("fx_sup"), K("fx_ulr")]; mb.forEach((b, i) => barG(b, t, mt[i], mbv[i] * 0.0045)); popO(hg3, t, K("fx_loc"), 0.5, 0.4); show(ny3, t, K("fx_loc") + 0.2, null, 0.5); ny3.position.y = 3.8 + Math.sin(t * 2) * 0.1; });

      /* ------------------------------------------------ 4 · coûts variables : 3 370 $/h, classes, coût annuel, prix de l'heure à 100/200/400 h */
      const h4 = grp(PL.variables); const U4 = 0.0026;
      const gV = grp(h4), gW = grp(h4), gY = grp(h4), gH = grp(h4);
      const vx = [["#ff6b5e", 1490], ["#4db8ff", 800], ["#8f86ff", 600], ["#ffd84a", 400], ["#8aa0a6", 113]]; const vb = vx.map((a, i) => barC(gV, -9.6 + i * 2.4, 1.8, 1.8, a[0])); const vtot = barC(gV, 4.6, 2.8, 2.8, "#f4f7f6"); const fu4 = tagB(gV, "7,66 $/GAL", "#ffd84a", "#071c20", 0.55, 100); fu4.position.set(-7.2, 5.6, 3.4); const clk4 = propM("wall_clock", 2.2, gV); clk4.position.set(8.8, 0.2, -3.0);
      const cx = [4348, 5238, 6637, 8865]; const cb = cx.map((v, i) => barC(gW, -6.0 + i * 3.0, 2.2, 2.2, ["#4db8ff", "#ffd84a", "#8f86ff", "#ff6b5e"][i]));
      const ay = [1.16, 1.5, 1.82, 2.4, 3.49]; const yb = ay.map((v, i) => barC(gY, -9.0 + i * 3.0, 2.2, 2.2, ["#4db8ff", "#f4f7f6", "#ffd84a", "#8f86ff", "#ff6b5e"][i])); const yj = jetB(gY, "#f4f7f6", 0.5); yj.position.set(7.0, 0, 3.0);
      const hv = [8310, 5870, 4610]; const hb = hv.map((v, i) => barC(gH, -5.0 + i * 3.4, 2.4, 2.4, ["#ff6b5e", "#ffd84a", "#43e0a6"][i])); const pie4 = pieMake(gH, [[0.45, P.red], [0.55, "#3a5a64"]], 2.2, 0.3); pie4.g.position.set(8.0, 0, 0); const jh4 = jetB(gH, "#f4f7f6", 0.55); jh4.position.set(-8.6, 0, 3.4);
      ANCH.va_fuel = () => V(-9.6, 5.8, 0); ANCH.va_mai = () => V(-7.2, 3.9, 0); ANCH.va_eng = () => V(-4.8, 3.3, 0); ANCH.va_fee = () => V(-2.4, 2.8, 0); ANCH.va_oth = () => V(0.0, 1.8, 0); ANCH.va_tot = () => V(4.6, 10.0, 0); ANCH.va_h1 = () => V(-5.0, 9.4, 0); ANCH.va_h2 = () => V(-1.6, 7.0, 0); ANCH.va_h3 = () => V(1.8, 5.8, 0); ANCH.va_pie = () => V(8.0, 3.2, 0); wrapAnch(["va_fuel", "va_mai", "va_eng", "va_fee", "va_oth", "va_tot", "va_h1", "va_h2", "va_h3", "va_pie"], PL.variables); lampAt(h4, 0, 13, 6, 55);
      upd((t) => { showHero("variables", h4, t); show(gV, t, K("va_a"), K("va_cls") - 0.1, 0.5); const vt = [K("va_fuel"), K("va_mai"), K("va_eng"), K("va_fee"), K("va_oth")]; vb.forEach((b, i) => barG(b, t, vt[i], vx[i][1] * U4)); barG(vtot, t, K("va_tot"), 3373 * U4); show(fu4, t, K("va_fuel") + 0.8, null, 0.5); fu4.position.y = 5.6 + Math.sin(t * 2) * 0.1; popO(clk4, t, K("va_a") + 0.3, 0.5, 1.0);
        show(gW, t, K("va_cls"), K("va_b") - 0.1, 0.5); const cts = [K("va_c1"), K("va_c2"), K("va_c3"), K("va_c4")]; cb.forEach((b, i) => barG(b, t, cts[i], cx[i] * 0.0009));
        show(gY, t, K("va_b"), K("va_d") - 0.1, 0.5); const yt = [K("va_y1"), K("va_y2"), K("va_y3"), K("va_y4"), K("va_y5")]; yb.forEach((b, i) => barG(b, t, yt[i], ay[i] * 2.2)); popO(yj, t, K("va_b") + 0.3, 0.5, 0.5);
        show(gH, t, K("va_d"), null, 0.5); popO(jh4, t, K("va_d") + 0.3, 0.5, 0.55); const ht = [K("va_h1"), K("va_h2"), K("va_h3")]; hb.forEach((b, i) => barG(b, t, ht[i], hv[i] * 0.0009)); show(pie4.g, t, K("va_fix"), null, 0.5); });

      /* ------------------------------------------------ 5 · perte de valeur : -35 % en 5 ans, 770 k$/an, 2 M$ par an, coût d'opportunité */
      const h5 = grp(PL.valeur);
      const gD = grp(h5), gE = grp(h5), gO = grp(h5);
      const nb5 = barC(gD, -8.0, 2.4, 2.4, "#ffd84a"), ob5 = barC(gD, -4.5, 2.4, 2.4, "#8aa0a6"); const ad5 = arrowDown(gD, P.red, 1.2); ad5.position.set(-6.2, 6.2, 0); const lc5 = coinStack(gD, 10, 1.4, P.red); lc5.g.position.set(1.0, 0, 3.8); const yj5 = jetB(gD, "#f4f7f6", 0.45, "#ffd84a"); yj5.position.set(-8.0, 0, 4.2);
      const eb5 = barC(gE, 3.6, 2.4, 2.4, "#4db8ff"), tb5 = barC(gE, 7.2, 2.4, 2.4, "#ff6b5e"); const st5 = tagB(gE, "≈ 2 M$ / AN", P.red, "#ffffff", 0.9, 130); st5.position.set(1.0, 6.6, -4.2);
      const cq5 = coinStack(gO, 12, 1.3); cq5.g.position.set(-5.0, 0, -4.4); ghostify(cq5.g, 0.35); const qq5 = questionMark(gO, 0.9); qq5.position.set(-5.0, 0, -4.4); const rn5 = propM("clipboard", 3.0, gO); rn5.position.set(3.2, 0, -4.4); const rt5 = tagB(gO, "RÉNOVATIONS", P.orange, "#071c20", 0.6, 100); rt5.position.set(3.2, 4.2, -4.4);
      ANCH.dp_val = () => V(-8.0, 7.4, 0); ANCH.dp_loss = () => V(-4.5, 4.6, 0); ANCH.dp_yr = () => V(1.0, 4.4, 3.8); ANCH.dp_ex = () => V(3.6, 4.6, 0); ANCH.dp_tot = () => V(7.2, 7.6, 0); ANCH.dp_opp = () => V(-5.0, 4.2, -4.4); wrapAnch(["dp_val", "dp_loss", "dp_yr", "dp_ex", "dp_tot", "dp_opp"], PL.valeur); lampAt(h5, 0, 13, 6, 55);
      upd((t) => { showHero("valeur", h5, t); show(gD, t, K("dp_a"), K("dp_ex") - 0.1, 0.5); barG(nb5, t, K("dp_a") + 0.3, 11 * 0.5); barG(ob5, t, K("dp_35"), 7.15 * 0.5); popO(yj5, t, K("dp_a") + 0.4, 0.5, 0.45); popO(ad5, t, K("dp_loss"), 0.5, 1.2); ad5.position.y = 6.2 + Math.sin(t * 2.5) * 0.15; dropStack(lc5, t, K("dp_yr"), 0.05, 2);
        show(gE, t, K("dp_ex"), null, 0.5); barG(eb5, t, K("dp_ex"), 1.16 * 2.0); barG(tb5, t, K("dp_tot"), 1.93 * 2.0); show(st5, t, K("dp_tot") + 0.4, null, 0.5); st5.position.y = 6.6 + Math.sin(t * 2) * 0.12;
        show(gO, t, K("dp_opp"), null, 0.5); dropStack(cq5, t, K("dp_opp"), 0.05, 2); qq5.rotation.y = t; popO(rn5, t, K("dp_ren"), 0.5); show(rt5, t, K("dp_ren") + 0.2, null, 0.5); });

      /* ------------------------------------------------ 6 · posséder, affréter ou partager */
      const h6 = grp(PL.options);
      const gCh = grp(h6), gPt = grp(h6), gBk = grp(h6);
      const ch6j = jetB(gCh, "#f4f7f6", 0.5, "#4db8ff"); ch6j.position.set(-9.6, 0, 3.6); const ch6 = barC(gCh, -6.0, 2.4, 2.4, "#4db8ff"), fc6 = barC(gCh, -2.8, 2.4, 2.4, "#43e0a6");
      const cd6 = tagB(gPt, "CARTE DE JET", P.gold, "#071c20", 0.8, 130); cd6.position.set(-6.0, 3.4, -4.6); const pa6 = pieMake(gPt, [[0.125, P.gold], [0.875, "#3a5a64"]], 2.0, 0.3); pa6.g.position.set(0.0, 0, -4.6); const pb6 = pieMake(gPt, [[0.0625, "#8f86ff"], [0.9375, "#3a5a64"]], 2.0, 0.3); pb6.g.position.set(4.4, 0, -4.6);
      const lo6 = barC(gBk, 2.0, 2.4, 2.4, "#4db8ff"), hi6 = barC(gBk, 5.6, 2.4, 2.4, "#43e0a6"); const ck6 = tick(gBk, P.green, 0.7); ck6.position.set(5.6, 9.4, 0); const jk6 = jetB(gBk, "#f4f7f6", 0.45, "#43e0a6"); jk6.position.set(9.4, 0, 3.4);
      ANCH.al_ch = () => V(-9.6, 4.4, 3.6); ANCH.al_q = () => V(-6.0, 10.2, 0); ANCH.al_fc = () => V(-2.8, 2.6, 0); ANCH.al_card = () => V(-6.0, 5.6, -4.6); ANCH.al_fr = () => V(2.2, 4.2, -4.6); ANCH.al_lo = () => V(2.0, 5.6, 0); ANCH.al_hi = () => V(5.6, 9.2, 0); wrapAnch(["al_ch", "al_q", "al_fc", "al_card", "al_fr", "al_lo", "al_hi"], PL.options); lampAt(h6, 0, 13, 6, 55);
      upd((t) => { showHero("options", h6, t); show(gCh, t, K("al_a"), K("al_b") - 0.1, 0.5); popO(ch6j, t, K("al_ch"), 0.5, 0.5); barG(ch6, t, K("al_q"), 21 * 0.4); barG(fc6, t, K("al_fc"), 3.15 * 0.4);
        show(gPt, t, K("al_card") - 0.2, K("al_b") - 0.1, 0.5); cd6.position.y = 3.4 + Math.sin(t * 2) * 0.12; show(pa6.g, t, K("al_fr"), null, 0.5); show(pb6.g, t, K("al_fr") + 0.6, null, 0.5);
        show(gBk, t, K("al_b"), null, 0.5); barG(lo6, t, K("al_lo"), 3.5, 0.9); barG(hi6, t, K("al_hi"), 7.0, 0.9); popO(ck6, t, K("al_hi") + 0.8, 0.45, 0.7); popO(jk6, t, K("al_hi") + 0.2, 0.5, 0.45); });

      /* ------------------------------------------------ 7 · qui gagne : constructeurs, gestion, vendeurs d'heures, propriétaire */
      const h7 = grp(PL.gagnants);
      const fa7 = factoryB(h7); fa7.scale.setScalar(0.5); fa7.position.set(-8.4, 0, -0.4); const cj7 = jetB(h7, "#f4f7f6", 0.4); cj7.position.set(-8.0, 0, 4.0); const cs7 = coinStack(h7, 14, 1.2); cs7.g.position.set(-8.4, 0, -4.4);
      const sh7 = shopB(h7, 9, 5, 4.6); sh7.scale.setScalar(0.45); sh7.position.set(-1.6, 0, -0.4); const cs7b = coinStack(h7, 8, 1.0); cs7b.g.position.set(-1.6, 0, 3.8);
      const hr7 = tagB(h7, "HEURES DE VOL", P.gold, "#071c20", 0.8, 130); hr7.position.set(5.0, 4.4, 0); const cs7c = coinStack(h7, 8, 1.0); cs7c.g.position.set(5.0, 0, 3.4);
      const ow7 = px(1, "#4db8ff", 1.2); h7.add(ow7.g); ow7.g.position.set(9.2, 0, -3.8); const q7 = questionMark(h7, 0.8); q7.position.set(9.2, 0, 0.4); const lj7 = jetB(h7, "#c8d2d6", 0.4); lj7.position.set(9.2, 0, 3.6); ghostify(lj7, 0.4);
      ANCH.ga_con = () => V(-8.4, 6.4, -0.4); ANCH.ga_man = () => V(-1.6, 6.6, -0.4); ANCH.ga_cha = () => V(5.0, 6.2, 0); ANCH.ga_own = () => V(9.2, 3.8, -3.8); ANCH.ga_q = () => V(9.2, 5.0, 0.4); wrapAnch(["ga_con", "ga_man", "ga_cha", "ga_own", "ga_q"], PL.gagnants); lampAt(h7, 0, 13, 6, 55);
      upd((t) => { showHero("gagnants", h7, t); popO(fa7, t, K("ga_con"), 0.5, 0.5); popO(cj7, t, K("ga_con") + 0.3, 0.5, 0.4); dropStack(cs7, t, K("ga_bk"), 0.05, 2); popO(sh7, t, K("ga_man"), 0.5, 0.45); dropStack(cs7b, t, K("ga_man") + 0.4, 0.05, 2); show(hr7, t, K("ga_cha"), null, 0.5); hr7.position.y = 4.4 + Math.sin(t * 2) * 0.12; dropStack(cs7c, t, K("ga_cha") + 0.4, 0.05, 2); popO(ow7.g, t, K("ga_own"), 0.45, 1.2); popO(lj7, t, K("ga_own") + 0.3, 0.5, 0.4); show(q7, t, K("ga_q"), null, 0.5); q7.rotation.y = t; });

      /* ------------------------------------------------ 8 · réflexes : quatre réflexes */
      const h8 = grp(PL.reflexes); const sp8 = [-9.0, -3.0, 3.0, 9.0]; const nb8 = sp8.map((x, i) => { const d = cyl(2.6, 2.6, 0.3, "#0f3d45", 28, mat("#0f3d45", { roughness: 0.5 })); d.position.set(x, 0.15, -1.5); h8.add(d); const l = label(h8, String(i + 1), 1.6, 1.6, "#ffd84a", "#071c20", 170); l.position.set(x, 0.5, 1.5); l.rotation.x = -0.9; return d; });
      const vb8 = barC(h8, sp8[0] - 0.9, 1.4, 1.4, "#ffd84a"), pb8 = barC(h8, sp8[0] + 0.9, 1.4, 1.4, "#ff6b5e"); vb8.position.z = pb8.position.z = -1.5;
      const ub8 = barC(h8, sp8[1] - 0.9, 1.4, 1.4, "#ff6b5e"), ub9 = barC(h8, sp8[1] + 0.9, 1.4, 1.4, "#43e0a6"); ub8.position.z = ub9.position.z = -1.5;
      const ts8 = tagB(h8, "QUI PUBLIE ?", P.orange, "#071c20", 0.7, 110); ts8.position.set(sp8[2], 4.4, -1.5); const cl8 = propM("clipboard", 3.0, h8); cl8.position.set(sp8[2] - 0.6, 0.3, -1.5); const q8 = questionMark(h8, 0.6); q8.position.set(sp8[2] + 2.0, 0.8, -1.5);
      const cq8 = coinStack(h8, 10, 1.0); cq8.g.position.set(sp8[3] - 1.0, 0.3, -1.5); const ar8 = arrowUp(h8, P.green, 0.9); ar8.position.set(sp8[3] + 1.4, 0.3, -1.5);
      const tk8 = sp8.map((x) => { const t_ = tick(h8, P.green, 0.5); t_.position.set(x, 5.0, -1.5); return t_; });
      ANCH.rf_1 = () => V(sp8[0], 6.4, -1.5); ANCH.rf_2 = () => V(sp8[1], 4.8, -1.5); ANCH.rf_3 = () => V(sp8[2], 5.6, -1.5); ANCH.rf_4 = () => V(sp8[3], 4.4, -1.5); wrapAnch(["rf_1", "rf_2", "rf_3", "rf_4"], PL.reflexes); lampAt(h8, 0, 13, 6, 55);
      upd((t) => { showHero("reflexes", h8, t); nb8.forEach((d, i) => popO(d, t, K("rf_on") + 0.3 + i * 0.2, 0.4)); barG(vb8, t, K("rf1"), 5.0, 0.9); barG(pb8, t, K("rf1") + 0.4, 1.6, 0.9); barG(ub8, t, K("rf2"), 4.6, 0.9); barG(ub9, t, K("rf2") + 0.4, 1.8, 0.9);
        popO(ts8, t, K("rf3"), 0.5, 0.7); popO(cl8, t, K("rf3") + 0.2, 0.5); show(q8, t, K("rf3") + 0.6, null, 0.5); q8.rotation.y = t; dropStack(cq8, t, K("rf4"), 0.06, 2); popO(ar8, t, K("rf4") + 0.5, 0.5, 0.9);
        [K("rf1"), K("rf2"), K("rf3"), K("rf4")].forEach((t0, i) => popO(tk8[i], t, t0 + 1.8, 0.45, 0.5)); });

      /* ------------------------------------------------ 9 · cta : bilan, commentaire, abonnement */
      const h9 = grp(PL.cta); pedestal(h9, 9); const rc = [coinStack(h9, 12, 1.2), coinStack(h9, 9, 1.2, P.red), coinStack(h9, 7, 1.2, "#4db8ff")]; rc.forEach((c, i) => c.g.position.set(-5.5 + i * 4.0, 0, 3.4));
      const car9 = jetB(h9, "#f4f7f6", 1.0); car9.position.set(-6.4, 0, -3.8);
      const bub = grp(h9, -2.8, 9.0, 0); { put(bub, rb(5.6, 3.8, 1.2, P.cream, 0.5, mat("#f4f7f6", { roughness: 0.18 })), 0, -3.8, 0); const tail = new THREE.Mesh(new THREE.ConeGeometry(1.0, 1.8, 4), mat("#f4f7f6", { roughness: 0.18 })); tail.rotation.z = Math.PI; tail.position.set(-1.4, -4.1, 0); tail.castShadow = true; bub.add(tail); }
      const dots = [0, 1, 2].map((i) => { const d = sph(0.5, P.navy, 14, mat("#0f3a3f", { roughness: 0.3 })); d.position.set(-1.3 + i * 1.3, -1.9, 0.7); bub.add(d); return d; });
      const btn = grp(h9, 6.5, 6.4, 3); { put(btn, rb(4.4, 2.2, 1.2, P.red, 0.6, mat("#e8483c", { roughness: 0.18 })), 0, -1.1, 0); const tri = new THREE.Mesh(new THREE.ConeGeometry(0.8, 1.2, 3), mat("#ffffff", { roughness: 0.3 })); tri.rotation.z = -Math.PI / 2; tri.position.set(-1.4, -1.1, 0.7); btn.add(tri); put(btn, rb(2.2, 0.3, 0.2, P.white, 0.05), 0.8, -1.1, 0.7); }
      ANCH.ct_car = () => V(-6.4, 3.6, -3.8); ANCH.ct_coin = () => V(-1.5, 4.0, 3.4); ANCH.bubble = () => V(-2.8, 10.2, 0); ANCH.button = () => V(6.5, 8.6, 3); wrapAnch(["ct_car", "ct_coin", "bubble", "button"], PL.cta); lampAt(h9, 0, 13, 6, 55);
      upd((t) => { showHero("cta", h9, t); popO(car9, t, K("sum_on"), 0.5, 1.0); rc.forEach((c, i) => dropStack(c, t, K("sum_on") + 0.5 + i * 0.3, 0.05)); const b = pop(t, K("bubble_on"), 0.6); bub.scale.setScalar(b); bub.position.y = 9.0 + Math.sin(t * 2) * 0.2; dots.forEach((d, i) => { d.scale.setScalar(0.6 + 0.5 * Math.max(0, Math.sin(t * 5 - i * 0.9))); });
        const s = pop(t, K("button_on"), 0.6); const press = 1 - 0.12 * Math.max(0, Math.sin(clamp((t - K("press")) / 0.35) * Math.PI)); btn.scale.setScalar(s * press); btn.rotation.z = Math.sin(t * 2.4) * 0.05; });
