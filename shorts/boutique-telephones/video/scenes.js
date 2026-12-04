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

      const phoneMk = (p, x, z, s = 1) => { const g = grp(p, x, 0, z); g.scale.setScalar(s); put(g, rb(2.6, 4.8, 0.4, "#1b2a44", 0.25, mat("#1b2a44", { roughness: 0.3, metalness: 0.4 })), 0, 0, 0); put(g, rb(2.2, 4.3, 0.05, P.sky, 0.1, emis(P.sky, 0.9)), 0, 0.25, 0.22); return g; };
      const caseMk = (p, x, z, s = 1, col = P.red) => { const g = grp(p, x, 0, z); g.scale.setScalar(s); put(g, rb(2.9, 5.1, 0.55, col, 0.3, mat(col, { roughness: 0.4 })), 0, 0, 0); put(g, sph(0.42, "#1b2a44", 12, mat("#1b2a44", { roughness: 0.3 })), -0.7, 4.1, 0.35); put(g, sph(0.42, "#1b2a44", 12, mat("#1b2a44", { roughness: 0.3 })), 0.0, 4.1, 0.35); return g; };
      const budsMk = (p, x, z, s = 1) => { const g = grp(p, x, 0, z); g.scale.setScalar(s); const m = mat("#f4f7f6", { roughness: 0.25 }); [-1.1, 1.1].forEach((bx) => { put(g, sph(0.75, "#f4f7f6", 14, m), bx, 2.6, 0); put(g, rb(0.35, 1.8, 0.35, "#f4f7f6", 0.15, m), bx, 0.5, 0); }); return g; };
      const chargerMk = (p, x, z, s = 1) => { const g = grp(p, x, 0, z); g.scale.setScalar(s); put(g, rb(2.0, 2.0, 1.2, "#f4f7f6", 0.2, mat("#f4f7f6", { roughness: 0.4 })), 0, 0.5, 0); [-0.45, 0.45].forEach((px) => put(g, rb(0.22, 0.8, 0.12, "#9aa4ad", 0.04, mat("#9aa4ad", { roughness: 0.3, metalness: 0.7 })), px, 2.5, 0)); return g; };
      const giftMk = (p, x, z, s = 1) => { const g = grp(p, x, 0, z); g.scale.setScalar(s); put(g, rb(3.4, 2.8, 3.4, P.red, 0.2, mat(P.red, { roughness: 0.4 })), 0, 0, 0); put(g, rb(0.7, 2.9, 3.5, P.gold, 0.05, GOLD()), 0, 0, 0); put(g, rb(3.5, 2.9, 0.7, P.gold, 0.05, GOLD()), 0, 0, 0); put(g, sph(0.7, P.gold, 12, GOLD()), -0.7, 3.2, 0); put(g, sph(0.7, P.gold, 12, GOLD()), 0.7, 3.2, 0); return g; };
      const monitorMk = (p, x, z, s = 1, ry = 0) => { const g = grp(p, x, 0, z); g.scale.setScalar(s); g.rotation.y = ry; put(g, cyl(0.3, 0.3, 1.4, "#9aa4ad", 10), 0, 0.7, 0); put(g, rb(4.2, 3.0, 0.3, "#1b2a44", 0.15, mat("#1b2a44", { roughness: 0.3 })), 0, 1.4, 0); put(g, rb(3.7, 2.5, 0.05, P.sky, 0.05, emis(P.sky, 0.8)), 0, 1.65, 0.17); return g; };
      const band = (p, x, z, w, y0, y1, col, op = 0.55) => { const b = rb(w, 1, w, col, 0.08, mat(col, { roughness: 0.3, transparent: true, opacity: op })); b.position.set(x, y0, z); b.userData = { y0, y1 }; p.add(b); return b; };
      const bandUpd = (b, t, t0) => { const k = pop(t, t0, 0.6); b.scale.y = Math.max(0.001, (b.userData.y1 - b.userData.y0) * k); b.visible = k > 0.01; };
      const pop0 = (g, s, k) => { g.scale.setScalar(Math.max(0.001, s * k)); g.visible = k > 0.01; };

      /* 1 · vedette : the star product is not the money maker */
      const hVe = grp(PL.vedette); const bqVe = boutique(hVe, -4.8, 0, 0.95); bqVe.scale.setScalar(0.001); const pdVe = cyl(1.8, 2.1, 1.6, P.navy, 28, mat("#1b2a44", { roughness: 0.4 })); pdVe.position.set(4.2, 0.8, 0); hVe.add(pdVe); const phVe = phoneMk(hVe, 4.2, 0, 1.15); phVe.position.y = 1.6; phVe.scale.setScalar(0.001); const qmVe = qmark(hVe, -4.8, 9.0, 0, P.gold); qmVe.scale.setScalar(0.001);
      ANCH.ve_b = () => V(-4.8, 6.4, 0); ANCH.ve_p = () => V(4.2, 8.0, 0); wrapAnch(["ve_b", "ve_p"], PL.vedette); lampAt(hVe, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("vedette", hVe, t); bqVe.scale.setScalar(Math.max(0.001, 0.95 * pop(t, TT.ve_b, 0.6))); pdVe.visible = t >= TT.ve_p - 0.05; pop0(phVe, 1.15, pop(t, TT.ve_p, 0.6)); phVe.rotation.y = Math.sin(t * 0.9) * 0.5; qmVe.scale.setScalar(Math.max(0.001, 0.7 * pop(t, TT.ve_q, 0.5))); qmVe.rotation.y = Math.sin(t * 1.2) * 0.4; });

      /* 2 · smart : low margin on a new smartphone, according to these sites */
      const hSm = grp(PL.smart); const phSm = phoneMk(hSm, -3.8, 0, 1.3); phSm.scale.setScalar(0.001); const bSm = barMk(hSm, 3.8, 0, 2.6, P.red);
      ANCH.sm_p = () => V(-3.8, 7.2, 0); ANCH.sm_b = () => V(3.8, 3.4, 0); wrapAnch(["sm_p", "sm_b"], PL.smart); lampAt(hSm, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("smart", hSm, t); pop0(phSm, 1.3, pop(t, TT.sm_p, 0.6)); phSm.rotation.y = Math.sin(t * 0.9) * 0.5; barUpd(bSm, 1.6, t, TT.sm_b); });

      /* 3 · access : much higher on accessories (would be) */
      const hAc = grp(PL.access); const bAcG = band(hAc, -6.8, 0, 2.2, 0, 1.6, "#9aa4ad", 0.6); const csAc = caseMk(hAc, -3.2, 0, 0.8); csAc.scale.setScalar(0.001); const bdAc = budsMk(hAc, 0.4, 0, 0.9); bdAc.scale.setScalar(0.001); const chAc = chargerMk(hAc, 3.6, 0, 0.9); chAc.scale.setScalar(0.001); const bAc = barMk(hAc, 7.0, 0, 2.2, P.green);
      ANCH.ac_g = () => V(-6.8, 3.0, 0); ANCH.ac_b = () => V(7.0, 7.6, 0); wrapAnch(["ac_g", "ac_b"], PL.access); lampAt(hAc, 0, 13, 4, 42, "#c8ffe6");
      upd((t) => { showHero("access", hAc, t); bandUpd(bAcG, t, TT.ac_on); pop0(csAc, 0.8, pop(t, TT.ac_c, 0.5)); pop0(bdAc, 0.9, pop(t, TT.ac_e, 0.5)); pop0(chAc, 0.9, pop(t, TT.ac_h, 0.5)); barUpd(bAc, 5.4, t, TT.ac_b); });

      /* 4 · sources : no source, figures that disagree, none quoted */
      const hSo = grp(PL.sources); const dSo = docMk(hSo, -3.2, 0, "#f7f1e6"); dSo.scale.setScalar(1.3); const xSo = crossX(hSo, 6.4); xSo.position.set(-3.2, 4.0, 0.9); xSo.scale.setScalar(0.001); const qmSo = qmark(hSo, 4.6, 5.0, 0, P.gold); qmSo.scale.setScalar(0.001);
      ANCH.so_d = () => V(-3.2, 8.4, 0); ANCH.so_q = () => V(4.6, 9.2, 0); wrapAnch(["so_d", "so_q"], PL.sources); lampAt(hSo, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("sources", hSo, t); dSo.scale.setScalar(Math.max(0.001, 1.3 * pop(t, TT.so_d, 0.6))); dSo.rotation.y = Math.sin(t * 0.7) * 0.2; qmSo.scale.setScalar(Math.max(0.001, pop(t, TT.so_q, 0.5))); qmSo.rotation.y = Math.sin(t * 1.2) * 0.4; xSo.scale.setScalar(Math.max(0.001, 0.9 * pop(t, TT.so_x, 0.5))); });

      /* 5 · logique : the phone brings the customer, the accessory makes the margin */
      const hLo = grp(PL.logique); const phLo = phoneMk(hLo, -6.4, 0, 1.0); phLo.scale.setScalar(0.001); const pLo = person(hLo, P.sky, 1.9); pLo.position.set(-1.4, 0, 0); pLo.scale.setScalar(0.001); const csLo = caseMk(hLo, 2.8, 0, 0.7); csLo.scale.setScalar(0.001); const coLo = [0, 1, 2, 3].map((i) => { const c = cyl(1.4, 1.4, 0.4, P.gold, 24, GOLD()); c.position.set(6.6, 0.2 + i * 0.5, 0); c.visible = false; hLo.add(c); return c; });
      ANCH.lo_p = () => V(-6.4, 5.8, 0); ANCH.lo_c = () => V(-1.4, 4.8, 0); ANCH.lo_m = () => V(6.6, 3.6, 0); wrapAnch(["lo_p", "lo_c", "lo_m"], PL.logique); lampAt(hLo, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("logique", hLo, t); pop0(phLo, 1.0, pop(t, TT.lo_p, 0.5)); pop0(pLo, 1.9, pop(t, TT.lo_c, 0.5)); pop0(csLo, 0.7, pop(t, TT.lo_a, 0.5)); coLo.forEach((c, i) => { const k = pop(t, TT.lo_m + i * 0.12, 0.4); c.visible = k > 0.01; c.scale.set(1, Math.max(0.001, k), 1); }); });

      /* 6 · compare : a smartphone is compared everywhere online */
      const hCm = grp(PL.compare); const phCm = phoneMk(hCm, 0, 1.5, 1.3); phCm.scale.setScalar(0.001); const mCm = [monitorMk(hCm, -6.4, -3, 0.9, 0.5), monitorMk(hCm, 6.4, -3, 0.9, -0.5), monitorMk(hCm, 0, -6.5, 0.9, 0)]; mCm.forEach((m) => m.scale.setScalar(0.001));
      ANCH.cm_p = () => V(0, 7.6, 1.5); ANCH.cm_m = () => V(6.4, 5.2, -3); wrapAnch(["cm_p", "cm_m"], PL.compare); lampAt(hCm, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("compare", hCm, t); pop0(phCm, 1.3, pop(t, TT.cm_p, 0.5)); phCm.rotation.y = Math.sin(t * 0.9) * 0.4; mCm.forEach((m, i) => pop0(m, 0.9, pop(t, TT.cm_m + i * 0.2, 0.5))); });

      /* 7 · comptoir : a small accessory is offered at the counter */
      const hCp = grp(PL.comptoir); const ctCp = rb(9, 2.2, 3.4, "#e8e2d2", 0.15, mat("#e8e2d2", { roughness: 0.6 })); ctCp.position.set(-1.0, 0, 0); hCp.add(ctCp); ctCp.scale.setScalar(0.001); const csCp = caseMk(hCp, -3.0, 0, 0.55); csCp.position.y = 2.2; csCp.scale.setScalar(0.001); const chCp = chargerMk(hCp, 0.2, 0, 0.55); chCp.position.y = 2.2; chCp.scale.setScalar(0.001); const bdCp = budsMk(hCp, 2.8, 0, 0.55); bdCp.position.y = 2.2; bdCp.scale.setScalar(0.001); const pCp = person(hCp, P.sky, 1.9); pCp.position.set(6.4, 0, 2.6); pCp.scale.setScalar(0.001);
      ANCH.cp_c = () => V(-1.0, 6.2, 0); ANCH.cp_p = () => V(6.4, 5.4, 2.6); wrapAnch(["cp_c", "cp_p"], PL.comptoir); lampAt(hCp, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("comptoir", hCp, t); ctCp.scale.setScalar(Math.max(0.001, pop(t, TT.cp_on, 0.5))); ctCp.visible = t >= TT.cp_on - 0.05; pop0(csCp, 0.55, pop(t, TT.cp_a, 0.5)); pop0(chCp, 0.55, pop(t, TT.cp_a + 0.15, 0.5)); pop0(bdCp, 0.55, pop(t, TT.cp_a + 0.3, 0.5)); pop0(pCp, 1.9, pop(t, TT.cp_p, 0.5)); });

      /* 8 · offerts : accessories are given away at the end of a negotiation */
      const hOf = grp(PL.offerts); const pOf = person(hOf, P.sky, 1.9); pOf.position.set(-4.8, 0, 0); pOf.scale.setScalar(0.001); const gfOf = giftMk(hOf, 2.4, 0, 1.0); gfOf.scale.setScalar(0.001);
      ANCH.of_p = () => V(-4.8, 4.6, 0); ANCH.of_g = () => V(2.4, 7.4, 0); wrapAnch(["of_p", "of_g"], PL.offerts); lampAt(hOf, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("offerts", hOf, t); pop0(pOf, 1.9, pop(t, TT.of_p, 0.5)); pop0(gfOf, 1.0, pop(t, TT.of_g, 0.6)); gfOf.rotation.y = Math.sin(t * 0.9) * 0.4; });

      /* 9 · suggere : a comfortable margin, but not quantified */
      const hSu = grp(PL.suggere); const bSu = barMk(hSu, -3.6, 0, 2.6, P.green); const qmSu = qmark(hSu, 3.8, 5.0, 0, P.gold); qmSu.scale.setScalar(0.001);
      ANCH.su_b = () => V(-3.6, 7.8, 0); ANCH.su_q = () => V(3.8, 9.2, 0); wrapAnch(["su_b", "su_q"], PL.suggere); lampAt(hSu, 0, 13, 4, 42, "#c8ffe6");
      upd((t) => { showHero("suggere", hSu, t); barUpd(bSu, 5.4, t, TT.su_b); qmSu.scale.setScalar(Math.max(0.001, pop(t, TT.su_q, 0.5))); qmSu.rotation.y = Math.sin(t * 1.2) * 0.4; });

      /* 10 · retenez : the phone draws the customer, the margin is around it */
      const hRt = grp(PL.retenez); const phRt = phoneMk(hRt, 0, 0, 1.4); phRt.scale.setScalar(0.001); const ringRt = grp(hRt); const itRt = [caseMk(ringRt, 0, 0, 0.6, P.red), budsMk(ringRt, 0, 0, 0.7), chargerMk(ringRt, 0, 0, 0.7), giftMk(ringRt, 0, 0, 0.55)]; itRt.forEach((m, i) => { m.userData.a = i * Math.PI / 2; m.scale.setScalar(0.001); });
      ANCH.rt_p = () => V(0, 8.2, 0); wrapAnch(["rt_p"], PL.retenez); lampAt(hRt, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("retenez", hRt, t); pop0(phRt, 1.4, pop(t, TT.rt_p, 0.5)); phRt.rotation.y = Math.sin(t * 0.9) * 0.4; itRt.forEach((m, i) => { const a = m.userData.a + t * 0.5; m.position.set(Math.cos(a) * 6.2, 0, Math.sin(a) * 4.2); pop0(m, [0.6, 0.7, 0.7, 0.55][i], pop(t, TT.rt_a + i * 0.15, 0.5)); }); });

