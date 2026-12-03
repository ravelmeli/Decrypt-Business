      const flame = (p, x, y, z, s = 1) => { const g = grp(p, x, y, z); g.scale.setScalar(s); const c1 = new THREE.Mesh(new THREE.ConeGeometry(1.1, 2.6, 12), emis(P.orange, 1.4)); c1.position.y = 1.3; g.add(c1); const c2 = new THREE.Mesh(new THREE.ConeGeometry(0.6, 1.6, 12), emis(P.gold, 1.6)); c2.position.y = 0.8; g.add(c2); return g; };
      const barMk = (p, x, z, w, col, o) => { const b = rb(w, 1, w, col, 0.12, mat(col, o || { roughness: 0.3 })); b.position.set(x, 0, z); p.add(b); return b; };
      const barUpd = (b, h, t, t0) => { const k = pop(t, t0, 0.6); b.scale.y = Math.max(0.001, h * k); b.visible = k > 0.01; };
      const crossX = (p, len = 6) => { const g = grp(p); [0.785, -0.785].forEach((a) => { const q = grp(g); q.rotation.z = a; put(q, rb(0.5, len, 0.5, P.red, 0.1, mat(P.red, { roughness: 0.35 })), 0, -len / 2, 0); }); return g; };
      function docMk(p, x, z, col = "#f7f1e6", o) { const g = grp(p, x, 0, z); const m = mat(col, o || { roughness: 0.5 }); put(g, rb(3.4, 4.4, 0.25, col, 0.1, m), 0, 0, 0); [1.0, 1.8, 2.6, 3.4].forEach((ly) => put(g, rb(2.6, 0.12, 0.05, "#9fb3c8", 0.01), 0, ly, 0.15)); return g; }
      function tshirt(p, x, z) { const g = grp(p, x, 0, z); const m = mat("#e8f0ff", { roughness: 0.8 }); put(g, rb(4.2, 4.6, 1.2, "#e8f0ff", 0.25, m), 0, 0.6, 0); [-1, 1].forEach((sx) => { const sl = rb(1.8, 1.5, 1.2, "#e8f0ff", 0.25, m); sl.position.set(sx * 2.8, 3.3, 0); sl.rotation.z = -sx * 0.7; g.add(sl); }); const nk = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.2, 10, 24), mat("#4db8ff", { roughness: 0.6 })); nk.rotation.x = Math.PI / 2 - 0.2; nk.position.set(0, 5.2, 0.1); g.add(nk); return g; }
      function boutique(p, x, z, s = 1) { const g = grp(p, x, 0, z); g.scale.setScalar(s); put(g, rb(6, 4.6, 4.4, "#e8e2d2", 0.12, mat("#e8e2d2", { roughness: 0.6 })), 0, 0, 0); put(g, rb(6.6, 0.5, 1.8, P.red, 0.1, mat(P.red, { roughness: 0.4 })), 0, 3.4, 2.4); put(g, rb(3.6, 2.0, 0.15, P.sky, 0.05, mat(P.sky, { roughness: 0.1, metalness: 0.2 })), 0, 0.9, 2.25); put(g, rb(3.2, 0.9, 0.25, P.gold, 0.05, GOLD()), 0, 4.9, 0); return g; }
      function usineB(p, x, z, s = 1) { const g = grp(p, x, 0, z); g.scale.setScalar(s); const st = mat("#9aa4ad", { roughness: 0.6 }); put(g, rb(7, 3.6, 4.6, "#9aa4ad", 0.1, st), 0, 0, 0); [-2.2, 0, 2.2].forEach((rx) => put(g, rb(2.0, 1.4, 4.6, "#7d8791", 0.08, mat("#7d8791", { roughness: 0.6 })), rx, 3.6, 0)); const ch = cyl(0.5, 0.6, 5.5, "#7d8791", 12, mat("#7d8791", { roughness: 0.6 })); ch.position.set(2.8, 6.3, -1.2); g.add(ch); put(g, rb(1.6, 2.2, 0.2, "#3a4b5c", 0.05), -2.3, 0, 2.35); return g; }
      function stackCol(p, x, z, segs, w = 2.8) { const g = grp(p, x, 0, z); let y = 0; const out = segs.map(([h, col]) => { const b = rb(w, 1, w, col, 0.1, mat(col, { roughness: 0.35 })); b.position.y = y; b.scale.y = Math.max(0.001, h); g.add(b); y += h; return { b, h, y0: y - h }; }); return { g, out }; }

      const glassBar = (p, x, z, w, h, t0) => barMk(p, x, z, w, "#9fb3c8", { roughness: 0.3, transparent: true, opacity: 0.3 });
      const crowd = (p, n, cols, x0, z0, dx, dz, col, s = 1.2) => Array.from({ length: n }, (_, i) => { const q = person(p, typeof col === "function" ? col(i) : col, s); q.position.set(x0 + (i % cols) * dx, 0, z0 + Math.floor(i / cols) * dz); q.scale.setScalar(0.001); return q; });
      const crowdUpd = (ar, t, t0, st, s = 1.2) => ar.forEach((q, i) => { const k = pop(t, t0 + i * st, 0.4); q.scale.setScalar(Math.max(0.001, s * k)); q.visible = k > 0.01; });

      /* 1 · taux : 8.2 % of the active population */
      const hTa = grp(PL.taux); const pyT = pieMake(hTa, [[0.082, P.red, { roughness: 0.25 }], [0.918, "#7b8794", { roughness: 0.4 }]], 4.2, 0.3);
      ANCH.ta_s = () => V(0, 3.4, 0); wrapAnch(["ta_s"], PL.taux); lampAt(hTa, 0, 13, 4, 42, "#bfe8ff");
      upd((t) => { showHero("taux", hTa, t); pyT.g.scale.setScalar(Math.max(0.001, pop(t, TT.ta_on, 0.7))); pyT.g.rotation.y = Math.sin(t * 0.6) * 0.3; });

      /* 2 · trim : 8.3 (Q2) then 8.2 (Q3), almost stable */
      const hTr = grp(PL.trim); const bT2 = barMk(hTr, -4.4, 0, 2.8, "#7b8794"), bT3 = barMk(hTr, 4.4, 0, 2.8, P.red);
      ANCH.tr_a = () => V(-4.4, 4.6, 0); ANCH.tr_b = () => V(4.4, 4.6, 0); wrapAnch(["tr_a", "tr_b"], PL.trim); lampAt(hTr, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("trim", hTr, t); barUpd(bT3, 3.28, t, TT.tr_b0); barUpd(bT2, 3.32, t, TT.tr_a0); });

      /* 3 · an : 7.8 a year ago, 8.2 now, 150 000 more people */
      const hAn = grp(PL.an); const bA1 = barMk(hAn, -5.8, 0, 2.6, "#7b8794"), bA2 = barMk(hAn, -1.4, 0, 2.6, P.red); const pA = crowd(hAn, 6, 3, 3.0, -0.7, 1.4, 1.5, P.red, 1.4);
      ANCH.an_a = () => V(-5.8, 4.5, 0); ANCH.an_b = () => V(-1.4, 4.7, 0); ANCH.an_c = () => V(4.4, 4.0, 0.8); wrapAnch(["an_a", "an_b", "an_c"], PL.an); lampAt(hAn, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("an", hAn, t); barUpd(bA1, 3.12, t, TT.an_a0); barUpd(bA2, 3.28, t, TT.an_b0); crowdUpd(pA, t, TT.an_p, 0.18, 1.4); });

      /* 4 · million : 2.6 million people (one icon is about 100 000) */
      const hMi = grp(PL.million); const pM = crowd(hMi, 26, 6, -4.8, -3.6, 1.9, 1.8, (i) => (i % 3 === 0 ? P.red : P.sky), 1.7);
      ANCH.mi_a = () => V(0, 5.2, 0); wrapAnch(["mi_a"], PL.million); lampAt(hMi, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("million", hMi, t); crowdUpd(pM, t, TT.mi_on, 0.07, 1.7); });

      /* 5 · jeunes : 21 % against 8.2 % for everyone */
      const hJe = grp(PL.jeunes); const gJ = glassBar(hJe, -4.6, 0, 2.8), bJ = barMk(hJe, 3.2, 0, 2.8, P.red);
      ANCH.je_a = () => V(3.2, 9.8, 0); ANCH.je_r = () => V(-4.6, 4.7, 0); wrapAnch(["je_a", "je_r"], PL.jeunes); lampAt(hJe, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("jeunes", hJe, t); barUpd(gJ, 3.28, t, TT.je_g); barUpd(bJ, 8.4, t, TT.je_b); });

      /* 6 · adultes : 7.3 % */
      const hAd = grp(PL.adultes); const gAd = glassBar(hAd, -4.6, 0, 2.8), bAd = barMk(hAd, 3.2, 0, 2.8, P.gold);
      ANCH.ad_a = () => V(3.2, 4.3, 0); ANCH.ad_r = () => V(-4.6, 4.7, 0); wrapAnch(["ad_a", "ad_r"], PL.adultes); lampAt(hAd, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("adultes", hAd, t); barUpd(gAd, 3.28, t, TT.ad_g); barUpd(bAd, 2.92, t, TT.ad_b); });

      /* 7 · seniors : 5.6 %, highest level since early 2022 */
      const hSe = grp(PL.seniors); const gSe = glassBar(hSe, -5.0, 0, 2.6), bSe = barMk(hSe, 4.6, 0, 2.6, P.blue); const dSe = docMk(hSe, -0.2, 0, "#f7f1e6"); dSe.scale.setScalar(0.85); put(dSe, rb(2.0, 0.5, 0.06, P.red, 0.02), 0, 3.6, 0.2);
      ANCH.se_a = () => V(4.6, 3.6, 0); ANCH.se_d = () => V(-0.2, 5.0, 0); wrapAnch(["se_a", "se_d"], PL.seniors); lampAt(hSe, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("seniors", hSe, t); barUpd(gSe, 3.28, t, TT.se_g); barUpd(bSe, 2.24, t, TT.se_b); dSe.scale.setScalar(Math.max(0.001, 0.85 * pop(t, TT.se_d, 0.5))); });

      /* 8 · longue : long-term unemployment 2.1 %, about 680 000 people */
      const hLo = grp(PL.longue); const clL = clockObj(hLo, 1.0); clL.g.position.set(-5.0, 3.4, 0); const bLo = barMk(hLo, 0.8, 0, 2.4, P.green); const pLo = crowd(hLo, 7, 3, 3.4, -1.4, 1.2, 1.4, "#9aa4ad", 1.2);
      ANCH.lo_c = () => V(-5.0, 7.0, 0); ANCH.lo_b = () => V(0.8, 2.4, 0); ANCH.lo_p = () => V(4.6, 4.2, 0); wrapAnch(["lo_c", "lo_b", "lo_p"], PL.longue); lampAt(hLo, 0, 13, 4, 42, "#c8ffe6");
      upd((t) => { showHero("longue", hLo, t); clL.g.scale.setScalar(Math.max(0.001, pop(t, TT.lo_on, 0.6))); clL.h1.rotation.z = -t * 0.5; clL.h2.rotation.z = -t * 3; barUpd(bLo, 0.84, t, TT.lo_b); crowdUpd(pLo, t, TT.lo_p, 0.12, 1.2); });

      /* 9 · marge : 8.2 % plus or minus 0.3 point (zoomed scale) */
      const hMa = grp(PL.marge); const bMa = barMk(hMa, 0, 0, 3.2, P.red); const bandM = rb(4.2, 0.72, 4.2, P.gold, 0, mat(P.gold, { roughness: 0.3, transparent: true, opacity: 0.55 })); bandM.position.set(0, 9.48, 0); hMa.add(bandM); const capT = rb(4.6, 0.1, 0.1, "#ffffff", 0.01); capT.position.set(0, 10.2, 2.1); hMa.add(capT); const capB = rb(4.6, 0.1, 0.1, "#ffffff", 0.01); capB.position.set(0, 9.48, 2.1); hMa.add(capB);
      ANCH.ma_a = () => V(0, 11.8, 0); ANCH.ma_b = () => V(3.4, 9.8, 0); wrapAnch(["ma_a", "ma_b"], PL.marge); lampAt(hMa, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("marge", hMa, t); barUpd(bMa, 9.84, t, TT.ma_on); const k = pop(t, TT.ma_band, 0.5); bandM.scale.set(1, Math.max(0.001, k), 1); bandM.visible = k > 0.01; capT.visible = capB.visible = k > 0.3; });

      /* 10 · retenez : three very different bars around the 8.2 % average line */
      const hRt = grp(PL.retenez); const bR1 = barMk(hRt, -4.8, 0, 2.2, P.red), bR2 = barMk(hRt, 0, 0, 2.2, P.gold), bR3 = barMk(hRt, 4.8, 0, 2.2, P.blue); const lnR = rb(13.6, 0.12, 0.12, "#ffffff", 0.02, emis("#ffffff", 0.6)); lnR.position.set(0, 3.28, 1.4); hRt.add(lnR);
      ANCH.rt_a = () => V(-4.8, 9.6, 0); ANCH.rt_b = () => V(0, 3.9, 0); ANCH.rt_c = () => V(4.8, 3.2, 0); ANCH.rt_m = () => V(6.9, 3.28, 1.4); wrapAnch(["rt_a", "rt_b", "rt_c", "rt_m"], PL.retenez); lampAt(hRt, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("retenez", hRt, t); const k = pop(t, TT.rt_m0, 0.5); lnR.scale.x = Math.max(0.001, k); lnR.visible = k > 0.01; barUpd(bR1, 8.4, t, TT.rt_r); barUpd(bR2, 2.92, t, TT.rt_o); barUpd(bR3, 2.24, t, TT.rt_o + 0.25); });

