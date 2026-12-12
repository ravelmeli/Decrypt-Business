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

      /* 1 · hook : +12 % creations, mostly micro-entrepreneurs */
      const hHo = grp(PL.hook); const shHo = shops(hHo, 5, 5, -6, 0, 3, 0, 0.45); const arHo = upArrow(hHo, 0, 3.0, -3.5, P.green); arHo.scale.setScalar(0.001);
      ANCH.ho_a = () => V(0, 9.4, -3.5); wrapAnch(["ho_a"], PL.hook); lampAt(hHo, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("hook", hHo, t); shopsUpd(shHo, t, TT.ho_on, 0.14, 0.45); arHo.scale.setScalar(Math.max(0.001, 1.0 * pop(t, TT.ho_a, 0.5))); });

      /* 2 · octobre : 113 082 creations, Insee 18 Nov */
      const hOc = grp(PL.octobre); const dOc = [-5, 0, 5].map((x) => { const d = docMk(hOc, x, 0, "#f7f1e6"); d.scale.setScalar(0.001); return d; });
      ANCH.oc_a = () => V(0, 8.6, 0); wrapAnch(["oc_a"], PL.octobre); lampAt(hOc, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("octobre", hOc, t); dOc.forEach((d, i) => { d.scale.setScalar(Math.max(0.001, 1.15 * pop(t, TT.oc_d + i * 0.25, 0.55))); d.rotation.y = Math.sin(t * 0.7 + i) * 0.18; }); });

      /* 3 · repli : -4.5 % in a month (bars to scale: 7.0 vs 6.68) */
      const hRe = grp(PL.repli); const bReA = barMk(hRe, -3.8, 0, 2.8, P.blue); const bReB = barMk(hRe, 3.8, 0, 2.8, P.red); const arRe = arrowDown(hRe, 3.8, 8.6, 0); arRe.scale.setScalar(0.001);
      ANCH.re_b = () => V(3.8, 11.6, 0); wrapAnch(["re_b"], PL.repli); lampAt(hRe, 0, 13, 4, 42, "#ffb0a0");
      upd((t) => { showHero("repli", hRe, t); barUpd(bReA, 7.0, t, TT.re_p); barUpd(bReB, 6.68, t, TT.re_a); arRe.scale.setScalar(Math.max(0.001, 0.8 * pop(t, TT.re_b, 0.5))); });

      /* 4 · douze : +12.1 % over 12 months (to scale: 7.0 vs 7.85) */
      const hDz = grp(PL.douze); const bDzA = barMk(hDz, -3.8, 0, 2.8, P.blue); const bDzB = barMk(hDz, 3.8, 0, 2.8, P.green);
      ANCH.dz_b = () => V(3.8, 9.4, 0); wrapAnch(["dz_b"], PL.douze); lampAt(hDz, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("douze", hDz, t); barUpd(bDzA, 7.0, t, TT.dz_a); barUpd(bDzB, 7.85, t, TT.dz_b); });

      /* 5 · micro : base 12 months earlier + growth band (total +12.1 %, micro +15.2 %) */
      const hMi = grp(PL.micro); const bMiA = barMk(hMi, -3.8, 0, 2.8, P.gray); const bMiB = barMk(hMi, 3.8, 0, 2.8, P.gray); const gMiA = band(hMi, -3.8, 0, 2.8, 7.0, 7.85, P.green, 0.95); const gMiB = band(hMi, 3.8, 0, 2.8, 7.0, 8.06, P.gold, 0.95);
      ANCH.mi_a = () => V(-3.8, 9.4, 0); ANCH.mi_b = () => V(3.8, 9.6, 0); wrapAnch(["mi_a", "mi_b"], PL.micro); lampAt(hMi, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("micro", hMi, t); barUpd(bMiA, 7.0, t, TT.mi_c); barUpd(bMiB, 7.0, t, TT.mi_c + 0.15); bandUpd(gMiA, t, TT.mi_c + 0.4); bandUpd(gMiB, t, TT.mi_b); });

      /* 6 · part : micro = 2 creations out of 3 (75 039 / 113 082 = 66 %) */
      const hPa = grp(PL.part); const pPa = pieMake(hPa, [[0.664, P.gold], [0.336, P.blue]], 4.2, 0.3); pPa.g.scale.setScalar(0.001);
      ANCH.pa_a = () => V(0, 5.6, 0); wrapAnch(["pa_a"], PL.part); lampAt(hPa, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("part", hPa, t); pPa.g.scale.setScalar(Math.max(0.001, pop(t, TT.pa_a, 0.7))); pPa.g.rotation.y = t * 0.25; });

      /* 7 · reste : societes 27 011 vs individual 11 032 (to scale) */
      const hRs = grp(PL.reste); const bRsA = barMk(hRs, -3.8, 0, 2.8, P.blue); const bRsB = barMk(hRs, 3.8, 0, 2.8, P.violet);
      ANCH.rs_a = () => V(-3.8, 8.4, 0); ANCH.rs_b = () => V(3.8, 4.4, 0); wrapAnch(["rs_a", "rs_b"], PL.reste); lampAt(hRs, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("reste", hRs, t); barUpd(bRsA, 7.0, t, TT.rs_a); barUpd(bRsB, 2.86, t, TT.rs_b); });

      /* 8 · evol : growth rates over 12 months, bars = the rates (5.4 and 9.3, x0.7) */
      const hEv = grp(PL.evol); const bEvA = barMk(hEv, -3.8, 0, 2.8, P.blue); const bEvB = barMk(hEv, 3.8, 0, 2.8, P.violet);
      ANCH.ev_a = () => V(-3.8, 5.4, 0); ANCH.ev_b = () => V(3.8, 8.2, 0); wrapAnch(["ev_a", "ev_b"], PL.evol); lampAt(hEv, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("evol", hEv, t); barUpd(bEvA, 3.78, t, TT.ev_a); barUpd(bEvB, 6.51, t, TT.ev_b); });

      /* 9 · simple : the easiest status to create */
      const hSi = grp(PL.simple); const shSi = boutique(hSi, -3.6, 0, 0.9); shSi.scale.setScalar(0.001); const dSi = docMk(hSi, 4.2, 0, "#f7f1e6"); dSi.scale.setScalar(0.001);
      ANCH.si_a = () => V(4.2, 7.6, 0); wrapAnch(["si_a"], PL.simple); lampAt(hSi, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("simple", hSi, t); shSi.scale.setScalar(Math.max(0.001, 0.9 * pop(t, TT.si_a, 0.6))); dSi.scale.setScalar(Math.max(0.001, 1.2 * pop(t, TT.si_b, 0.6))); dSi.rotation.y = Math.sin(t * 0.7) * 0.2; });

      /* 10 · attention : creations are not firms that last */
      const hAt = grp(PL.attention); const shAt = shops(hAt, 4, 4, -5.4, 0, 3.6, 0, 0.5); const qmAt = qmark(hAt, 0, 6.4, -3.5, P.gold); qmAt.scale.setScalar(0.001);
      ANCH.at_q = () => V(0, 11.0, -3.5); wrapAnch(["at_q"], PL.attention); lampAt(hAt, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("attention", hAt, t); shAt.forEach((q, i) => { let k = pop(t, TT.at_a + i * 0.15, 0.45); if (i >= 2) k *= 1 - eInOut(prog(t, TT.at_f + (i - 2) * 0.25, 0.5)); q.scale.setScalar(Math.max(0.001, 0.5 * k)); q.visible = k > 0.01; }); qmAt.scale.setScalar(Math.max(0.001, 0.9 * pop(t, TT.at_f + 0.2, 0.5))); spin(qmAt, t); });

      /* 11 · provisoire : the September figure was already revised */
      const hPr = grp(PL.provisoire); const dPrA = docMk(hPr, -3.8, 0, "#f7f1e6"); dPrA.scale.setScalar(0.001); const dPrB = docMk(hPr, 3.8, 0, "#f7e3b0"); dPrB.scale.setScalar(0.001);
      ANCH.pr_a = () => V(-3.8, 6.6, 0); wrapAnch(["pr_a"], PL.provisoire); lampAt(hPr, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("provisoire", hPr, t); dPrA.scale.setScalar(Math.max(0.001, 1.3 * pop(t, TT.pr_a, 0.6))); dPrB.scale.setScalar(Math.max(0.001, 1.3 * pop(t, TT.pr_b, 0.6))); dPrB.rotation.y = Math.sin(t * 0.9) * 0.25; });

      /* 12 · retenez : micro-entrepreneurs carry the wave (6 of 9 = two thirds) */
      const hRt = grp(PL.retenez); const pplRt = crowd(hRt, 9, 3, -2.4, -2.4, 2.4, 2.4, (i) => (i < 6 ? P.gold : P.blue), 1.5);
      ANCH.rt_a = () => V(0, 4.6, -1.2); ANCH.rt_b = () => V(0, 4.6, 2.4); wrapAnch(["rt_a", "rt_b"], PL.retenez); lampAt(hRt, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("retenez", hRt, t); pplRt.forEach((q, i) => { const k = pop(t, (i < 6 ? TT.rt_g + i * 0.1 : TT.rt_b + (i - 6) * 0.15), 0.45); q.scale.setScalar(Math.max(0.001, 1.5 * k)); q.visible = k > 0.01; }); });
