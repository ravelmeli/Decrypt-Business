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
      /* 9 · cta */
      /* 10 · cta */
      const hC = grp(PL.cta); pedestal(hC, 8); const bub = grp(hC, -2.8, 9.0, 0); { put(bub, rb(5.6, 3.8, 1.2, P.cream, 0.5, mat("#f4f7f6", { roughness: 0.18 })), 0, -3.8, 0); const tail = new THREE.Mesh(new THREE.ConeGeometry(1.0, 1.8, 4), mat("#f4f7f6", { roughness: 0.18 })); tail.rotation.z = Math.PI; tail.position.set(-1.4, -4.1, 0); tail.castShadow = true; bub.add(tail); }
      const dots = [0, 1, 2].map((i) => { const d = sph(0.5, P.navy, 14, mat("#1b2a44", { roughness: 0.3 })); d.position.set(-1.3 + i * 1.3, -1.9, 0.7); bub.add(d); return d; });
      const btn = grp(hC, 3.0, 3.4, 3); { put(btn, rb(4.4, 2.2, 1.2, P.red, 0.6, mat("#e8483c", { roughness: 0.18 })), 0, -1.1, 0); const tri = new THREE.Mesh(new THREE.ConeGeometry(0.8, 1.2, 3), mat("#ffffff", { roughness: 0.3 })); tri.rotation.z = -Math.PI / 2; tri.position.set(-1.4, -1.1, 0.7); btn.add(tri); put(btn, rb(2.2, 0.3, 0.2, P.white, 0.05), 0.8, -1.1, 0.7); }
      ANCH.bubble = () => V(-2.8, 10.2, 0); ANCH.button = () => V(3.0, 5.6, 3); wrapAnch(["bubble", "button"], PL.cta); lampAt(hC, 0, 12, 6, 36);
      upd((t) => { showHero("cta", hC, t); const b = pop(t, TT.bubble_on, 0.6); bub.scale.setScalar(b); bub.position.y = 9.0 + Math.sin(t * 2) * 0.2; dots.forEach((d, i) => { d.scale.setScalar(0.6 + 0.5 * Math.max(0, Math.sin(t * 5 - i * 0.9))); });
        const s = pop(t, TT.button_on, 0.6); const press = 1 - 0.12 * Math.max(0, Math.sin(clamp((t - TT.press) / 0.35) * Math.PI)); btn.scale.setScalar(s * press); btn.rotation.z = Math.sin(t * 2.4) * 0.05; });
