      const flame = (p, x, y, z, s = 1) => { const g = grp(p, x, y, z); g.scale.setScalar(s); const c1 = new THREE.Mesh(new THREE.ConeGeometry(1.1, 2.6, 12), emis(P.orange, 1.4)); c1.position.y = 1.3; g.add(c1); const c2 = new THREE.Mesh(new THREE.ConeGeometry(0.6, 1.6, 12), emis(P.gold, 1.6)); c2.position.y = 0.8; g.add(c2); return g; };
      const barMk = (p, x, z, w, col, o) => { const b = rb(w, 1, w, col, 0.12, mat(col, o || { roughness: 0.3 })); b.position.set(x, 0, z); p.add(b); return b; };
      const barUpd = (b, h, t, t0) => { const k = pop(t, t0, 0.6); b.scale.y = Math.max(0.001, h * k); b.visible = k > 0.01; };
      const crossX = (p, len = 6) => { const g = grp(p); [0.785, -0.785].forEach((a) => { const q = grp(g); q.rotation.z = a; put(q, rb(0.5, len, 0.5, P.red, 0.1, mat(P.red, { roughness: 0.35 })), 0, -len / 2, 0); }); return g; };
      function docMk(p, x, z, col = "#f7f1e6", o) { const g = grp(p, x, 0, z); const m = mat(col, o || { roughness: 0.5 }); put(g, rb(3.4, 4.4, 0.25, col, 0.1, m), 0, 0, 0); [1.0, 1.8, 2.6, 3.4].forEach((ly) => put(g, rb(2.6, 0.12, 0.05, "#9fb3c8", 0.01), 0, ly, 0.15)); return g; }
      function tshirt(p, x, z) { const g = grp(p, x, 0, z); const m = mat("#e8f0ff", { roughness: 0.8 }); put(g, rb(4.2, 4.6, 1.2, "#e8f0ff", 0.25, m), 0, 0.6, 0); [-1, 1].forEach((sx) => { const sl = rb(1.8, 1.5, 1.2, "#e8f0ff", 0.25, m); sl.position.set(sx * 2.8, 3.3, 0); sl.rotation.z = -sx * 0.7; g.add(sl); }); const nk = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.2, 10, 24), mat("#4db8ff", { roughness: 0.6 })); nk.rotation.x = Math.PI / 2 - 0.2; nk.position.set(0, 5.2, 0.1); g.add(nk); return g; }
      function boutique(p, x, z, s = 1) { const g = grp(p, x, 0, z); g.scale.setScalar(s); put(g, rb(6, 4.6, 4.4, "#e8e2d2", 0.12, mat("#e8e2d2", { roughness: 0.6 })), 0, 0, 0); put(g, rb(6.6, 0.5, 1.8, P.red, 0.1, mat(P.red, { roughness: 0.4 })), 0, 3.4, 2.4); put(g, rb(3.6, 2.0, 0.15, P.sky, 0.05, mat(P.sky, { roughness: 0.1, metalness: 0.2 })), 0, 0.9, 2.25); put(g, rb(3.2, 0.9, 0.25, P.gold, 0.05, GOLD()), 0, 4.9, 0); return g; }
      function usineB(p, x, z, s = 1) { const g = grp(p, x, 0, z); g.scale.setScalar(s); const st = mat("#9aa4ad", { roughness: 0.6 }); put(g, rb(7, 3.6, 4.6, "#9aa4ad", 0.1, st), 0, 0, 0); [-2.2, 0, 2.2].forEach((rx) => put(g, rb(2.0, 1.4, 4.6, "#7d8791", 0.08, mat("#7d8791", { roughness: 0.6 })), rx, 3.6, 0)); const ch = cyl(0.5, 0.6, 5.5, "#7d8791", 12, mat("#7d8791", { roughness: 0.6 })); ch.position.set(2.8, 6.3, -1.2); g.add(ch); put(g, rb(1.6, 2.2, 0.2, "#3a4b5c", 0.05), -2.3, 0, 2.35); return g; }
      function stackCol(p, x, z, segs, w = 2.8) { const g = grp(p, x, 0, z); let y = 0; const out = segs.map(([h, col]) => { const b = rb(w, 1, w, col, 0.1, mat(col, { roughness: 0.35 })); b.position.y = y; b.scale.y = Math.max(0.001, h); g.add(b); y += h; return { b, h, y0: y - h }; }); return { g, out }; }

      /* 1 · tshirt */
      const hTs = grp(PL.tshirt); pedestal(hTs, 4.4); const shT = tshirt(hTs, 0, 0); shT.position.y = 0.5; const tgT = grp(hTs, 3.9, 3.4, 1.2); put(tgT, rb(1.6, 2.0, 0.2, P.gold, 0.12, GOLD()), 0, 0, 0);
      ANCH.ts_s = () => V(0, 7.4, 0); ANCH.ts_t = () => V(3.9, 6.0, 1.2); wrapAnch(["ts_s", "ts_t"], PL.tshirt); lampAt(hTs, 0, 13, 4, 42, "#bfe8ff");
      upd((t) => { showHero("tshirt", hTs, t); shT.scale.setScalar(Math.max(0.001, pop(t, TT.ts_on, 0.7))); shT.rotation.y = Math.sin(t * 0.8) * 0.25; tgT.scale.setScalar(Math.max(0.001, pop(t, TT.tg_on, 0.5))); tgT.rotation.z = Math.sin(t * 2) * 0.1; });

      /* 2 · detail : the shop takes about 60 % */
      const hDe = grp(PL.detail); const bqD = boutique(hDe, -4.6, 0); const gD = barMk(hDe, 4.2, 0, 2.9, "#9fb3c8", { roughness: 0.3, transparent: true, opacity: 0.28 }), sD = barMk(hDe, 4.2, 0, 2.7, P.red);
      ANCH.de_s = () => V(-4.6, 8.0, 0); ANCH.de_c = () => V(4.2, 5.8, 0); wrapAnch(["de_s", "de_c"], PL.detail); lampAt(hDe, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("detail", hDe, t); bqD.scale.setScalar(Math.max(0.001, pop(t, TT.de_on, 0.6))); barUpd(gD, 8.0, t, TT.de_on + 0.3); barUpd(sD, 4.8, t, TT.de_seg); });

      /* 3 · repart : brand 12, materials 12, transport 8 */
      const hRp = grp(PL.repart); const bR1 = barMk(hRp, -4.8, 0, 2.4, P.gold), bR2 = barMk(hRp, 0, 0, 2.4, P.violet), bR3 = barMk(hRp, 4.8, 0, 2.4, P.blue);
      ANCH.rp_a = () => V(-4.8, 5.8, 0); ANCH.rp_b = () => V(0, 5.8, 0); ANCH.rp_c = () => V(4.8, 4.2, 0); wrapAnch(["rp_a", "rp_b", "rp_c"], PL.repart); lampAt(hRp, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("repart", hRp, t); barUpd(bR1, 4.8, t, TT.rp_m); barUpd(bR2, 4.8, t, TT.rp_p); barUpd(bR3, 3.2, t, TT.rp_t); });

      /* 4 · usine : factory profit 5 %, wages 0.6 % */
      const hUs = grp(PL.usine); const fcU = usineB(hUs, -4.8, 0, 0.9); const bU1 = barMk(hUs, 1.6, 0, 2.4, P.gold), bU2 = barMk(hUs, 5.2, 0, 2.4, P.red);
      ANCH.us_a = () => V(1.6, 3.4, 0); ANCH.us_c = () => V(5.2, 1.4, 0); wrapAnch(["us_a", "us_c"], PL.usine); lampAt(hUs, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("usine", hUs, t); fcU.scale.setScalar(Math.max(0.001, 0.9 * pop(t, TT.us_b - 0.3, 0.6))); barUpd(bU1, 2.0, t, TT.us_b); barUpd(bU2, 0.28, t, TT.us_s); });

      /* 5 · rapport */
      const hRa = grp(PL.rapport); const dRa = docMk(hRa, 0, 0, "#f7f1e6"); dRa.scale.setScalar(1.4); const sealR = cyl(0.9, 0.9, 0.2, P.gold, 24, GOLD()); sealR.rotation.x = Math.PI / 2; sealR.position.set(2.0, 1.4, 0.4); dRa.add(sealR);
      ANCH.ra_d = () => V(0, 8.0, 0); wrapAnch(["ra_d"], PL.rapport); lampAt(hRa, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("rapport", hRa, t); dRa.scale.setScalar(Math.max(0.001, 1.4 * pop(t, TT.ra_on, 0.6))); dRa.rotation.y = Math.sin(t * 0.7) * 0.2; });

      /* 6 · prix : 2.15 then 2.67 dollars */
      const hPr = grp(PL.prix); const shP = tshirt(hPr, 0, -4.2); shP.scale.setScalar(0.5); const bP1 = barMk(hPr, -3.6, 0, 2.8, P.gold), bP2 = barMk(hPr, 3.6, 0, 2.8, P.red);
      ANCH.pr_x = () => V(-3.6, 5.2, 0); ANCH.pr_y = () => V(3.6, 6.4, 0); wrapAnch(["pr_x", "pr_y"], PL.prix); lampAt(hPr, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("prix", hPr, t); shP.scale.setScalar(Math.max(0.001, 0.5 * pop(t, TT.pr_on, 0.6))); shP.rotation.y = Math.sin(t * 0.8) * 0.3; barUpd(bP1, 4.3, t, TT.pr_a); barUpd(bP2, 5.34, t, TT.pr_b); });

      /* 7 · bangla : 61 % of imports, 2.06 dollars */
      const hBa = grp(PL.bangla); const pyB = pieMake(hBa, [[0.61, P.green, { roughness: 0.25 }], [0.39, "#7b8794", { roughness: 0.4 }]], 3.4, 0.4); pyB.g.position.set(-4.2, 0, 0); const bBa = barMk(hBa, 4.6, 0, 2.6, P.blue);
      ANCH.ba_a = () => V(-4.2, 3.8, 0); ANCH.ba_c = () => V(4.6, 5.6, 0); wrapAnch(["ba_a", "ba_c"], PL.bangla); lampAt(hBa, 0, 13, 4, 42, "#c8ffe6");
      upd((t) => { showHero("bangla", hBa, t); pyB.g.visible = t >= TT.ba_p - 0.05; pyB.g.scale.setScalar(Math.max(0.001, pop(t, TT.ba_p, 0.7))); barUpd(bBa, 4.1, t, TT.ba_b); });

      /* 8 · salaires : 12 % of the export price, minimum wage, contested */
      const hSa = grp(PL.salaires); const colA = barMk(hSa, -4.4, 0, 2.7, "#7b8794"), colB = barMk(hSa, -4.4, 0, 2.7, P.red); const twS = coinTowerMk(hSa, 0.8, 0, 8); const dgS = docMk(hSa, 5.0, 0, "#f7f1e6"); dgS.scale.setScalar(0.9); const xS = crossX(dgS, 4.4); xS.position.set(0, 4.8, 0.4);
      ANCH.sa_a = () => V(-4.4, 8.2, 0); ANCH.sa_b = () => V(0.8, 3.0, 0); ANCH.sa_d = () => V(5.0, 6.0, 0); wrapAnch(["sa_a", "sa_b", "sa_d"], PL.salaires); lampAt(hSa, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("salaires", hSa, t); barUpd(colA, 5.63, t, TT.sa_c); const k = pop(t, TT.sa_s, 0.6); colB.position.y = 5.63; colB.scale.y = Math.max(0.001, 0.77 * k); colB.visible = k > 0.01; coinTowerUpd(twS, t, TT.sa_k, 0.07); dgS.scale.setScalar(Math.max(0.001, 0.9 * pop(t, TT.sa_d, 0.5))); xS.scale.setScalar(Math.max(0.001, pop(t, TT.sa_x, 0.4))); });

      /* 9 · bases : 0.6 % of the shop price against 12 % of the export price (schematic) */
      const hBs = grp(PL.bases); const cs1 = stackCol(hBs, -4.4, 0, [[0.4, P.red], [7.0, "#7b8794"]]), cs2 = stackCol(hBs, 4.4, 0, [[0.6, P.green], [3.8, "#7b8794"]]);
      ANCH.bs_x = () => V(-4.4, 8.4, 0); ANCH.bs_y = () => V(4.4, 5.4, 0); wrapAnch(["bs_x", "bs_y"], PL.bases); lampAt(hBs, 0, 13, 4, 42, "#c8ffe6");
      upd((t) => { showHero("bases", hBs, t); const a = pop(t, TT.bs_a, 0.6), b = pop(t, TT.bs_b, 0.6); cs1.g.scale.setScalar(Math.max(0.001, a)); cs1.g.visible = a > 0.01; cs2.g.scale.setScalar(Math.max(0.001, b)); cs2.g.visible = b > 0.01; });

      /* 10 · apres : the value moves from the factory to brand and shop */
      const hAp = grp(PL.apres); const fcA = usineB(hAp, -5.2, 0, 0.7); const bqA = boutique(hAp, 5.2, 0, 0.85); const fwA = flow(hAp, 6, 0.32); const twA = coinTowerMk(hAp, 5.2, 4.0, 18);
      ANCH.ap_f = () => V(-5.2, 7.4, 0); ANCH.ap_b = () => V(5.2, 8.4, 0); wrapAnch(["ap_f", "ap_b"], PL.apres); lampAt(hAp, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("apres", hAp, t); fcA.scale.setScalar(Math.max(0.001, 0.7 * pop(t, TT.ap_on - 0.3, 0.5))); bqA.scale.setScalar(Math.max(0.001, 0.85 * pop(t, TT.ap_on, 0.5))); flowUpd(fwA, t, TT.ap_on + 0.2, 1e9, [-3.0, 3.0, 0], [3.0, 3.0, 0], 0.5); coinTowerUpd(twA, t, TT.ap_s, 0.06); });

      /* 11 · retenez : the sewing share is the smallest slice */
      const hRt = grp(PL.retenez); const csR = stackCol(hRt, -3.8, 0, [[4.8, "#7b8794"], [0.96, P.gold], [0.96, P.violet], [0.64, P.blue], [0.4, P.orange], [0.1, P.red]]); const tgR = grp(hRt, 4.6, 3.0, 0); put(tgR, rb(3.4, 4.4, 0.25, "#f7f1e6", 0.12, mat("#f7f1e6", { roughness: 0.5 })), 0, 0, 0); put(tgR, rb(2.4, 0.15, 0.05, "#9fb3c8", 0.01), 0, 1.3, 0.15); put(tgR, rb(2.4, 0.15, 0.05, "#9fb3c8", 0.01), 0, 2.2, 0.15); const arR = arrowDown(hRt, -3.8, 10.4, 0); arR.scale.setScalar(0.55);
      ANCH.rt_s = () => V(-3.8, 12.6, 0); wrapAnch(["rt_s"], PL.retenez); lampAt(hRt, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("retenez", hRt, t); const k = pop(t, TT.rt_c, 0.7); csR.g.scale.setScalar(Math.max(0.001, k)); csR.g.visible = k > 0.01; tgR.scale.setScalar(Math.max(0.001, pop(t, TT.rt_t, 0.5))); tgR.rotation.z = -0.15; arR.scale.setScalar(Math.max(0.001, 0.55 * pop(t, TT.rt_a, 0.5))); });
