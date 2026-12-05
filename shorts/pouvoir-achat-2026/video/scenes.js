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

      /* 1 · hook : the purchasing power shrinks */
      const hHo = grp(PL.hook); const cnHo = Array.from({ length: 6 }, (_, i) => { const c = coinMk(hHo, -3.8, 0.2 + i * 0.45, 0); c.scale.setScalar(0.001); return c; }); const arHo = arrowDown(hHo, 4.4, 5.6, 0); arHo.scale.setScalar(0.001);
      ANCH.ho_c = () => V(-3.8, 4.4, 0); ANCH.ho_a = () => V(4.4, 9.4, 0); wrapAnch(["ho_c", "ho_a"], PL.hook); lampAt(hHo, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("hook", hHo, t); cnHo.forEach((c, i) => { let k = pop(t, TT.ho_on + i * 0.12, 0.4); if (i >= 3) k *= 1 - eInOut(prog(t, TT.ho_a + (i - 3) * 0.18, 0.4)); c.scale.setScalar(Math.max(0.001, k)); c.visible = k > 0.01; }); arHo.scale.setScalar(Math.max(0.001, 0.9 * pop(t, TT.ho_a, 0.5))); });

      /* 2 · insee : the forecast, -0.4 % in 2026 */
      const hIn = grp(PL.insee); const dIn = docMk(hIn, -3.8, 0, "#f7f1e6"); dIn.scale.setScalar(0.001); const arIn = arrowDown(hIn, 4.2, 4.6, 0); arIn.scale.setScalar(0.001);
      ANCH.in_d = () => V(-3.8, 7.2, 0); ANCH.in_a = () => V(4.2, 8.6, 0); wrapAnch(["in_d", "in_a"], PL.insee); lampAt(hIn, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("insee", hIn, t); dIn.scale.setScalar(Math.max(0.001, 1.3 * pop(t, TT.in_d, 0.6))); dIn.rotation.y = Math.sin(t * 0.7) * 0.2; arIn.scale.setScalar(Math.max(0.001, 0.9 * pop(t, TT.in_a, 0.5))); });

      /* 3 · deux : second year in a row */
      const hDe = grp(PL.deux); const arDeA = arrowDown(hDe, -4.4, 4.6, 0); arDeA.scale.setScalar(0.001); const arDeB = arrowDown(hDe, 4.4, 4.6, 0); arDeB.scale.setScalar(0.001);
      ANCH.de_a = () => V(-4.4, 8.6, 0); ANCH.de_b = () => V(4.4, 8.6, 0); wrapAnch(["de_a", "de_b"], PL.deux); lampAt(hDe, 0, 13, 4, 42, "#ffb0a0");
      upd((t) => { showHero("deux", hDe, t); arDeA.scale.setScalar(Math.max(0.001, 0.9 * pop(t, TT.de_a, 0.5))); arDeB.scale.setScalar(Math.max(0.001, 0.9 * pop(t, TT.de_b, 0.5))); });

      /* 4 · def : what incomes can buy once prices are counted */
      const hDf = grp(PL.def); const cnDf = Array.from({ length: 4 }, (_, i) => { const c = coinMk(hDf, -4.6, 0.2 + i * 0.45, 0); c.scale.setScalar(0.001); return c; }); const cbDf = [cubeMk(hDf, 1.2, 0, P.blue), cubeMk(hDf, 3.6, 0, P.blue), cubeMk(hDf, 6.0, 0, P.blue)]; cbDf.forEach((c) => { c.scale.setScalar(0.001); }); const arDf = upArrow(hDf, 0.2, 5.6, 0, P.red); arDf.scale.setScalar(0.001);
      ANCH.df_c = () => V(-4.6, 3.6, 0); ANCH.df_b = () => V(3.6, 3.4, 0); ANCH.df_p = () => V(0.2, 8.6, 0); wrapAnch(["df_c", "df_b", "df_p"], PL.def); lampAt(hDf, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("def", hDf, t); cnDf.forEach((c, i) => { const k = pop(t, TT.df_c + i * 0.12, 0.4); c.scale.setScalar(Math.max(0.001, k)); c.visible = k > 0.01; }); cbDf.forEach((c, i) => { c.scale.setScalar(Math.max(0.001, pop(t, TT.df_b + i * 0.16, 0.45))); }); arDf.scale.setScalar(Math.max(0.001, 0.8 * pop(t, TT.df_p, 0.5))); });

      /* 5 · course : revenue +1.5 % vs prices +2.0 % (heights to scale) */
      const hCo = grp(PL.course); const bCoA = barMk(hCo, -4.2, 0, 2.8, P.green); const bCoB = barMk(hCo, 3.8, 0, 2.8, P.red); const gpCo = band(hCo, -4.2, 0, 2.8, 5.25, 7.0, "#ffffff", 0.2);
      ANCH.co_a = () => V(-4.2, 8.8, 0); ANCH.co_b = () => V(3.8, 8.6, 0); ANCH.co_g = () => V(-4.2, 6.1, 0); wrapAnch(["co_a", "co_b", "co_g"], PL.course); lampAt(hCo, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("course", hCo, t); barUpd(bCoA, 5.25, t, TT.co_a); barUpd(bCoB, 7.0, t, TT.co_b); bandUpd(gpCo, t, TT.co_g); });

      /* 6 · causes : fuel prices and fewer salaried jobs */
      const hCa = grp(PL.causes); const puCa = pumpMk(hCa, -4.8, 0, 1.0); puCa.scale.setScalar(0.001); const pplCa = crowd(hCa, 6, 6, 0.4, 0, 1.3, 0, P.sky, 1.5);
      ANCH.ca_p = () => V(-4.8, 5.6, 0); ANCH.ca_e = () => V(3.0, 3.8, 0); wrapAnch(["ca_p", "ca_e"], PL.causes); lampAt(hCa, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("causes", hCa, t); puCa.scale.setScalar(Math.max(0.001, pop(t, TT.ca_p, 0.55))); pplCa.forEach((q, i) => { let k = pop(t, TT.ca_on + i * 0.1, 0.4); if (i >= 3) k *= 1 - eInOut(prog(t, TT.ca_e + (i - 3) * 0.2, 0.5)); q.scale.setScalar(Math.max(0.001, 1.5 * k)); q.visible = k > 0.01; }); });

      /* 7 · activite : earned income falls in real terms */
      const hAc = grp(PL.activite); const bAc = barMk(hAc, -2.6, 0, 2.8, P.gold); const arAc = arrowDown(hAc, 4.4, 5.2, 0); arAc.scale.setScalar(0.001);
      ANCH.ac_b = () => V(-2.6, 8.8, 0); ANCH.ac_a = () => V(4.4, 9.0, 0); wrapAnch(["ac_b", "ac_a"], PL.activite); lampAt(hAc, 0, 13, 4, 42, "#ffb0a0");
      upd((t) => { showHero("activite", hAc, t); barUpd(bAc, 7.0 - 1.6 * eInOut(prog(t, TT.ac_d, 0.9)), t, TT.ac_on); arAc.scale.setScalar(Math.max(0.001, 0.9 * pop(t, TT.ac_d, 0.5))); });

      /* 8 · epargne : savings rate 17.8 -> 17.3 % (heights to scale) */
      const hEp = grp(PL.epargne); const bEpA = barMk(hEp, -4.2, 0, 2.8, P.gold); const bEpB = barMk(hEp, 3.8, 0, 2.8, P.blue); const gpEp = band(hEp, 3.8, 0, 2.8, 6.8, 7.0, P.red, 0.8); const arEp = arrowDown(hEp, 0, 8.6, 0); arEp.scale.setScalar(0.001);
      ANCH.ep_a = () => V(-4.2, 8.2, 0); ANCH.ep_b = () => V(3.8, 8.2, 0); ANCH.ep_p = () => V(0, 12.2, 0); wrapAnch(["ep_a", "ep_b", "ep_p"], PL.epargne); lampAt(hEp, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("epargne", hEp, t); arEp.scale.setScalar(Math.max(0.001, 0.9 * pop(t, TT.ep_p, 0.5))); barUpd(bEpA, 7.0, t, TT.ep_a); barUpd(bEpB, 6.8, t, TT.ep_b); bandUpd(gpEp, t, TT.ep_b + 0.2); });

      /* 9 · limites : forecasts, and an average hides different households */
      const hLi = grp(PL.limites); const dLi = docMk(hLi, -4.4, 0, "#f7f1e6"); dLi.scale.setScalar(0.001); const qmLi = qmark(hLi, -4.4, 6.4, 0, P.gold); qmLi.scale.setScalar(0.001); const pplLi = crowd(hLi, 6, 3, 1.0, -1.2, 1.7, 2.2, (i) => [P.sky, P.green, P.orange, P.violet, P.blue, P.red][i], 1.5);
      ANCH.li_d = () => V(-4.4, 9.8, 0); ANCH.li_c = () => V(3.0, 4.2, 0); wrapAnch(["li_d", "li_c"], PL.limites); lampAt(hLi, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("limites", hLi, t); dLi.scale.setScalar(Math.max(0.001, 1.3 * pop(t, TT.li_d, 0.6))); qmLi.scale.setScalar(Math.max(0.001, 0.9 * pop(t, TT.li_d + 0.2, 0.5))); spin(qmLi, t); crowdUpd(pplLi, t, TT.li_c, 0.12, 1.5); });

      /* 10 · retenez : prices rise faster than incomes, two years running (2025: +0.8 vs +1.3, 2026: +1.5 vs +2.0, to scale) */
      const hRt = grp(PL.retenez); const bRtA = barMk(hRt, -4.8, 0, 2.0, P.green); const bRtB = barMk(hRt, -2.2, 0, 2.0, P.red); const bRtC = barMk(hRt, 2.2, 0, 2.0, P.green); const bRtD = barMk(hRt, 4.8, 0, 2.0, P.red);
      ANCH.rt_a = () => V(-3.5, 8.6, 0); ANCH.rt_b = () => V(3.5, 8.6, 0); wrapAnch(["rt_a", "rt_b"], PL.retenez); lampAt(hRt, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("retenez", hRt, t); barUpd(bRtB, 7.0, t, TT.rt_p); barUpd(bRtD, 7.0, t, TT.rt_p + 0.15); barUpd(bRtA, 4.3, t, TT.rt_r); barUpd(bRtC, 5.25, t, TT.rt_r + 0.15); });
