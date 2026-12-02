      /* =====================================================================
         WORLD : a moving-company yard, real CC0 models (Poly Haven) + custom-built pieces, PBR lighting.
         Places sit on a ring, so the last camera glide goes back to the first shot (the Short loops).
         ===================================================================== */
      const rn = rng(67);
      const HW = B.heroes, TT = B.times;
      const PL = {}; B.order.forEach((n) => { PL[n] = grp(scene, B.pos[n][0], 0, B.pos[n][1]); });
      function heroVis(name, t) { let s = 0; for (const [a, b] of HW[name] || []) { const i = eInOut(prog(t, a - 1.4, 0.8)), o = eInOut(prog(t, b + 0.5, 0.8)); s = Math.max(s, i * (1 - o)); } return s; }
      function showHero(name, obj, t) { const s = heroVis(name, t); obj.visible = s > 0.01; obj.scale.setScalar(0.5 + 0.5 * s); return s; }
      const wrapAnch = (names, place) => names.forEach((n) => { const f = ANCH[n]; ANCH[n] = () => place.localToWorld(f()); });
      const pop = (t, t0, d = 0.45) => Math.max(0.001, eOutBack(prog(t, t0, d)));

      /* textures (Poly Haven CC0): polished office tiles for the floor */
      const texL = new THREE.TextureLoader(); const loadTex = async (u, srgb) => { const t_ = await texL.loadAsync(u); t_.wrapS = t_.wrapT = THREE.RepeatWrapping; if (srgb) t_.colorSpace = THREE.SRGBColorSpace; t_.anisotropy = 4; return t_; };
      const [fR, fN] = await Promise.all([loadTex("assets/tex/smooth_concrete_floor_rough.jpg"), loadTex("assets/tex/smooth_concrete_floor_nor.jpg")]);
      [fR, fN].forEach((t_) => t_.repeat.set(70, 70));
      const floor = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), new THREE.MeshStandardMaterial({ roughnessMap: fR, normalMap: fN, normalScale: new THREE.Vector2(0.6, 0.6), color: "#4d535b", roughness: 0.4, metalness: 0.2 })); floor.rotation.x = -Math.PI / 2; floor.position.set(B.ringC[0], -0.02, B.ringC[1]); floor.receiveShadow = true; scene.add(floor);

      /* far skyline behind a glass wall, mint bokeh, a ring of soft floor lights per place */
      const backdrop = grp(scene); const sil = M("#1b2a44", { roughness: 1 }); const bok = [];
      for (let i = 0; i < 40; i++) { const a = rn() * 6.283, r = 40 + rn() * 22; const c = [P.green, P.gold, P.sky][i % 3]; const m = sph(0.28 + rn() * 0.26, c, 6, emis(c, 1.0)); m.position.set(Math.cos(a) * r, 3 + rn() * 16, -30 - Math.abs(Math.sin(a)) * r); m.castShadow = false; backdrop.add(m); bok.push(m); }
      for (let i = 0; i < 12; i++) { const w = 8 + rn() * 6, h = 10 + rn() * 18; const b = rb(w, h, 8, "#1b2a44", 0.2, sil); b.position.set(-80 + i * 14 + rn() * 4, 0, -190 - rn() * 20); backdrop.add(b); for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) { if (rn() > 0.55) continue; const wn = rb(1.2, 1.0, 0.2, P.gold, 0.05, emis(P.gold, 0.5)); wn.castShadow = false; wn.position.set(b.position.x + (c - 1) * 2.6, 2 + r * 2.8, b.position.z + 4.1); backdrop.add(wn); } }
      const rugs = B.order.map((n) => { const g = grp(PL[n]); const d = new THREE.Mesh(new THREE.CircleGeometry(15, 56), new THREE.MeshStandardMaterial({ color: "#202c44", roughness: 0.95, metalness: 0 })); d.rotation.x = -Math.PI / 2; d.position.y = 0.012; d.receiveShadow = true; g.add(d);
        const r = new THREE.Mesh(new THREE.TorusGeometry(15, 0.14, 8, 72), emis(P.green, 0.9)); r.rotation.x = Math.PI / 2; r.position.y = 0.06; g.add(r); return r; });
      upd((t) => { bok.forEach((m, i) => { m.material.emissiveIntensity = 0.6 + 0.5 * Math.sin(t * 1.6 + i); }); rugs.forEach((r) => { r.rotation.z = t * 0.15; }); backdrop.position.set(camA.x * 0.9, 0, camA.z); });

      /* ---- builders (custom, PBR) ---- */
      const mat = (hex, o = {}) => M(hex, Object.assign({ roughness: 0.6, metalness: 0.05 }, o));
      function worker(p, vest = P.orange, s = 1) { const g = grp(p); g.scale.setScalar(s);
        const uni = mat("#2a3f5f", { roughness: 0.85 }), skin = mat("#f0c9a8", { roughness: 0.7 });
        const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.3, 0.55, 6, 14), uni); torso.position.y = 1.18; torso.castShadow = true; g.add(torso);
        const vs = new THREE.Mesh(new THREE.CapsuleGeometry(0.335, 0.5, 6, 14), mat(vest, { roughness: 0.55 })); vs.position.y = 1.2; vs.scale.set(1, 1, 0.78); vs.castShadow = true; g.add(vs);
        [0.98, 1.22].forEach((y) => { const st = rb(0.7, 0.07, 0.5, "#dfe6e8", 0.02, mat("#dfe6e8", { roughness: 0.25, metalness: 0.7 })); st.position.set(0, y, 0); st.scale.set(1, 1, 0.8); g.add(st); });
        const head = sph(0.24, "#f0c9a8", 14, skin); head.position.y = 1.85; g.add(head); const cap = new THREE.Mesh(new THREE.SphereGeometry(0.26, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat("#ffffff", { roughness: 0.5 })); cap.position.y = 1.9; cap.castShadow = true; g.add(cap); put(g, rb(0.3, 0.04, 0.22, "#ffffff", 0.02), 0, 1.92, 0.22);
        const arm = (sx) => { const q = grp(g, sx * 0.4, 1.55, 0); put(q, rb(0.15, 0.55, 0.15, "#2a3f5f", 0.07, uni), 0, -0.55, 0); const gl = sph(0.1, "#f2c230", 8, mat("#f2c230", { roughness: 0.8 })); gl.position.y = -0.58; q.add(gl); return q; };
        const leg = (sx) => { const l = grp(g, sx * 0.15, 0.78, 0); put(l, rb(0.2, 0.78, 0.2, "#1f2c44", 0.08, mat("#1f2c44", { roughness: 0.9 })), 0, -0.78, 0); put(l, rb(0.22, 0.1, 0.32, "#10181b", 0.04, mat("#10181b", { roughness: 0.6 })), 0, -0.78, 0.04); return l; };
        return { g, body: vs, armL: arm(-1), armR: arm(1), legL: leg(-1), legR: leg(1) }; }
      const walk = (w, t, sp = 8) => { w.legL.rotation.x = Math.sin(t * sp) * 0.6; w.legR.rotation.x = -Math.sin(t * sp) * 0.6; w.armL.rotation.x = -Math.sin(t * sp) * 0.5; w.armR.rotation.x = Math.sin(t * sp) * 0.5; };
      const GOLD = () => mat("#e6b422", { roughness: 0.28, metalness: 0.95 });
      const coinM = (r = 0.5) => { const m = cyl(r, r, 0.14, P.gold, 24, GOLD()); return m; };
      function office(p, w, h, d, hex, s = 1) { const g = grp(p); g.scale.setScalar(s); put(g, rb(w, h, d, hex, 0.12, mat(hex, { roughness: 0.35, metalness: 0.25 })), 0, 0, 0); const cols = Math.max(2, Math.round(w / 1.5)), rows = Math.max(2, Math.round(h / 1.8)); for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) { const wn = rb(0.8, 0.9, 0.08, P.sky, 0.03, new THREE.MeshStandardMaterial({ color: "#bfe6f0", emissive: P.sky, emissiveIntensity: 0.55, roughness: 0.1, metalness: 0.2 })); wn.castShadow = false; wn.position.set((c - (cols - 1) / 2) * (w / cols), 0.8 + r * (h - 1.2) / rows, d / 2 + 0.02); g.add(wn); } return g; }
      function van(p, hex, s = 1) { const g = grp(p); g.scale.setScalar(s); put(g, rb(2.6, 1.5, 1.4, hex, 0.2, mat(hex, { roughness: 0.25, metalness: 0.4 })), 0, 0.4, 0); put(g, rb(1.0, 1.0, 1.3, "#bfe6f0", 0.15, mat("#9fd0e0", { roughness: 0.05, metalness: 0.3 })), 1.6, 0.4, 0); [[-0.8], [0.8], [1.8]].forEach(([x]) => { const w = cyl(0.38, 0.38, 1.5, P.navy, 18, mat("#101820", { roughness: 0.9 })); w.rotation.x = Math.PI / 2; w.position.set(x, 0.38, 0); g.add(w); const hub = cyl(0.2, 0.2, 1.55, P.gray, 12, mat("#c8d2d6", { roughness: 0.3, metalness: 0.9 })); hub.rotation.x = Math.PI / 2; hub.position.set(x, 0.38, 0); g.add(hub); }); return g; }
      function pieMake(p, parts, r = 4.2, ang0 = 0.3) { const g = grp(p); const sl = []; parts.reduce((ang, [f, col, o]) => { const len = f * Math.PI * 2; const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1.4, 48, 1, false, ang, len), mat(col, o || { roughness: 0.3 })); m.castShadow = true; m.receiveShadow = true; m.position.y = 0.7; g.add(m); sl.push({ m, mid: ang + len / 2 }); return ang + len; }, ang0); put(g, cyl(r + 0.3, r + 0.4, 0.3, P.cream, 48, mat("#f7f1e6", { roughness: 0.3 })), 0, -0.05, 0); return { g, sl }; }
      function clockObj(p, s = 1) { const g = grp(p); g.scale.setScalar(s); const rim = cyl(2.6, 2.6, 0.5, P.gold, 40, GOLD()); rim.rotation.x = Math.PI / 2; g.add(rim); const face = cyl(2.3, 2.3, 0.3, P.cream, 40, mat("#f6fbf9", { roughness: 0.35 })); face.rotation.x = Math.PI / 2; face.position.z = 0.3; g.add(face);
        for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; const tk = rb(0.12, i % 3 ? 0.3 : 0.5, 0.12, P.navy, 0.03); tk.position.set(Math.sin(a) * 1.9, Math.cos(a) * 1.9 - 0.2, 0.5); tk.rotation.z = -a; g.add(tk); }
        const h1 = grp(g, 0, 0, 0.55), h2 = grp(g, 0, 0, 0.62); put(h1, rb(0.18, 1.3, 0.1, P.navy, 0.04), 0, 0, 0); put(h2, rb(0.12, 1.9, 0.1, P.red, 0.03), 0, 0, 0); return { g, h1, h2 }; }
      const pedestal = (p, r = 3) => { const g = grp(p); put(g, cyl(r, r + 0.2, 0.5, P.navy, 32, mat("#1b2a44", { roughness: 0.4 })), 0, 0.25, 0); const ring = new THREE.Mesh(new THREE.TorusGeometry(r + 0.1, 0.07, 8, 48), emis(P.gold, 1.1)); ring.rotation.x = Math.PI / 2; ring.position.y = 0.52; g.add(ring); return g; };
      const cross = (p, len = 8) => { const g = grp(p); const a = rb(0.5, len, 0.5, P.red, 0.1, mat(P.red, { roughness: 0.35 })), b = rb(0.5, len, 0.5, P.red, 0.1, mat(P.red, { roughness: 0.35 })); put(g, a, 0, -len / 2, 0).rotation.z = 0.8; put(g, b, 0, -len / 2, 0).rotation.z = -0.8; return g; };
      const lampAt = (p, x, y, z, k = 14, col = "#fff4dc") => { const l = new THREE.PointLight(col, k, 26, 1.6); l.position.set(x, y, z); p.add(l); return l; };

      const coinTowerMk = (p, x, z, n = 16) => { const g = grp(p, x, 0, z); const cs = []; for (let k = 0; k < n; k++) { const c = coinM(1.2); c.position.set(0, 0.1 + k * 0.17, 0); g.add(c); cs.push(c); } return { g, cs }; };
      const coinTowerUpd = (tw, t, t0, st = 0.07) => tw.cs.forEach((c, k) => { const p0 = prog(t, t0 + k * st, 0.3); c.visible = p0 > 0; c.position.y = 0.1 + k * 0.17 + (1 - bounce(p0)) * 4; });
      const mkWave = (p, n = 21) => { const g = grp(p); const pil = []; for (let k = 0; k < n; k++) { const col = k % 2 ? "#6b7480" : "#8e99a6"; const b = rb(0.7, 1, 2.2, col, 0.12, mat(col, { roughness: 0.3, metalness: 0.15 })); b.position.set(-10 + k * (20 / (n - 1)), 0, 0); g.add(b); pil.push(b); } const H = (x, t) => 2.6 + 2.0 * Math.sin(x * 0.5 - t * 1.6); return { g, pil, H }; };
      const waveUpd = (wv, t, t0) => wv.pil.forEach((b) => { const k = pop(t, t0, 0.6); const h = Math.max(0.05, wv.H(b.position.x, t)) * k; b.scale.y = h; b.visible = k > 0.01; });
      const arrowDown = (p, x, y, z) => { const a = grp(p, x, y, z); put(a, rb(0.9, 2.8, 0.9, P.red, 0.18, mat(P.red, { roughness: 0.35 })), 0, 0.9, 0); const hd = new THREE.Mesh(new THREE.ConeGeometry(1.5, 1.8, 4), mat(P.red, { roughness: 0.35 })); hd.rotation.x = Math.PI; hd.rotation.y = Math.PI / 4; hd.position.y = 0.5; hd.castShadow = true; a.add(hd); return a; };
      const flow = (p, n = 4, r = 0.32) => { const a = []; for (let k = 0; k < n; k++) { const c = coinM(r); c.visible = false; p.add(c); a.push(c); } return a; };
      const flowUpd = (a, t, t0, t1, f, to, sp = 0.5) => a.forEach((c, k) => { const u = (((t - t0) * sp + k / a.length) % 1 + 1) % 1; c.visible = t >= t0 && t < t1; c.position.set(f[0] + (to[0] - f[0]) * u, f[1] + (to[1] - f[1]) * u + Math.sin(u * Math.PI) * 1.6, f[2] + (to[2] - f[2]) * u); c.rotation.x = t * 5; });
      function person(p, col = P.sky, s = 1) { const g = grp(p); g.scale.setScalar(s); const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.5, 6, 12), mat(col, { roughness: 0.6 })); b.position.y = 0.75; b.castShadow = true; g.add(b); const h = sph(0.24, "#f0c9a8", 12, mat("#f0c9a8", { roughness: 0.7 })); h.position.y = 1.5; g.add(h); return g; }
      const flame = (p, x, y, z, s = 1) => { const g = grp(p, x, y, z); g.scale.setScalar(s); const c1 = new THREE.Mesh(new THREE.ConeGeometry(1.1, 2.6, 12), emis(P.orange, 1.4)); c1.position.y = 1.3; g.add(c1); const c2 = new THREE.Mesh(new THREE.ConeGeometry(0.6, 1.6, 12), emis(P.gold, 1.6)); c2.position.y = 0.8; g.add(c2); return g; };
      const barMk = (p, x, z, w, col, o) => { const b = rb(w, 1, w, col, 0.12, mat(col, o || { roughness: 0.3 })); b.position.set(x, 0, z); p.add(b); return b; };
      const barUpd = (b, h, t, t0) => { const k = pop(t, t0, 0.6); b.scale.y = Math.max(0.001, h * k); b.visible = k > 0.01; };
      const crossX = (p, len = 6) => { const g = grp(p); [0.785, -0.785].forEach((a) => { const q = grp(g); q.rotation.z = a; put(q, rb(0.5, len, 0.5, P.red, 0.1, mat(P.red, { roughness: 0.35 })), 0, -len / 2, 0); }); return g; };
      function docMk(p, x, z, col = "#f7f1e6", o) { const g = grp(p, x, 0, z); const m = mat(col, o || { roughness: 0.5 }); put(g, rb(3.4, 4.4, 0.25, col, 0.1, m), 0, 0, 0); [1.0, 1.8, 2.6, 3.4].forEach((ly) => put(g, rb(2.6, 0.12, 0.05, "#9fb3c8", 0.01), 0, ly, 0.15)); return g; }
      function gavel(p, x, z) { const g = grp(p, x, 0, z); put(g, rb(0.45, 3.6, 0.45, "#7b4a22", 0.1, mat("#7b4a22", { roughness: 0.5 })), 0, 0, 0); put(g, rb(2.6, 1.2, 1.2, "#7b4a22", 0.15, mat("#7b4a22", { roughness: 0.4 })), 0, 3.6, 0); put(g, rb(2.7, 0.3, 1.3, P.gold, 0.05, GOLD()), 0, 3.6, 0); put(g, rb(2.7, 0.3, 1.3, P.gold, 0.05, GOLD()), 0, 4.5, 0); return g; }
      function castle(p, x, z, s = 1, ruin = false) { const g = grp(p, x, 0, z); g.scale.setScalar(s); const stone = ruin ? "#9c9484" : "#d6c8ac"; const sm = mat(stone, { roughness: 0.85 });
        put(g, rb(7, 5.2, 5, stone, 0.12, sm), 0, 0, 0); put(g, rb(1.6, 2.4, 0.3, "#4a3322", 0.05, mat("#4a3322", { roughness: 0.7 })), 0, 0, 2.55);
        [[-3.8, -2.2], [3.8, -2.2], [-3.8, 2.2], [3.8, 2.2]].forEach(([tx, tz], i) => { const hh = ruin && i % 2 ? 4.0 : 7.4; const t = cyl(1.3, 1.4, hh, stone, 16, sm); t.position.set(tx, hh / 2, tz); t.castShadow = true; g.add(t);
          if (!ruin) { const c = new THREE.Mesh(new THREE.ConeGeometry(1.7, 2.4, 16), mat("#9b3b34", { roughness: 0.5 })); c.position.set(tx, hh + 1.2, tz); c.castShadow = true; g.add(c); } });
        if (!ruin) { const r = new THREE.Mesh(new THREE.ConeGeometry(4.6, 2.4, 4), mat("#9b3b34", { roughness: 0.5 })); r.rotation.y = Math.PI / 4; r.position.y = 6.4; r.castShadow = true; g.add(r); }
        else { [[-3.8, 4.4, -2.2], [0.5, 5.4, 0], [3.6, 7.8, 2.2], [-1.5, 5.4, 1.5]].forEach(([vx, vy, vz]) => { const v = sph(0.9, "#4f8a3a", 8, mat("#4f8a3a", { roughness: 0.9 })); v.position.set(vx, vy, vz); g.add(v); }); }
        return g; }
      function turret(p, x, z) { const g = grp(p, x, 0, z); const st = mat("#d6c8ac", { roughness: 0.85 }); const b = cyl(1.7, 1.8, 7.0, "#d6c8ac", 18, st); b.position.y = 3.5; b.castShadow = true; g.add(b); const roof = new THREE.Mesh(new THREE.ConeGeometry(2.3, 3.0, 18), mat("#9b3b34", { roughness: 0.5 })); roof.position.y = 8.5; roof.castShadow = true; g.add(roof); put(g, rb(1.0, 1.8, 0.3, "#4a3322", 0.05), 0, 0, 1.75); return { g, roof }; }
      function bridge(p, x, z, s = 1) { const g = grp(p, x, 0, z); g.scale.setScalar(s); const st = mat("#cdbfa6", { roughness: 0.85 }); put(g, rb(10, 0.7, 3.2, "#cdbfa6", 0.1, st), 0, 2.4, 0); [-3.8, 3.8].forEach((px) => put(g, rb(1.6, 2.4, 3.2, "#cdbfa6", 0.1, st), px, 0, 0)); for (let i = 0; i < 6; i++) { put(g, rb(0.4, 0.9, 0.4, "#cdbfa6", 0.05, st), -4.5 + i * 1.8, 3.1, 1.4); put(g, rb(0.4, 0.9, 0.4, "#cdbfa6", 0.05, st), -4.5 + i * 1.8, 3.1, -1.4); } return g; }

      /* 1 · annonce : a castle for one euro */
      const hAn = grp(PL.annonce); const cAn = castle(hAn, -1.2, 0, 1.0); const sgAn = grp(hAn, 6.4, 0, 3.6); put(sgAn, rb(0.35, 3.8, 0.35, "#7b4a22", 0.05, mat("#7b4a22")), 0, 0, 0); put(sgAn, rb(3.2, 1.7, 0.3, P.red, 0.2, mat(P.red, { roughness: 0.35 })), 0, 2.6, 0.2);
      ANCH.an_c = () => V(-1.2, 10.6, 0); ANCH.an_s = () => V(6.4, 5.0, 3.6); wrapAnch(["an_c", "an_s"], PL.annonce); lampAt(hAn, 0, 13, 4, 42, "#bfe8ff");
      upd((t) => { showHero("annonce", hAn, t); cAn.scale.setScalar(Math.max(0.001, pop(t, TT.an_on, 0.7))); sgAn.scale.setScalar(Math.max(0.001, pop(t, TT.sg_on, 0.5))); });

      /* 2 · encheres : 1 euro starting bid against 4.95 M euros asking price */
      const hEn = grp(PL.encheres); const bEa = barMk(hEn, -4.4, 0, 2.6, P.green), bEb = barMk(hEn, 4.4, 0, 2.6, P.red); const gvE = gavel(hEn, 0, -3.6); gvE.scale.setScalar(0.8);
      ANCH.en_a = () => V(-4.4, 2.0, 0); ANCH.en_b = () => V(4.4, 8.0, 0); wrapAnch(["en_a", "en_b"], PL.encheres); lampAt(hEn, 0, 13, 4, 42, "#bfe8ff");
      upd((t) => { showHero("encheres", hEn, t); barUpd(bEa, 0.35, t, TT.en_lo); barUpd(bEb, 7.0, t, TT.en_hi); gvE.visible = t >= TT.en_g; gvE.rotation.z = -0.5 * Math.max(0, Math.sin(clamp((t - TT.en_lo) / 0.5) * Math.PI)); });

      /* 3 · depart : the starting bid is not the final price, and the result is unknown */
      const hDp = grp(PL.depart); const pdD = pedestal(hDp, 3.2); pdD.position.set(-3.6, 0, 0); const cnD = coinM(1.5); cnD.rotation.x = Math.PI / 2; cnD.position.set(-3.6, 1.8, 0); hDp.add(cnD); const dgD = docMk(hDp, 4.2, 0, "#c9d6e3", { roughness: 0.5, transparent: true, opacity: 0.32 });
      ANCH.dp_c = () => V(-3.6, 4.2, 0); ANCH.dp_d = () => V(4.2, 5.6, 0); wrapAnch(["dp_c", "dp_d"], PL.depart); lampAt(hDp, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("depart", hDp, t); const k = pop(t, TT.dp_on, 0.6); cnD.scale.setScalar(Math.max(0.001, k)); cnD.visible = k > 0.01; cnD.rotation.z = t * 1.2; dgD.scale.setScalar(Math.max(0.001, pop(t, TT.dp_doc, 0.5))); });

      /* 4 · facture : a small coin for the purchase, a tall tower of coins for the bill */
      const hFa = grp(PL.facture); const cnF = coinM(1.3); cnF.position.set(-4.4, 0.1, 0); hFa.add(cnF); const twF = coinTowerMk(hFa, 3.4, 0, 26);
      ANCH.fa_a = () => V(-4.4, 1.6, 0); ANCH.fa_b = () => V(3.4, 5.8, 0); wrapAnch(["fa_a", "fa_b"], PL.facture); lampAt(hFa, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("facture", hFa, t); const k = pop(t, TT.fa_c, 0.5); cnF.scale.setScalar(Math.max(0.001, k)); cnF.visible = k > 0.01; coinTowerUpd(twF, t, TT.fa_t, 0.06); });

      /* 5 · entretien : 20 000 to 150 000 euros a year */
      const hEt = grp(PL.entretien); const bEt1 = barMk(hEt, -3.8, 0, 2.6, P.green), bEt2 = barMk(hEt, 3.8, 0, 2.6, P.red); const cEt = castle(hEt, 0, -5.5, 0.55);
      ANCH.et_a = () => V(-3.8, 2.4, 0); ANCH.et_b = () => V(3.8, 8.0, 0); wrapAnch(["et_a", "et_b"], PL.entretien); lampAt(hEt, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("entretien", hEt, t); barUpd(bEt1, 0.9, t, TT.et_lo); barUpd(bEt2, 6.8, t, TT.et_hi); });

      /* 6 · belgique : heating about 4 000, a turret roof 40 000 */
      const hBe = grp(PL.belgique); const tuB = turret(hBe, -5.0, 0); const bBe1 = barMk(hBe, 0.2, 0, 2.4, P.orange), bBe2 = barMk(hBe, 4.4, 0, 2.4, P.red); const fmB = flame(hBe, -2.4, 0, 1.6, 0.6);
      ANCH.be_a = () => V(0.2, 2.2, 0); ANCH.be_b = () => V(4.4, 8.2, 0); wrapAnch(["be_a", "be_b"], PL.belgique); lampAt(hBe, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("belgique", hBe, t); barUpd(bBe1, 0.9, t, TT.be_h); barUpd(bBe2, 7.4, t, TT.be_t); const s = pop(t, TT.be_h, 0.5); fmB.scale.setScalar(0.6 * s); fmB.visible = s > 0.01; fmB.rotation.y = t * 1.5; });

      /* 7 · villedieu : a ruin bought for 100 euros, ten years of works */
      const hVi = grp(PL.villedieu); const ruV = castle(hVi, -3.4, 0, 0.9, true); const ckV = clockObj(hVi, 0.9); ckV.g.position.set(5.0, 3.4, 0); const cnV = coinM(1.0); cnV.position.set(1.4, 0.1, 3.6); hVi.add(cnV);
      ANCH.vi_a = () => V(1.4, 1.6, 3.6); ANCH.vi_b = () => V(5.0, 6.4, 0); wrapAnch(["vi_a", "vi_b"], PL.villedieu); lampAt(hVi, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("villedieu", hVi, t); ruV.scale.setScalar(Math.max(0.001, 0.9 * pop(t, TT.vi_r, 0.7))); const k = pop(t, TT.vi_c, 0.5); cnV.scale.setScalar(Math.max(0.001, k)); cnV.visible = k > 0.01; ckV.g.scale.setScalar(Math.max(0.001, 0.9 * pop(t, TT.vi_k, 0.5))); ckV.h1.rotation.z = -t * 0.8; ckV.h2.rotation.z = -t * 2.4; });

      /* 8 · pont : restoring a bridge, public aid up to 75 % */
      const hPo = grp(PL.pont); const brP = bridge(hPo, -3.4, 0, 0.8); const pyP = pieMake(hPo, [[0.75, P.green, { roughness: 0.25 }], [0.25, P.red, { roughness: 0.4 }]], 2.8, 0.4); pyP.g.position.set(5.6, 0, 0);
      ANCH.po_a = () => V(-3.4, 5.2, 0); ANCH.po_b = () => V(5.6, 3.6, 0); wrapAnch(["po_a", "po_b"], PL.pont); lampAt(hPo, 0, 13, 4, 42, "#c8ffe6");
      upd((t) => { showHero("pont", hPo, t); brP.scale.setScalar(Math.max(0.001, 0.8 * pop(t, TT.po_br, 0.6))); pyP.g.visible = t >= TT.po_pie - 0.05; pyP.g.scale.setScalar(Math.max(0.001, pop(t, TT.po_pie, 0.7))); });

      /* 9 · charge : coins flow out of the castle */
      const hCh = grp(PL.charge); const cCh = castle(hCh, -3.0, 0, 0.7); const arCh = arrowDown(hCh, 5.2, 4.4, 0); const fwCh = flow(hCh, 5, 0.32);
      ANCH.ch_a = () => V(5.2, 8.0, 0); wrapAnch(["ch_a"], PL.charge); lampAt(hCh, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("charge", hCh, t); cCh.scale.setScalar(Math.max(0.001, 0.7 * pop(t, TT.ch_on, 0.6))); arCh.scale.setScalar(Math.max(0.001, pop(t, TT.ch_on + 0.5, 0.5))); flowUpd(fwCh, t, TT.ch_on + 0.3, 1e9, [-0.6, 3.0, 0], [6.6, 1.0, 0], 0.45); });

      /* 10 · retenez : one ticket against the yearly bill */
      const hRe = grp(PL.retenez); const tkR = grp(hRe, -5.4, 0, 0); put(tkR, rb(3.2, 1.7, 0.4, P.gold, 0.25, GOLD()), 0, 0.1, 0); const tw1 = coinTowerMk(hRe, -1.2, 0, 14), tw2 = coinTowerMk(hRe, 2.2, 0, 14), tw3 = coinTowerMk(hRe, 5.6, 0, 14);
      ANCH.rt_a = () => V(-5.4, 3.0, 0); ANCH.rt_b = () => V(2.2, 4.4, 0); wrapAnch(["rt_a", "rt_b"], PL.retenez); lampAt(hRe, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("retenez", hRe, t); tkR.scale.setScalar(Math.max(0.001, pop(t, TT.rt_k, 0.5))); coinTowerUpd(tw1, t, TT.rt_y, 0.05); coinTowerUpd(tw2, t, TT.rt_y + 0.5, 0.05); coinTowerUpd(tw3, t, TT.rt_y + 1.0, 0.05); });

      /* 9 · cta */
      /* 10 · cta */
      const hC = grp(PL.cta); pedestal(hC, 8); const bub = grp(hC, -2.8, 9.0, 0); { put(bub, rb(5.6, 3.8, 1.2, P.cream, 0.5, mat("#f4f7f6", { roughness: 0.18 })), 0, -3.8, 0); const tail = new THREE.Mesh(new THREE.ConeGeometry(1.0, 1.8, 4), mat("#f4f7f6", { roughness: 0.18 })); tail.rotation.z = Math.PI; tail.position.set(-1.4, -4.1, 0); tail.castShadow = true; bub.add(tail); }
      const dots = [0, 1, 2].map((i) => { const d = sph(0.5, P.navy, 14, mat("#1b2a44", { roughness: 0.3 })); d.position.set(-1.3 + i * 1.3, -1.9, 0.7); bub.add(d); return d; });
      const btn = grp(hC, 3.0, 3.4, 3); { put(btn, rb(4.4, 2.2, 1.2, P.red, 0.6, mat("#e8483c", { roughness: 0.18 })), 0, -1.1, 0); const tri = new THREE.Mesh(new THREE.ConeGeometry(0.8, 1.2, 3), mat("#ffffff", { roughness: 0.3 })); tri.rotation.z = -Math.PI / 2; tri.position.set(-1.4, -1.1, 0.7); btn.add(tri); put(btn, rb(2.2, 0.3, 0.2, P.white, 0.05), 0.8, -1.1, 0.7); }
      ANCH.bubble = () => V(-2.8, 10.2, 0); ANCH.button = () => V(3.0, 5.6, 3); wrapAnch(["bubble", "button"], PL.cta); lampAt(hC, 0, 12, 6, 36);
      upd((t) => { showHero("cta", hC, t); const b = pop(t, TT.bubble_on, 0.6); bub.scale.setScalar(b); bub.position.y = 9.0 + Math.sin(t * 2) * 0.2; dots.forEach((d, i) => { d.scale.setScalar(0.6 + 0.5 * Math.max(0, Math.sin(t * 5 - i * 0.9))); });
        const s = pop(t, TT.button_on, 0.6); const press = 1 - 0.12 * Math.max(0, Math.sin(clamp((t - TT.press) / 0.35) * Math.PI)); btn.scale.setScalar(s * press); btn.rotation.z = Math.sin(t * 2.4) * 0.05; });
