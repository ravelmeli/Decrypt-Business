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

      /* 1 · hook : crude vs products, the gap is the revenue */
      const hHo = grp(PL.hook); const bHoA = barMk(hHo, -3.8, 0, 2.8, P.brown); const bHoB = barMk(hHo, 3.8, 0, 2.8, P.red); const gHo = band(hHo, 3.8, 0, 2.8, 4.0, 6.5, P.gold, 0.95);
      ANCH.ho_a = () => V(3.8, 7.4, 0); wrapAnch(["ho_a"], PL.hook); lampAt(hHo, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("hook", hHo, t); barUpd(bHoA, 4.0, t, TT.ho_on); barUpd(bHoB, 6.5, t, TT.ho_on + 0.2); bandUpd(gHo, t, TT.ho_a); });

      /* 2 · crack : product minus crude (illustrative heights) */
      const hCr = grp(PL.crack); const bCrA = barMk(hCr, -3.8, 0, 2.8, P.brown); const bCrB = barMk(hCr, 3.8, 0, 2.8, P.red); const gCr = band(hCr, 3.8, 0, 2.8, 4.0, 6.2, P.gold, 0.95);
      ANCH.cr_g = () => V(3.8, 7.2, 0); wrapAnch(["cr_g"], PL.crack); lampAt(hCr, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("crack", hCr, t); barUpd(bCrA, 4.0, t, TT.cr_b); barUpd(bCrB, 6.2, t, TT.cr_p); bandUpd(gCr, t, TT.cr_g); });

      /* 3 · ormuz : strait closed + attacked refineries */
      const hOr = grp(PL.ormuz); put(hOr, rb(5, 3.4, 5, "#2d3b5a", 0.2, mat("#2d3b5a", { roughness: 0.6 })), -4.2, 0, 0); put(hOr, rb(5, 3.4, 5, "#2d3b5a", 0.2, mat("#2d3b5a", { roughness: 0.6 })), 4.2, 0, 0);
      const brOr = [-4.2, 4.2].map((x) => { const c = cyl(0.9, 0.9, 1.5, P.brown, 16, mat(P.brown, { roughness: 0.5 })); c.position.set(x, 4.2, 0); c.scale.setScalar(0.001); hOr.add(c); return c; });
      const xOr = crossX(hOr, 6); xOr.position.set(0, 5.4, 0); xOr.scale.setScalar(0.001); const faOr = usineB(hOr, 0, -6.5, 0.9); faOr.scale.setScalar(0.001); const flOr = flame(hOr, 3.0, 0, -6.5, 1.0); flOr.scale.setScalar(0.001);
      ANCH.or_a = () => V(0, 8.8, 0); ANCH.or_c = () => V(0, 7.4, -6.5); wrapAnch(["or_a", "or_c"], PL.ormuz); lampAt(hOr, 0, 13, 4, 42, "#ffb0a0");
      upd((t) => { showHero("ormuz", hOr, t); brOr.forEach((c, i) => { c.scale.setScalar(Math.max(0.001, pop(t, TT.or_on + i * 0.2, 0.45))); }); xOr.scale.setScalar(Math.max(0.001, 1.0 * pop(t, TT.or_a, 0.6))); faOr.scale.setScalar(Math.max(0.001, 0.9 * pop(t, TT.or_c, 0.6))); flOr.scale.setScalar(Math.max(0.001, 1.0 * pop(t, TT.or_c + 0.3, 0.5) * (1 + 0.08 * Math.sin(t * 9)))); });

      /* 4 · deficit : 4 % = 1 cube out of 25 */
      const hDe = grp(PL.deficit); const cbDe = Array.from({ length: 24 }, (_, i) => { const c = cubeMk(hDe, -4.2 + (i % 5) * 2.1, -4.2 + Math.floor(i / 5) * 2.1, P.blue); c.scale.setScalar(0.001); return c; }); const rdDe = cubeMk(hDe, -4.2 + 4 * 2.1, -4.2 + 4 * 2.1, P.red); rdDe.scale.setScalar(0.001);
      ANCH.de_b = () => V(4.2, 3.4, 4.2); wrapAnch(["de_b"], PL.deficit); lampAt(hDe, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("deficit", hDe, t); cbDe.forEach((c, i) => { c.scale.setScalar(Math.max(0.001, pop(t, TT.de_a + i * 0.06, 0.4))); }); const k = pop(t, TT.de_b, 0.6); rdDe.scale.setScalar(Math.max(0.001, k)); rdDe.position.y = 0.6 * Math.sin(t * 3) * k; });

      /* 5 · gazole : ~50 then >70 $/b ; essence 40 (bars x0.1) */
      const hGa = grp(PL.gazole); const bGaA = barMk(hGa, -5.2, 0, 2.6, P.gold); const bGaB = barMk(hGa, -1.7, 0, 2.6, P.red); const bGaC = barMk(hGa, 3.4, 0, 2.6, P.blue);
      ANCH.ga_a = () => V(-5.2, 6.0, 0); ANCH.ga_b = () => V(-1.7, 8.2, 0); ANCH.es_a = () => V(3.4, 5.2, 0); wrapAnch(["ga_a", "ga_b", "es_a"], PL.gazole); lampAt(hGa, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("gazole", hGa, t); barUpd(bGaA, 5.0, t, TT.ga_a); barUpd(bGaB, 7.2, t, TT.ga_b); barUpd(bGaC, 4.0, t, TT.es_a); });

      /* 6 · brent : -51 vs -25 $/b (bars x0.1) */
      const hBr = grp(PL.brent); const bBrA = barMk(hBr, -3.8, 0, 2.8, P.blue); const bBrB = barMk(hBr, 3.8, 0, 2.8, P.gold); const arBrA = arrowDown(hBr, -3.8, 7.6, 0); arBrA.scale.setScalar(0.001); const arBrB = arrowDown(hBr, 3.8, 5.0, 0); arBrB.scale.setScalar(0.001);
      ANCH.br_a = () => V(-3.8, 10.2, 0); ANCH.br_b = () => V(3.8, 7.6, 0); wrapAnch(["br_a", "br_b"], PL.brent); lampAt(hBr, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("brent", hBr, t); barUpd(bBrA, 5.1, t, TT.br_a); barUpd(bBrB, 2.5, t, TT.br_b); arBrA.scale.setScalar(Math.max(0.001, 0.9 * pop(t, TT.br_a + 0.5, 0.5))); arBrB.scale.setScalar(Math.max(0.001, 0.9 * pop(t, TT.br_b + 0.5, 0.5))); });

      /* 7 · hausse : +26 % (x0.25 => 6.5), 15 points from crack spread (3.75) */
      const hHa = grp(PL.hausse); const scHa = stackCol(hHa, 0, 0, [[3.75, P.red], [2.75, "#cfd8e0"]], 3.4); scHa.g.scale.y = 0.001;
      ANCH.ha_b = () => V(3.2, 2.2, 0); wrapAnch(["ha_b"], PL.hausse); lampAt(hHa, 0, 13, 4, 42, "#ffb0a0");
      upd((t) => { showHero("hausse", hHa, t); scHa.g.scale.y = Math.max(0.001, pop(t, TT.ha_a, 0.7)); });

      /* 8 · attention : a gap is not a profit */
      const hAt = grp(PL.attention); const qmAt = qmark(hAt, 0, 6.2, 0); qmAt.scale.setScalar(0.001); const dAt = docMk(hAt, 5.0, 0, "#f7c6c0"); dAt.scale.setScalar(0.001);
      wrapAnch([], PL.attention); lampAt(hAt, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("attention", hAt, t); qmAt.scale.setScalar(Math.max(0.001, 1.1 * pop(t, TT.at_a, 0.6))); qmAt.rotation.y = Math.sin(t * 1.4) * 0.4; dAt.scale.setScalar(Math.max(0.001, 1.2 * pop(t, TT.at_b, 0.6))); });

      /* 9 · retenez : pump + refinery */
      const hRt = grp(PL.retenez); const puRt = pumpMk(hRt, 4.0, 0, 1.0); puRt.scale.setScalar(0.001); const fcRt = usineB(hRt, -4.0, 0, 0.9); fcRt.scale.setScalar(0.001);
      ANCH.rt_a = () => V(4.0, 6.6, 0); ANCH.rt_b = () => V(-4.0, 7.2, 0); wrapAnch(["rt_a", "rt_b"], PL.retenez); lampAt(hRt, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("retenez", hRt, t); puRt.scale.setScalar(Math.max(0.001, 1.0 * pop(t, TT.rt_a, 0.6))); fcRt.scale.setScalar(Math.max(0.001, 0.9 * pop(t, TT.rt_b, 0.6))); });

