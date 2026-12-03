      const flame = (p, x, y, z, s = 1) => { const g = grp(p, x, y, z); g.scale.setScalar(s); const c1 = new THREE.Mesh(new THREE.ConeGeometry(1.1, 2.6, 12), emis(P.orange, 1.4)); c1.position.y = 1.3; g.add(c1); const c2 = new THREE.Mesh(new THREE.ConeGeometry(0.6, 1.6, 12), emis(P.gold, 1.6)); c2.position.y = 0.8; g.add(c2); return g; };
      const barMk = (p, x, z, w, col, o) => { const b = rb(w, 1, w, col, 0.12, mat(col, o || { roughness: 0.3 })); b.position.set(x, 0, z); p.add(b); return b; };
      const barUpd = (b, h, t, t0) => { const k = pop(t, t0, 0.6); b.scale.y = Math.max(0.001, h * k); b.visible = k > 0.01; };
      const crossX = (p, len = 6) => { const g = grp(p); [0.785, -0.785].forEach((a) => { const q = grp(g); q.rotation.z = a; put(q, rb(0.5, len, 0.5, P.red, 0.1, mat(P.red, { roughness: 0.35 })), 0, -len / 2, 0); }); return g; };
      function docMk(p, x, z, col = "#f7f1e6", o) { const g = grp(p, x, 0, z); const m = mat(col, o || { roughness: 0.5 }); put(g, rb(3.4, 4.4, 0.25, col, 0.1, m), 0, 0, 0); [1.0, 1.8, 2.6, 3.4].forEach((ly) => put(g, rb(2.6, 0.12, 0.05, "#9fb3c8", 0.01), 0, ly, 0.15)); return g; }
      function tshirt(p, x, z) { const g = grp(p, x, 0, z); const m = mat("#e8f0ff", { roughness: 0.8 }); put(g, rb(4.2, 4.6, 1.2, "#e8f0ff", 0.25, m), 0, 0.6, 0); [-1, 1].forEach((sx) => { const sl = rb(1.8, 1.5, 1.2, "#e8f0ff", 0.25, m); sl.position.set(sx * 2.8, 3.3, 0); sl.rotation.z = -sx * 0.7; g.add(sl); }); const nk = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.2, 10, 24), mat("#4db8ff", { roughness: 0.6 })); nk.rotation.x = Math.PI / 2 - 0.2; nk.position.set(0, 5.2, 0.1); g.add(nk); return g; }
      function boutique(p, x, z, s = 1) { const g = grp(p, x, 0, z); g.scale.setScalar(s); put(g, rb(6, 4.6, 4.4, "#e8e2d2", 0.12, mat("#e8e2d2", { roughness: 0.6 })), 0, 0, 0); put(g, rb(6.6, 0.5, 1.8, P.red, 0.1, mat(P.red, { roughness: 0.4 })), 0, 3.4, 2.4); put(g, rb(3.6, 2.0, 0.15, P.sky, 0.05, mat(P.sky, { roughness: 0.1, metalness: 0.2 })), 0, 0.9, 2.25); put(g, rb(3.2, 0.9, 0.25, P.gold, 0.05, GOLD()), 0, 4.9, 0); return g; }
      function usineB(p, x, z, s = 1) { const g = grp(p, x, 0, z); g.scale.setScalar(s); const st = mat("#9aa4ad", { roughness: 0.6 }); put(g, rb(7, 3.6, 4.6, "#9aa4ad", 0.1, st), 0, 0, 0); [-2.2, 0, 2.2].forEach((rx) => put(g, rb(2.0, 1.4, 4.6, "#7d8791", 0.08, mat("#7d8791", { roughness: 0.6 })), rx, 3.6, 0)); const ch = cyl(0.5, 0.6, 5.5, "#7d8791", 12, mat("#7d8791", { roughness: 0.6 })); ch.position.set(2.8, 6.3, -1.2); g.add(ch); put(g, rb(1.6, 2.2, 0.2, "#3a4b5c", 0.05), -2.3, 0, 2.35); return g; }
      function stackCol(p, x, z, segs, w = 2.8) { const g = grp(p, x, 0, z); let y = 0; const out = segs.map(([h, col]) => { const b = rb(w, 1, w, col, 0.1, mat(col, { roughness: 0.35 })); b.position.y = y; b.scale.y = Math.max(0.001, h); g.add(b); y += h; return { b, h, y0: y - h }; }); return { g, out }; }

      const crowd = (p, n, cols, x0, z0, dx, dz, col, s = 1.2) => Array.from({ length: n }, (_, i) => { const q = person(p, typeof col === "function" ? col(i) : col, s); q.position.set(x0 + (i % cols) * dx, 0, z0 + Math.floor(i / cols) * dz); q.scale.setScalar(0.001); return q; });
      const crowdUpd = (ar, t, t0, st, s = 1.2) => ar.forEach((q, i) => { const k = pop(t, t0 + i * st, 0.4); q.scale.setScalar(Math.max(0.001, s * k)); q.visible = k > 0.01; });
      function tribunal(p, x, z, s = 1) { const g = grp(p, x, 0, z); g.scale.setScalar(s); const st = mat("#e8e2d2", { roughness: 0.5 }); put(g, rb(8, 0.5, 5, "#cfc8b4", 0.05, mat("#cfc8b4", { roughness: 0.6 })), 0, 0, 0); put(g, rb(7, 0.4, 4.2, "#e8e2d2", 0.05, st), 0, 0.5, 0); [-2.7, -0.9, 0.9, 2.7].forEach((cx) => { const c = cyl(0.42, 0.42, 4.2, "#f3eee0", 16, mat("#f3eee0", { roughness: 0.4 })); c.position.set(cx, 3.0, 0); g.add(c); }); put(g, rb(7.4, 0.6, 4.6, "#e8e2d2", 0.05, st), 0, 5.1, 0); const rf = new THREE.Mesh(new THREE.ConeGeometry(5.6, 1.6, 4), mat("#bfb8a6", { roughness: 0.5 })); rf.rotation.y = Math.PI / 4; rf.scale.set(1, 1, 0.55); rf.position.y = 6.5; rf.castShadow = true; g.add(rf); return g; }
      function qmark(p, x, y, z, col = P.gold) { const g = grp(p, x, y, z); const m = mat(col, { roughness: 0.3 }); const arc = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.5, 12, 32, Math.PI * 1.5), m); arc.rotation.z = -Math.PI / 2; arc.castShadow = true; g.add(arc); put(g, cyl(0.5, 0.5, 1.4, col, 16, m), 0, -2.2, 0); put(g, sph(0.58, col, 14, m), 0, -3.8, 0); return g; }
      const greyOut = (g) => g.traverse((o) => { if (o.material) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = 0.45; } });
      const recolor = (g, col) => g.traverse((o) => { if (o.material) o.material = mat(col, { roughness: 0.35 }); });
      const shops = (p, n, cols, x0, z0, dx, dz, s) => Array.from({ length: n }, (_, i) => { const q = boutique(p, x0 + (i % cols) * dx, z0 + Math.floor(i / cols) * dz, s); q.scale.setScalar(0.001); return q; });
      const shopsUpd = (ar, t, t0, st, s) => ar.forEach((q, i) => { const k = pop(t, t0 + i * st, 0.45); q.scale.setScalar(Math.max(0.001, s * k)); q.visible = k > 0.01; });

      /* 1 · entre : three shops, two of them fail */
      const hEn = grp(PL.entre); const sEn = shops(hEn, 3, 3, -5.6, 0, 5.6, 0, 0.75); const xE1 = crossX(hEn, 4.2), xE2 = crossX(hEn, 4.2); xE1.position.set(-5.6, 2.6, 2.6); xE2.position.set(5.6, 2.6, 2.6); xE1.scale.setScalar(0.001); xE2.scale.setScalar(0.001);
      ANCH.en_a = () => V(0, 6.2, 0); wrapAnch(["en_a"], PL.entre); lampAt(hEn, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("entre", hEn, t); shopsUpd(sEn, t, TT.en_on, 0.18, 0.75); xE1.scale.setScalar(Math.max(0.001, pop(t, TT.en_x, 0.4))); xE2.scale.setScalar(Math.max(0.001, pop(t, TT.en_x + 0.5, 0.4))); });

      /* 2 · chiffre : the Banque de France publication and the 71 139 bar */
      const hCh = grp(PL.chiffre); const dCh = docMk(hCh, -4.4, 0, "#f7f1e6"); dCh.scale.setScalar(1.3); const sealC = cyl(0.9, 0.9, 0.2, P.gold, 24, GOLD()); sealC.rotation.x = Math.PI / 2; sealC.position.set(1.4, 1.2, 0.4); dCh.add(sealC); const bCh = barMk(hCh, 4.6, 0, 2.8, P.red);
      ANCH.ch_d = () => V(-4.4, 6.9, 0); ANCH.ch_b = () => V(4.6, 8.4, 0); wrapAnch(["ch_d", "ch_b"], PL.chiffre); lampAt(hCh, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("chiffre", hCh, t); dCh.scale.setScalar(Math.max(0.001, 1.3 * pop(t, TT.ch_d, 0.6))); dCh.rotation.y = Math.sin(t * 0.7) * 0.2; barUpd(bCh, 7.11, t, TT.ch_b); });

      /* 3 · hausse : 2010-2019 average, September 2025, September 2026 */
      const hHa = grp(PL.hausse); const bH0 = barMk(hHa, -5.4, 0, 2.6, "#7b8794"), bH1 = barMk(hHa, 0, 0, 2.6, P.blue), bH2 = barMk(hHa, 5.4, 0, 2.6, P.red);
      ANCH.ha_a = () => V(0, 8.0, 0); ANCH.ha_b = () => V(5.4, 8.3, 0); ANCH.ha_m = () => V(-5.4, 7.1, 0); wrapAnch(["ha_a", "ha_b", "ha_m"], PL.hausse); lampAt(hHa, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("hausse", hHa, t); barUpd(bH1, 6.81, t, TT.ha_a0); barUpd(bH2, 7.11, t, TT.ha_b0); barUpd(bH0, 5.93, t, TT.ha_m0); });

      /* 4 · tribunal : a failure is a procedure before the commercial court */
      const hTb = grp(PL.tribunal); const tbT = tribunal(hTb, -3.2, 0, 0.9); const dTb = docMk(hTb, 5.4, 0, "#f7f1e6"); dTb.scale.setScalar(0.9);
      ANCH.tb_t = () => V(-3.2, 8.8, 0); ANCH.tb_d = () => V(5.4, 5.2, 0); wrapAnch(["tb_t", "tb_d"], PL.tribunal); lampAt(hTb, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("tribunal", hTb, t); tbT.scale.setScalar(Math.max(0.001, 0.9 * pop(t, TT.tb_on, 0.7))); dTb.scale.setScalar(Math.max(0.001, 0.9 * pop(t, TT.tb_d, 0.5))); dTb.rotation.y = Math.sin(t * 0.8) * 0.2; });

      /* 5 · micro : 65 633 of 71 139 are micro-enterprises or unknown size */
      const hMi = grp(PL.micro); const pyM = pieMake(hMi, [[0.923, P.red, { roughness: 0.25 }], [0.077, "#7b8794", { roughness: 0.4 }]], 3.4, 0.4); pyM.g.position.set(-4.8, 0, 0); const sMi = shops(hMi, 6, 3, 1.2, -1.4, 2.4, 2.8, 0.34);
      ANCH.mi_p = () => V(-4.8, 3.4, 0); ANCH.mi_s = () => V(3.6, 3.4, 0); wrapAnch(["mi_p", "mi_s"], PL.micro); lampAt(hMi, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("micro", hMi, t); pyM.g.visible = t >= TT.mi_p - 0.05; pyM.g.scale.setScalar(Math.max(0.001, pop(t, TT.mi_p, 0.7))); shopsUpd(sMi, t, TT.mi_s, 0.15, 0.34); });

      /* 6 · constr : construction, 14 380 failures, down 2.7 % */
      const hCo = grp(PL.constr); const ofC = office(hCo, 4, 6, 4, "#9aa4ad", 1); ofC.position.set(-5.6, 0, 0); const mastC = rb(0.4, 9, 0.4, P.gold, 0.05, mat(P.gold, { roughness: 0.4 })); mastC.position.set(-2.6, 0, 0); hCo.add(mastC); const boomC = rb(6, 0.4, 0.4, P.gold, 0.05, mat(P.gold, { roughness: 0.4 })); boomC.position.set(-5.4, 9, 0); hCo.add(boomC); const bCo = barMk(hCo, 2.6, 0, 2.6, P.gold); const arC = arrowDown(hCo, 6.4, 4.4, 0); recolor(arC, P.green); arC.scale.setScalar(0.001);
      ANCH.co_b = () => V(2.6, 8.2, 0); ANCH.co_a = () => V(6.4, 6.6, 0); wrapAnch(["co_b", "co_a"], PL.constr); lampAt(hCo, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("constr", hCo, t); const k = pop(t, TT.co_on, 0.6); ofC.scale.setScalar(Math.max(0.001, k)); mastC.scale.y = Math.max(0.001, k); boomC.scale.x = Math.max(0.001, k); barUpd(bCo, 7.19, t, TT.co_b); arC.scale.setScalar(Math.max(0.001, 0.8 * pop(t, TT.co_a, 0.5))); });

      /* 7 · resto : accommodation and catering, about 10 000 failures, up 9 % */
      const hRs = grp(PL.resto); const bqR = boutique(hRs, -3.6, 0, 1.0); bqR.scale.setScalar(0.001); const bRs = barMk(hRs, 3.6, 0, 2.6, P.red); const arR = arrowDown(hRs, 6.9, 4.6, 0); arR.rotation.z = Math.PI; arR.scale.setScalar(0.001);
      ANCH.rs_b = () => V(3.6, 6.6, 0); ANCH.rs_a = () => V(6.9, 5.8, 0); wrapAnch(["rs_b", "rs_a"], PL.resto); lampAt(hRs, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("resto", hRs, t); bqR.scale.setScalar(Math.max(0.001, pop(t, TT.rs_on, 0.6))); barUpd(bRs, 4.96, t, TT.rs_b); arR.scale.setScalar(Math.max(0.001, 0.8 * pop(t, TT.rs_a, 0.5))); });

      /* 8 · causes : successive shocks hit a shop */
      const hCa = grp(PL.causes); const bqC = boutique(hCa, 2.4, 0, 1.0); bqC.scale.setScalar(0.001); const shk = [0, 1, 2].map(() => { const m = sph(0.8, P.red, 14, mat(P.red, { roughness: 0.3 })); m.visible = false; hCa.add(m); return m; }); const xCa = crossX(hCa, 4.6); xCa.position.set(2.4, 2.8, 2.8); xCa.scale.setScalar(0.001);
      ANCH.ca_s = () => V(-4.4, 4.4, 0); ANCH.ca_x = () => V(2.4, 7.6, 0); wrapAnch(["ca_s", "ca_x"], PL.causes); lampAt(hCa, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("causes", hCa, t); bqC.scale.setScalar(Math.max(0.001, pop(t, TT.ca_on, 0.6))); shk.forEach((m, k) => { const u = (((t - TT.ca_s) * 0.7 + k / 3) % 1 + 1) % 1; m.visible = t >= TT.ca_s; m.position.set(-8 + 6.4 * u, 2.6 + Math.sin(u * Math.PI) * 1.2, 1.2); m.rotation.x = t * 4; }); xCa.scale.setScalar(Math.max(0.001, pop(t, TT.ca_f, 0.4))); });

      /* 9 · creations : new businesses up 12.2 % */
      const hCr = grp(PL.creations); const sCr = shops(hCr, 3, 3, -6.0, 0, 3.2, 0, 0.45); const bCr = barMk(hCr, 5.0, 0, 2.4, P.green); const arCr = arrowDown(hCr, 5.0, 8.6, 0); recolor(arCr, P.green); arCr.rotation.z = Math.PI; arCr.scale.setScalar(0.001);
      ANCH.cr_s = () => V(-2.8, 4.6, 0); ANCH.cr_b = () => V(5.0, 6.2, 0); wrapAnch(["cr_s", "cr_b"], PL.creations); lampAt(hCr, 0, 13, 4, 42, "#c8ffe6");
      upd((t) => { showHero("creations", hCr, t); shopsUpd(sCr, t, TT.cr_on, 0.25, 0.45); barUpd(bCr, 4.88, t, TT.cr_b); arCr.scale.setScalar(Math.max(0.001, 0.7 * pop(t, TT.cr_a, 0.5))); });

      /* 10 · emplois : the number of jobs at risk is unknown */
      const hEm = grp(PL.emplois); const pEm = crowd(hEm, 10, 5, -6.4, -1.0, 1.4, 1.8, "#9aa4ad", 1.4); pEm.forEach(greyOut); const qmE = qmark(hEm, 4.4, 5.6, 0, P.gold); qmE.scale.setScalar(0.001);
      ANCH.em_p = () => V(-2.8, 4.2, 0); ANCH.em_q = () => V(4.4, 9.0, 0); wrapAnch(["em_p", "em_q"], PL.emplois); lampAt(hEm, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("emplois", hEm, t); crowdUpd(pEm, t, TT.em_on, 0.1, 1.4); qmE.scale.setScalar(Math.max(0.001, pop(t, TT.em_q, 0.6))); qmE.rotation.y = Math.sin(t * 1.2) * 0.4; });

      /* 11 · retenez : many tiny firms, one big one */
      const hRt = grp(PL.retenez); const sRt = shops(hRt, 12, 4, -7.4, -2.8, 2.2, 2.8, 0.32); const fcRt = usineB(hRt, 5.0, 0, 1.0); fcRt.scale.setScalar(0.001);
      ANCH.rt_s = () => V(-4.4, 3.6, 0); ANCH.rt_f = () => V(5.0, 6.6, 0); wrapAnch(["rt_s", "rt_f"], PL.retenez); lampAt(hRt, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("retenez", hRt, t); shopsUpd(sRt, t, TT.rt_on, 0.1, 0.32); fcRt.scale.setScalar(Math.max(0.001, pop(t, TT.rt_f0, 0.6))); });

