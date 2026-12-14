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

      /* 1 · hook : a barrier lifts, 12.8 Md EUR revenue (bar x0.5 => 6.4) */
      const hHo = grp(PL.hook); put(hHo, rb(1.2, 3.2, 1.2, P.navy, 0.2, mat(P.navy, { roughness: 0.4 })), -5.2, 0, 0); const armHo = grp(hHo, -5.2, 2.6, 0); put(armHo, rb(7, 0.45, 0.45, P.red, 0.1, mat(P.red, { roughness: 0.4 })), 3.5, 0, 0); [1.2, 3.0, 4.8].forEach((x) => put(armHo, rb(0.9, 0.47, 0.47, P.white, 0.05, mat("#f4f7f6", { roughness: 0.4 })), x, 0, 0)); const bHo = barMk(hHo, 3.4, 0, 3.0, P.gold, { roughness: 0.28, metalness: 0.6 });
      wrapAnch([], PL.hook); lampAt(hHo, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("hook", hHo, t); const k0 = pop(t, TT.ho_on, 0.5); hHo.children.forEach((c) => { }); armHo.rotation.z = 1.25 * eInOut(prog(t, TT.ho_up, 0.9)) * k0; armHo.scale.setScalar(Math.max(0.001, k0)); barUpd(bHo, 6.4, t, TT.ho_b); });

      /* 2 · peage : 97 % of revenue from tolls (12.4 of 12.8) */
      const hPe = grp(PL.peage); const scPe = stackCol(hPe, 0, 0, [[6.2, P.gold], [0.2, "#cfd8e0"]], 3.4); scPe.g.scale.y = 0.001;
      wrapAnch([], PL.peage); lampAt(hPe, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("peage", hPe, t); scPe.g.scale.y = Math.max(0.001, pop(t, TT.pe_a, 0.7)); });

      /* 3 · charges : 3.7 Md of costs, 1.5 Md taxes (x0.5 => 1.85 / 0.75) vs revenue ghost 6.4 */
      const hCh = grp(PL.charges); const gCh = band(hCh, -3.8, 0, 3.0, 0, 6.4, "#cfd8e0", 0.3); const scCh = stackCol(hCh, 3.8, 0, [[1.1, P.red], [0.75, P.violet]], 3.0); scCh.g.scale.y = 0.001;
      ANCH.ch_b = () => V(3.8, 2.4, 0); wrapAnch(["ch_b"], PL.charges); lampAt(hCh, 0, 13, 4, 42, "#ffb0a0");
      upd((t) => { showHero("charges", hCh, t); bandUpd(gCh, t, TT.ch_a - 0.4); scCh.g.scale.y = Math.max(0.001, pop(t, TT.ch_a, 0.6)); });

      /* 4 · ebitda : 9.1 Md (4.55) */
      const hEb = grp(PL.ebitda); const gEb = band(hEb, -3.8, 0, 3.0, 0, 6.4, "#cfd8e0", 0.3); const bEb = barMk(hEb, 3.8, 0, 3.0, P.green);
      ANCH.eb_b = () => V(3.8, 5.6, 0); wrapAnch(["eb_b"], PL.ebitda); lampAt(hEb, 0, 13, 4, 42, "#c8ffe6");
      upd((t) => { showHero("ebitda", hEb, t); bandUpd(gEb, t, TT.eb_g); barUpd(bEb, 4.55, t, TT.eb_a); });

      /* 5 · net : 4.3 Md (2.15) vs EBITDA ghost 4.55 */
      const hNe = grp(PL.net); const gNe = band(hNe, -3.8, 0, 3.0, 0, 4.55, "#cfd8e0", 0.3); const bNe = barMk(hNe, 3.8, 0, 3.0, P.green);
      wrapAnch([], PL.net); lampAt(hNe, 0, 13, 4, 42, "#c8ffe6");
      upd((t) => { showHero("net", hNe, t); bandUpd(gNe, t, TT.ne_g); barUpd(bNe, 2.15, t, TT.ne_a); });

      /* 6 · divid : net 4.3 vs dividends 4.4 (2.15 vs 2.2) + coins */
      const hDi = grp(PL.divid); const bDiA = barMk(hDi, -4.8, 0, 2.8, P.green); const bDiB = barMk(hDi, 4.8, 0, 2.8, P.gold, { roughness: 0.28, metalness: 0.6 }); const twDi = coinTowerMk(hDi, 0, 0, 12);
      ANCH.di_a = () => V(4.8, 3.6, 0); wrapAnch(["di_a"], PL.divid); lampAt(hDi, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("divid", hDi, t); bDiA.scale.y = 2.15; bDiA.visible = true; barUpd(bDiB, 2.2, t, TT.di_a); coinTowerUpd(twDi, t, TT.di_b, 0.07); });

      /* 7 · invest : 1.3 Md (0.65) vs EBITDA ghost 4.55 */
      const hIv = grp(PL.invest); const gIv = band(hIv, -3.8, 0, 3.0, 0, 4.55, "#cfd8e0", 0.3); const bIv = barMk(hIv, 3.8, 0, 3.0, P.violet);
      wrapAnch([], PL.invest); lampAt(hIv, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("invest", hIv, t); bandUpd(gIv, t, TT.iv_g); barUpd(bIv, 0.65, t, TT.iv_a); });

      /* 8 · fin : contracts end 2031-2036 (6 blocks) */
      const hFi = grp(PL.fin); const clFi = clockObj(hFi, 1.1); clFi.g.position.set(-3.6, 3.2, 0); clFi.g.scale.setScalar(0.001); const bFi = Array.from({ length: 6 }, (_, i) => barMk(hFi, 0.6 + i * 1.5, 0, 1.2, P.gold, { roughness: 0.28, metalness: 0.6 }));
      wrapAnch([], PL.fin); lampAt(hFi, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("fin", hFi, t); clFi.g.scale.setScalar(Math.max(0.001, 1.1 * pop(t, TT.fi_a, 0.6))); clFi.h1.rotation.z = -t * 0.8; clFi.h2.rotation.z = -t * 3.0; bFi.forEach((b, i) => barUpd(b, 1.2 + 0.1 * i, t, TT.fi_b + i * 0.45)); });

      /* 9 · tri : 5.0 / 7.9 / 9.2 % (bars x0.7) */
      const hTr = grp(PL.tri); const bTrM = barMk(hTr, 0, 0, 2.6, P.gold, { roughness: 0.28, metalness: 0.6 }); const bTrL = barMk(hTr, -5.0, 0, 2.6, P.blue); const bTrR = barMk(hTr, 5.0, 0, 2.6, P.green);
      ANCH.tr_a = () => V(0, 6.4, 0); ANCH.tr_l = () => V(-5.0, 4.4, 0); ANCH.tr_r = () => V(5.0, 7.3, 0); wrapAnch(["tr_a", "tr_l", "tr_r"], PL.tri); lampAt(hTr, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("tri", hTr, t); barUpd(bTrM, 5.53, t, TT.tr_a); barUpd(bTrL, 3.5, t, TT.tr_b); barUpd(bTrR, 6.44, t, TT.tr_b + 0.6); });

      /* 10 · attention : revenue is not profit */
      const hAt = grp(PL.attention); const qmAt = qmark(hAt, 0, 6.2, 0); qmAt.scale.setScalar(0.001); const bAt = barMk(hAt, 5.0, 0, 2.8, P.gold); const bAt2 = barMk(hAt, -5.0, 0, 2.8, P.green);
      wrapAnch([], PL.attention); lampAt(hAt, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("attention", hAt, t); qmAt.scale.setScalar(Math.max(0.001, 1.1 * pop(t, TT.at_a, 0.6))); qmAt.rotation.y = Math.sin(t * 1.4) * 0.4; barUpd(bAt, 6.4, t, TT.at_a + 0.3); barUpd(bAt2, 2.15, t, TT.at_b); });

      /* 11 · retenez : lots of cash, but a fixed-term contract */
      const hRt = grp(PL.retenez); const twRt = coinTowerMk(hRt, -3.8, 0, 14); const clRt = clockObj(hRt, 1.1); clRt.g.position.set(3.8, 3.2, 0); clRt.g.scale.setScalar(0.001);
      ANCH.rt_a = () => V(-3.8, 4.6, 0); ANCH.rt_b = () => V(3.8, 7.0, 0); wrapAnch(["rt_a", "rt_b"], PL.retenez); lampAt(hRt, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("retenez", hRt, t); coinTowerUpd(twRt, t, TT.rt_a, 0.08); clRt.g.scale.setScalar(Math.max(0.001, 1.1 * pop(t, TT.rt_b, 0.6))); clRt.h1.rotation.z = -t * 0.8; clRt.h2.rotation.z = -t * 3.0; });

