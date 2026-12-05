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
      const spin = (o, t) => { o.rotation.y = Math.sin(t * 1.2) * 0.4; };
      const coinMk = (p, x, y, z) => { const c = cyl(1.5, 1.5, 0.4, P.gold, 28, GOLD()); c.position.set(x, y, z); p.add(c); return c; };
      const phoneB = (p, x, z, s = 1) => { const g = grp(p, x, 0, z); g.scale.setScalar(s); put(g, rb(3.2, 5.6, 0.6, "#1b2a44", 0.18, mat("#1b2a44", { roughness: 0.4 })), 0, 0, 0); put(g, rb(2.7, 4.6, 0.12, P.sky, 0.05, emis(P.sky, 0.8)), 0, 0.5, 0.35); return g; };
      const whaleMk = (p, x, z, s = 1) => { const g = grp(p, x, 0, z); g.scale.setScalar(s); const bd = sph(3, "#2a6fb0", 24, mat("#2a6fb0", { roughness: 0.35 })); bd.scale.set(1.5, 1, 1); bd.position.y = 3; g.add(bd); const tl = new THREE.Mesh(new THREE.ConeGeometry(1.3, 3.0, 4), mat("#2a6fb0", { roughness: 0.35 })); tl.rotation.z = -Math.PI / 2 - 0.3; tl.position.set(5.4, 3.8, 0); tl.castShadow = true; g.add(tl); const ey = sph(0.35, "#ffffff", 12, mat("#ffffff", { roughness: 0.3 })); ey.position.set(-3.4, 3.8, 1.9); g.add(ey); const pu = sph(0.18, "#0b0b0f", 8, mat("#0b0b0f", { roughness: 0.3 })); pu.position.set(-3.55, 3.8, 2.15); g.add(pu); return g; };
      const grid = (p, n, cols, x0, z0, dx, dz, goldSet, s) => Array.from({ length: n }, (_, i) => { const q = person(p, goldSet.includes(i) ? P.gold : "#9fb3c8", s); q.position.set(x0 + (i % cols) * dx, 0, z0 + Math.floor(i / cols) * dz); q.scale.setScalar(0.001); return q; });
      const gridUpd = (ar, goldSet, t, t0, st, s, tBig, big) => ar.forEach((q, i) => { let k = pop(t, t0 + i * st, 0.35); const isG = goldSet.includes(i); const sc = isG ? s * (1 + (big - 1) * eInOut(prog(t, tBig, 0.5))) : s; q.scale.setScalar(Math.max(0.001, sc * k)); q.visible = k > 0.01; });

      /* 1 · hook : a free game, few players pay */
      const hHo = grp(PL.hook); const phHo = phoneB(hHo, -4.6, 0, 1.0); phHo.scale.setScalar(0.001); const goHo = [7]; const pplHo = grid(hHo, 20, 5, 0.4, -2.4, 1.4, 1.5, goHo, 1.3);
      ANCH.ho_p = () => V(-4.6, 6.8, 0); ANCH.ho_g = () => V(0.4 + 2 * 1.4, 3.6, -2.4 + 1.5); wrapAnch(["ho_p", "ho_g"], PL.hook); lampAt(hHo, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("hook", hHo, t); phHo.scale.setScalar(Math.max(0.001, pop(t, TT.ho_on, 0.6))); gridUpd(pplHo, goHo, t, TT.ho_c, 0.05, 1.3, TT.ho_a, 1.5); });

      /* 2 · modele : free to play earns money from in-game purchases */
      const hMo = grp(PL.modele); const phMo = phoneB(hMo, -3.0, 0, 1.2); phMo.scale.setScalar(0.001); const gmMo = [gem(hMo, 3.6, 5.2, 0, 0.7), gem(hMo, 5.4, 3.2, 1.0, 0.55), gem(hMo, 3.0, 2.6, -1.2, 0.5)]; gmMo.forEach((g) => { g.scale.setScalar(0.001); });
      ANCH.mo_p = () => V(-3.0, 8.0, 0); ANCH.mo_g = () => V(3.6, 7.6, 0); wrapAnch(["mo_p", "mo_g"], PL.modele); lampAt(hMo, 0, 13, 4, 42, "#bfe8ff");
      upd((t) => { showHero("modele", hMo, t); phMo.scale.setScalar(Math.max(0.001, 1.2 * pop(t, TT.mo_on, 0.6))); [0.7, 0.55, 0.5].forEach((sc, i) => { const k = pop(t, TT.mo_g + i * 0.18, 0.5); gmMo[i].scale.setScalar(Math.max(0.001, sc * k)); gmMo[i].rotation.y = t * 0.9 + i; }); });

      /* 3 · swrve : 1.5 % of players paid (3 of 200), 0.15 % = half of the in-app purchases */
      const hSw = grp(PL.swrve); const goSw = [47, 112, 169]; const pplSw = grid(hSw, 200, 20, -6.0, -4.0, 0.63, 0.7, goSw, 0.75); const pySw = pieMake(hSw, [[0.5, P.gold, { roughness: 0.25 }], [0.5, "#7b8794", { roughness: 0.4 }]], 2.6, 0.3); pySw.g.position.set(0, 0, 5.4); pySw.g.scale.setScalar(0.001);
      ANCH.sw_c = () => V(0, 4.0, -4.0); ANCH.sw_p = () => V(0, 3.4, 5.4); wrapAnch(["sw_c", "sw_p"], PL.swrve); lampAt(hSw, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("swrve", hSw, t); gridUpd(pplSw, goSw, t, TT.sw_on, 0.004, 0.75, TT.sw_g, 2.4); pySw.g.visible = t >= TT.sw_p - 0.05; pySw.g.scale.setScalar(pop(t, TT.sw_p, 0.7)); });

      /* 4 · baleine : the biggest spenders */
      const hBa = grp(PL.baleine); const whBa = whaleMk(hBa, -1.0, 0, 1.0); whBa.scale.setScalar(0.001); const cnBa = Array.from({ length: 5 }, (_, i) => { const c = coinMk(hBa, 3.6 + (i % 2) * 0.2, 0.2 + i * 0.45, 2.0); c.scale.setScalar(0.001); return c; });
      ANCH.ba_w = () => V(-1.0, 8.0, 0); ANCH.ba_c = () => V(3.6, 3.6, 2.0); wrapAnch(["ba_w", "ba_c"], PL.baleine); lampAt(hBa, 0, 13, 4, 42, "#bfe8ff");
      upd((t) => { showHero("baleine", hBa, t); whBa.scale.setScalar(Math.max(0.001, pop(t, TT.ba_on, 0.7))); whBa.position.y = Math.sin(t * 1.4) * 0.25; cnBa.forEach((c, i) => { const k = pop(t, TT.ba_c + i * 0.1, 0.4); c.scale.setScalar(Math.max(0.001, k)); c.visible = k > 0.01; }); });

      /* 5 · play : 1 % of the paying players (1 of 100) = about a third of the revenue */
      const hPl = grp(PL.play); const goPl = [34]; const pplPl = grid(hPl, 100, 10, -6.4, -4.0, 0.7, 0.62, goPl, 0.7); const pyPl = pieMake(hPl, [[0.327, P.gold, { roughness: 0.25 }], [0.673, "#7b8794", { roughness: 0.4 }]], 2.6, 0.3); pyPl.g.position.set(0, 0, 4.6); pyPl.g.scale.setScalar(0.001);
      ANCH.pl_c = () => V(-3.0, 3.4, -4.0 + 3 * 0.62); ANCH.pl_p = () => V(0, 3.4, 4.6); wrapAnch(["pl_c", "pl_p"], PL.play); lampAt(hPl, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("play", hPl, t); gridUpd(pplPl, goPl, t, TT.pl_on, 0.01, 0.7, TT.pl_g, 2.6); pyPl.g.visible = t >= TT.pl_p - 0.05; pyPl.g.scale.setScalar(pop(t, TT.pl_p, 0.7)); });

      /* 6 · etudes : not the same thing measured, not comparable */
      const hEt = grp(PL.etudes); const dEt = [docMk(hEt, -5.2, 0, "#f7f1e6"), docMk(hEt, 0, 0, "#e8f0ff"), docMk(hEt, 5.2, 0, "#fff0c0")]; dEt.forEach((d) => { d.scale.setScalar(0.001); }); const qmEt = qmark(hEt, 0, 6.6, 0, P.gold); qmEt.scale.setScalar(0.001);
      ANCH.et_a = () => V(-5.2, 6.0, 0); ANCH.et_b = () => V(0, 6.0, 0); ANCH.et_c = () => V(5.2, 6.0, 0); ANCH.et_q = () => V(0, 11.0, 0); wrapAnch(["et_a", "et_b", "et_c", "et_q"], PL.etudes); lampAt(hEt, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("etudes", hEt, t); [TT.et_a, TT.et_b, TT.et_c].forEach((t0, i) => { dEt[i].scale.setScalar(Math.max(0.001, 1.15 * pop(t, t0, 0.55))); dEt[i].rotation.y = Math.sin(t * 0.7 + i) * 0.2; }); qmEt.scale.setScalar(Math.max(0.001, 0.9 * pop(t, TT.et_q, 0.5))); spin(qmEt, t); });

      /* 7 · delta : 4.02 % North America vs 2.43 % Europe (to scale), more small spenders */
      const hDe = grp(PL.delta); const bDeA = barMk(hDe, -4.2, 0, 2.8, P.gold); const bDeB = barMk(hDe, 3.8, 0, 2.8, P.blue); const pplDe = crowd(hDe, 8, 8, -4.2, 4.6, 1.2, 0, P.orange, 1.1); const ghDeA = band(hDe, -4.2, 0, 2.8, 0, 7.0, "#ffffff", 0.14); const ghDeB = band(hDe, 3.8, 0, 2.8, 0, 7.0, "#ffffff", 0.14);
      ANCH.de_a = () => V(-4.2, 8.6, 0); ANCH.de_b = () => V(3.8, 5.9, 0); ANCH.de_s = () => V(0, 3.2, 4.6); wrapAnch(["de_a", "de_b", "de_s"], PL.delta); lampAt(hDe, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("delta", hDe, t); bandUpd(ghDeA, t, TT.de_on); bandUpd(ghDeB, t, TT.de_on + 0.1); barUpd(bDeA, 7.0, t, TT.de_a); barUpd(bDeB, 4.23, t, TT.de_b); crowdUpd(pplDe, t, TT.de_s, 0.1, 1.1); });

      /* 8 · anciennes : studies from 2013 to 2018, nothing recent */
      const hAn = grp(PL.anciennes); put(hAn, rb(13, 0.25, 0.6, "#9fb3c8", 0.05, mat("#9fb3c8", { roughness: 0.5 })), 0, 0.1, 0); const tkAn = [-5.4, -3.6, -1.0].map((x) => { const c = rb(0.9, 2.0, 0.9, P.gold, 0.12, mat(P.gold, { roughness: 0.3 })); c.position.set(x, 0.35, 0); hAn.add(c); c.scale.setScalar(0.001); return c; }); const qmAn = qmark(hAn, 4.8, 3.2, 0, P.gold); qmAn.scale.setScalar(0.001);
      ANCH.an_1 = () => V(-5.4, 3.2, 0); ANCH.an_2 = () => V(-1.0, 3.2, 0); ANCH.an_q = () => V(4.8, 6.8, 0); wrapAnch(["an_1", "an_2", "an_q"], PL.anciennes); lampAt(hAn, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("anciennes", hAn, t); [TT.an_on, TT.an_1, TT.an_2].forEach((t0, i) => { tkAn[i].scale.setScalar(Math.max(0.001, pop(t, t0, 0.5))); }); qmAn.scale.setScalar(Math.max(0.001, 0.9 * pop(t, TT.an_q, 0.5))); spin(qmAn, t); });

      /* 9 · retenez : a minority of players carries the model */
      const hRt = grp(PL.retenez); const goRt = [11]; const pplRt = grid(hRt, 40, 8, -0.6, -2.4, 1.0, 1.2, goRt, 1.0); const cnRt = Array.from({ length: 8 }, (_, i) => { const c = coinMk(hRt, -5.2, 0.2 + i * 0.45, 0); c.scale.setScalar(0.001); return c; });
      ANCH.rt_c = () => V(-5.2, 5.0, 0); ANCH.rt_g = () => V(-0.6 + 3 * 1.0, 3.4, -2.4 + 1.2); wrapAnch(["rt_c", "rt_g"], PL.retenez); lampAt(hRt, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("retenez", hRt, t); gridUpd(pplRt, goRt, t, TT.rt_on, 0.03, 1.0, TT.rt_g, 1.8); cnRt.forEach((c, i) => { const k = pop(t, TT.rt_g + i * 0.08, 0.4); c.scale.setScalar(Math.max(0.001, k)); c.visible = k > 0.01; }); });
