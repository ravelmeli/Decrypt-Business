
      /* =====================================================================
         NOËL 2026 : 10 places (one per chapter), same engine as Black Friday
         ===================================================================== */
      const barG = (b, t, t0, h, d = 0.9, t1 = null) => { const k = eOut(prog(t, t0, d)) * (t1 == null ? 1 : 1 - eOut(prog(t, t1, 0.3))); b.visible = k > 0.01; b.scale.y = Math.max(0.001, h * k); };
      const ghostify = (g, op = 0.3) => g.traverse((o) => { if (o.material) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = op; } });
      const treeMk = (p, s = 1) => { const g = grp(p); g.scale.setScalar(s); put(g, rb(0.7, 1.2, 0.7, "#7a4b2a", 0.05, mat("#7a4b2a", { roughness: 0.8 })), 0, 0, 0);
        [[2.6, 2.4, 1.0], [2.1, 2.2, 2.4], [1.6, 2.0, 3.7]].forEach(([r, h, y]) => { const c = new THREE.Mesh(new THREE.ConeGeometry(r, h, 16), mat("#2f9e5a", { roughness: 0.7 })); c.position.y = y + h / 2; c.castShadow = true; g.add(c); });
        const st = sph(0.35, P.gold, 10, emis(P.gold, 1.2)); st.position.y = 6.2; g.add(st); [[-0.9, 2.0], [1.0, 3.2], [-0.5, 4.4]].forEach(([x, y], i) => { const b = sph(0.22, [P.red, P.gold, "#4db8ff"][i], 8, emis([P.red, P.gold, "#4db8ff"][i], 0.6)); b.position.set(x, y, 1.1); g.add(b); }); return g; };

      /* ------------------------------------------------ 1 · ouverture : 581 € mais 7 cadeaux au lieu de 9 */
      const h1 = grp(PL.ouverture); const U1 = 0.011;
      const o1bar = barC(h1, -8.2, 2.6, 2.6, "#ffd84a"); const o1up = arrowUp(h1, P.green, 1.0); o1up.position.set(-4.8, 0, 0);
      const g25 = [], g26 = []; for (let i = 0; i < 9; i++) { const g = giftB(h1, "#6f8a90", 0.8); g.position.set(-0.6 + (i % 3) * 1.5, 0, -3.0 + Math.floor(i / 3) * 1.5); g25.push(g); }
      const c26 = [P.red, "#43e0a6", "#4db8ff", "#ff9fc2", "#8f86ff", P.gold, "#ff9a4a"]; for (let i = 0; i < 7; i++) { const g = giftB(h1, c26[i], 1.25); g.position.set(5.4 + (i % 3) * 2.0, 0, -3.0 + Math.floor(i / 3) * 2.0); g26.push(g); }
      const q1 = questionMark(h1, 0.9); q1.position.set(1.8, 0, 4.2);
      ANCH.ou_bar = () => V(-8.2, 6.8, 0); ANCH.ou_up = () => V(-4.8, 4.6, 0); ANCH.ou_g7 = () => V(7.4, 3.2, -2.0); ANCH.ou_g9 = () => V(0.9, 2.6, -2.2); ANCH.ou_q = () => V(1.8, 4.8, 4.2); wrapAnch(["ou_bar", "ou_up", "ou_g7", "ou_g9", "ou_q"], PL.ouverture); lampAt(h1, 0, 13, 6, 55);
      upd((t) => { showHero("ouverture", h1, t); barG(o1bar, t, K("ou_581"), 581 * U1); popO(o1up, t, K("ou_90"), 0.5, 1.0); o1up.position.y = Math.sin(t * 2.5) * 0.15; g26.forEach((g, i) => popO(g, t, K("ou_g7") + i * 0.1, 0.4)); g25.forEach((g, i) => popO(g, t, K("ou_g9") + i * 0.08, 0.4)); show(q1, t, K("ou_q"), null, 0.5); q1.rotation.y = t * 0.8; });

      /* ------------------------------------------------ 2 · budget : moyenne, médiane, 2025, 63 %, un tiers */
      const h2 = grp(PL.budget); const U2 = 0.011;
      const bAv = barC(h2, -9.0, 2.2, 2.2, "#ffd84a"), bMe = barC(h2, -5.8, 2.2, 2.2, "#4db8ff"), bOl = barC(h2, -2.6, 2.2, 2.2, "#8aa0a6");
      const cw2 = []; for (let i = 0; i < 10; i++) { const p_ = px(i, i < 5 ? "#4db8ff" : "#ffd84a", 0.85); h2.add(p_.g); p_.g.position.set(-5.0 + i * 1.1, 0, 4.6); cw2.push(p_); }
      const split2 = rb(0.14, 4.2, 0.14, P.red, 0.03, mat(P.red, { roughness: 0.4 })); split2.position.set(-0.05, 0, 4.6); h2.add(split2);
      const rich2 = [coinStack(h2, 8, 0.7), coinStack(h2, 6, 0.7)]; rich2[0].g.position.set(-5.0 + 8 * 1.1, 0, 3.4); rich2[1].g.position.set(-5.0 + 9 * 1.1, 0, 3.4);
      const p63 = pieMake(h2, [[0.63, P.red], [0.37, "#3a5a64"]], 2.2, 0.3); p63.g.position.set(5.4, 0, -2.2); const p33 = pieMake(h2, [[0.333, P.gold], [0.667, "#3a5a64"]], 2.2, 0.3); p33.g.position.set(9.8, 0, -2.2);
      ANCH.bu_av = () => V(-9.0, 7.6, 0); ANCH.bu_me = () => V(-5.8, 5.4, 0); ANCH.bu_ol = () => V(-2.6, 6.4, 0); ANCH.bu_sp = () => V(-0.05, 4.8, 4.6); ANCH.bu_rich = () => V(4.9, 4.4, 3.4); ANCH.bu_p63 = () => V(5.4, 2.8, -2.2); ANCH.bu_p33 = () => V(9.8, 2.8, -2.2); wrapAnch(["bu_av", "bu_me", "bu_ol", "bu_sp", "bu_rich", "bu_p63", "bu_p33"], PL.budget); lampAt(h2, 0, 13, 6, 55);
      upd((t) => { showHero("budget", h2, t); barG(bAv, t, K("bu_avg"), 581 * U2); barG(bMe, t, K("bu_med"), 400 * U2); barG(bOl, t, K("bu_old"), 491 * U2);
        cw2.forEach((p_, i) => { const k = pop(t, K("bu_split") - 0.6 + i * 0.06, 0.4); const big = i >= 8 ? 1 + 0.5 * eOut(prog(t, K("bu_few"), 0.6)) : 1; p_.g.visible = k > 0.01; p_.g.scale.setScalar(0.85 * k * big); }); show(split2, t, K("bu_split"), null, 0.4);
        rich2.forEach((c, i) => { dropStack(c, t, K("bu_few") + i * 0.2, 0.06, 2); }); show(p63.g, t, K("bu_p63"), null, 0.5); show(p33.g, t, K("bu_third"), null, 0.5); });

      /* ------------------------------------------------ 3 · jouets : cadeaux 340 / 297, Circana, calendrier, licences */
      const h3 = grp(PL.jouets);
      const gA = grp(h3), gB = grp(h3), gC = grp(h3), gD = grp(h3);
      const jb1 = barC(gA, -8.4, 2.0, 2.0, "#ffd84a"), jb2 = barC(gA, -5.6, 2.0, 2.0, "#8aa0a6"), jb3 = barC(gA, -0.8, 2.0, 2.0, "#ffd84a"), jb4 = barC(gA, 2.0, 2.0, 2.0, "#8aa0a6");
      const p30 = pieMake(gA, [[0.3, P.green], [0.7, "#3a5a64"]], 1.9, 0.3); p30.g.position.set(7.6, 0, 0);
      const pile3 = []; for (let i = 0; i < 10; i++) { const g = giftB(gB, [P.red, "#43e0a6", "#4db8ff", "#ff9fc2", P.gold][i % 5], 1.0 + (i % 3) * 0.15); g.position.set(-3.5 + (i % 5) * 1.7, 0, -1.2 + Math.floor(i / 5) * 2.0); pile3.push(g); }
      const ar3 = arrowUp(gB, P.green, 1.3); ar3.position.set(-8.0, 0, 0); const sg3 = grp(gB, 6.8, 6.0, 0); label(sg3, "5 Md €", 5.4, 2.2, "#ffd84a", "#071c20", 170); const qm3 = questionMark(gB, 0.8); qm3.position.set(10.6, 0, 0);
      const cal3 = calendar(gC); cal3.g.scale.setScalar(1.1); cal3.g.position.set(-1.0, 2.9, -1.0); const p43 = pieMake(gC, [[0.43, P.red], [0.57, "#3a5a64"]], 2.2, 0.3); p43.g.position.set(8.4, 0, 2.4);
      const pl3 = pieMake(gD, [[0.33, P.gold], [0.67, "#3a5a64"]], 2.0, 0.3); pl3.g.position.set(-8.2, 0, 0); const ar3b = arrowUp(gD, P.green, 1.3); ar3b.position.set(-3.4, 0, 0); const pa3 = pieMake(gD, [[0.34, "#4db8ff"], [0.66, "#3a5a64"]], 2.0, 0.3); pa3.g.position.set(1.8, 0, 0); const ps3 = pieMake(gD, [[0.483, P.gold], [0.517, "#3a5a64"]], 2.0, 0.3); ps3.g.position.set(7.8, 0, 0);
      ANCH.ju_340 = () => V(-8.4, 6.8, 0); ANCH.ju_297 = () => V(-5.6, 5.8, 0); ANCH.ju_49 = () => V(-0.8, 5.4, 0); ANCH.ju_33 = () => V(2.0, 3.8, 0); ANCH.ju_p30 = () => V(7.6, 2.6, 0); ANCH.ju_arrow = () => V(-8.0, 5.4, 0); ANCH.ju_sign = () => V(6.8, 7.4, 0); ANCH.ju_qm = () => V(10.6, 5.6, 0); ANCH.ju_cal = () => V(-1.0, 5.8, -1.0); ANCH.ju_p43 = () => V(8.4, 2.8, 2.4); ANCH.ju_lic = () => V(-8.2, 2.8, 0); ANCH.ju_card = () => V(-3.4, 5.6, 0); ANCH.ju_12 = () => V(1.8, 2.8, 0); ANCH.ju_spe = () => V(7.8, 2.8, 0);
      wrapAnch(["ju_340", "ju_297", "ju_49", "ju_33", "ju_p30", "ju_arrow", "ju_sign", "ju_qm", "ju_cal", "ju_p43", "ju_lic", "ju_card", "ju_12", "ju_spe"], PL.jouets); lampAt(h3, 0, 13, 6, 55);
      upd((t) => { showHero("jouets", h3, t); show(gA, t, K("ju_a"), K("ju_b") - 0.1, 0.5); show(gB, t, K("ju_b"), K("ju_c") - 0.1, 0.5); show(gC, t, K("ju_c"), K("ju_d") - 0.1, 0.5); show(gD, t, K("ju_d"), null, 0.5);
        barG(jb1, t, K("ju_340"), 340 * 0.018); barG(jb2, t, K("ju_297"), 297 * 0.018); barG(jb3, t, K("ju_49"), 49 * 0.1); barG(jb4, t, K("ju_33"), 33 * 0.1); show(p30.g, t, K("ju_p30"), null, 0.5);
        pile3.forEach((g, i) => popO(g, t, K("ju_b") + 0.2 + i * 0.1, 0.4)); popO(ar3, t, K("ju_11"), 0.5, 1.3); ar3.position.y = Math.sin(t * 2.5) * 0.15; show(sg3, t, K("ju_5"), null, 0.5); show(qm3, t, K("ju_proj"), null, 0.5); qm3.rotation.y = t;
        cal3.cells.forEach((c, i) => { const k = pop(t, K("ju_c") + 0.2 + i * 0.05, 0.35); c.scale.setScalar(Math.max(k, 0.001)); const hot = i >= 10 && t >= K("ju_nov"); c.material = mat(hot ? P.red : "#cfe8f5", { roughness: 0.5 }); c.position.z = 0.2 + (hot ? 0.25 + 0.1 * Math.sin(t * 4) : 0); }); show(p43.g, t, K("ju_43"), null, 0.5);
        show(pl3.g, t, K("ju_d") + 0.4, null, 0.5); popO(ar3b, t, K("ju_card"), 0.5, 1.3); ar3b.position.y = Math.sin(t * 2.5 + 1) * 0.15; show(pa3.g, t, K("ju_12"), null, 0.5); show(ps3.g, t, K("ju_spe"), null, 0.5); });

      /* ------------------------------------------------ 4 · prix : un jouet à 40 €, TVA 6,67 €, 33 € inconnus */
      const h4 = grp(PL.prix); const U4 = 0.15;
      const tag4 = tagB(h4, "40 €", "#ffd84a", "#071c20", 1.3, 160); tag4.position.set(0, 5.2, -4.2);
      const fac4 = factoryB(h4); fac4.scale.setScalar(0.5); fac4.position.set(-9.4, 0, -1.0); const shp4 = shopB(h4, 7, 4, 3.6); shp4.scale.setScalar(0.6); shp4.position.set(-2.8, 0, -1.4); const by4 = px(2, "#4db8ff", 1.1); h4.add(by4.g); by4.g.position.set(3.0, 0, 0.4);
      const fl4a = flow(h4, [-7.4, 1.4, -1.0], [-5.2, 1.4, -1.0], P.gold, 3), fl4b = flow(h4, [-0.6, 1.4, -1.0], [2.2, 1.4, 0.2], P.gold, 3);
      const tv4 = rb(2.6, 1, 2.6, P.red, 0.1, mat(P.red, { roughness: 0.35 })); tv4.position.set(8.2, 0, -1.0); h4.add(tv4); const rs4 = rb(2.6, 1, 2.6, "#5b7b84", 0.1, mat("#5b7b84", { roughness: 0.4 })); h4.add(rs4); const q4 = questionMark(h4, 0.7); q4.position.set(8.2, 5.4, -1.0);
      ANCH.pr_tag = () => V(0, 4.2, -4.2); ANCH.pr_fab = () => V(-9.4, 3.4, -1.0); ANCH.pr_dis = () => V(-2.8, 3.6, -1.4); ANCH.pr_tva = () => V(8.2, 0.9, -1.0); ANCH.pr_rest = () => V(8.2, 4.2, -1.0); ANCH.pr_q = () => V(8.2, 6.6, -1.0); wrapAnch(["pr_tag", "pr_fab", "pr_dis", "pr_tva", "pr_rest", "pr_q"], PL.prix); lampAt(h4, 0, 13, 6, 55);
      upd((t) => { showHero("prix", h4, t); show(tag4, t, K("pr_tag"), null, 0.5); tag4.position.y = 5.2 + Math.sin(t * 2) * 0.12; popO(fac4, t, K("pr_fab"), 0.5, 0.5); popO(shp4, t, K("pr_dis"), 0.5, 0.6); popO(by4.g, t, K("pr_dis") + 0.3, 0.5, 1.1); fl4a.upd(t, K("pr_fab") + 0.4); fl4b.upd(t, K("pr_dis") + 0.6);
        const kt = eOut(prog(t, K("pr_vat"), 0.8)); tv4.visible = kt > 0.01; tv4.scale.y = Math.max(0.001, 6.67 * U4 * kt); const kr = eOut(prog(t, K("pr_rest"), 0.9)); rs4.visible = kr > 0.01; rs4.position.y = 6.67 * U4; rs4.scale.y = Math.max(0.001, 33.33 * U4 * kr); show(q4, t, K("pr_q"), null, 0.5); q4.rotation.y = t; });

      /* ------------------------------------------------ 5 · réveillon : panier +3,4 %, écarts par produit, budgets repas */
      const h5 = grp(PL.reveillon); const U5 = 0.28;
      const gR1 = grp(h5), gR2 = grp(h5);
      const rbx = [-9.1, -6.5, -3.9, -1.3, 1.3, 3.9, 6.5, 9.1]; const rcol = [P.red, P.red, P.red, P.red, P.gold, P.gold, P.gold, "#43e0a6"]; const rbars = rbx.map((x, i) => barC(gR1, x, 2.0, 2.0, rcol[i])); const rval = [19, 9, 8, 6, 2, 1, 1, 1];
      const ap5 = prop("food_apple_01", 1.3, gR1); ap5.position.set(-9.1, 0, 2.6); const wb5 = prop("wine_bottles_01", 1.8, gR1); wb5.position.set(6.5, 0, 2.6);
      const cart5 = cartB(gR1, 1.4); cart5.position.set(0, 0, -5.8); const sg5 = grp(gR1, 0, 4.4, -5.8); label(sg5, "+ 3,4 %", 4.6, 1.8, "#ff6b5e", "#ffffff", 150);
      const sun5 = sph(1.2, P.gold, 16, emis(P.gold, 1.4)); sun5.position.set(-8.0, 9.6, -2.0); h5.add(sun5);
      const rb1 = barC(gR2, -3.2, 2.4, 2.4, P.gold), rb2 = barC(gR2, 3.2, 2.4, 2.4, "#4db8ff"); const ne5 = grp(gR2, 0, 3.6, 0); label(ne5, "≠", 2.0, 2.0, "#ff6b5e", "#ffffff", 190);
      ANCH.re_cart = () => V(0, 6.2, -5.8); ANCH.re_fr = () => V(-9.1, 6.0, 0); ANCH.re_leg = () => V(-6.5, 3.2, 0); ANCH.re_poi = () => V(-3.9, 2.9, 0); ANCH.re_via = () => V(-1.3, 2.4, 0); ANCH.re_buc = () => V(1.3, 1.2, 0); ANCH.re_cho = () => V(3.9, 1.0, 0); ANCH.re_cha = () => V(6.5, 1.0, 0); ANCH.re_foie = () => V(9.1, 1.0, 0); ANCH.re_sun = () => V(-8.0, 11.0, -2.0); ANCH.re_mo = () => V(7.0, 5.4, -2.0); ANCH.re_a = () => V(-3.2, 5.2, 0); ANCH.re_b = () => V(3.2, 6.6, 0); ANCH.re_neq = () => V(0, 5.2, 0);
      wrapAnch(["re_cart", "re_fr", "re_leg", "re_poi", "re_via", "re_buc", "re_cho", "re_cha", "re_foie", "re_sun", "re_mo", "re_a", "re_b", "re_neq"], PL.reveillon); lampAt(h5, 0, 13, 6, 55);
      upd((t) => { showHero("reveillon", h5, t); show(gR1, t, K("re_cart") - 0.2, K("re_cof") - 0.1, 0.5); show(gR2, t, K("re_cof"), null, 0.5);
        const rt = [K("re_fr"), K("re_leg"), K("re_poi"), K("re_via"), K("re_buc"), K("re_cho"), K("re_cha"), K("re_down")]; rbars.forEach((b, i) => barG(b, t, rt[i], rval[i] * U5)); popO(ap5, t, K("re_fr"), 0.5); popO(wb5, t, K("re_cha"), 0.5); popO(sg5, t, K("re_cart"), 0.5); cart5.position.y = 0;
        show(sun5, t, K("re_sun"), K("re_ten") - 0.1, 0.5);
        barG(rb1, t, K("re_a"), 132 * 0.03); barG(rb2, t, K("re_b"), 180 * 0.03); show(ne5, t, K("re_neq"), null, 0.5); });

      /* ------------------------------------------------ 6 · colis : 195 M, renforts, pic, relais, Europe */
      const h6 = grp(PL.colis); const U6 = 0.012;
      const cA = grp(h6), cB = grp(h6), cC = grp(h6);
      const bx6 = []; for (let i = 0; i < 14; i++) { const lvl = i < 8 ? 0 : i < 12 ? 1 : 2; const k = i < 8 ? i : i < 12 ? i - 8 : i - 12; const b = prop("cardboard_box_01", 1.7, cA); b.position.set(-3.2 + (k + (lvl === 1 ? 0.5 : lvl === 2 ? 1.5 : 0)) * 1.8, lvl * 1.7, 0); bx6.push(b); }
      const vn6 = [van(cA, "#ffd84a", 1.5), van(cA, "#f4f7f6", 1.5)]; vn6[0].position.set(-9.0, 0, 3.0); vn6[1].position.set(-9.0, 0, -2.4); const up6 = arrowUp(cA, P.red, 1.2); up6.position.set(8.4, 0, 0);
      const wk6 = []; for (let i = 0; i < 7; i++) { const w_ = worker(null, P.gold, 0.95); cB.add(w_.g); w_.g.position.set(-8.4 + i * 1.1, 0, 3.4); wk6.push(w_); } const sg6 = grp(cB, -5.0, 4.6, 3.4); label(sg6, "3 500", 4.0, 1.5, "#ffd84a", "#071c20", 130); const sp6 = grp(cB, 2.6, 6.2, -2.0); label(sp6, "17 M", 4.8, 2.0, "#ff6b5e", "#ffffff", 170);
      const vn6b = van(cB, "#ffd84a", 1.6); vn6b.position.set(2.4, 0, -2.0); const lk6 = []; for (let i = 0; i < 9; i++) { const b = rb(1.3, 1.5, 1.1, "#4db8ff", 0.1, mat("#4db8ff", { roughness: 0.4 })); b.position.set(6.4 + (i % 3) * 1.4, Math.floor(i / 3) * 1.6, -1.0); cB.add(b); lk6.push(b); } const ar6 = arrowUp(cB, P.green, 1.2); ar6.position.set(9.6, 0, 3.0);
      const c1 = barC(cC, 3.4, 2.4, 2.4, "#ffd84a"), c2 = barC(cC, 7.4, 2.4, 2.4, "#4db8ff"); const gf6 = giftB(cC, P.red, 1.3); gf6.position.set(-7.4, 0, 3.6); const vn6c = van(cC, "#f4f7f6", 1.4); vn6c.position.set(-4.0, 0, 3.6); const by6 = px(4, "#4db8ff", 1.1); cC.add(by6.g); by6.g.position.set(-0.6, 0, 3.6);
      ANCH.co_up = () => V(8.4, 4.8, 0); ANCH.co_ren = () => V(-5.0, 5.8, 3.4); ANCH.co_17 = () => V(2.6, 8.6, -2.0); ANCH.co_rel = () => V(9.6, 4.6, 3.0); ANCH.co_beu = () => V(7.4, 6.8, 0); ANCH.co_bfr = () => V(3.4, 3.4, 0); wrapAnch(["co_up", "co_ren", "co_17", "co_rel", "co_beu", "co_bfr"], PL.colis); lampAt(h6, 0, 13, 6, 55);
      upd((t) => { showHero("colis", h6, t); show(cA, t, K("co_a"), K("co_b") - 0.1, 0.5); show(cB, t, K("co_b"), K("co_c") - 0.1, 0.5); show(cC, t, K("co_c"), null, 0.5);
        bx6.forEach((b, i) => popO(b, t, K("co_a") + 0.2 + i * 0.1, 0.4)); popO(up6, t, K("co_pct"), 0.5, 1.2); up6.position.y = Math.sin(t * 2.5) * 0.15;
        wk6.forEach((w_, i) => { popO(w_.g, t, K("co_ren") + i * 0.08, 0.4, 0.95); walk(w_, t, 6); w_.g.position.y = 0; }); wk6[6].body.material = mat(P.green, { roughness: 0.55 }); show(sg6, t, K("co_ren"), null, 0.5); show(sp6, t, K("co_17"), null, 0.5); popO(vn6b, t, K("co_17"), 0.5, 1.6); lk6.forEach((b, i) => popO(b, t, K("co_rel") - 0.2 + i * 0.06, 0.4)); popO(ar6, t, K("co_rel"), 0.5, 1.2);
        barG(c1, t, K("co_c"), 195 * U6); barG(c2, t, K("co_eu"), 500 * U6); popO(gf6, t, K("co_chain"), 0.5, 1.3); popO(vn6c, t, K("co_chain") + 0.3, 0.5, 1.4); popO(by6.g, t, K("co_chain") + 0.6, 0.5, 1.1); });

      /* ------------------------------------------------ 7 · sapin : 4,5 M, Nordmann 35 €, 80 % cultivés */
      const h7 = grp(PL.sapin); const tr7 = treeMk(h7, 1.5); tr7.position.set(-3.6, 0, 0); const mini7 = []; for (let i = 0; i < 6; i++) { const m = treeMk(h7, 0.55); m.position.set(-9.0 + (i % 3) * 2.0, 0, 3.6 + Math.floor(i / 3) * 2.0); mini7.push(m); }
      const sg7 = grp(h7, -3.6, 11.6, 0); label(sg7, "4,5 M", 5.0, 2.0, "#ffd84a", "#071c20", 170); const tg7 = tagB(h7, "35 €", "#ffd84a", "#071c20", 1.0, 160); tg7.position.set(3.4, 6.0, 0); const p80 = pieMake(h7, [[0.8, P.green], [0.2, "#3a5a64"]], 2.4, 0.3); p80.g.position.set(8.8, 0, 0);
      ANCH.sa_m = () => V(-3.6, 11.4, 0); ANCH.sa_35 = () => V(3.4, 3.8, 0); ANCH.sa_p = () => V(8.8, 3.0, 0); wrapAnch(["sa_m", "sa_35", "sa_p"], PL.sapin); lampAt(h7, 0, 13, 6, 55);
      upd((t) => { showHero("sapin", h7, t); popO(tr7, t, K("sa_on"), 0.6, 1.5); show(sg7, t, K("sa_m"), null, 0.5); mini7.forEach((m, i) => popO(m, t, K("sa_m") + 0.3 + i * 0.1, 0.4, 0.55)); show(tg7, t, K("sa_35"), null, 0.5); tg7.position.y = 6.0 + Math.sin(t * 2) * 0.12; show(p80.g, t, K("sa_p"), null, 0.5); });

      /* ------------------------------------------------ 8 · gagnants : la chaîne, marges inconnues, arbitrage */
      const h8 = grp(PL.gagnants); const fa8 = factoryB(h8); fa8.scale.setScalar(0.5); fa8.position.set(-9.2, 0, 0); const vn8 = van(h8, "#ffd84a", 1.4); vn8.position.set(-4.4, 0, 0); const sh8 = shopB(h8, 7, 4, 3.6); sh8.scale.setScalar(0.6); sh8.position.set(1.8, 0, -0.6); const by8 = px(5, "#4db8ff", 1.1); h8.add(by8.g); by8.g.position.set(7.4, 0, 0.6);
      const fl8a = flow(h8, [-7.0, 1.6, 0], [-5.6, 1.6, 0], P.gold, 2), fl8b = flow(h8, [-2.4, 1.6, 0], [-0.8, 1.6, 0], P.gold, 2), fl8c = flow(h8, [4.0, 1.6, 0], [6.2, 1.6, 0.6], P.gold, 2);
      const cq8 = coinStack(h8, 10, 1.3); cq8.g.position.set(0, 4.0, -4.5); ghostify(cq8.g, 0.35); const q8 = questionMark(h8, 1.0); q8.position.set(0, 4.6, -4.5); const gf8 = [giftB(h8, P.red, 1.5), giftB(h8, "#43e0a6", 1.5), giftB(h8, P.gold, 1.5)]; gf8.forEach((g, i) => g.position.set(5.2 + i * 2.2, 0, 4.0));
      ANCH.ga_fab = () => V(-9.2, 3.4, 0); ANCH.ga_tra = () => V(-4.4, 3.2, 0); ANCH.ga_mag = () => V(1.8, 3.8, -0.6); ANCH.ga_q = () => V(0, 9.4, -4.5); ANCH.ga_gift = () => V(7.4, 3.2, 4.0); wrapAnch(["ga_fab", "ga_tra", "ga_mag", "ga_q", "ga_gift"], PL.gagnants); lampAt(h8, 0, 13, 6, 55);
      upd((t) => { showHero("gagnants", h8, t); popO(fa8, t, K("ga_fab"), 0.5, 0.5); popO(vn8, t, K("ga_tra"), 0.5, 1.4); popO(sh8, t, K("ga_mag"), 0.5, 0.6); popO(by8.g, t, K("ga_mag") + 0.4, 0.5, 1.1); fl8a.upd(t, K("ga_fab") + 0.5); fl8b.upd(t, K("ga_tra") + 0.5); fl8c.upd(t, K("ga_mag") + 0.5); show(cq8.g, t, K("ga_q"), null, 0.5); show(q8, t, K("ga_q"), null, 0.5); q8.rotation.y = t; gf8.forEach((g, i) => popO(g, t, K("ga_arb") + i * 0.25, 0.4)); });

      /* ------------------------------------------------ 9 · reflexes : quatre réflexes */
      const h9 = grp(PL.reflexes); const sp9 = [-9.0, -3.0, 3.0, 9.0]; const nb9 = sp9.map((x, i) => { const d = cyl(2.6, 2.6, 0.3, "#0f3d45", 28, mat("#0f3d45", { roughness: 0.5 })); d.position.set(x, 0.15, -1.5); h9.add(d); const l = label(h9, String(i + 1), 1.6, 1.6, "#ffd84a", "#071c20", 170); l.position.set(x, 0.5, 1.5); l.rotation.x = -0.9; return d; });
      const cs9 = [coinStack(h9, 8, 0.9), coinStack(h9, 6, 0.9, P.red), coinStack(h9, 5, 0.9, "#4db8ff")]; cs9.forEach((c, i) => c.g.position.set(sp9[0] - 1.4 + i * 1.4, 0.3, -1.5)); const cb9 = propM("clipboard", 3.2, h9); cb9.position.set(sp9[0], 0.3, 0.4);
      const pp9 = [px(1, "#ffd84a", 1.0), px(3, "#ff9fc2", 1.0)]; pp9.forEach((p_, i) => { h9.add(p_.g); p_.g.position.set(sp9[1] - 0.9 + i * 1.8, 0.3, -1.5); }); const tg9 = tagB(h9, "÷ 6", "#43e0a6", "#071c20", 0.5, 150); tg9.position.set(sp9[1], 4.6, -1.5);
      const fg9 = prop("food_apple_01", 1.6, h9); fg9.position.set(sp9[2] - 1.5, 0.3, -1.5); const wn9 = prop("wine_bottles_01", 2.0, h9); wn9.position.set(sp9[2] + 0.2, 0.3, -1.5); const au9 = arrowUp(h9, P.red, 0.6); au9.position.set(sp9[2] - 1.5, 2.2, -1.5); const ad9 = arrowDown(h9, P.green, 0.6); ad9.position.set(sp9[2] + 1.6, 4.4, -1.5);
      const vn9 = van(h9, "#ffd84a", 1.3); vn9.position.set(sp9[3] - 1.0, 0.3, -1.5); const bx9 = prop("cardboard_box_01", 1.4, h9); bx9.position.set(sp9[3] + 2.0, 0.3, -1.5); const ck9 = clockObj(h9, 0.5); ck9.g.position.set(sp9[3], 5.2, -1.5);
      const tks9 = sp9.map((x) => { const t_ = tick(h9, P.green, 0.5); t_.position.set(x, 4.8, -1.5); return t_; });
      ANCH.rf_1 = () => V(sp9[0], 3.8, -1.5); ANCH.rf_2 = () => V(sp9[1], 5.6, -1.5); ANCH.rf_3a = () => V(sp9[2] + 0.2, 3.4, -1.5); ANCH.rf_3b = () => V(sp9[2] - 1.5, 3.4, -1.5); ANCH.rf_4 = () => V(sp9[3], 6.2, -1.5); wrapAnch(["rf_1", "rf_2", "rf_3a", "rf_3b", "rf_4"], PL.reflexes); lampAt(h9, 0, 13, 6, 55);
      upd((t) => { showHero("reflexes", h9, t); nb9.forEach((d, i) => popO(d, t, K("rf" + (i + 1)) - 0.3, 0.4)); cs9.forEach((c, i) => dropStack(c, t, K("rf1") + i * 0.3, 0.06, 2)); popO(cb9, t, K("rf1") + 0.3, 0.5); pp9.forEach((p_, i) => popO(p_.g, t, K("rf2") + i * 0.2, 0.5, 1.0)); popO(tg9, t, K("rf2") + 0.6, 0.5, 0.5);
        popO(fg9, t, K("rf3"), 0.5); popO(wn9, t, K("rf3") + 0.2, 0.5); popO(au9, t, K("rf3") + 0.6, 0.5, 0.6); popO(ad9, t, K("rf3") + 0.8, 0.5, 0.6); popO(vn9, t, K("rf4"), 0.5, 1.3); popO(bx9, t, K("rf4") + 0.2, 0.5); popO(ck9.g, t, K("rf4") + 0.4, 0.5, 0.5);
        [K("rf1"), K("rf2"), K("rf3"), K("rf4")].forEach((t0, i) => popO(tks9[i], t, t0 + 1.4, 0.45, 0.5)); });

      /* ------------------------------------------------ 10 · cta : bilan, commentaire, abonnement */
      const h10 = grp(PL.cta); pedestal(h10, 9); const rc = [coinStack(h10, 12, 1.2), coinStack(h10, 9, 1.2, P.red), coinStack(h10, 7, 1.2, "#4db8ff")]; rc.forEach((c, i) => c.g.position.set(-5.5 + i * 4.0, 0, 3.4));
      const cart10 = cartB(h10, 1.5); cart10.position.set(-7.0, 0, -3.8); const gf10 = [giftB(h10, P.red, 1.0), giftB(h10, "#43e0a6", 1.0)]; gf10[0].position.set(-4.6, 0, -3.8); gf10[1].position.set(-3.2, 0, -4.0);
      const bub = grp(h10, -2.8, 9.0, 0); { put(bub, rb(5.6, 3.8, 1.2, P.cream, 0.5, mat("#f4f7f6", { roughness: 0.18 })), 0, -3.8, 0); const tail = new THREE.Mesh(new THREE.ConeGeometry(1.0, 1.8, 4), mat("#f4f7f6", { roughness: 0.18 })); tail.rotation.z = Math.PI; tail.position.set(-1.4, -4.1, 0); tail.castShadow = true; bub.add(tail); }
      const dots = [0, 1, 2].map((i) => { const d = sph(0.5, P.navy, 14, mat("#0f3a3f", { roughness: 0.3 })); d.position.set(-1.3 + i * 1.3, -1.9, 0.7); bub.add(d); return d; });
      const btn = grp(h10, 6.5, 6.4, 3); { put(btn, rb(4.4, 2.2, 1.2, P.red, 0.6, mat("#e8483c", { roughness: 0.18 })), 0, -1.1, 0); const tri = new THREE.Mesh(new THREE.ConeGeometry(0.8, 1.2, 3), mat("#ffffff", { roughness: 0.3 })); tri.rotation.z = -Math.PI / 2; tri.position.set(-1.4, -1.1, 0.7); btn.add(tri); put(btn, rb(2.2, 0.3, 0.2, P.white, 0.05), 0.8, -1.1, 0.7); }
      ANCH.ct_cart = () => V(-7.0, 4.2, -3.8); ANCH.ct_coin = () => V(-1.5, 4.0, 3.4); ANCH.bubble = () => V(-2.8, 10.2, 0); ANCH.button = () => V(6.5, 8.6, 3); wrapAnch(["ct_cart", "ct_coin", "bubble", "button"], PL.cta); lampAt(h10, 0, 13, 6, 55);
      upd((t) => { showHero("cta", h10, t); popO(cart10, t, K("sum_on"), 0.5, 1.5); gf10.forEach((g, i) => popO(g, t, K("sum_on") + 0.3 + i * 0.2, 0.4)); rc.forEach((c, i) => dropStack(c, t, K("sum_on") + 0.5 + i * 0.3, 0.05)); const b = pop(t, K("bubble_on"), 0.6); bub.scale.setScalar(b); bub.position.y = 9.0 + Math.sin(t * 2) * 0.2; dots.forEach((d, i) => { d.scale.setScalar(0.6 + 0.5 * Math.max(0, Math.sin(t * 5 - i * 0.9))); });
        const s = pop(t, K("button_on"), 0.6); const press = 1 - 0.12 * Math.max(0, Math.sin(clamp((t - K("press")) / 0.35) * Math.PI)); btn.scale.setScalar(s * press); btn.rotation.z = Math.sin(t * 2.4) * 0.05; });
