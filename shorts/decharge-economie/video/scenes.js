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

      const gem = (p, x, y, z, s = 1) => { const g = grp(p, x, y, z); g.scale.setScalar(s); const gm = new THREE.MeshStandardMaterial({ color: "#bfe8ff", roughness: 0.05, metalness: 0.15, flatShading: true, emissive: "#6ec6ff", emissiveIntensity: 0.35 }); const pv = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 0.05, 2.2, 8), gm); pv.position.y = 1.1; pv.castShadow = true; g.add(pv); const cr = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 2.2, 1.0, 8), gm); cr.position.y = 2.7; cr.castShadow = true; g.add(cr); return g; };
      const band = (p, x, z, w, y0, y1, col, op = 0.55) => { const b = rb(w, 1, w, col, 0.08, mat(col, { roughness: 0.3, transparent: true, opacity: op })); b.position.set(x, y0, z); b.userData = { y0, y1 }; p.add(b); return b; };
      const bandUpd = (b, t, t0) => { const k = pop(t, t0, 0.6); b.scale.y = Math.max(0.001, (b.userData.y1 - b.userData.y0) * k); b.visible = k > 0.01; };
      const feeStack = (p) => stackCol(p, 0, 0, [[3.0, "#bfe8ff"], [0.9, P.red], [0.9, P.blue], [0.9, P.violet], [0.9, P.orange], [0.9, P.green]], 3.2);

      const upArrow = (p, x, y, z, col) => { const a = arrowDown(p, x, y, z); a.rotation.x = Math.PI; recolor(a, col); return a; };
      const cubeMk = (p, x, z, col) => { const c = rb(1.8, 1.8, 1.8, col, 0.15, mat(col, { roughness: 0.35 })); c.position.set(x, 0, z); p.add(c); return c; };
      const spin = (o, t) => { o.rotation.y = Math.sin(t * 1.2) * 0.4; };
      const coinMk = (p, x, y, z) => { const c = cyl(1.5, 1.5, 0.4, P.gold, 28, GOLD()); c.position.set(x, y, z); p.add(c); return c; };
      const pumpMk = (p, x, z, s = 1) => { const g = grp(p, x, 0, z); g.scale.setScalar(s); put(g, rb(2.6, 4.6, 1.8, P.red, 0.18, mat(P.red, { roughness: 0.4 })), 0, 0, 0); put(g, rb(1.7, 1.1, 0.12, P.sky, 0.04, emis(P.sky, 0.8)), 0, 3.0, 0.95); put(g, rb(0.5, 2.4, 0.5, "#2d3b5a", 0.1, mat("#2d3b5a", { roughness: 0.4 })), 1.7, 0.6, 0); put(g, rb(1.2, 0.5, 0.5, "#2d3b5a", 0.1, mat("#2d3b5a", { roughness: 0.4 })), 1.4, 3.0, 0); return g; };

      /* 1 · hook : paid to receive waste, then sell the gas */
      const hHo = grp(PL.hook); const cnHo = Array.from({ length: 5 }, (_, i) => { const c = coinMk(hHo, -4.4, 0.2 + i * 0.45, 0); c.scale.setScalar(0.001); return c; }); const fl = flame(hHo, 4.2, 0, 0, 1.2); fl.scale.setScalar(0.001); const cbHo = [0, 1, 2].map((i) => cubeMk(hHo, 0.2 + i * 0.4, -0.2 * i, P.brown)); cbHo.forEach((c, i) => { c.position.y = i * 1.8; c.scale.setScalar(0.001); });
      ANCH.ho_a = () => V(4.2, 5.6, 0); wrapAnch(["ho_a"], PL.hook); lampAt(hHo, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("hook", hHo, t); cnHo.forEach((c, i) => { const k = pop(t, TT.ho_on + i * 0.12, 0.4); c.scale.setScalar(Math.max(0.001, k)); c.visible = k > 0.01; }); cbHo.forEach((c, i) => { c.scale.setScalar(Math.max(0.001, pop(t, TT.ho_on + 0.3 + i * 0.2, 0.45))); }); const k = pop(t, TT.ho_a, 0.6); fl.scale.setScalar(Math.max(0.001, 1.2 * k * (1 + 0.08 * Math.sin(t * 9)))); });

      /* 2 · taxe : 65 EUR per tonne (bar x0.1) */
      const hTx = grp(PL.taxe); const bTx = barMk(hTx, 0, 0, 3.0, P.red); const dTx = docMk(hTx, -5.2, 0, "#f7f1e6"); dTx.scale.setScalar(0.001);
      ANCH.tx_a = () => V(0, 8.4, 0); wrapAnch(["tx_a"], PL.taxe); lampAt(hTx, 0, 13, 4, 42, "#ffb0a0");
      upd((t) => { showHero("taxe", hTx, t); dTx.scale.setScalar(Math.max(0.001, 1.1 * pop(t, TT.tx_a, 0.6))); barUpd(bTx, 6.5, t, TT.tx_b); });

      /* 3 · indexee : indexed on inflation */
      const hIx = grp(PL.indexee); const bIx = barMk(hIx, 0, 0, 3.0, P.red); const gIx = band(hIx, 0, 0, 3.0, 6.5, 7.4, P.gold, 0.9); const arIx = upArrow(hIx, 4.8, 3.4, 0, P.gold); arIx.scale.setScalar(0.001);
      ANCH.ix_a = () => V(4.8, 8.2, 0); wrapAnch(["ix_a"], PL.indexee); lampAt(hIx, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("indexee", hIx, t); bIx.scale.y = 6.5; bIx.visible = true; bandUpd(gIx, t, TT.ix_a); arIx.scale.setScalar(Math.max(0.001, 0.9 * pop(t, TT.ix_b, 0.5))); });

      /* 4 · cout : landfill 122 EUR/t (to scale x0.0574 => 7.0) */
      const hCo = grp(PL.cout); const bCo = barMk(hCo, 0, 0, 3.0, P.red);
      ANCH.co_a = () => V(0, 8.6, 0); wrapAnch(["co_a"], PL.cout); lampAt(hCo, 0, 13, 4, 42, "#ffb0a0");
      upd((t) => { showHero("cout", hCo, t); barUpd(bCo, 7.0, t, TT.co_a); });

      /* 5 · incin : 106 vs 122 (6.08 vs 7.0) */
      const hIn = grp(PL.incin); const bInA = barMk(hIn, -3.8, 0, 2.8, P.red); const bInB = barMk(hIn, 3.8, 0, 2.8, P.blue);
      ANCH.in_b = () => V(3.8, 8.0, 0); wrapAnch(["in_b"], PL.incin); lampAt(hIn, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("incin", hIn, t); barUpd(bInA, 7.0, t, TT.in_p); barUpd(bInB, 6.08, t, TT.in_b); });

      /* 6 · biogaz : organic matter decomposes into gas */
      const hBg = grp(PL.biogaz); const cbBg = [0, 1, 2, 3].map((i) => { const c = cubeMk(hBg, -4.6 + (i % 2) * 2.0, (i >> 1) * 2.0 - 1.0, P.brown); c.scale.setScalar(0.001); return c; }); const flBg = flame(hBg, 3.8, 0, 0, 1.3); flBg.scale.setScalar(0.001);
      ANCH.bg_a = () => V(-3.6, 4.4, 0); wrapAnch(["bg_a"], PL.biogaz); lampAt(hBg, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("biogaz", hBg, t); cbBg.forEach((c, i) => { const k = pop(t, TT.bg_a + i * 0.15, 0.45) * (1 - 0.35 * eInOut(prog(t, TT.bg_b, 1.2))); c.scale.setScalar(Math.max(0.001, k)); }); flBg.scale.setScalar(Math.max(0.001, 1.3 * pop(t, TT.bg_b, 0.6) * (1 + 0.08 * Math.sin(t * 9)))); });

      /* 7 · duree : starts after 6-12 months, declines over 30-50 years (illustrative curve) */
      const hDu = grp(PL.duree); const hDuH = [0.6, 3.2, 6.6, 5.6, 4.4, 3.2, 2.0, 1.0]; const bDu = hDuH.map((h, i) => barMk(hDu, -6.0 + i * 1.7, 0, 1.3, i < 2 ? P.gold : P.green));
      ANCH.du_a = () => V(-4.3, 5.2, 0); ANCH.du_b = () => V(3.4, 7.0, 0); wrapAnch(["du_a", "du_b"], PL.duree); lampAt(hDu, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("duree", hDu, t); bDu.forEach((b, i) => barUpd(b, hDuH[i], t, (i < 2 ? TT.du_a : TT.du_b) + (i < 2 ? i : i - 2) * 0.28)); });

      /* 8 · energie : captured gas produces energy, a second revenue */
      const hEn = grp(PL.energie); const flEn = flame(hEn, -4.4, 0, 0, 1.2); flEn.scale.setScalar(0.001); const twEn = coinTowerMk(hEn, 3.6, 0, 16);
      ANCH.en_b = () => V(3.6, 6.6, 0); wrapAnch(["en_b"], PL.energie); lampAt(hEn, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("energie", hEn, t); flEn.scale.setScalar(Math.max(0.001, 1.2 * pop(t, TT.en_a, 0.6) * (1 + 0.08 * Math.sin(t * 9)))); coinTowerUpd(twEn, t, TT.en_b, 0.07); });

      /* 9 · tarif : same tax rate whether the gas is recovered or not */
      const hTa = grp(PL.tarif); const bTaA = barMk(hTa, -3.8, 0, 2.8, P.red); const bTaB = barMk(hTa, 3.8, 0, 2.8, P.red); const flTa = flame(hTa, -3.8, 6.6, 0, 0.7); flTa.scale.setScalar(0.001);
      ANCH.ta_a = () => V(-3.8, 9.8, 0); ANCH.ta_b = () => V(3.8, 8.4, 0); wrapAnch(["ta_a", "ta_b"], PL.tarif); lampAt(hTa, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("tarif", hTa, t); barUpd(bTaA, 6.5, t, TT.ta_a); barUpd(bTaB, 6.5, t, TT.ta_a + 0.15); flTa.scale.setScalar(Math.max(0.001, 0.7 * pop(t, TT.ta_b, 0.5))); });

      /* 10 · piege : the site closes but does not disappear */
      const hPg = grp(PL.piege); const clPg = clockObj(hPg, 1.1); clPg.g.position.set(-2.4, 3.2, 0); clPg.g.scale.setScalar(0.001); const cbPg = [0, 1, 2].map((i) => cubeMk(hPg, 3.4, -1.4 + i * 1.4, P.brown)); cbPg.forEach((c) => c.scale.setScalar(0.001));
      ANCH.pg_a = () => V(-2.4, 7.4, 0); wrapAnch(["pg_a"], PL.piege); lampAt(hPg, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("piege", hPg, t); clPg.g.scale.setScalar(Math.max(0.001, 1.1 * pop(t, TT.pg_a, 0.6))); clPg.h1.rotation.z = -t * 0.8; clPg.h2.rotation.z = -t * 3.0; cbPg.forEach((c, i) => { c.scale.setScalar(Math.max(0.001, pop(t, TT.pg_b + i * 0.15, 0.45))); }); });

      /* 11 · suivi : 20 years or more of monitoring after closure (20 small blocks) */
      const hSu = grp(PL.suivi); const bSu = Array.from({ length: 20 }, (_, i) => barMk(hSu, -5.7 + i * 0.6, 0, 0.5, i < 20 ? P.violet : P.violet));
      upd((t) => { showHero("suivi", hSu, t); bSu.forEach((b, i) => barUpd(b, 1.4 + 0.12 * i, t, TT.su_a + i * 0.18)); });
      wrapAnch([], PL.suivi); lampAt(hSu, 0, 13, 4, 42, "#bfd0ff");

      /* 12 · retenez : cash in today, the bill tomorrow */
      const hRt = grp(PL.retenez); const twRt = coinTowerMk(hRt, -3.8, 0, 12); const dRt = docMk(hRt, 3.8, 0, "#f7c6c0"); dRt.scale.setScalar(0.001);
      ANCH.rt_a = () => V(-3.8, 5.0, 0); ANCH.rt_b = () => V(3.8, 8.6, 0); wrapAnch(["rt_a", "rt_b"], PL.retenez); lampAt(hRt, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("retenez", hRt, t); coinTowerUpd(twRt, t, TT.rt_a, 0.08); dRt.scale.setScalar(Math.max(0.001, 1.6 * pop(t, TT.rt_b, 0.6))); dRt.rotation.y = Math.sin(t * 0.8) * 0.2; });
