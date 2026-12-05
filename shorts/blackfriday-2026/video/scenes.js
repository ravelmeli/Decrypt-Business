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

      const monitorB = (p, x, y, z, s = 1) => { const g = grp(p, x, y, z); g.scale.setScalar(s); put(g, rb(3.6, 2.4, 0.3, "#2d3b5a", 0.12, mat("#2d3b5a", { roughness: 0.4 })), 0, 0.9, 0); put(g, rb(3.0, 1.8, 0.12, P.sky, 0.05, emis(P.sky, 0.8)), 0, 1.2, 0.2); put(g, rb(0.6, 0.9, 0.5, "#2d3b5a", 0.05, mat("#2d3b5a", { roughness: 0.4 })), 0, 0, 0); put(g, rb(1.8, 0.15, 1.0, "#2d3b5a", 0.05, mat("#2d3b5a", { roughness: 0.4 })), 0, 0, 0); return g; };
      const upArrow = (p, x, y, z, col) => { const a = arrowDown(p, x, y, z); a.rotation.x = Math.PI; recolor(a, col); return a; };
      const cubeMk = (p, x, z, col) => { const c = rb(1.8, 1.8, 1.8, col, 0.15, mat(col, { roughness: 0.35 })); c.position.set(x, 0, z); p.add(c); return c; };
      const spin = (o, t) => { o.rotation.y = Math.sin(t * 1.2) * 0.4; };

      /* 1 · record : the Black Friday record */
      const hRe = grp(PL.record); const bqRe = boutique(hRe, -3.4, 0, 0.95); bqRe.scale.setScalar(0.001); const bRe = barMk(hRe, 4.4, 0, 2.8, P.gold);
      ANCH.re_b = () => V(4.4, 8.6, 0); ANCH.re_q = () => V(-4.2, 8.8, 0); wrapAnch(["re_b", "re_q"], PL.record); lampAt(hRe, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("record", hRe, t); bqRe.scale.setScalar(Math.max(0.001, 0.95 * pop(t, TT.re_on, 0.6))); barUpd(bRe, 7.0, t, TT.re_b); });

      /* 2 · us : 13.1 bn, +11.1 % on a year, 200 M above the Adobe forecast (heights to scale) */
      const hUs = grp(PL.us); const bUsA = barMk(hUs, -4.2, 0, 2.8, P.blue); const bUsB = barMk(hUs, 3.8, 0, 2.8, P.gold); const gnUs = band(hUs, -4.2, 0, 2.8, 6.3, 7.0, P.green, 0.85); const fcUs = band(hUs, 3.8, 0, 3.4, 6.86, 6.94, "#ffffff", 0.95);
      ANCH.us_b = () => V(3.8, 8.6, 0); ANCH.us_a = () => V(-4.2, 7.9, 0); ANCH.us_f = () => V(6.2, 6.9, 0); wrapAnch(["us_b", "us_a", "us_f"], PL.us); lampAt(hUs, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("us", hUs, t); barUpd(bUsB, 7.0, t, TT.us_b); barUpd(bUsA, 6.3, t, TT.us_a); bandUpd(gnUs, t, TT.us_g); bandUpd(fcUs, t, TT.us_f); });

      /* 3 · monde : global online sales (Salesforce) */
      const hMo = grp(PL.monde); pedestal(hMo, 3.4); const glMo = sph(3.2, "#2a6fb0", 32, mat("#2a6fb0", { roughness: 0.35 })); glMo.position.set(0, 4.4, 0); hMo.add(glMo); const rgMo = new THREE.Mesh(new THREE.TorusGeometry(3.7, 0.12, 8, 64), emis(P.gold, 1.1)); rgMo.rotation.x = Math.PI / 2 + 0.3; rgMo.position.y = 4.4; hMo.add(rgMo); const arMo = upArrow(hMo, 5.6, 2.4, 0, P.green); arMo.scale.setScalar(0.001);
      ANCH.mo_g = () => V(0, 8.8, 0); ANCH.mo_a = () => V(5.6, 7.0, 0); wrapAnch(["mo_g", "mo_a"], PL.monde); lampAt(hMo, 0, 13, 4, 42, "#bfe8ff");
      upd((t) => { showHero("monde", hMo, t); const k = pop(t, TT.mo_on, 0.7); glMo.scale.setScalar(Math.max(0.001, k)); rgMo.scale.setScalar(Math.max(0.001, k)); glMo.rotation.y = t * 0.5; rgMo.rotation.z = t * 0.6; arMo.scale.setScalar(Math.max(0.001, 0.9 * pop(t, TT.mo_g, 0.5))); });

      /* 4 · sources : different sources, do not add them */
      const hSo = grp(PL.sources); const dSoA = docMk(hSo, -4.6, 0, "#f7f1e6"); dSoA.scale.setScalar(0.001); const dSoB = docMk(hSo, 4.6, 0, "#e8f0ff"); dSoB.scale.setScalar(0.001); const xSo = crossX(hSo, 5.0); xSo.position.set(0, 6.2, 0.6); xSo.scale.setScalar(0.001);
      ANCH.so_a = () => V(-4.6, 6.6, 0); ANCH.so_b = () => V(4.6, 6.6, 0); ANCH.so_x = () => V(0, 6.6, 0); wrapAnch(["so_a", "so_b", "so_x"], PL.sources); lampAt(hSo, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("sources", hSo, t); dSoA.scale.setScalar(Math.max(0.001, 1.3 * pop(t, TT.so_a, 0.6))); dSoB.scale.setScalar(Math.max(0.001, 1.3 * pop(t, TT.so_b, 0.6))); dSoA.rotation.y = Math.sin(t * 0.7) * 0.2; dSoB.rotation.y = -Math.sin(t * 0.7) * 0.2; xSo.scale.setScalar(Math.max(0.001, 0.8 * pop(t, TT.so_x, 0.5))); });

      /* 5 · master : online +13.4 % vs stores +3.8 % (heights to scale), then the web wins */
      const hMa = grp(PL.master); const bMaA = barMk(hMa, -4.2, 0, 2.8, P.gold); const bMaB = barMk(hMa, 3.8, 0, 2.8, P.blue); const mnMa = monitorB(hMa, -4.2, 7.2, 0, 1.0); mnMa.scale.setScalar(0.001); const bqMa = boutique(hMa, 3.8, 2.0, 0.55); bqMa.position.y = 2.0; bqMa.scale.setScalar(0.001);
      ANCH.ma_a = () => V(-4.2, 11.4, 0); ANCH.ma_b = () => V(3.8, 5.4, 0); wrapAnch(["ma_a", "ma_b"], PL.master); lampAt(hMa, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("master", hMa, t); barUpd(bMaA, 7.0, t, TT.ma_a); barUpd(bMaB, 2.0, t, TT.ma_b); mnMa.scale.setScalar(Math.max(0.001, 1.0 * pop(t, TT.ma_m, 0.55))); bqMa.scale.setScalar(Math.max(0.001, 0.55 * pop(t, TT.ma_b + 0.2, 0.5))); });

      /* 6 · france : no full French result yet */
      const hFr = grp(PL.france); const dFr = docMk(hFr, -3.6, 0, "#f7f1e6"); dFr.scale.setScalar(0.001); const qmFr = qmark(hFr, 4.2, 5.4, 0, P.gold); qmFr.scale.setScalar(0.001);
      ANCH.fr_d = () => V(-3.6, 7.2, 0); ANCH.fr_q = () => V(4.2, 9.6, 0); wrapAnch(["fr_d", "fr_q"], PL.france); lampAt(hFr, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("france", hFr, t); dFr.scale.setScalar(Math.max(0.001, 1.3 * pop(t, TT.fr_on, 0.6))); dFr.rotation.y = Math.sin(t * 0.7) * 0.2; qmFr.scale.setScalar(Math.max(0.001, pop(t, TT.fr_q, 0.5))); spin(qmFr, t); });

      /* 7 · credoc : 44 % in 2023 vs 54 % (to scale) */
      const hCr = grp(PL.credoc); const bCrA = barMk(hCr, -4.2, 0, 2.8, P.blue); const bCrB = barMk(hCr, 3.8, 0, 2.8, P.gold);
      ANCH.cr_a = () => V(-4.2, 6.9, 0); ANCH.cr_b = () => V(3.8, 8.6, 0); wrapAnch(["cr_a", "cr_b"], PL.credoc); lampAt(hCr, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("credoc", hCr, t); barUpd(bCrB, 7.0, t, TT.cr_b); barUpd(bCrA, 5.7, t, TT.cr_a); });

      /* 8 · bonial : 388 -> 341 euros (to scale) */
      const hBo = grp(PL.bonial); const bBoA = barMk(hBo, -4.2, 0, 2.8, P.blue); const bBoB = barMk(hBo, 3.8, 0, 2.8, P.gold); const gpBo = band(hBo, -4.2, 0, 2.8, 6.15, 7.0, P.red, 0.55);
      ANCH.bo_a = () => V(-4.2, 8.2, 0); ANCH.bo_b = () => V(3.8, 7.9, 0); ANCH.bo_g = () => V(-4.2, 9.6, 0); wrapAnch(["bo_a", "bo_b", "bo_g"], PL.bonial); lampAt(hBo, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("bonial", hBo, t); barUpd(bBoA, 6.15, t, TT.bo_a); barUpd(bBoB, 7.0, t, TT.bo_b); bandUpd(gpBo, t, TT.bo_g); });

      /* 9 · prix : spending up, the number of products not necessarily */
      const hPr = grp(PL.prix); const bPr = barMk(hPr, -4.4, 0, 2.8, P.gold); const arPr = upArrow(hPr, -4.4, 8.4, 0, P.red); arPr.scale.setScalar(0.001); const cbPr = [cubeMk(hPr, 1.2, 0, P.blue), cubeMk(hPr, 3.6, 0, P.blue), cubeMk(hPr, 6.0, 0, P.blue)]; cbPr.forEach((c) => { c.scale.setScalar(0.001); });
      ANCH.pr_a = () => V(-4.4, 7.9, 0); ANCH.pr_b = () => V(3.6, 3.4, 0); ANCH.pr_p = () => V(-4.4, 12.0, 0); wrapAnch(["pr_a", "pr_b", "pr_p"], PL.prix); lampAt(hPr, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("prix", hPr, t); barUpd(bPr, 7.0, t, TT.pr_a); cbPr.forEach((c, i) => { c.scale.setScalar(Math.max(0.001, pop(t, TT.pr_b + i * 0.18, 0.45))); }); arPr.scale.setScalar(Math.max(0.001, 0.8 * pop(t, TT.pr_p, 0.5))); });

      /* 10 · retenez : record online in the US, French spending still unknown */
      const hRt = grp(PL.retenez); const bRt = barMk(hRt, -4.4, 0, 2.8, P.gold); const dRt = docMk(hRt, 3.6, 0, "#f7f1e6"); dRt.scale.setScalar(0.001); const qmRt = qmark(hRt, 3.6, 6.2, 0, P.gold); qmRt.scale.setScalar(0.001);
      ANCH.rt_a = () => V(-4.4, 8.6, 0); ANCH.rt_b = () => V(3.6, 10.6, 0); wrapAnch(["rt_a", "rt_b"], PL.retenez); lampAt(hRt, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("retenez", hRt, t); barUpd(bRt, 7.0, t, TT.rt_a); const k = pop(t, TT.rt_b, 0.55); dRt.scale.setScalar(Math.max(0.001, 1.3 * k)); qmRt.scale.setScalar(Math.max(0.001, 0.9 * k)); spin(qmRt, t); });
