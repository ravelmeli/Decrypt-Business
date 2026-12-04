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

      /* 1 · vitrine : a diamond on a pedestal */
      const hVi = grp(PL.vitrine); const pdVi = cyl(2.4, 2.8, 2.0, P.navy, 28, mat("#1b2a44", { roughness: 0.4 })); pdVi.position.y = 1.0; hVi.add(pdVi); const gVi = gem(hVi, 0, 2.0, 0, 1.1); gVi.scale.setScalar(0.001); const qmV = qmark(hVi, 6.0, 5.6, 0, P.gold); qmV.scale.setScalar(0.001);
      ANCH.vi_g = () => V(0, 7.4, 0); ANCH.vi_q = () => V(6.0, 9.6, 0); wrapAnch(["vi_g", "vi_q"], PL.vitrine); lampAt(hVi, 0, 13, 4, 42, "#bfe8ff");
      upd((t) => { showHero("vitrine", hVi, t); gVi.scale.setScalar(Math.max(0.001, 1.1 * pop(t, TT.vi_on, 0.7))); gVi.rotation.y = t * 0.9; qmV.scale.setScalar(Math.max(0.001, pop(t, TT.vi_q, 0.5))); qmV.rotation.y = Math.sin(t * 1.2) * 0.4; });

      /* 2 · cotation : no official price board */
      const hCo = grp(PL.cotation); const pdCo = cyl(1.8, 2.2, 1.6, P.navy, 28, mat("#1b2a44", { roughness: 0.4 })); pdCo.position.set(-4.4, 0.8, 0); hCo.add(pdCo); const gCo = gem(hCo, -4.4, 1.6, 0, 0.8); gCo.scale.setScalar(0.001); const bdCo = rb(5.4, 4.6, 0.3, "#2d3b5a", 0.2, mat("#2d3b5a", { roughness: 0.5 })); bdCo.position.set(4.4, 0.8, -0.4); hCo.add(bdCo); bdCo.scale.setScalar(0.001); const qmCo = qmark(hCo, 4.4, 5.4, 0.2, P.gold); qmCo.scale.setScalar(0.001);
      ANCH.co_g = () => V(-4.4, 5.2, 0); ANCH.co_q = () => V(4.4, 9.0, 0); wrapAnch(["co_g", "co_q"], PL.cotation); lampAt(hCo, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("cotation", hCo, t); gCo.scale.setScalar(Math.max(0.001, 0.8 * pop(t, TT.co_on, 0.6))); gCo.rotation.y = t * 0.9; const k = pop(t, TT.co_q, 0.5); bdCo.scale.setScalar(Math.max(0.001, k)); qmCo.scale.setScalar(Math.max(0.001, k)); qmCo.rotation.y = Math.sin(t * 1.2) * 0.4; });

      /* 3 · ecart : purchase price vs resale (gap of 30 to 50 %) */
      const hEc = grp(PL.ecart); const bEcA = barMk(hEc, -4.2, 0, 2.8, P.gold); const bEcR = barMk(hEc, 3.6, 0, 2.8, P.blue); const bdEc = band(hEc, 3.6, 0, 2.8, 3.5, 4.9, P.sky, 0.6); const gpEc = band(hEc, 3.6, 0, 2.8, 4.9, 7.0, P.red, 0.45);
      ANCH.ec_a = () => V(-4.2, 8.2, 0); ANCH.ec_r = () => V(3.6, 8.2, 0); wrapAnch(["ec_a", "ec_r"], PL.ecart); lampAt(hEc, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("ecart", hEc, t); barUpd(bEcA, 7.0, t, TT.ec_a); barUpd(bEcR, 3.5, t, TT.ec_r); bandUpd(bdEc, t, TT.ec_g); bandUpd(gpEc, t, TT.ec_g + 0.25); });

      /* 4 · source : the figure has no precise source */
      const hSo = grp(PL.source); const dSo = docMk(hSo, -3.4, 0, "#f7f1e6"); dSo.scale.setScalar(1.3); const qmSo = qmark(hSo, 4.4, 5.2, 0, P.gold); qmSo.scale.setScalar(0.001);
      ANCH.so_d = () => V(-3.4, 7.2, 0); ANCH.so_q = () => V(4.4, 9.4, 0); wrapAnch(["so_d", "so_q"], PL.source); lampAt(hSo, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("source", hSo, t); dSo.scale.setScalar(Math.max(0.001, 1.3 * pop(t, TT.so_d, 0.6))); dSo.rotation.y = Math.sin(t * 0.7) * 0.2; qmSo.scale.setScalar(Math.max(0.001, pop(t, TT.so_q, 0.5))); qmSo.rotation.y = Math.sin(t * 1.2) * 0.4; });

      /* 5 · frais : what the price paid contains */
      const hFr = grp(PL.frais); const stF = feeStack(hFr); const gFr = gem(hFr, 0, 3.0, 0, 0.5); gFr.scale.setScalar(0.001);
      ANCH.fr_1 = () => V(1.8, 3.9, 0); ANCH.fr_2 = () => V(-1.8, 4.8, 0); ANCH.fr_3 = () => V(1.8, 5.7, 0); ANCH.fr_4 = () => V(-1.8, 6.6, 0); ANCH.fr_5 = () => V(1.8, 7.5, 0); wrapAnch(["fr_1", "fr_2", "fr_3", "fr_4", "fr_5"], PL.frais); lampAt(hFr, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("frais", hFr, t); const kb = pop(t, TT.fr_on, 0.6); stF.out[0].b.scale.y = Math.max(0.001, 3.0 * kb); let top = 3.0 * kb; [TT.fr_1, TT.fr_2, TT.fr_3, TT.fr_4, TT.fr_5].forEach((t0, i) => { const k = pop(t, t0, 0.45); stF.out[i + 1].b.scale.y = Math.max(0.001, 0.9 * k); stF.out[i + 1].b.visible = k > 0.01; top += 0.9 * (k > 0.01 ? k : 0); }); gFr.position.y = top; gFr.scale.setScalar(Math.max(0.001, 0.5 * kb)); gFr.rotation.y = t * 0.9; });

      /* 6 · revente : none of it comes back */
      const hRv = grp(PL.revente); const stR = feeStack(hRv); const gRv = gem(hRv, 0, 7.5, 0, 0.5);
      ANCH.rv_g = () => V(0, 10.2, 0); wrapAnch(["rv_g"], PL.revente); lampAt(hRv, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("revente", hRv, t); const ka = pop(t, TT.rv_on, 0.6); let top = 3.0 * ka; stR.out[0].b.scale.y = Math.max(0.001, 3.0 * ka); for (let i = 0; i < 5; i++) { const col = 1 - eInOut(prog(t, TT.rv_x + i * 0.13, 0.4)); const k = Math.max(0.001, ka * col); stR.out[i + 1].b.position.y = top; stR.out[i + 1].b.scale.y = Math.max(0.001, 0.9 * k); stR.out[i + 1].b.visible = k > 0.02; top += 0.9 * (k > 0.02 ? k : 0); } gRv.position.y = top; gRv.scale.setScalar(Math.max(0.001, 0.5 * ka)); gRv.rotation.y = t * 0.9; });

      /* 7 · us : an American site, 25 to 50 % of the retail price */
      const hUs = grp(PL.us); const bUsA = barMk(hUs, -4.4, 0, 2.8, P.gold); const gUs = band(hUs, 3.6, 0, 2.8, 0, 7.0, "#ffffff", 0.14); const bUsR = band(hUs, 3.6, 0, 2.8, 1.75, 3.5, P.orange, 0.85);
      ANCH.us_a = () => V(-4.4, 8.2, 0); ANCH.us_r = () => V(3.6, 4.6, 0); wrapAnch(["us_a", "us_r"], PL.us); lampAt(hUs, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("us", hUs, t); barUpd(bUsA, 7.0, t, TT.us_a); bandUpd(gUs, t, TT.us_a + 0.2); bandUpd(bUsR, t, TT.us_r); });

      /* 8 · fourchettes : two ranges that do not match, no independent study */
      const hFo = grp(PL.fourchettes); const gFoA = band(hFo, -4.0, 0, 2.8, 0, 7.0, "#ffffff", 0.14); const gFoB = band(hFo, 4.0, 0, 2.8, 0, 7.0, "#ffffff", 0.14); const bFoA = band(hFo, -4.0, 0, 2.8, 3.5, 4.9, P.blue, 0.85); const bFoB = band(hFo, 4.0, 0, 2.8, 1.75, 3.5, P.orange, 0.85); const qmFo = qmark(hFo, 0, 4.4, 0, P.gold); qmFo.scale.setScalar(0.001);
      ANCH.fo_a = () => V(-4.0, 6.0, 0); ANCH.fo_b = () => V(4.0, 4.6, 0); ANCH.fo_q = () => V(0, 8.8, 0); wrapAnch(["fo_a", "fo_b", "fo_q"], PL.fourchettes); lampAt(hFo, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("fourchettes", hFo, t); bandUpd(gFoA, t, TT.fo_a - 0.1); bandUpd(gFoB, t, TT.fo_a - 0.1); bandUpd(bFoA, t, TT.fo_a); bandUpd(bFoB, t, TT.fo_b); qmFo.scale.setScalar(Math.max(0.001, 0.9 * pop(t, TT.fo_q, 0.5))); qmFo.rotation.y = Math.sin(t * 1.2) * 0.4; });

      /* 9 · amf : the regulator's advice */
      const hAm = grp(PL.amf); const dAm = docMk(hAm, -3.6, 0, "#f7f1e6"); dAm.scale.setScalar(1.3); const sealA = cyl(0.9, 0.9, 0.2, P.gold, 24, GOLD()); sealA.rotation.x = Math.PI / 2; sealA.position.set(1.4, 1.2, 0.4); dAm.add(sealA); const qmAm = qmark(hAm, 4.4, 5.2, 0, P.gold); qmAm.scale.setScalar(0.001);
      ANCH.am_d = () => V(-3.6, 7.4, 0); ANCH.am_q = () => V(4.4, 9.4, 0); wrapAnch(["am_d", "am_q"], PL.amf); lampAt(hAm, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("amf", hAm, t); dAm.scale.setScalar(Math.max(0.001, 1.3 * pop(t, TT.am_d, 0.6))); dAm.rotation.y = Math.sin(t * 0.7) * 0.2; qmAm.scale.setScalar(Math.max(0.001, pop(t, TT.am_q, 0.5))); qmAm.rotation.y = Math.sin(t * 1.2) * 0.4; });

      /* 10 · baisses : the market has known declines */
      const hBa = grp(PL.baisses); const pdBa = cyl(2.4, 2.8, 2.0, P.navy, 28, mat("#1b2a44", { roughness: 0.4 })); pdBa.position.set(-2.4, 1.0, 0); hBa.add(pdBa); const gBa = gem(hBa, -2.4, 2.0, 0, 1.0); const arBa = arrowDown(hBa, 4.6, 5.4, 0); recolor(arBa, P.red); arBa.scale.setScalar(0.001);
      ANCH.ba_g = () => V(-2.4, 7.0, 0); ANCH.ba_a = () => V(4.6, 9.0, 0); wrapAnch(["ba_g", "ba_a"], PL.baisses); lampAt(hBa, 0, 13, 4, 42, "#ffb0a0");
      upd((t) => { showHero("baisses", hBa, t); gBa.rotation.y = t * 0.9; gBa.position.y = 2.0 - 0.9 * eInOut(prog(t, TT.ba_a, 1.4)); arBa.scale.setScalar(Math.max(0.001, 0.9 * pop(t, TT.ba_a, 0.5))); });

      /* 11 · retenez : dear in the window, much cheaper when bought back */
      const hRt = grp(PL.retenez); const bRtA = barMk(hRt, -4.4, 0, 2.8, P.gold); const gRt = gem(hRt, -4.4, 7.0, 0, 0.55); gRt.scale.setScalar(0.001); const bRtB = barMk(hRt, 4.4, 0, 2.8, P.blue);
      ANCH.rt_a = () => V(-4.4, 10.0, 0); ANCH.rt_b = () => V(4.4, 5.2, 0); wrapAnch(["rt_a", "rt_b"], PL.retenez); lampAt(hRt, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("retenez", hRt, t); barUpd(bRtA, 7.0, t, TT.rt_a); gRt.scale.setScalar(Math.max(0.001, 0.55 * pop(t, TT.rt_a + 0.3, 0.5))); gRt.rotation.y = t * 0.9; barUpd(bRtB, 3.4, t, TT.rt_b); });

