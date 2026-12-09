      /* =====================================================================
         WORLD (long format, schools): a polished floor, real CC0 models (Poly Haven) + custom-built pieces, PBR lighting.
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
      const floor = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), new THREE.MeshStandardMaterial({ roughnessMap: fR, normalMap: fN, normalScale: new THREE.Vector2(0.6, 0.6), color: "#1b4a54", roughness: 0.75, metalness: 0.05 })); floor.rotation.x = -Math.PI / 2; floor.position.set(B.ringC[0], -0.02, B.ringC[1]); floor.receiveShadow = true; scene.add(floor);

      /* far skyline behind a glass wall, mint bokeh, a ring of soft floor lights per place */
      const backdrop = grp(scene); const sil = M("#0f3a40", { roughness: 1 }); const bok = [];
      for (let i = 0; i < 40; i++) { const a = rn() * 6.283, r = 40 + rn() * 22; const c = [P.green, P.gold, P.sky][i % 3]; const m = sph(0.28 + rn() * 0.26, c, 6, emis(c, 1.0)); m.position.set(Math.cos(a) * r, 3 + rn() * 16, -30 - Math.abs(Math.sin(a)) * r); m.castShadow = false; backdrop.add(m); bok.push(m); }
      for (let i = 0; i < 12; i++) { const w = 8 + rn() * 6, h = 10 + rn() * 18; const b = rb(w, h, 8, "#0f3a40", 0.2, sil); b.position.set(-80 + i * 14 + rn() * 4, 0, -190 - rn() * 20); backdrop.add(b); for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) { if (rn() > 0.55) continue; const wn = rb(1.2, 1.0, 0.2, P.gold, 0.05, emis(P.gold, 0.5)); wn.castShadow = false; wn.position.set(b.position.x + (c - 1) * 2.6, 2 + r * 2.8, b.position.z + 4.1); backdrop.add(wn); } }
      const rugs = B.order.map((n) => { const g = grp(PL[n]); const d = new THREE.Mesh(new THREE.CircleGeometry(15, 56), new THREE.MeshStandardMaterial({ color: "#0f3d45", roughness: 0.95, metalness: 0 })); d.rotation.x = -Math.PI / 2; d.position.y = 0.012; d.receiveShadow = true; g.add(d);
        const r = new THREE.Mesh(new THREE.TorusGeometry(15, 0.14, 8, 72), emis(P.green, 0.9)); r.rotation.x = Math.PI / 2; r.position.y = 0.06; g.add(r); return r; });
      upd((t) => { bok.forEach((m, i) => { m.material.emissiveIntensity = 0.6 + 0.5 * Math.sin(t * 1.6 + i); }); rugs.forEach((r) => { r.rotation.z = t * 0.15; }); backdrop.position.set(camA.x * 0.9, 0, camA.z); });

      /* ---- builders (custom, PBR) ---- */
      const mat = (hex, o = {}) => M(hex, Object.assign({ roughness: 0.6, metalness: 0.05 }, o));
      function worker(p, vest = P.gold, s = 1, civ = null) { const g = grp(p); g.scale.setScalar(s);
        const uni = mat(civ ? civ.pants : "#1d3a46", { roughness: 0.85 }), skin = mat("#f0c9a8", { roughness: 0.7 });
        const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.3, 0.55, 6, 14), uni); torso.position.y = 1.18; torso.castShadow = true; g.add(torso);
        const vs = new THREE.Mesh(new THREE.CapsuleGeometry(0.335, 0.5, 6, 14), mat(vest, { roughness: 0.55 })); vs.position.y = 1.2; vs.scale.set(1, 1, 0.78); vs.castShadow = true; g.add(vs);
        (civ ? [] : [0.98, 1.22]).forEach((y) => { const st = rb(0.7, 0.07, 0.5, "#dfe6e8", 0.02, mat("#dfe6e8", { roughness: 0.25, metalness: 0.7 })); st.position.set(0, y, 0); st.scale.set(1, 1, 0.8); g.add(st); });
        const head = sph(0.24, "#f0c9a8", 14, skin); head.position.y = 1.85; g.add(head); const cap = new THREE.Mesh(new THREE.SphereGeometry(0.26, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat(civ ? civ.hair : "#ffffff", { roughness: 0.5 })); cap.position.y = 1.9; cap.castShadow = true; g.add(cap); if (!civ) put(g, rb(0.3, 0.04, 0.22, "#ffffff", 0.02), 0, 1.92, 0.22);
        const arm = (sx) => { const q = grp(g, sx * 0.4, 1.55, 0); put(q, rb(0.15, 0.55, 0.15, "#1d3a46", 0.07, civ ? mat(vest, { roughness: 0.7 }) : uni), 0, -0.55, 0); const gl = sph(0.1, "#f2c230", 8, mat(civ ? "#f0c9a8" : "#f2c230", { roughness: 0.8 })); gl.position.y = -0.58; q.add(gl); return q; };
        const leg = (sx) => { const l = grp(g, sx * 0.15, 0.78, 0); put(l, rb(0.2, 0.78, 0.2, civ ? civ.pants : "#16303a", 0.08, mat(civ ? civ.pants : "#16303a", { roughness: 0.9 })), 0, -0.78, 0); put(l, rb(0.22, 0.1, 0.32, "#10181b", 0.04, mat("#10181b", { roughness: 0.6 })), 0, -0.78, 0.04); return l; };
        return { g, body: vs, armL: arm(-1), armR: arm(1), legL: leg(-1), legR: leg(1) }; }
      const walk = (w, t, sp = 8) => { w.legL.rotation.x = Math.sin(t * sp) * 0.6; w.legR.rotation.x = -Math.sin(t * sp) * 0.6; w.armL.rotation.x = -Math.sin(t * sp) * 0.5; w.armR.rotation.x = Math.sin(t * sp) * 0.5; };
      const GOLD = () => mat("#e6b422", { roughness: 0.28, metalness: 0.95 });
      const coinM = (r = 0.5) => { const m = cyl(r, r, 0.14, P.gold, 24, GOLD()); return m; };
      function office(p, w, h, d, hex, s = 1) { const g = grp(p); g.scale.setScalar(s); put(g, rb(w, h, d, hex, 0.12, mat(hex, { roughness: 0.35, metalness: 0.25 })), 0, 0, 0); const cols = Math.max(2, Math.round(w / 1.5)), rows = Math.max(2, Math.round(h / 1.8)); for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) { const wn = rb(0.8, 0.9, 0.08, P.sky, 0.03, new THREE.MeshStandardMaterial({ color: "#bfe6f0", emissive: P.sky, emissiveIntensity: 0.55, roughness: 0.1, metalness: 0.2 })); wn.castShadow = false; wn.position.set((c - (cols - 1) / 2) * (w / cols), 0.8 + r * (h - 1.2) / rows, d / 2 + 0.02); g.add(wn); } return g; }
      function van(p, hex, s = 1) { const g = grp(p); g.scale.setScalar(s); put(g, rb(2.6, 1.5, 1.4, hex, 0.2, mat(hex, { roughness: 0.25, metalness: 0.4 })), 0, 0.4, 0); put(g, rb(1.0, 1.0, 1.3, "#bfe6f0", 0.15, mat("#9fd0e0", { roughness: 0.05, metalness: 0.3 })), 1.6, 0.4, 0); [[-0.8], [0.8], [1.8]].forEach(([x]) => { const w = cyl(0.38, 0.38, 1.5, P.navy, 18, mat("#101820", { roughness: 0.9 })); w.rotation.x = Math.PI / 2; w.position.set(x, 0.38, 0); g.add(w); const hub = cyl(0.2, 0.2, 1.55, P.gray, 12, mat("#c8d2d6", { roughness: 0.3, metalness: 0.9 })); hub.rotation.x = Math.PI / 2; hub.position.set(x, 0.38, 0); g.add(hub); }); return g; }
      function pieMake(p, parts, r = 4.2, ang0 = 0.3) { const g = grp(p); const sl = []; parts.reduce((ang, [f, col, o]) => { const len = f * Math.PI * 2; const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1.4, 48, 1, false, ang, len), mat(col, o || { roughness: 0.3 })); m.castShadow = true; m.receiveShadow = true; m.position.y = 0.7; g.add(m); sl.push({ m, mid: ang + len / 2 }); return ang + len; }, ang0); put(g, cyl(r + 0.3, r + 0.4, 0.3, P.cream, 48, mat("#f2fbf7", { roughness: 0.3 })), 0, -0.05, 0); return { g, sl }; }
      function clockObj(p, s = 1) { const g = grp(p); g.scale.setScalar(s); const rim = cyl(2.6, 2.6, 0.5, P.gold, 40, GOLD()); rim.rotation.x = Math.PI / 2; g.add(rim); const face = cyl(2.3, 2.3, 0.3, P.cream, 40, mat("#f6fbf9", { roughness: 0.35 })); face.rotation.x = Math.PI / 2; face.position.z = 0.3; g.add(face);
        for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; const tk = rb(0.12, i % 3 ? 0.3 : 0.5, 0.12, P.navy, 0.03); tk.position.set(Math.sin(a) * 1.9, Math.cos(a) * 1.9 - 0.2, 0.5); tk.rotation.z = -a; g.add(tk); }
        const h1 = grp(g, 0, 0, 0.55), h2 = grp(g, 0, 0, 0.62); put(h1, rb(0.18, 1.3, 0.1, P.navy, 0.04), 0, 0, 0); put(h2, rb(0.12, 1.9, 0.1, P.red, 0.03), 0, 0, 0); return { g, h1, h2 }; }
      const pedestal = (p, r = 3) => { const g = grp(p); put(g, cyl(r, r + 0.2, 0.5, P.navy, 32, mat("#0f3a3f", { roughness: 0.4 })), 0, 0.25, 0); const ring = new THREE.Mesh(new THREE.TorusGeometry(r + 0.1, 0.07, 8, 48), emis(P.gold, 1.1)); ring.rotation.x = Math.PI / 2; ring.position.y = 0.52; g.add(ring); return g; };
      const cross = (p, len = 8) => { const g = grp(p); const a = rb(0.5, len, 0.5, P.red, 0.1, mat(P.red, { roughness: 0.35 })), b = rb(0.5, len, 0.5, P.red, 0.1, mat(P.red, { roughness: 0.35 })); put(g, a, 0, -len / 2, 0).rotation.z = 0.8; put(g, b, 0, -len / 2, 0).rotation.z = -0.8; return g; };
      const lampAt = (p, x, y, z, k = 14, col = "#fff4dc") => { const l = new THREE.PointLight(col, k, 26, 1.6); l.position.set(x, y, z); p.add(l); return l; };

      /* ---------- school-specific builders ---------- */
      const flagTri = (p, x, y, z) => { const g = grp(p, x, y, z); put(g, cyl(0.06, 0.06, 3.2, P.gray, 8, mat("#c8d2d6", { roughness: 0.3, metalness: 0.8 })), 0, 1.6, 0); [["#2a4fb8", -0.34], ["#f5f5f5", 0], ["#d8403a", 0.34]].forEach(([c, dx]) => put(g, rb(0.34, 0.9, 0.06, c, 0.02, mat(c, { roughness: 0.6 })), 0.34 + dx + 0.17, 2.55, 0)); return g; };
      function school(p, o = {}) { const w = o.w || 12, h = o.h || 5, d = o.d || 6, col = o.col || "#f3ead2", roof = o.roof || "#c8553d"; const g = grp(p); g.scale.setScalar(o.s || 1);
        put(g, rb(w, h, d, col, 0.14, mat(col, { roughness: 0.75 })), 0, 0, 0);
        const sh = new THREE.Shape(); sh.moveTo(-w / 2 - 0.7, 0); sh.lineTo(w / 2 + 0.7, 0); sh.lineTo(0, 2.4); sh.closePath(); const gg = new THREE.ExtrudeGeometry(sh, { depth: d + 1.4, bevelEnabled: false }); gg.translate(0, 0, -(d + 1.4) / 2);
        const rf = new THREE.Mesh(gg, mat(roof, { roughness: 0.55 })); rf.position.y = h; rf.castShadow = true; rf.receiveShadow = true; g.add(rf);
        const cols = Math.max(2, Math.round(w / 2.6)); for (let r = 0; r < 2; r++) for (let c = 0; c < cols; c++) { if (r === 0 && c === Math.floor(cols / 2)) continue; const wn = rb(1.1, 1.3, 0.12, P.sky, 0.04, new THREE.MeshStandardMaterial({ color: "#bfe6f0", emissive: "#7fd0e0", emissiveIntensity: 0.45, roughness: 0.1, metalness: 0.2 })); wn.castShadow = false; wn.position.set((c - (cols - 1) / 2) * (w / cols), 0.9 + r * 2.2, d / 2 + 0.04); g.add(wn); }
        put(g, rb(1.6, 2.4, 0.2, "#7a4b2a", 0.05, mat("#7a4b2a", { roughness: 0.7 })), 0, 0, d / 2 + 0.06);
        const ck = prop("wall_clock", 1.2, g); ck.position.set(0, h + 0.6, d / 2 + 0.3); ck.rotation.x = 0;
        put(g, cyl(0.07, 0.07, 3.6, P.gray, 8, mat("#c8d2d6", { roughness: 0.3, metalness: 0.8 })), w / 2 - 0.6, h + 2.4, 0); put(g, rb(1.1, 0.7, 0.05, o.flag || P.gold, 0.02, mat(o.flag || P.gold, { roughness: 0.6 })), w / 2 - 0.05, h + 5.6, 0);
        return g; }
      function govt(p, s = 1) { const g = grp(p); g.scale.setScalar(s); const st = mat("#e8e4d6", { roughness: 0.7 });
        put(g, rb(9, 0.5, 5, "#e8e4d6", 0.06, st), 0, 0, 0); put(g, rb(8, 0.4, 4.4, "#e8e4d6", 0.06, st), 0, 0.5, 0);
        for (let i = 0; i < 6; i++) { const c = cyl(0.36, 0.4, 3.4, "#f4f0e4", 16, mat("#f4f0e4", { roughness: 0.55 })); c.position.set(-3.4 + i * 1.36, 2.6, 1.2); g.add(c); }
        put(g, rb(8.4, 0.5, 4.6, "#e8e4d6", 0.08, st), 0, 4.3, 0);
        const sh = new THREE.Shape(); sh.moveTo(-4.4, 0); sh.lineTo(4.4, 0); sh.lineTo(0, 1.6); sh.closePath(); const gg = new THREE.ExtrudeGeometry(sh, { depth: 4.6, bevelEnabled: false }); gg.translate(0, 0, -2.3); const pd = new THREE.Mesh(gg, mat("#d9d2bd", { roughness: 0.6 })); pd.position.y = 4.8; pd.castShadow = true; g.add(pd);
        put(g, rb(7.4, 3.4, 3.2, "#efe9d8", 0.05, st), 0, 0.9, -0.2); flagTri(g, 4.2, 4.6, 0); return g; }
      function coinStack(p, n, r = 1.0, col = null) { const g = grp(p); const cs = []; for (let k = 0; k < n; k++) { const c = cyl(r, r, 0.15, P.gold, 24, col ? mat(col, { roughness: 0.3, metalness: 0.9 }) : GOLD()); c.position.y = 0.08 + k * 0.17; g.add(c); cs.push(c); } return { g, cs }; }
      function bundle(p, x, y, z) { const g = grp(p, x, y, z); put(g, rb(0.95, 0.32, 0.5, "#3fae6a", 0.04, mat("#3fae6a", { roughness: 0.6 })), 0, 0, 0); put(g, rb(0.2, 0.34, 0.52, "#f2fbf7", 0.02, mat("#f2fbf7", { roughness: 0.5 })), 0, 0, 0); return g; }
      const SK = ["#f0c9a8", "#c98f64", "#8a5a3c"]; const PANT = ["#2a3b52", "#4a3b30", "#2f4a3c", "#3a3a4a"]; const HAIR = ["#2a1c14", "#6a4a2a", "#b0813a", "#111111"]; const SHIRT = ["#e8483c", "#4db8ff", "#43e0a6", "#ffd84a", "#ff9fc2", "#8f86ff", "#f4f7f6", "#ff9a4a"];
      const civ = (i) => ({ hair: HAIR[i % 4], pants: PANT[(i + 1) % 4] });
      const kid = (p, i = 0, s = 0.5) => worker(p, SHIRT[i % SHIRT.length], s * 1.35, civ(i));
      const adult = (p, shirt, i = 0, s = 0.95) => worker(p, shirt, s, civ(i));
      /* a pipe with glowing orbs travelling from a to b */
      function flow(p, a, b, col = P.gold, n = 5) { const g = grp(p); const va = V(...a), vb = V(...b); const len = va.distanceTo(vb); const tube = cyl(0.1, 0.1, len, col, 8, mat("#9fb8bc", { roughness: 0.3, metalness: 0.5 })); tube.position.copy(va).add(vb).multiplyScalar(0.5); tube.quaternion.setFromUnitVectors(V(0, 1, 0), vb.clone().sub(va).normalize()); tube.castShadow = false; g.add(tube);
        const orbs = []; for (let i = 0; i < n; i++) { const o = sph(0.32, col, 10, emis(col, 1.3)); o.castShadow = false; g.add(o); orbs.push(o); } return { g, orbs, va, vb, tube, upd(t, t0, sp = 0.35) { const a_ = prog(t, t0, 0.5); tube.visible = a_ > 0; tube.scale.set(1, a_ || 0.001, 1); orbs.forEach((o, i) => { o.visible = a_ > 0.9; const f = ((t - t0) * sp + i / n) % 1; o.position.lerpVectors(va, vb, f < 0 ? 0 : f); }); } }; }
      function classroom(p, rows, cols, x0, z0, pitch = 1.5) { const out = []; const g = grp(p, x0, 0, z0); for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const x = (c - (cols - 1) / 2) * pitch, z = r * pitch; const d = prop("SchoolDesk_01", 0.85, g); d.position.set(x, 0, z); const k = kid(g, r * cols + c, 0.46); k.g.position.set(x, 0.0, z + 0.55); k.g.rotation.y = Math.PI; out.push({ d, k }); } return { g, items: out }; }
      const questionMark = (p, s = 1) => { const g = grp(p); g.scale.setScalar(s); const m = emis(P.gold, 0.9); const arc = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.34, 12, 28, Math.PI * 1.5), m); arc.rotation.z = -Math.PI * 0.25; arc.position.y = 3.3; g.add(arc); const st = cyl(0.34, 0.34, 1.0, P.gold, 12, m); st.position.set(0.0, 1.7, 0); g.add(st); const dot = sph(0.4, P.gold, 14, m); dot.position.y = 0.4; g.add(dot); return g; };
      function crane(p, h = 11) { const g = grp(p); const mt = mat("#e8a020", { roughness: 0.5, metalness: 0.3 }); put(g, rb(0.7, h, 0.7, "#e8a020", 0.05, mt), 0, 0, 0); const jib = grp(g, 0, h, 0); put(jib, rb(10, 0.5, 0.5, "#e8a020", 0.05, mt), 3.2, 0, 0); put(jib, rb(2.2, 0.8, 0.8, "#c0c8cc", 0.05, mat("#c0c8cc", { roughness: 0.5, metalness: 0.5 })), -2.4, 0, 0); const rope = cyl(0.04, 0.04, 5, P.gray, 6, mat("#222", { roughness: 0.8 })); rope.position.set(6.2, -2.5, 0); jib.add(rope); const blk = rb(1.2, 0.8, 1.2, "#8a5a3c", 0.05, mat("#a8664a", { roughness: 0.8 })); blk.position.set(6.2, -5.8, 0); jib.add(blk); return { g, jib, blk, rope }; }
      const thermo = (p, hgt = 6) => { const g = grp(p); put(g, rb(0.9, hgt, 0.5, "#dfe8ea", 0.2, mat("#dfe8ea", { roughness: 0.2 })), 0, 0, 0); const fill = rb(0.55, hgt - 0.5, 0.35, P.blue, 0.1, emis(P.blue, 0.7)); fill.position.set(0, 0.25, 0.1); g.add(fill); return { g, fill }; };
      /* a real model scaled by its LARGEST dimension (flat props such as clipboards), base on y = 0 */
      function propM(name, size, parent) { const o = MODELS[name].clone(true); const bb = new THREE.Box3().setFromObject(o); const sz = bb.getSize(new THREE.Vector3()); o.scale.multiplyScalar(size / Math.max(sz.x, sz.y, sz.z)); const bb2 = new THREE.Box3().setFromObject(o); const c = bb2.getCenter(new THREE.Vector3()); o.position.set(-c.x, -bb2.min.y, -c.z); const g = new THREE.Group(); g.add(o); if (parent) parent.add(g); return g; }
      /* ---------- cruise builders ---------- */
      const popO = (o, t, t0, d = 0.45, s0 = 1) => { const k = pop(t, t0, d); o.visible = k > 0.01; o.scale.setScalar(s0 * k); return k; };
      const dropStack = (st, t, t0, step = 0.05, hh = 3) => st.cs.forEach((c, k) => { const p0 = prog(t, t0 + k * step, 0.3); c.visible = p0 > 0; c.position.y = 0.08 + k * 0.17 + (1 - bounce(p0)) * hh; });
      const seaM = () => new THREE.MeshStandardMaterial({ color: "#9b7a58", roughness: 0.55, metalness: 0.0 });
      const sea = (p, r = 14) => { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 56), seaM()); m.rotation.x = -Math.PI / 2; m.position.y = 0.03; m.receiveShadow = true; p.add(m); return m; };
      function ship(p, o = {}) { const L = (o.L || 15) * 0.85, s = o.s || 1, hull = o.hull || "#7b4a2e", acc = o.acc || "#d8403a"; const g = grp(p); g.scale.setScalar(s * 1.15);
        const hm = mat(hull, { roughness: 0.55 }), wm = mat("#f4f1ea", { roughness: 0.5 }), gl = new THREE.MeshStandardMaterial({ color: "#ffe6b0", emissive: "#ffb95a", emissiveIntensity: 0.7, roughness: 0.1 });
        put(g, rb(L, 5.2, 6.2, hull, 0.25, hm), 0, 0.1, 0); put(g, rb(L + 0.8, 0.5, 6.8, "#3a2418", 0.1), 0, 5.3, 0);
        const aw = rb(L + 0.8, 0.3, 2.8, acc, 0.05, mat(acc, { roughness: 0.5 })); aw.position.set(0, 3.9, 4.0); aw.rotation.x = 0.28; g.add(aw);
        const n = Math.max(4, Math.round(L / 1.6)); for (let k = 0; k < n; k += 2) { const st = rb((L + 0.8) / n, 0.32, 2.82, "#ffffff", 0.04, wm); st.position.set(-L / 2 - 0.4 + (k + 0.5) * (L + 0.8) / n, 3.92, 4.0); st.rotation.x = 0.28; g.add(st); }
        const dr = rb(1.7, 3.2, 0.25, "#3a2418", 0.08); dr.position.set(L * 0.28, 0.1, 3.15); g.add(dr);
        for (const wx of [-L * 0.28, 0.0]) { const w = rb(L * 0.2, 2.0, 0.22, "#ffe6b0", 0.06, gl); w.castShadow = false; w.position.set(wx, 1.1, 3.15); g.add(w); }
        const sg = rb(L * 0.45, 0.9, 0.3, "#f4f1ea", 0.1, wm); sg.position.set(0, 5.9, 3.0); g.add(sg);
        const cup = cyl(0.7, 0.5, 1.0, "#ffffff", 20, mat("#ffffff", { roughness: 0.35 })); cup.position.set(-L * 0.3, 6.4, 0.5); g.add(cup); const cf = cyl(0.58, 0.58, 0.05, "#5a3318", 20, mat("#5a3318", { roughness: 0.4 })); cf.position.set(-L * 0.3, 6.92, 0.5); g.add(cf);
        return g; }
      const cupB = (p, o = {}) => { const s = o.s || 1, col = o.col || "#ffffff"; const g = grp(p); g.scale.setScalar(s); const cm = mat(col, { roughness: 0.3 });
        put(g, cyl(2.4, 2.4, 0.18, "#ffffff", 32, mat("#ffffff", { roughness: 0.3 })), 0, 0.09, 0); const c = cyl(1.5, 1.05, 1.9, col, 32, cm); c.position.set(0, 1.15, 0); g.add(c); const cf = cyl(1.38, 1.38, 0.06, "#5a3318", 32, mat("#5a3318", { roughness: 0.35 })); cf.position.set(0, 2.08, 0); g.add(cf);
        const h = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.14, 10, 20), cm); h.position.set(1.55, 1.2, 0); h.castShadow = true; g.add(h); return g; };
      const bobShip = (g, t, k = 0.15, ph = 0) => { g.rotation.y = Math.sin(t * 0.5 + ph) * 0.02; };
      const barC = (p, x, w, d, col) => { const b = rb(w, 1, d, col, 0.1, mat(col, { roughness: 0.35 })); b.position.set(x, 0, 0); p.add(b); b.visible = false; return b; };
      const arrowDown = (p, col = P.red, s = 1) => { const g = arrowUp(p, col, s); g.rotation.z = Math.PI; return g; };
      const stackBar = (p, x, w, d) => { const b = rb(w, 1, d, "#43e0a6", 0.1, mat("#43e0a6", { roughness: 0.35 })); b.position.set(x, 0, 0); p.add(b); return b; };
      const arrowUp = (p, col = P.red, s = 1) => { const g = grp(p); g.scale.setScalar(s); const sh = rb(0.8, 2.2, 0.8, col, 0.1, mat(col, { roughness: 0.35 })); g.add(sh); const hd = new THREE.Mesh(new THREE.ConeGeometry(1.1, 1.5, 4), mat(col, { roughness: 0.35 })); hd.position.y = 3.0; hd.castShadow = true; g.add(hd); return g; };
      const calendar = (p) => { const g = grp(p); put(g, rb(6.0, 4.4, 0.3, "#f4f7f6", 0.15, mat("#f4f7f6", { roughness: 0.4 })), 0, 0, 0); put(g, rb(6.0, 0.9, 0.34, P.red, 0.1, mat(P.red, { roughness: 0.4 })), 0, 3.5, 0); const cells = []; for (let i = 0; i < 12; i++) { const c = rb(1.2, 0.8, 0.2, P.blue, 0.05, mat("#cfe8f5", { roughness: 0.5 })); c.position.set(-2.1 + (i % 4) * 1.4, 2.2 - Math.floor(i / 4) * 1.15, 0.2); g.add(c); cells.push(c); } return { g, cells }; };
      /* =====================================================================
         BLACK FRIDAY: 12 places (one per chapter), same engine as the café long video
         ===================================================================== */
      const K = (k) => (TT[k] !== undefined ? TT[k] : 1e6);
      await document.fonts.load('900 80px DecryptInter');
      function label(p, text, w, h, bg, fg, px = 130) {
        const c = document.createElement("canvas"); c.width = 1024; c.height = Math.round((1024 * h) / w); const x = c.getContext("2d");
        x.fillStyle = bg; x.beginPath(); x.roundRect(0, 0, c.width, c.height, c.height * 0.18); x.fill();
        x.fillStyle = fg; x.font = `900 ${px}px DecryptInter, Inter, sans-serif`; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(text, c.width / 2, c.height / 2 + px * 0.04);
        const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, side: THREE.DoubleSide })); p.add(m); return m;
      }
      const tagB = (p, text, bg, fg, s = 1, px = 150) => { const g = grp(p); g.scale.setScalar(s); put(g, rb(4.5, 2.4, 0.25, bg, 0.3, mat(bg, { roughness: 0.4 })), 0, -1.2, -0.14); const l = label(g, text, 4.1, 2.0, bg, fg, px); l.position.set(0, -1.2, 0.0); const hole = sph(0.16, "#071c20", 8, mat("#071c20")); hole.position.set(-1.8, -0.35, 0.1); g.add(hole); return g; };
      const xMark = (p, len) => { const g = grp(p); [0.785, -0.785].forEach((r) => { const q = grp(g); q.rotation.z = r; put(q, rb(0.7, len, 0.7, P.red, 0.12, mat(P.red, { roughness: 0.35 })), 0, -len / 2, 0); }); return g; };
      const tick = (p, col = P.green, s = 1) => { const g = grp(p); g.scale.setScalar(s); const m = mat(col, { roughness: 0.35 }); const a = grp(g); a.rotation.z = -0.78; put(a, rb(0.55, 1.5, 0.55, col, 0.12, m), 0, 0, 0); a.position.set(-0.55, 0.55, 0); const b = grp(g); b.rotation.z = 0.78; put(b, rb(0.55, 3.2, 0.55, col, 0.12, m), 0, 0, 0); b.position.set(0.1, 0.0, 0); return g; };
      function shopB(p, w = 9, h = 5, d = 4.6, col = "#f3ead2", awn = P.red) { const g = grp(p);
        put(g, rb(w, h, d, col, 0.2, mat(col, { roughness: 0.7 })), 0, 0, 0);
        const aw = rb(w + 0.8, 0.35, 2.4, awn, 0.1, mat(awn, { roughness: 0.5 })); aw.position.set(0, h * 0.55, d / 2 + 0.9); aw.rotation.x = 0.3; g.add(aw);
        const n = 8; for (let k = 0; k < n; k += 2) { const st = rb((w + 0.8) / n, 0.38, 2.42, "#ffffff", 0.05, mat("#ffffff", { roughness: 0.5 })); st.position.set(-(w + 0.8) / 2 + (k + 0.5) * (w + 0.8) / n, h * 0.55 + 0.02, d / 2 + 0.9); st.rotation.x = 0.3; g.add(st); }
        const gl = new THREE.MeshStandardMaterial({ color: "#bfe6f0", emissive: "#ffe9b0", emissiveIntensity: 0.55, roughness: 0.1, metalness: 0.2 });
        put(g, rb(w * 0.55, h * 0.4, 0.15, "#bfe6f0", 0.06, gl), -w * 0.12, 0.5, d / 2 + 0.05); put(g, rb(1.5, h * 0.62, 0.18, "#7a4b2a", 0.06, mat("#7a4b2a", { roughness: 0.7 })), w * 0.3, 0, d / 2 + 0.06); return g; }
      function factoryB(p, col = "#9aa8ae") { const g = grp(p); put(g, rb(7, 3.6, 4.4, col, 0.15, mat(col, { roughness: 0.6, metalness: 0.2 })), 0, 0, 0);
        for (let k = 0; k < 3; k++) { const rf = rb(2.2, 1.3, 4.4, "#c8d2d6", 0.1, mat("#c8d2d6", { roughness: 0.5 })); rf.position.set(-2.3 + k * 2.3, 3.6, 0); rf.rotation.z = 0.0; g.add(rf); }
        put(g, cyl(0.55, 0.7, 5.5, "#7d8b92", 14, mat("#7d8b92", { roughness: 0.6 })), 2.6, 0, -1.2); const sm = sph(0.8, "#e8f0f2", 10, mat("#e8f0f2", { roughness: 1 })); sm.position.set(2.8, 6.2, -1.2); g.add(sm); g.userData.smoke = sm;
        put(g, rb(1.6, 1.9, 0.18, "#2a4a5a", 0.06), -1.8, 0, 2.3); return g; }
      function cartB(p, s = 1, col = "#c8d2d6") { const g = grp(p); g.scale.setScalar(s); const m = mat(col, { roughness: 0.3, metalness: 0.8 });
        put(g, rb(2.6, 1.4, 1.6, col, 0.15, m), 0, 0.8, 0); put(g, rb(2.3, 0.25, 1.35, "#ffffff", 0.05, mat("#f4f7f6", { roughness: 0.5 })), 0, 0.88, 0);
        const h = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.08, 8, 16, Math.PI), m); h.rotation.z = Math.PI; h.position.set(-1.3, 2.4, 0); g.add(h);
        [[-0.9, 0.5], [0.9, 0.5], [-0.9, -0.5], [0.9, -0.5]].forEach(([x, z]) => { const w = cyl(0.26, 0.26, 0.2, "#10181b", 12, mat("#10181b", { roughness: 0.9 })); w.rotation.x = Math.PI / 2; w.position.set(x, 0.3, z * 1.4); g.add(w); }); return g; }
      function bagB(p, col = P.red, s = 1) { const g = grp(p); g.scale.setScalar(s); put(g, rb(1.5, 1.8, 0.9, col, 0.15, mat(col, { roughness: 0.55 })), 0, 0, 0); const h = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.06, 8, 14, Math.PI), mat("#f4f7f6", { roughness: 0.5 })); h.position.set(0, 1.85, 0); g.add(h); return g; }
      const giftB = (p, col, s = 1) => { const g = grp(p); g.scale.setScalar(s); put(g, rb(1.5, 1.3, 1.5, col, 0.1, mat(col, { roughness: 0.45 })), 0, 0, 0); put(g, rb(0.3, 1.34, 1.54, "#ffd84a", 0.04, mat("#ffd84a", { roughness: 0.4 })), 0, 0, 0); put(g, rb(1.54, 1.34, 0.3, "#ffd84a", 0.04, mat("#ffd84a", { roughness: 0.4 })), 0, 0, 0); put(g, rb(0.8, 0.4, 0.5, "#ffd84a", 0.08), 0, 1.3, 0); return g; };
      const px = (i, shirt, s = 0.9) => adult(null, shirt, i, s);

      /* =====================================================================
         FORMULE 1 : 9 places (one per chapter), same engine as Black Friday / Noël
         ===================================================================== */
      const barG = (b, t, t0, h, d = 0.9, t1 = null) => { const k = eOut(prog(t, t0, d)) * (t1 == null ? 1 : 1 - eOut(prog(t, t1, 0.3))); b.visible = k > 0.01; b.scale.y = Math.max(0.001, h * k); };
      const ghostify = (g, op = 0.3) => g.traverse((o) => { if (o.material) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = op; } });
      // low-poly F1 car, length along X
      const carB = (p, col = "#e8483c", s = 1) => { const g = grp(p); g.scale.setScalar(s); const bm = mat(col, { roughness: 0.3, metalness: 0.35 }); const dk = mat("#10262b", { roughness: 0.5 });
        put(g, rb(3.4, 0.5, 1.0, col, 0.2, bm), 0, 0.55, 0); put(g, rb(1.6, 0.34, 0.7, col, 0.15, bm), 2.2, 0.48, 0); put(g, rb(1.0, 0.5, 0.8, "#10262b", 0.2, dk), -0.2, 0.95, 0);
        put(g, rb(0.35, 0.12, 2.0, "#f4f7f6", 0.04, mat("#f4f7f6", { roughness: 0.4 })), 3.0, 0.26, 0); put(g, rb(0.3, 0.9, 1.7, col, 0.05, bm), -1.8, 1.15, 0); put(g, rb(0.35, 0.1, 1.9, "#f4f7f6", 0.04, mat("#f4f7f6", { roughness: 0.4 })), -1.9, 1.62, 0);
        [[1.5, 0.45], [-1.2, 0.45]].forEach(([x]) => [-0.8, 0.8].forEach((z) => { const w_ = cyl(0.5, 0.5, 0.42, "#10262b", 18, mat("#10262b", { roughness: 0.8 })); w_.rotation.x = Math.PI / 2; w_.position.set(x, 0.5, z); g.add(w_); })); return g; };
      const trophy = (p, s = 1) => { const g = grp(p); g.scale.setScalar(s); put(g, cyl(0.9, 1.1, 0.4, P.gold, 20, GOLD()), 0, 0.2, 0); put(g, cyl(0.25, 0.25, 1.4, P.gold, 12, GOLD()), 0, 1.1, 0); put(g, cyl(1.3, 0.55, 1.5, P.gold, 20, GOLD()), 0, 2.5, 0); return g; };
      const tvB = (p, s = 1) => { const g = grp(p); g.scale.setScalar(s); put(g, rb(5.0, 3.0, 0.4, "#10262b", 0.2, mat("#10262b", { roughness: 0.4 })), 0, 1.4, 0); put(g, rb(4.5, 2.5, 0.1, "#4db8ff", 0.1, emis("#4db8ff", 0.5)), 0, 1.4, 0.22); put(g, rb(1.4, 1.2, 0.8, "#10262b", 0.1, mat("#10262b", { roughness: 0.5 })), 0, -0.1, 0); return g; };
      const circuitB = (p, s = 1) => { const g = grp(p); g.scale.setScalar(s); const r = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.45, 8, 40), mat("#3a5a64", { roughness: 0.6 })); r.rotation.x = Math.PI / 2; r.scale.set(1.5, 1, 1); r.position.y = 0.45; g.add(r); flagTri(g, 0, 0, -2.6); return g; };
      const TEAM = ["#e8483c", "#43e0a6", "#4db8ff", "#ff9a4a", "#8f86ff", "#ff9fc2", "#ffd84a", "#c8d2d6", "#2f9e5a", "#f4f7f6"];

      /* ------------------------------------------------ 1 · ouverture : plafond 215 M$, Ferrari 9,5 Md$, 8 équipes dont 4 en perte */
      const h1 = grp(PL.ouverture);
      const o1cap = barC(h1, -8.6, 2.6, 2.6, "#ffd84a"), o1val = barC(h1, -4.6, 2.6, 2.6, "#e8483c"); const o1car = carB(h1, "#e8483c", 1.0); o1car.position.set(2.8, 0, -3.8);
      const o1t = []; for (let i = 0; i < 8; i++) { const c = carB(h1, i < 4 ? "#43e0a6" : "#ff6b5e", 0.55); c.position.set(0.6 + (i % 4) * 2.4, 0, 2.4 + Math.floor(i / 4) * 2.2); o1t.push(c); }
      const q1 = questionMark(h1, 0.9); q1.position.set(9.2, 0, 0.2);
      ANCH.ou_cap = () => V(-8.6, 6.0, 0); ANCH.ou_val = () => V(-4.6, 8.4, 0); ANCH.ou_car = () => V(2.8, 3.2, -3.8); ANCH.ou_win = () => V(1.8, 2.4, 2.4); ANCH.ou_loss = () => V(6.6, 2.4, 4.6); ANCH.ou_q = () => V(9.2, 4.8, 0.2); wrapAnch(["ou_cap", "ou_val", "ou_car", "ou_win", "ou_loss", "ou_q"], PL.ouverture); lampAt(h1, 0, 13, 6, 55);
      upd((t) => { showHero("ouverture", h1, t); barG(o1cap, t, K("ou_cap"), 215 * 0.02); barG(o1val, t, K("ou_val"), 9.5 * 0.85); popO(o1car, t, K("ou_val") + 0.2, 0.5, 1.0); o1car.position.y = Math.sin(t * 2) * 0.06; o1t.forEach((c, i) => popO(c, t, K("ou_eight") + i * 0.12, 0.4, 0.55)); show(q1, t, K("ou_q"), null, 0.5); q1.rotation.y = t * 0.8; });

      /* ------------------------------------------------ 2 · argent : 3,87 Md$ de revenus, 4 lignes, coûts, résultat, 1,4 Md$ aux écuries */
      const h2 = grp(PL.argent); const U2 = 1.45;
      const gA2 = grp(h2), gB2 = grp(h2);
      const tv2 = tvB(gA2, 0.7); tv2.position.set(-9.2, 0, 4.2); const cc2 = circuitB(gA2, 0.7); cc2.position.set(-4.0, 0, 4.4); const sp2 = tagB(gA2, "SPONSORS", P.gold, "#071c20", 0.55, 110); sp2.position.set(1.4, 3.0, 4.4); const hs2 = tagB(gA2, "HOSPITALITÉ", "#4db8ff", "#071c20", 0.55, 100); hs2.position.set(7.2, 3.0, 4.4);
      const rv = [barC(h2, -9.0, 2.0, 2.0, "#4db8ff"), barC(h2, -6.4, 2.0, 2.0, "#ff9a4a"), barC(h2, -3.8, 2.0, 2.0, "#ffd84a"), barC(h2, -1.2, 2.0, 2.0, "#8f86ff")];
      const rtot = barC(h2, 3.2, 2.4, 2.4, "#f4f7f6"), rcos = barC(h2, 6.2, 2.4, 2.4, "#ff6b5e"), rop = barC(h2, 9.2, 2.4, 2.4, "#43e0a6");
      const cs2 = coinStack(gB2, 14, 1.3); cs2.g.position.set(-6.0, 0, -4.6); const pie2 = pieMake(gB2, [[0.362, P.gold], [0.638, "#3a5a64"]], 2.2, 0.3); pie2.g.position.set(3.0, 0, -4.6);
      ANCH.ar_tv = () => V(-9.2, 4.2, 4.2); ANCH.ar_cir = () => V(-4.0, 3.4, 4.4); ANCH.ar_spo = () => V(-1.2, 5.8, 0); ANCH.ar_tot = () => V(3.2, 6.8, 0); ANCH.ar_cos = () => V(6.2, 4.8, 0); ANCH.ar_op = () => V(9.2, 2.6, 0); ANCH.ar_teams = () => V(-6.0, 4.4, -4.6); ANCH.ar_pie = () => V(3.0, 3.0, -4.6); wrapAnch(["ar_tv", "ar_cir", "ar_spo", "ar_tot", "ar_cos", "ar_op", "ar_teams", "ar_pie"], PL.argent); lampAt(h2, 0, 13, 6, 55);
      upd((t) => { showHero("argent", h2, t); show(gA2, t, K("ar_a"), K("ar_cost") - 0.1, 0.5); popO(tv2, t, K("ar_a") + 0.3, 0.5, 0.7); popO(cc2, t, K("ar_cir"), 0.5, 0.7); popO(sp2, t, K("ar_spo"), 0.5, 0.55); popO(hs2, t, K("ar_oth"), 0.5, 0.55);
        const rvt = [K("ar_tv"), K("ar_cir"), K("ar_spo"), K("ar_oth")], rvh = [1.21, 1.03, 0.84, 0.786]; rv.forEach((b, i) => barG(b, t, rvt[i], rvh[i] * U2)); barG(rtot, t, K("ar_total"), 3.87 * U2); barG(rcos, t, K("ar_cost"), 2.581 * U2); barG(rop, t, K("ar_op"), 0.632 * U2);
        show(gB2, t, K("ar_teams"), null, 0.5); dropStack(cs2, t, K("ar_teams"), 0.05, 2); show(pie2.g, t, K("ar_third"), null, 0.5); });

      /* ------------------------------------------------ 3 · partage : Concorde, 3 couches, totaux par écurie, Cadillac */
      const h3 = grp(PL.partage); const U3 = 0.0125;
      const gL = grp(h3), gT = grp(h3), gC3 = grp(h3);
      const sl1 = rb(7, 0.9, 3.4, "#e8483c", 0.15, mat("#e8483c", { roughness: 0.4 })), sl2 = rb(7, 0.9, 3.4, "#ffd84a", 0.15, mat("#ffd84a", { roughness: 0.4 })), sl3 = rb(7, 1.8, 3.4, "#4db8ff", 0.15, mat("#4db8ff", { roughness: 0.4 }));
      [[sl1, -3.0, 3.6], [sl2, -3.0, 1.8], [sl3, -3.0, 0.0]].forEach(([m, x, y]) => { m.position.set(x, y, 0); gL.add(m); }); const cn3 = propM("clipboard", 3.2, gL); cn3.position.set(5.6, 0, 0.6);
      const tb = []; const tv = [277.7, 230.8, 202.9, 165.8, 109.3, 99.9, 91.5, 82, 77.2, 63.1];
      for (let i = 0; i < 10; i++) { const b = barC(gT, -9.0 + i * 2.0, 1.6, 1.6, TEAM[i]); tb.push(b); }
      const cad3 = carB(gC3, "#c8d2d6", 0.9); cad3.position.set(-5.6, 0, 3.6); const cs3 = coinStack(gC3, 10, 1.4); cs3.g.position.set(0.4, 0, 3.6); const tg3 = tagB(gC3, "450 M$", P.gold, "#071c20", 0.8, 130); tg3.position.set(5.6, 4.0, 3.6);
      ANCH.pa_conc = () => V(5.6, 3.6, 0.6); ANCH.pa_fer = () => V(-3.0, 5.4, 0); ANCH.pa_pool = () => V(-3.0, 3.2, 0); ANCH.pa_first = () => V(-9.0, 4.6, 0); ANCH.pa_mcl = () => V(-3.0, 3.0, 0); ANCH.pa_last = () => V(9.0, 2.0, 0); ANCH.pa_cad = () => V(-5.6, 2.8, 3.6); ANCH.pa_fee = () => V(5.6, 5.8, 3.6); wrapAnch(["pa_conc", "pa_fer", "pa_pool", "pa_first", "pa_mcl", "pa_last", "pa_cad", "pa_fee"], PL.partage); lampAt(h3, 0, 13, 6, 55);
      upd((t) => { showHero("partage", h3, t); show(gL, t, K("pa_a"), K("pa_b") - 0.1, 0.5); popO(sl1, t, K("pa_l1"), 0.45); popO(sl2, t, K("pa_l2"), 0.45); popO(sl3, t, K("pa_l3"), 0.45); popO(cn3, t, K("pa_a") + 0.3, 0.5);
        show(gT, t, K("pa_b"), K("pa_c") - 0.1, 0.5); tb.forEach((b, i) => barG(b, t, K("pa_b") + 0.4 + i * 0.35, tv[i] * 0.026)); show(gC3, t, K("pa_c"), null, 0.5); popO(cad3, t, K("pa_c") + 0.2, 0.5, 0.9); dropStack(cs3, t, K("pa_fee"), 0.05, 2); show(tg3, t, K("pa_fee"), null, 0.5); tg3.position.y = 4.0 + Math.sin(t * 2) * 0.12; });

      /* ------------------------------------------------ 4 · plafond : 145/140/135 puis 215 M$, inclus / exclus, plafond moteur */
      const h4 = grp(PL.plafond); const U4 = 0.02;
      const gP = grp(h4), gI = grp(h4), gM = grp(h4);
      const cp = [barC(gP, -9.0, 2.2, 2.2, "#8aa0a6"), barC(gP, -6.0, 2.2, 2.2, "#8aa0a6"), barC(gP, -3.0, 2.2, 2.2, "#8aa0a6"), barC(gP, 2.0, 2.6, 2.6, "#ffd84a")]; const cpv = [145, 140, 135, 215];
      const ar4 = arrowUp(gP, P.green, 1.2); ar4.position.set(-0.4, 0, 0); const rl4 = propM("clipboard", 3.2, gP); rl4.position.set(8.4, 0, 3.4); const ne4 = grp(gP, 6.4, 3.0, 0); label(ne4, "≈ NEUTRE", 6.0, 1.8, "#4db8ff", "#071c20", 120);
      const car4 = carB(gI, "#e8483c", 1.0); car4.position.set(-6.4, 0, 0); const rg4 = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.12, 8, 48), emis(P.gold, 1.2)); rg4.rotation.x = Math.PI / 2; rg4.position.set(-6.4, 0.2, 0); gI.add(rg4);
      const ex4 = []; const dr4 = px(1, "#ffd84a", 1.1); gI.add(dr4.g); dr4.g.position.set(1.2, 0, -2.0); ex4.push(dr4.g); const bs4 = px(3, "#4db8ff", 1.1); gI.add(bs4.g); bs4.g.position.set(3.4, 0, -2.0); ex4.push(bs4.g); const mk4 = tagB(gI, "MARKETING", "#ff9fc2", "#071c20", 0.55, 100); mk4.position.set(7.0, 2.6, -2.0); ex4.push(mk4);
      const e1 = barC(gM, -4.2, 2.4, 2.4, "#8f86ff"), e2 = barC(gM, 0.4, 2.4, 2.4, "#ffd84a"); const sc4 = propM("clipboard", 3.2, gM); sc4.position.set(7.0, 0, 0.4);
      ANCH.pl_145 = () => V(-9.0, 3.6, 0); ANCH.pl_215 = () => V(2.0, 5.4, 0); ANCH.pl_neu = () => V(6.4, 4.6, 0); ANCH.pl_in = () => V(-6.4, 3.0, 0); ANCH.pl_out = () => V(3.4, 3.6, -2.0); ANCH.pl_eng = () => V(-4.2, 3.2, 0); ANCH.pl_eng2 = () => V(0.4, 5.2, 0); ANCH.pl_rule = () => V(7.0, 3.6, 0.4); wrapAnch(["pl_145", "pl_215", "pl_neu", "pl_in", "pl_out", "pl_eng", "pl_eng2", "pl_rule"], PL.plafond); lampAt(h4, 0, 13, 6, 55);
      upd((t) => { showHero("plafond", h4, t); show(gP, t, K("pl_a"), K("pl_b") - 0.1, 0.5); const pt = [K("pl_145"), K("pl_140"), K("pl_135"), K("pl_215")]; cp.forEach((b, i) => barG(b, t, pt[i], cpv[i] * U4)); popO(rl4, t, K("pl_a") + 0.3, 0.5); popO(ar4, t, K("pl_215"), 0.5, 1.2); ar4.position.y = Math.sin(t * 2.5) * 0.15; show(ne4, t, K("pl_neu"), null, 0.5);
        show(gI, t, K("pl_b"), K("pl_c") - 0.1, 0.5); popO(car4, t, K("pl_in"), 0.5, 1.0); show(rg4, t, K("pl_in"), null, 0.5); ex4.forEach((o, i) => popO(o, t, K("pl_out") + i * 0.5, 0.5, o === mk4 ? 0.55 : 1.1));
        show(gM, t, K("pl_c"), null, 0.5); barG(e1, t, K("pl_eng"), 95 * U4); barG(e2, t, K("pl_eng2"), 190 * U4); popO(sc4, t, K("pl_rule"), 0.5); });

      /* ------------------------------------------------ 5 · comptes : 8 écuries, 4 bénéfices, 4 pertes (millions de livres) */
      const h5 = grp(PL.comptes); const U5 = 0.03;
      const gP5 = grp(h5), gQ5 = grp(h5);
      const ac = [["MERCEDES", 133.1, 1], ["RED BULL", 9.4, 1], ["ALPINE", 8.0, 1], ["HAAS", 6.7, 1], ["MCLAREN", 17.4, 0], ["ASTON MARTIN", 28.5, 0], ["WILLIAMS", 25.1, 0], ["CADILLAC", 121.9, 0]];
      const cb5 = ac.map((a, i) => barC(gP5, -8.4 + i * 2.4, 1.7, 1.7, a[2] ? "#43e0a6" : "#ff6b5e"));
      const cc5 = []; for (let i = 0; i < 8; i++) { const c = carB(gP5, a_col(i), 0.42); c.position.set(-8.4 + i * 2.4, 0, 3.6); cc5.push(c); }
      const ls5 = coinStack(gQ5, 12, 1.3, P.red); ls5.g.position.set(-5.4, 0, -3.8); const ms5 = grp(gQ5, -1.2, 5.0, -3.8); label(ms5, "179 M£", 4.6, 1.6, "#ffd84a", "#071c20", 120);
      ANCH.co_mer = () => V(-8.4, 5.2, 0); ANCH.co_rb = () => V(-6.0, 1.8, 0); ANCH.co_alp = () => V(-3.6, 1.6, 0); ANCH.co_haa = () => V(-1.2, 1.5, 0); ANCH.co_mcl = () => V(1.2, 2.0, 0); ANCH.co_ast = () => V(3.6, 2.6, 0); ANCH.co_wil = () => V(6.0, 2.4, 0); ANCH.co_cad = () => V(8.4, 5.0, 0); ANCH.co_loan = () => V(-1.2, 6.2, -3.8); wrapAnch(["co_mer", "co_rb", "co_alp", "co_haa", "co_mcl", "co_ast", "co_wil", "co_cad", "co_loan"], PL.comptes); lampAt(h5, 0, 13, 6, 55);
      function a_col(i) { return TEAM[[0, 2, 3, 6, 3, 1, 4, 7][i]]; }
      upd((t) => { showHero("comptes", h5, t); show(gP5, t, K("co_a"), null, 0.5); const ct = [K("co_mer"), K("co_rb"), K("co_alp"), K("co_haa"), K("co_mcl"), K("co_ast"), K("co_wil"), K("co_cad")]; cb5.forEach((b, i) => barG(b, t, ct[i], ac[i][1] * U5)); cc5.forEach((c, i) => popO(c, t, K("co_a") + 0.3 + i * 0.25, 0.4, 0.42));
        show(gQ5, t, K("co_loan"), K("co_end") - 0.1, 0.5); dropStack(ls5, t, K("co_loan"), 0.05, 2); });

      /* ------------------------------------------------ 6 · valeur : Forbes 2026, +47 %, 10 fois le CA, 11 places */
      const h6 = grp(PL.valeur); const U6 = 0.85;
      const gV = grp(h6), gX = grp(h6), gS = grp(h6);
      const vb = [barC(gV, -9.0, 2.0, 2.0, "#e8483c"), barC(gV, -6.4, 2.0, 2.0, "#c8d2d6"), barC(gV, -3.8, 2.0, 2.0, "#ff9a4a"), barC(gV, -1.2, 2.0, 2.0, "#4db8ff"), barC(gV, 1.4, 2.0, 2.0, "#f4f7f6")]; const vv = [9.5, 9.2, 7.6, 6.6, 2.8];
      const av6 = barC(gV, 6.2, 2.2, 2.2, "#ffd84a"), av0 = barC(gV, 9.0, 2.2, 2.2, "#8aa0a6"); const ar6 = arrowUp(gV, P.green, 1.3); ar6.position.set(7.6, 0, 3.2);
      const tr6 = trophy(gV, 0.9); tr6.position.set(1.4, 0, 4.2); const mu6 = grp(gX, -3.0, 5.0, -3.8); label(mu6, "10 × LE CA", 6.4, 2.0, "#ffd84a", "#071c20", 130); const qq6 = questionMark(gX, 0.9); qq6.position.set(5.0, 0, -3.8); const cq6 = coinStack(gX, 10, 1.2); cq6.g.position.set(5.0, 0, -3.8); ghostify(cq6.g, 0.35);
      const sl = []; for (let i = 0; i < 11; i++) { const d = cyl(1.0, 1.0, 0.25, "#0f3d45", 24, mat("#0f3d45", { roughness: 0.5 })); d.position.set(-9.0 + i * 1.8, 0.13, 0); gS.add(d); sl.push(d); }
      const sc6 = []; for (let i = 0; i < 11; i++) { const c = carB(gS, i === 10 ? "#c8d2d6" : TEAM[i % 10], 0.36); c.position.set(-9.0 + i * 1.8, 0.2, 0); sc6.push(c); }
      ANCH.va_fer = () => V(-9.0, 8.8, 0); ANCH.va_mer = () => V(-6.4, 8.5, 0); ANCH.va_mcl = () => V(-3.8, 7.0, 0); ANCH.va_red = () => V(-1.2, 6.2, 0); ANCH.va_haas = () => V(1.4, 3.6, 0); ANCH.va_avg = () => V(6.2, 5.2, 0); ANCH.va_up = () => V(7.6, 4.6, 3.2); ANCH.va_est = () => V(-3.0, 7.2, -3.8); ANCH.va_div = () => V(5.0, 4.8, -3.8); ANCH.va_slot = () => V(-0.0, 2.6, 0); wrapAnch(["va_fer", "va_mer", "va_mcl", "va_red", "va_haas", "va_avg", "va_up", "va_est", "va_div", "va_slot"], PL.valeur); lampAt(h6, 0, 13, 6, 55);
      upd((t) => { showHero("valeur", h6, t); show(gV, t, K("va_a"), K("va_b") - 0.1, 0.5); popO(tr6, t, K("va_a") + 0.3, 0.5, 0.9); tr6.rotation.y = t * 0.8; const vt = [K("va_fer"), K("va_mer"), K("va_mcl"), K("va_red"), K("va_haas")]; vb.forEach((b, i) => barG(b, t, vt[i], vv[i] * U6)); barG(av0, t, K("va_avg") - 0.2, 3.6 * U6); barG(av6, t, K("va_avg"), 5.2 * U6); popO(ar6, t, K("va_up"), 0.5, 1.3); ar6.position.y = Math.sin(t * 2.5) * 0.15;
        show(gX, t, K("va_b"), K("va_c") - 0.1, 0.5); show(mu6, t, K("va_mult"), null, 0.5); show(qq6, t, K("va_div"), null, 0.5); qq6.rotation.y = t; show(cq6.g, t, K("va_div"), null, 0.5);
        show(gS, t, K("va_c"), null, 0.5); sl.forEach((d, i) => popO(d, t, K("va_c") + 0.2 + i * 0.1, 0.35)); sc6.forEach((c, i) => popO(c, t, K("va_slot") + i * 0.12, 0.4, 0.36)); });

      /* ------------------------------------------------ 7 · gagnants : l'organisateur, quelques écuries, les propriétaires, les petites équipes */
      const h7 = grp(PL.gagnants);
      const ped7 = pedestal(h7, 2.6); ped7.position.set(-8.0, 0, 0); const cs7 = coinStack(h7, 14, 1.2); cs7.g.position.set(-8.0, 0.5, 0); const tr7 = trophy(h7, 0.9); tr7.position.set(-8.0, 3.4, 0);
      const mer7 = carB(h7, "#c8d2d6", 1.0); mer7.position.set(-1.2, 0, 0); const cs7b = coinStack(h7, 8, 1.0); cs7b.g.position.set(-1.2, 0, 3.4);
      const ow7 = factoryB(h7); ow7.scale.setScalar(0.5); ow7.position.set(6.4, 0, -0.4); const pg7 = grp(h7, 6.4, 5.4, -0.4); label(pg7, "SUR LE PAPIER", 6.4, 1.6, "#ffd84a", "#071c20", 110);
      const sm7 = []; const w7 = carB(h7, "#4db8ff", 0.6); w7.position.set(-2.8, 0, -4.6); sm7.push(w7); const h7c = carB(h7, "#f4f7f6", 0.6); h7c.position.set(1.4, 0, -4.6); sm7.push(h7c); const q7 = questionMark(h7, 0.9); q7.position.set(8.8, 0, -4.6);
      ANCH.ga_org = () => V(-8.0, 7.4, 0); ANCH.ga_mer = () => V(-1.2, 3.2, 0); ANCH.ga_own = () => V(6.4, 5.2, -0.4); ANCH.ga_wil = () => V(-2.8, 2.4, -4.6); ANCH.ga_haa = () => V(1.4, 2.4, -4.6); ANCH.ga_q = () => V(8.8, 4.8, -4.6); wrapAnch(["ga_org", "ga_mer", "ga_own", "ga_wil", "ga_haa", "ga_q"], PL.gagnants); lampAt(h7, 0, 13, 6, 55);
      upd((t) => { showHero("gagnants", h7, t); show(ped7, t, K("ga_a"), null, 0.5); dropStack(cs7, t, K("ga_org"), 0.05, 2); popO(tr7, t, K("ga_org") + 0.8, 0.5, 0.9); tr7.rotation.y = t * 0.8; popO(mer7, t, K("ga_mer"), 0.5, 1.0); dropStack(cs7b, t, K("ga_mer") + 0.2, 0.05, 2); popO(ow7, t, K("ga_own"), 0.5, 0.5); show(pg7, t, K("ga_own") + 0.4, null, 0.5); sm7.forEach((c, i) => popO(c, t, K("ga_small") + i * 0.3, 0.45, 0.6)); show(q7, t, K("ga_q"), null, 0.5); q7.rotation.y = t; });

      /* ------------------------------------------------ 8 · réflexes : quatre réflexes */
      const h8 = grp(PL.reflexes); const sp8 = [-9.0, -3.0, 3.0, 9.0]; const nb8 = sp8.map((x, i) => { const d = cyl(2.6, 2.6, 0.3, "#0f3d45", 28, mat("#0f3d45", { roughness: 0.5 })); d.position.set(x, 0.15, -1.5); h8.add(d); const l = label(h8, String(i + 1), 1.6, 1.6, "#ffd84a", "#071c20", 170); l.position.set(x, 0.5, 1.5); l.rotation.x = -0.9; return d; });
      const vb8 = barC(h8, sp8[0] - 0.9, 1.4, 1.4, "#ffd84a"), pb8 = barC(h8, sp8[0] + 0.9, 1.4, 1.4, "#43e0a6"); vb8.position.z = pb8.position.z = -1.5;
      const cb8 = propM("clipboard", 3.2, h8); cb8.position.set(sp8[1] - 1.0, 0.3, -1.5); const fl8 = flagTri(h8, sp8[1] + 1.4, 0.3, -1.5);
      const ts8 = tagB(h8, "ESTIMATION", P.orange, "#071c20", 0.6, 100); ts8.position.set(sp8[2], 4.2, -1.5); const cq8 = coinStack(h8, 6, 1.0); cq8.g.position.set(sp8[2], 0.3, -1.5); const q8 = questionMark(h8, 0.6); q8.position.set(sp8[2] + 2.0, 0.8, -1.5);
      const b215 = barC(h8, sp8[3] - 1.0, 1.4, 1.4, "#ffd84a"), b2 = barC(h8, sp8[3] + 1.0, 1.4, 1.4, "#8aa0a6"); b215.position.z = b2.position.z = -1.5; const ne8 = grp(h8, sp8[3], 6.2, -1.5); label(ne8, "≠", 1.8, 1.8, "#ff6b5e", "#ffffff", 170);
      const tk8 = sp8.map((x) => { const t_ = tick(h8, P.green, 0.5); t_.position.set(x, 5.0, -1.5); return t_; });
      ANCH.rf_1 = () => V(sp8[0], 6.0, -1.5); ANCH.rf_2 = () => V(sp8[1], 4.4, -1.5); ANCH.rf_3 = () => V(sp8[2], 5.4, -1.5); ANCH.rf_4 = () => V(sp8[3], 7.4, -1.5); wrapAnch(["rf_1", "rf_2", "rf_3", "rf_4"], PL.reflexes); lampAt(h8, 0, 13, 6, 55);
      upd((t) => { showHero("reflexes", h8, t); nb8.forEach((d, i) => popO(d, t, K("rf_on") + 0.3 + i * 0.2, 0.4)); barG(vb8, t, K("rf1"), 4.6, 0.9); barG(pb8, t, K("rf1") + 0.4, 0.9, 0.9); popO(cb8, t, K("rf2"), 0.5); popO(fl8, t, K("rf2") + 0.3, 0.5);
        popO(ts8, t, K("rf3"), 0.5, 0.6); dropStack(cq8, t, K("rf3") + 0.2, 0.06, 2); show(q8, t, K("rf3") + 0.6, null, 0.5); q8.rotation.y = t; barG(b215, t, K("rf4"), 4.6, 0.9); barG(b2, t, K("rf4") + 0.4, 2.2, 0.9); show(ne8, t, K("rf4") + 0.9, null, 0.5);
        [K("rf1"), K("rf2"), K("rf3"), K("rf4")].forEach((t0, i) => popO(tk8[i], t, t0 + 1.8, 0.45, 0.5)); });

      /* ------------------------------------------------ 9 · cta : bilan, commentaire, abonnement */
      const h9 = grp(PL.cta); pedestal(h9, 9); const rc = [coinStack(h9, 12, 1.2), coinStack(h9, 9, 1.2, P.red), coinStack(h9, 7, 1.2, "#4db8ff")]; rc.forEach((c, i) => c.g.position.set(-5.5 + i * 4.0, 0, 3.4));
      const car9 = carB(h9, "#e8483c", 1.2); car9.position.set(-6.4, 0, -3.8); const tr9 = trophy(h9, 0.8); tr9.position.set(-2.8, 0, -4.0);
      const bub = grp(h9, -2.8, 9.0, 0); { put(bub, rb(5.6, 3.8, 1.2, P.cream, 0.5, mat("#f4f7f6", { roughness: 0.18 })), 0, -3.8, 0); const tail = new THREE.Mesh(new THREE.ConeGeometry(1.0, 1.8, 4), mat("#f4f7f6", { roughness: 0.18 })); tail.rotation.z = Math.PI; tail.position.set(-1.4, -4.1, 0); tail.castShadow = true; bub.add(tail); }
      const dots = [0, 1, 2].map((i) => { const d = sph(0.5, P.navy, 14, mat("#0f3a3f", { roughness: 0.3 })); d.position.set(-1.3 + i * 1.3, -1.9, 0.7); bub.add(d); return d; });
      const btn = grp(h9, 6.5, 6.4, 3); { put(btn, rb(4.4, 2.2, 1.2, P.red, 0.6, mat("#e8483c", { roughness: 0.18 })), 0, -1.1, 0); const tri = new THREE.Mesh(new THREE.ConeGeometry(0.8, 1.2, 3), mat("#ffffff", { roughness: 0.3 })); tri.rotation.z = -Math.PI / 2; tri.position.set(-1.4, -1.1, 0.7); btn.add(tri); put(btn, rb(2.2, 0.3, 0.2, P.white, 0.05), 0.8, -1.1, 0.7); }
      ANCH.ct_car = () => V(-6.4, 3.4, -3.8); ANCH.ct_coin = () => V(-1.5, 4.0, 3.4); ANCH.bubble = () => V(-2.8, 10.2, 0); ANCH.button = () => V(6.5, 8.6, 3); wrapAnch(["ct_car", "ct_coin", "bubble", "button"], PL.cta); lampAt(h9, 0, 13, 6, 55);
      upd((t) => { showHero("cta", h9, t); popO(car9, t, K("sum_on"), 0.5, 1.2); popO(tr9, t, K("sum_on") + 0.3, 0.5, 0.8); rc.forEach((c, i) => dropStack(c, t, K("sum_on") + 0.5 + i * 0.3, 0.05)); const b = pop(t, K("bubble_on"), 0.6); bub.scale.setScalar(b); bub.position.y = 9.0 + Math.sin(t * 2) * 0.2; dots.forEach((d, i) => { d.scale.setScalar(0.6 + 0.5 * Math.max(0, Math.sin(t * 5 - i * 0.9))); });
        const s = pop(t, K("button_on"), 0.6); const press = 1 - 0.12 * Math.max(0, Math.sin(clamp((t - K("press")) / 0.35) * Math.PI)); btn.scale.setScalar(s * press); btn.rotation.z = Math.sin(t * 2.4) * 0.05; });
