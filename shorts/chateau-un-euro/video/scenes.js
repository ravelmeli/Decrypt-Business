      const flame = (p, x, y, z, s = 1) => { const g = grp(p, x, y, z); g.scale.setScalar(s); const c1 = new THREE.Mesh(new THREE.ConeGeometry(1.1, 2.6, 12), emis(P.orange, 1.4)); c1.position.y = 1.3; g.add(c1); const c2 = new THREE.Mesh(new THREE.ConeGeometry(0.6, 1.6, 12), emis(P.gold, 1.6)); c2.position.y = 0.8; g.add(c2); return g; };
      const barMk = (p, x, z, w, col, o) => { const b = rb(w, 1, w, col, 0.12, mat(col, o || { roughness: 0.3 })); b.position.set(x, 0, z); p.add(b); return b; };
      const barUpd = (b, h, t, t0) => { const k = pop(t, t0, 0.6); b.scale.y = Math.max(0.001, h * k); b.visible = k > 0.01; };
      const crossX = (p, len = 6) => { const g = grp(p); [0.785, -0.785].forEach((a) => { const q = grp(g); q.rotation.z = a; put(q, rb(0.5, len, 0.5, P.red, 0.1, mat(P.red, { roughness: 0.35 })), 0, -len / 2, 0); }); return g; };
      function docMk(p, x, z, col = "#f7f1e6", o) { const g = grp(p, x, 0, z); const m = mat(col, o || { roughness: 0.5 }); put(g, rb(3.4, 4.4, 0.25, col, 0.1, m), 0, 0, 0); [1.0, 1.8, 2.6, 3.4].forEach((ly) => put(g, rb(2.6, 0.12, 0.05, "#9fb3c8", 0.01), 0, ly, 0.15)); return g; }
      function gavel(p, x, z) { const g = grp(p, x, 0, z); put(g, rb(0.45, 3.6, 0.45, "#7b4a22", 0.1, mat("#7b4a22", { roughness: 0.5 })), 0, 0, 0); put(g, rb(2.6, 1.2, 1.2, "#7b4a22", 0.15, mat("#7b4a22", { roughness: 0.4 })), 0, 3.6, 0); put(g, rb(2.7, 0.3, 1.3, P.gold, 0.05, GOLD()), 0, 3.6, 0); put(g, rb(2.7, 0.3, 1.3, P.gold, 0.05, GOLD()), 0, 4.5, 0); return g; }
      function castle(p, x, z, s = 1, ruin = false) { const g = grp(p, x, 0, z); g.scale.setScalar(s); const stone = ruin ? "#9c9484" : "#d6c8ac"; const sm = mat(stone, { roughness: 0.85 });
        put(g, rb(7, 5.2, 5, stone, 0.12, sm), 0, 0, 0); put(g, rb(1.6, 2.4, 0.3, "#4a3322", 0.05, mat("#4a3322", { roughness: 0.7 })), 0, 0, 2.55);
        [[-3.8, -2.2], [3.8, -2.2], [-3.8, 2.2], [3.8, 2.2]].forEach(([tx, tz], i) => { const hh = ruin && i % 2 ? 4.0 : 7.4; const t = cyl(1.3, 1.4, hh, stone, 16, sm); t.position.set(tx, hh / 2, tz); t.castShadow = true; g.add(t);
          if (!ruin) { const c = new THREE.Mesh(new THREE.ConeGeometry(1.7, 2.4, 16), mat("#9b3b34", { roughness: 0.5 })); c.position.set(tx, hh + 1.2, tz); c.castShadow = true; g.add(c); } });
        if (!ruin) { const r = new THREE.Mesh(new THREE.ConeGeometry(4.6, 2.4, 4), mat("#9b3b34", { roughness: 0.5 })); r.rotation.y = Math.PI / 4; r.position.y = 6.4; r.castShadow = true; g.add(r); }
        else { [[-3.8, 4.4, -2.2], [0.5, 5.4, 0], [3.6, 7.8, 2.2], [-1.5, 5.4, 1.5]].forEach(([vx, vy, vz]) => { const v = sph(0.9, "#4f8a3a", 8, mat("#4f8a3a", { roughness: 0.9 })); v.position.set(vx, vy, vz); g.add(v); }); }
        return g; }
      function turret(p, x, z) { const g = grp(p, x, 0, z); const st = mat("#d6c8ac", { roughness: 0.85 }); const b = cyl(1.7, 1.8, 7.0, "#d6c8ac", 18, st); b.position.y = 3.5; b.castShadow = true; g.add(b); const roof = new THREE.Mesh(new THREE.ConeGeometry(2.3, 3.0, 18), mat("#9b3b34", { roughness: 0.5 })); roof.position.y = 8.5; roof.castShadow = true; g.add(roof); put(g, rb(1.0, 1.8, 0.3, "#4a3322", 0.05), 0, 0, 1.75); return { g, roof }; }
      function bridge(p, x, z, s = 1) { const g = grp(p, x, 0, z); g.scale.setScalar(s); const st = mat("#cdbfa6", { roughness: 0.85 }); put(g, rb(10, 0.7, 3.2, "#cdbfa6", 0.1, st), 0, 2.4, 0); [-3.8, 3.8].forEach((px) => put(g, rb(1.6, 2.4, 3.2, "#cdbfa6", 0.1, st), px, 0, 0)); for (let i = 0; i < 6; i++) { put(g, rb(0.4, 0.9, 0.4, "#cdbfa6", 0.05, st), -4.5 + i * 1.8, 3.1, 1.4); put(g, rb(0.4, 0.9, 0.4, "#cdbfa6", 0.05, st), -4.5 + i * 1.8, 3.1, -1.4); } return g; }

      /* 1 · annonce : a castle for one euro */
      const hAn = grp(PL.annonce); const cAn = castle(hAn, -1.2, 0, 1.0); const sgAn = grp(hAn, 6.4, 0, 3.6); put(sgAn, rb(0.35, 3.8, 0.35, "#7b4a22", 0.05, mat("#7b4a22")), 0, 0, 0); put(sgAn, rb(3.2, 1.7, 0.3, P.red, 0.2, mat(P.red, { roughness: 0.35 })), 0, 2.6, 0.2);
      ANCH.an_c = () => V(-1.2, 10.6, 0); ANCH.an_s = () => V(6.4, 5.0, 3.6); wrapAnch(["an_c", "an_s"], PL.annonce); lampAt(hAn, 0, 13, 4, 42, "#bfe8ff");
      upd((t) => { showHero("annonce", hAn, t); cAn.scale.setScalar(Math.max(0.001, pop(t, TT.an_on, 0.7))); sgAn.scale.setScalar(Math.max(0.001, pop(t, TT.sg_on, 0.5))); });

      /* 2 · encheres : 1 euro starting bid against 4.95 M euros asking price */
      const hEn = grp(PL.encheres); const bEa = barMk(hEn, -4.4, 0, 2.6, P.green), bEb = barMk(hEn, 4.4, 0, 2.6, P.red); const gvE = gavel(hEn, 0, -3.6); gvE.scale.setScalar(0.8);
      ANCH.en_a = () => V(-4.4, 2.0, 0); ANCH.en_b = () => V(4.4, 8.0, 0); wrapAnch(["en_a", "en_b"], PL.encheres); lampAt(hEn, 0, 13, 4, 42, "#bfe8ff");
      upd((t) => { showHero("encheres", hEn, t); barUpd(bEa, 0.35, t, TT.en_lo); barUpd(bEb, 7.0, t, TT.en_hi); gvE.visible = t >= TT.en_g; gvE.rotation.z = -0.5 * Math.max(0, Math.sin(clamp((t - TT.en_lo) / 0.5) * Math.PI)); });

      /* 3 · depart : the starting bid is not the final price, and the result is unknown */
      const hDp = grp(PL.depart); const pdD = pedestal(hDp, 3.2); pdD.position.set(-3.6, 0, 0); const cnD = coinM(1.5); cnD.rotation.x = Math.PI / 2; cnD.position.set(-3.6, 1.8, 0); hDp.add(cnD); const dgD = docMk(hDp, 4.2, 0, "#c9d6e3", { roughness: 0.5, transparent: true, opacity: 0.32 });
      ANCH.dp_c = () => V(-3.6, 4.2, 0); ANCH.dp_d = () => V(4.2, 5.6, 0); wrapAnch(["dp_c", "dp_d"], PL.depart); lampAt(hDp, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("depart", hDp, t); const k = pop(t, TT.dp_on, 0.6); cnD.scale.setScalar(Math.max(0.001, k)); cnD.visible = k > 0.01; cnD.rotation.z = t * 1.2; dgD.scale.setScalar(Math.max(0.001, pop(t, TT.dp_doc, 0.5))); });

      /* 4 · facture : a small coin for the purchase, a tall tower of coins for the bill */
      const hFa = grp(PL.facture); const cnF = coinM(1.3); cnF.position.set(-4.4, 0.1, 0); hFa.add(cnF); const twF = coinTowerMk(hFa, 3.4, 0, 26);
      ANCH.fa_a = () => V(-4.4, 1.6, 0); ANCH.fa_b = () => V(3.4, 5.8, 0); wrapAnch(["fa_a", "fa_b"], PL.facture); lampAt(hFa, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("facture", hFa, t); const k = pop(t, TT.fa_c, 0.5); cnF.scale.setScalar(Math.max(0.001, k)); cnF.visible = k > 0.01; coinTowerUpd(twF, t, TT.fa_t, 0.06); });

      /* 5 · entretien : 20 000 to 150 000 euros a year */
      const hEt = grp(PL.entretien); const bEt1 = barMk(hEt, -3.8, 0, 2.6, P.green), bEt2 = barMk(hEt, 3.8, 0, 2.6, P.red); const cEt = castle(hEt, 0, -5.5, 0.55);
      ANCH.et_a = () => V(-3.8, 2.4, 0); ANCH.et_b = () => V(3.8, 8.0, 0); wrapAnch(["et_a", "et_b"], PL.entretien); lampAt(hEt, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("entretien", hEt, t); barUpd(bEt1, 0.9, t, TT.et_lo); barUpd(bEt2, 6.8, t, TT.et_hi); });

      /* 6 · belgique : heating about 4 000, a turret roof 40 000 */
      const hBe = grp(PL.belgique); const tuB = turret(hBe, -5.0, 0); const bBe1 = barMk(hBe, 0.2, 0, 2.4, P.orange), bBe2 = barMk(hBe, 4.4, 0, 2.4, P.red); const fmB = flame(hBe, -2.4, 0, 1.6, 0.6);
      ANCH.be_a = () => V(0.2, 2.2, 0); ANCH.be_b = () => V(4.4, 8.2, 0); wrapAnch(["be_a", "be_b"], PL.belgique); lampAt(hBe, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("belgique", hBe, t); barUpd(bBe1, 0.9, t, TT.be_h); barUpd(bBe2, 7.4, t, TT.be_t); const s = pop(t, TT.be_h, 0.5); fmB.scale.setScalar(0.6 * s); fmB.visible = s > 0.01; fmB.rotation.y = t * 1.5; });

      /* 7 · villedieu : a ruin bought for 100 euros, ten years of works */
      const hVi = grp(PL.villedieu); const ruV = castle(hVi, -3.4, 0, 0.9, true); const ckV = clockObj(hVi, 0.9); ckV.g.position.set(5.0, 3.4, 0); const cnV = coinM(1.0); cnV.position.set(1.4, 0.1, 3.6); hVi.add(cnV);
      ANCH.vi_a = () => V(1.4, 1.6, 3.6); ANCH.vi_b = () => V(5.0, 6.4, 0); wrapAnch(["vi_a", "vi_b"], PL.villedieu); lampAt(hVi, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("villedieu", hVi, t); ruV.scale.setScalar(Math.max(0.001, 0.9 * pop(t, TT.vi_r, 0.7))); const k = pop(t, TT.vi_c, 0.5); cnV.scale.setScalar(Math.max(0.001, k)); cnV.visible = k > 0.01; ckV.g.scale.setScalar(Math.max(0.001, 0.9 * pop(t, TT.vi_k, 0.5))); ckV.h1.rotation.z = -t * 0.8; ckV.h2.rotation.z = -t * 2.4; });

      /* 8 · pont : restoring a bridge, public aid up to 75 % */
      const hPo = grp(PL.pont); const brP = bridge(hPo, -3.4, 0, 0.8); const pyP = pieMake(hPo, [[0.75, P.green, { roughness: 0.25 }], [0.25, P.red, { roughness: 0.4 }]], 2.8, 0.4); pyP.g.position.set(5.6, 0, 0);
      ANCH.po_a = () => V(-3.4, 5.2, 0); ANCH.po_b = () => V(5.6, 3.6, 0); wrapAnch(["po_a", "po_b"], PL.pont); lampAt(hPo, 0, 13, 4, 42, "#c8ffe6");
      upd((t) => { showHero("pont", hPo, t); brP.scale.setScalar(Math.max(0.001, 0.8 * pop(t, TT.po_br, 0.6))); pyP.g.visible = t >= TT.po_pie - 0.05; pyP.g.scale.setScalar(Math.max(0.001, pop(t, TT.po_pie, 0.7))); });

      /* 9 · charge : coins flow out of the castle */
      const hCh = grp(PL.charge); const cCh = castle(hCh, -3.0, 0, 0.7); const arCh = arrowDown(hCh, 5.2, 4.4, 0); const fwCh = flow(hCh, 5, 0.32);
      ANCH.ch_a = () => V(5.2, 8.0, 0); wrapAnch(["ch_a"], PL.charge); lampAt(hCh, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("charge", hCh, t); cCh.scale.setScalar(Math.max(0.001, 0.7 * pop(t, TT.ch_on, 0.6))); arCh.scale.setScalar(Math.max(0.001, pop(t, TT.ch_on + 0.5, 0.5))); flowUpd(fwCh, t, TT.ch_on + 0.3, 1e9, [-0.6, 3.0, 0], [6.6, 1.0, 0], 0.45); });

      /* 10 · retenez : one ticket against the yearly bill */
      const hRe = grp(PL.retenez); const tkR = grp(hRe, -5.4, 0, 0); put(tkR, rb(3.2, 1.7, 0.4, P.gold, 0.25, GOLD()), 0, 0.1, 0); const tw1 = coinTowerMk(hRe, -1.2, 0, 14), tw2 = coinTowerMk(hRe, 2.2, 0, 14), tw3 = coinTowerMk(hRe, 5.6, 0, 14);
      ANCH.rt_a = () => V(-5.4, 3.0, 0); ANCH.rt_b = () => V(2.2, 4.4, 0); wrapAnch(["rt_a", "rt_b"], PL.retenez); lampAt(hRe, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("retenez", hRe, t); tkR.scale.setScalar(Math.max(0.001, pop(t, TT.rt_k, 0.5))); coinTowerUpd(tw1, t, TT.rt_y, 0.05); coinTowerUpd(tw2, t, TT.rt_y + 0.5, 0.05); coinTowerUpd(tw3, t, TT.rt_y + 1.0, 0.05); });

