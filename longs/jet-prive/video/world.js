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
         JET PRIVÉ : 9 places (one per chapter), same engine as Black Friday / Noël / Formule 1
         ===================================================================== */
      const barG = (b, t, t0, h, d = 0.9, t1 = null) => { const k = eOut(prog(t, t0, d)) * (t1 == null ? 1 : 1 - eOut(prog(t, t1, 0.3))); b.visible = k > 0.01; b.scale.y = Math.max(0.001, h * k); };
      const ghostify = (g, op = 0.3) => g.traverse((o) => { if (o.material) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = op; } });
      // low-poly business jet, length along X
      const jetB = (p, col = "#f4f7f6", s = 1, acc = "#4db8ff") => { const g = grp(p); g.scale.setScalar(s); const bm = mat(col, { roughness: 0.25, metalness: 0.3 }), dk = mat("#10262b", { roughness: 0.5 }), wm = mat("#c8d2d6", { roughness: 0.4 });
        put(g, rb(5.2, 1.0, 1.0, col, 0.45, bm), 0, 1.0, 0); const nose = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.4, 16), bm); nose.rotation.z = -Math.PI / 2; nose.position.set(3.3, 1.0, 0); nose.castShadow = true; g.add(nose);
        put(g, rb(1.3, 0.12, 5.6, "#c8d2d6", 0.05, wm), 0.3, 0.85, 0); put(g, rb(0.9, 1.5, 0.14, acc, 0.05, mat(acc, { roughness: 0.4 })), -2.3, 1.9, 0); put(g, rb(0.7, 0.1, 2.0, col, 0.04, bm), -2.4, 2.6, 0);
        [-0.75, 0.75].forEach((z) => { const e_ = cyl(0.3, 0.3, 1.2, "#10262b", 14, dk); e_.rotation.z = Math.PI / 2; e_.position.set(-1.9, 1.2, z); g.add(e_); });
        [-1.2, -0.4, 0.4, 1.2].forEach((x) => [-0.51, 0.51].forEach((z) => put(g, rb(0.3, 0.24, 0.06, "#10262b", 0.04, dk), x, 1.15, z))); return g; };
      const JC = ["#4db8ff", "#ffd84a", "#8f86ff", "#ff6b5e"];

      /* ------------------------------------------------ 1 · ouverture : coûts fixes 487 k$, 11 M$ neuf, pourquoi ne pas l'acheter ? */
      const h1 = grp(PL.ouverture);
      const o1fix = barC(h1, -8.6, 2.6, 2.6, "#ff6b5e"), o1pri = barC(h1, -4.6, 2.6, 2.6, "#ffd84a"); const o1jet = jetB(h1, "#f4f7f6", 1.1); o1jet.position.set(3.2, 0.2, -3.6);
      const q1 = questionMark(h1, 0.9); q1.position.set(9.2, 0, 0.2); const o1c = coinStack(h1, 8, 1.2, P.red); o1c.g.position.set(3.2, 0, 3.8);
      ANCH.ou_fix = () => V(-8.6, 6.6, 0); ANCH.ou_pri = () => V(-4.6, 9.0, 0); ANCH.ou_jet = () => V(3.2, 4.2, -3.6); ANCH.ou_q = () => V(9.2, 4.8, 0.2); wrapAnch(["ou_fix", "ou_pri", "ou_jet", "ou_q"], PL.ouverture); lampAt(h1, 0, 13, 6, 55);
      upd((t) => { showHero("ouverture", h1, t); barG(o1fix, t, K("ou_fix"), 5.5); barG(o1pri, t, K("ou_pri"), 8.2); popO(o1jet, t, K("ou_pri") + 0.2, 0.5, 1.1); o1jet.position.y = 0.2 + Math.sin(t * 2) * 0.1; dropStack(o1c, t, K("ou_fix") + 0.3, 0.05, 2); show(q1, t, K("ou_q"), null, 0.5); q1.rotation.y = t * 0.8; });

      /* ------------------------------------------------ 2 · prix d'achat : 4 tailles, vieux prix 2020, marché 854 jets */
      const h2 = grp(PL.achat);
      const gA2 = grp(h2), gB2 = grp(h2), gC2 = grp(h2);
      const pbx = [-9.0, -5.5, -2.0, 1.5]; const pbv = [11.5, 23, 29, 75], pbc = ["#4db8ff", "#ffd84a", "#8f86ff", "#ff6b5e"]; const pb2 = pbx.map((x, i) => barC(gA2, x, 2.2, 2.2, pbc[i])); const pj2 = pbx.map((x, i) => { const j = jetB(gA2, "#f4f7f6", [0.28, 0.34, 0.4, 0.62][i], pbc[i]); j.position.set(x, 0, 4.2); return j; });
      const cb2 = [barC(gB2, -9.0, 2.0, 2.0, "#8aa0a6"), barC(gB2, -5.5, 2.0, 2.0, "#8aa0a6")]; const cbv = [2, 6.5]; const cj2 = jetB(gB2, "#f4f7f6", 0.3, "#8aa0a6"); cj2.position.set(-9.0, 0, -4.6 + 6.5); const cl2 = propM("clipboard", 3.0, gB2); cl2.position.set(1.6, 0, -4.6);
      const gu2 = barC(gC2, 3.0, 2.2, 2.2, "#ffd84a"), bo2 = barC(gC2, 6.0, 2.2, 2.2, "#4db8ff"); const tg2 = tagB(gC2, "854 JETS", P.gold, "#071c20", 0.8, 130); tg2.position.set(-1.0, 4.6, -2.0); const bl2 = coinStack(gC2, 10, 1.3); bl2.g.position.set(-1.6, 0, 4.0);
      ANCH.pr_l = () => V(-9.0, 3.2, 0); ANCH.pr_s = () => V(-5.5, 4.8, 0); ANCH.pr_g = () => V(-2.0, 5.4, 0); ANCH.pr_u = () => V(1.5, 9.8, 0); ANCH.pr_cir = () => V(-9.0, 3.4, -4.6); ANCH.pr_cj = () => V(-5.5, 5.4, -4.6); ANCH.pr_g1 = () => V(3.0, 8.4, 0); ANCH.pr_g2 = () => V(6.0, 8.4, 0); ANCH.pr_bil = () => V(-1.6, 4.6, 4.0); wrapAnch(["pr_l", "pr_s", "pr_g", "pr_u", "pr_cir", "pr_cj", "pr_g1", "pr_g2", "pr_bil"], PL.achat); lampAt(h2, 0, 13, 6, 55);
      upd((t) => { showHero("achat", h2, t); show(gA2, t, K("pr_a"), K("pr_b") - 0.1, 0.5); [K("pr_l"), K("pr_s"), K("pr_g"), K("pr_u")].forEach((t0, i) => { barG(pb2[i], t, t0, pbv[i] * 0.1); popO(pj2[i], t, K("pr_a") + 0.4 + i * 0.4, 0.5, [0.28, 0.34, 0.4, 0.62][i]); });
        show(gB2, t, K("pr_b"), K("pr_c") - 0.1, 0.5); barG(cb2[0], t, K("pr_cir"), cbv[0] * 0.5); barG(cb2[1], t, K("pr_cj"), cbv[1] * 0.5); popO(cl2, t, K("pr_b") + 0.3, 0.5); popO(cj2, t, K("pr_cir"), 0.5, 0.3);
        show(gC2, t, K("pr_c"), null, 0.5); show(tg2, t, K("pr_m"), null, 0.5); tg2.position.y = 4.6 + Math.sin(t * 2) * 0.12; barG(gu2, t, K("pr_g1"), 158 * 0.045); barG(bo2, t, K("pr_g2"), 157 * 0.045); dropStack(bl2, t, K("pr_bil"), 0.05, 2); });

      /* ------------------------------------------------ 3 · coûts fixes : équipage 311 k$, formation, hangar, assurance, gestion, autres = 487 k$ */
      const h3 = grp(PL.fixes); const U3 = 0.016;
      const gF = grp(h3), gG = grp(h3);
      const fx = [["#4db8ff", 311], ["#8f86ff", 38], ["#ffd84a", 39], ["#43e0a6", 14], ["#ff9fc2", 45], ["#8aa0a6", 40]]; const fb = fx.map((a, i) => barC(gF, -9.6 + i * 2.4, 1.8, 1.8, a[0])); const ftot = barC(gF, 7.0, 2.8, 2.8, "#ff6b5e");
      const pil3a = px(1, "#4db8ff", 1.0); gF.add(pil3a.g); pil3a.g.position.set(-9.6, 0, 3.6); const pil3b = px(3, "#4db8ff", 1.0); gF.add(pil3b.g); pil3b.g.position.set(-8.4, 0, 3.6); const jf3 = jetB(gF, "#f4f7f6", 0.5); jf3.position.set(7.0, 0, 4.4);
      const mb = [barC(gG, -3.0, 2.2, 2.2, "#ffd84a"), barC(gG, 0.0, 2.2, 2.2, "#ff9a4a"), barC(gG, 3.0, 2.2, 2.2, "#ff6b5e")]; const mbv = [618, 750, 1713]; const hg3 = shopB(gG, 9, 5, 4.6); hg3.scale.setScalar(0.4); hg3.position.set(8.0, 0, -4.6); const ny3 = tagB(gG, "NEW YORK · MIAMI", P.red, "#ffffff", 0.7, 120); ny3.position.set(8.0, 3.8, -4.6);
      ANCH.fx_crew = () => V(-9.6, 6.6, 0); ANCH.fx_tr = () => V(-7.2, 2.0, 0); ANCH.fx_han = () => V(-4.8, 2.0, 0); ANCH.fx_ins = () => V(-2.4, 1.6, 0); ANCH.fx_man = () => V(0.0, 2.2, 0); ANCH.fx_oth = () => V(2.4, 2.1, 0); ANCH.fx_tot = () => V(7.0, 9.4, 0); ANCH.fx_mid = () => V(-3.0, 4.2, -4.6); ANCH.fx_sup = () => V(0.0, 4.8, -4.6); ANCH.fx_ulr = () => V(3.0, 9.0, -4.6); wrapAnch(["fx_crew", "fx_tr", "fx_han", "fx_ins", "fx_man", "fx_oth", "fx_tot", "fx_mid", "fx_sup", "fx_ulr"], PL.fixes); lampAt(h3, 0, 13, 6, 55);
      upd((t) => { showHero("fixes", h3, t); show(gF, t, K("fx_a"), K("fx_b") - 0.1, 0.5); const ft = [K("fx_crew"), K("fx_tr"), K("fx_han"), K("fx_ins"), K("fx_man"), K("fx_oth")]; fb.forEach((b, i) => barG(b, t, ft[i], fx[i][1] * U3)); barG(ftot, t, K("fx_tot"), 487 * U3); popO(pil3a.g, t, K("fx_a") + 0.3, 0.4, 1.0); popO(pil3b.g, t, K("fx_a") + 0.5, 0.4, 1.0); popO(jf3, t, K("fx_a") + 0.7, 0.5, 0.5);
        show(gG, t, K("fx_b"), null, 0.5); const mt = [K("fx_mid"), K("fx_sup"), K("fx_ulr")]; mb.forEach((b, i) => barG(b, t, mt[i], mbv[i] * 0.0045)); popO(hg3, t, K("fx_loc"), 0.5, 0.4); show(ny3, t, K("fx_loc") + 0.2, null, 0.5); ny3.position.y = 3.8 + Math.sin(t * 2) * 0.1; });

      /* ------------------------------------------------ 4 · coûts variables : 3 370 $/h, classes, coût annuel, prix de l'heure à 100/200/400 h */
      const h4 = grp(PL.variables); const U4 = 0.0026;
      const gV = grp(h4), gW = grp(h4), gY = grp(h4), gH = grp(h4);
      const vx = [["#ff6b5e", 1490], ["#4db8ff", 800], ["#8f86ff", 600], ["#ffd84a", 400], ["#8aa0a6", 113]]; const vb = vx.map((a, i) => barC(gV, -9.6 + i * 2.4, 1.8, 1.8, a[0])); const vtot = barC(gV, 4.6, 2.8, 2.8, "#f4f7f6"); const fu4 = tagB(gV, "7,66 $/GAL", "#ffd84a", "#071c20", 0.55, 100); fu4.position.set(-7.2, 5.6, 3.4); const clk4 = propM("wall_clock", 2.2, gV); clk4.position.set(8.8, 0.2, -3.0);
      const cx = [4348, 5238, 6637, 8865]; const cb = cx.map((v, i) => barC(gW, -6.0 + i * 3.0, 2.2, 2.2, ["#4db8ff", "#ffd84a", "#8f86ff", "#ff6b5e"][i]));
      const ay = [1.16, 1.5, 1.82, 2.4, 3.49]; const yb = ay.map((v, i) => barC(gY, -9.0 + i * 3.0, 2.2, 2.2, ["#4db8ff", "#f4f7f6", "#ffd84a", "#8f86ff", "#ff6b5e"][i])); const yj = jetB(gY, "#f4f7f6", 0.5); yj.position.set(7.0, 0, 3.0);
      const hv = [8310, 5870, 4610]; const hb = hv.map((v, i) => barC(gH, -5.0 + i * 3.4, 2.4, 2.4, ["#ff6b5e", "#ffd84a", "#43e0a6"][i])); const pie4 = pieMake(gH, [[0.45, P.red], [0.55, "#3a5a64"]], 2.2, 0.3); pie4.g.position.set(8.0, 0, 0); const jh4 = jetB(gH, "#f4f7f6", 0.55); jh4.position.set(-8.6, 0, 3.4);
      ANCH.va_fuel = () => V(-9.6, 5.8, 0); ANCH.va_mai = () => V(-7.2, 3.9, 0); ANCH.va_eng = () => V(-4.8, 3.3, 0); ANCH.va_fee = () => V(-2.4, 2.8, 0); ANCH.va_oth = () => V(0.0, 1.8, 0); ANCH.va_tot = () => V(4.6, 10.0, 0); ANCH.va_h1 = () => V(-5.0, 9.4, 0); ANCH.va_h2 = () => V(-1.6, 7.0, 0); ANCH.va_h3 = () => V(1.8, 5.8, 0); ANCH.va_pie = () => V(8.0, 3.2, 0); wrapAnch(["va_fuel", "va_mai", "va_eng", "va_fee", "va_oth", "va_tot", "va_h1", "va_h2", "va_h3", "va_pie"], PL.variables); lampAt(h4, 0, 13, 6, 55);
      upd((t) => { showHero("variables", h4, t); show(gV, t, K("va_a"), K("va_cls") - 0.1, 0.5); const vt = [K("va_fuel"), K("va_mai"), K("va_eng"), K("va_fee"), K("va_oth")]; vb.forEach((b, i) => barG(b, t, vt[i], vx[i][1] * U4)); barG(vtot, t, K("va_tot"), 3373 * U4); show(fu4, t, K("va_fuel") + 0.8, null, 0.5); fu4.position.y = 5.6 + Math.sin(t * 2) * 0.1; popO(clk4, t, K("va_a") + 0.3, 0.5, 1.0);
        show(gW, t, K("va_cls"), K("va_b") - 0.1, 0.5); const cts = [K("va_c1"), K("va_c2"), K("va_c3"), K("va_c4")]; cb.forEach((b, i) => barG(b, t, cts[i], cx[i] * 0.0009));
        show(gY, t, K("va_b"), K("va_d") - 0.1, 0.5); const yt = [K("va_y1"), K("va_y2"), K("va_y3"), K("va_y4"), K("va_y5")]; yb.forEach((b, i) => barG(b, t, yt[i], ay[i] * 2.2)); popO(yj, t, K("va_b") + 0.3, 0.5, 0.5);
        show(gH, t, K("va_d"), null, 0.5); popO(jh4, t, K("va_d") + 0.3, 0.5, 0.55); const ht = [K("va_h1"), K("va_h2"), K("va_h3")]; hb.forEach((b, i) => barG(b, t, ht[i], hv[i] * 0.0009)); show(pie4.g, t, K("va_fix"), null, 0.5); });

      /* ------------------------------------------------ 5 · perte de valeur : -35 % en 5 ans, 770 k$/an, 2 M$ par an, coût d'opportunité */
      const h5 = grp(PL.valeur);
      const gD = grp(h5), gE = grp(h5), gO = grp(h5);
      const nb5 = barC(gD, -8.0, 2.4, 2.4, "#ffd84a"), ob5 = barC(gD, -4.5, 2.4, 2.4, "#8aa0a6"); const ad5 = arrowDown(gD, P.red, 1.2); ad5.position.set(-6.2, 6.2, 0); const lc5 = coinStack(gD, 10, 1.4, P.red); lc5.g.position.set(1.0, 0, 3.8); const yj5 = jetB(gD, "#f4f7f6", 0.45, "#ffd84a"); yj5.position.set(-8.0, 0, 4.2);
      const eb5 = barC(gE, 3.6, 2.4, 2.4, "#4db8ff"), tb5 = barC(gE, 7.2, 2.4, 2.4, "#ff6b5e"); const st5 = tagB(gE, "≈ 2 M$ / AN", P.red, "#ffffff", 0.9, 130); st5.position.set(1.0, 6.6, -4.2);
      const cq5 = coinStack(gO, 12, 1.3); cq5.g.position.set(-5.0, 0, -4.4); ghostify(cq5.g, 0.35); const qq5 = questionMark(gO, 0.9); qq5.position.set(-5.0, 0, -4.4); const rn5 = propM("clipboard", 3.0, gO); rn5.position.set(3.2, 0, -4.4); const rt5 = tagB(gO, "RÉNOVATIONS", P.orange, "#071c20", 0.6, 100); rt5.position.set(3.2, 4.2, -4.4);
      ANCH.dp_val = () => V(-8.0, 7.4, 0); ANCH.dp_loss = () => V(-4.5, 4.6, 0); ANCH.dp_yr = () => V(1.0, 4.4, 3.8); ANCH.dp_ex = () => V(3.6, 4.6, 0); ANCH.dp_tot = () => V(7.2, 7.6, 0); ANCH.dp_opp = () => V(-5.0, 4.2, -4.4); wrapAnch(["dp_val", "dp_loss", "dp_yr", "dp_ex", "dp_tot", "dp_opp"], PL.valeur); lampAt(h5, 0, 13, 6, 55);
      upd((t) => { showHero("valeur", h5, t); show(gD, t, K("dp_a"), K("dp_ex") - 0.1, 0.5); barG(nb5, t, K("dp_a") + 0.3, 11 * 0.5); barG(ob5, t, K("dp_35"), 7.15 * 0.5); popO(yj5, t, K("dp_a") + 0.4, 0.5, 0.45); popO(ad5, t, K("dp_loss"), 0.5, 1.2); ad5.position.y = 6.2 + Math.sin(t * 2.5) * 0.15; dropStack(lc5, t, K("dp_yr"), 0.05, 2);
        show(gE, t, K("dp_ex"), null, 0.5); barG(eb5, t, K("dp_ex"), 1.16 * 2.0); barG(tb5, t, K("dp_tot"), 1.93 * 2.0); show(st5, t, K("dp_tot") + 0.4, null, 0.5); st5.position.y = 6.6 + Math.sin(t * 2) * 0.12;
        show(gO, t, K("dp_opp"), null, 0.5); dropStack(cq5, t, K("dp_opp"), 0.05, 2); qq5.rotation.y = t; popO(rn5, t, K("dp_ren"), 0.5); show(rt5, t, K("dp_ren") + 0.2, null, 0.5); });

      /* ------------------------------------------------ 6 · posséder, affréter ou partager */
      const h6 = grp(PL.options);
      const gCh = grp(h6), gPt = grp(h6), gBk = grp(h6);
      const ch6j = jetB(gCh, "#f4f7f6", 0.5, "#4db8ff"); ch6j.position.set(-9.6, 0, 3.6); const ch6 = barC(gCh, -6.0, 2.4, 2.4, "#4db8ff"), fc6 = barC(gCh, -2.8, 2.4, 2.4, "#43e0a6");
      const cd6 = tagB(gPt, "CARTE DE JET", P.gold, "#071c20", 0.8, 130); cd6.position.set(-6.0, 3.4, -4.6); const pa6 = pieMake(gPt, [[0.125, P.gold], [0.875, "#3a5a64"]], 2.0, 0.3); pa6.g.position.set(0.0, 0, -4.6); const pb6 = pieMake(gPt, [[0.0625, "#8f86ff"], [0.9375, "#3a5a64"]], 2.0, 0.3); pb6.g.position.set(4.4, 0, -4.6);
      const lo6 = barC(gBk, 2.0, 2.4, 2.4, "#4db8ff"), hi6 = barC(gBk, 5.6, 2.4, 2.4, "#43e0a6"); const ck6 = tick(gBk, P.green, 0.7); ck6.position.set(5.6, 9.4, 0); const jk6 = jetB(gBk, "#f4f7f6", 0.45, "#43e0a6"); jk6.position.set(9.4, 0, 3.4);
      ANCH.al_ch = () => V(-9.6, 4.4, 3.6); ANCH.al_q = () => V(-6.0, 10.2, 0); ANCH.al_fc = () => V(-2.8, 2.6, 0); ANCH.al_card = () => V(-6.0, 5.6, -4.6); ANCH.al_fr = () => V(2.2, 4.2, -4.6); ANCH.al_lo = () => V(2.0, 5.6, 0); ANCH.al_hi = () => V(5.6, 9.2, 0); wrapAnch(["al_ch", "al_q", "al_fc", "al_card", "al_fr", "al_lo", "al_hi"], PL.options); lampAt(h6, 0, 13, 6, 55);
      upd((t) => { showHero("options", h6, t); show(gCh, t, K("al_a"), K("al_b") - 0.1, 0.5); popO(ch6j, t, K("al_ch"), 0.5, 0.5); barG(ch6, t, K("al_q"), 21 * 0.4); barG(fc6, t, K("al_fc"), 3.15 * 0.4);
        show(gPt, t, K("al_card") - 0.2, K("al_b") - 0.1, 0.5); cd6.position.y = 3.4 + Math.sin(t * 2) * 0.12; show(pa6.g, t, K("al_fr"), null, 0.5); show(pb6.g, t, K("al_fr") + 0.6, null, 0.5);
        show(gBk, t, K("al_b"), null, 0.5); barG(lo6, t, K("al_lo"), 3.5, 0.9); barG(hi6, t, K("al_hi"), 7.0, 0.9); popO(ck6, t, K("al_hi") + 0.8, 0.45, 0.7); popO(jk6, t, K("al_hi") + 0.2, 0.5, 0.45); });

      /* ------------------------------------------------ 7 · qui gagne : constructeurs, gestion, vendeurs d'heures, propriétaire */
      const h7 = grp(PL.gagnants);
      const fa7 = factoryB(h7); fa7.scale.setScalar(0.5); fa7.position.set(-8.4, 0, -0.4); const cj7 = jetB(h7, "#f4f7f6", 0.4); cj7.position.set(-8.0, 0, 4.0); const cs7 = coinStack(h7, 14, 1.2); cs7.g.position.set(-8.4, 0, -4.4);
      const sh7 = shopB(h7, 9, 5, 4.6); sh7.scale.setScalar(0.45); sh7.position.set(-1.6, 0, -0.4); const cs7b = coinStack(h7, 8, 1.0); cs7b.g.position.set(-1.6, 0, 3.8);
      const hr7 = tagB(h7, "HEURES DE VOL", P.gold, "#071c20", 0.8, 130); hr7.position.set(5.0, 4.4, 0); const cs7c = coinStack(h7, 8, 1.0); cs7c.g.position.set(5.0, 0, 3.4);
      const ow7 = px(1, "#4db8ff", 1.2); h7.add(ow7.g); ow7.g.position.set(9.2, 0, -3.8); const q7 = questionMark(h7, 0.8); q7.position.set(9.2, 0, 0.4); const lj7 = jetB(h7, "#c8d2d6", 0.4); lj7.position.set(9.2, 0, 3.6); ghostify(lj7, 0.4);
      ANCH.ga_con = () => V(-8.4, 6.4, -0.4); ANCH.ga_man = () => V(-1.6, 6.6, -0.4); ANCH.ga_cha = () => V(5.0, 6.2, 0); ANCH.ga_own = () => V(9.2, 3.8, -3.8); ANCH.ga_q = () => V(9.2, 5.0, 0.4); wrapAnch(["ga_con", "ga_man", "ga_cha", "ga_own", "ga_q"], PL.gagnants); lampAt(h7, 0, 13, 6, 55);
      upd((t) => { showHero("gagnants", h7, t); popO(fa7, t, K("ga_con"), 0.5, 0.5); popO(cj7, t, K("ga_con") + 0.3, 0.5, 0.4); dropStack(cs7, t, K("ga_bk"), 0.05, 2); popO(sh7, t, K("ga_man"), 0.5, 0.45); dropStack(cs7b, t, K("ga_man") + 0.4, 0.05, 2); show(hr7, t, K("ga_cha"), null, 0.5); hr7.position.y = 4.4 + Math.sin(t * 2) * 0.12; dropStack(cs7c, t, K("ga_cha") + 0.4, 0.05, 2); popO(ow7.g, t, K("ga_own"), 0.45, 1.2); popO(lj7, t, K("ga_own") + 0.3, 0.5, 0.4); show(q7, t, K("ga_q"), null, 0.5); q7.rotation.y = t; });

      /* ------------------------------------------------ 8 · réflexes : quatre réflexes */
      const h8 = grp(PL.reflexes); const sp8 = [-9.0, -3.0, 3.0, 9.0]; const nb8 = sp8.map((x, i) => { const d = cyl(2.6, 2.6, 0.3, "#0f3d45", 28, mat("#0f3d45", { roughness: 0.5 })); d.position.set(x, 0.15, -1.5); h8.add(d); const l = label(h8, String(i + 1), 1.6, 1.6, "#ffd84a", "#071c20", 170); l.position.set(x, 0.5, 1.5); l.rotation.x = -0.9; return d; });
      const vb8 = barC(h8, sp8[0] - 0.9, 1.4, 1.4, "#ffd84a"), pb8 = barC(h8, sp8[0] + 0.9, 1.4, 1.4, "#ff6b5e"); vb8.position.z = pb8.position.z = -1.5;
      const ub8 = barC(h8, sp8[1] - 0.9, 1.4, 1.4, "#ff6b5e"), ub9 = barC(h8, sp8[1] + 0.9, 1.4, 1.4, "#43e0a6"); ub8.position.z = ub9.position.z = -1.5;
      const ts8 = tagB(h8, "QUI PUBLIE ?", P.orange, "#071c20", 0.7, 110); ts8.position.set(sp8[2], 4.4, -1.5); const cl8 = propM("clipboard", 3.0, h8); cl8.position.set(sp8[2] - 0.6, 0.3, -1.5); const q8 = questionMark(h8, 0.6); q8.position.set(sp8[2] + 2.0, 0.8, -1.5);
      const cq8 = coinStack(h8, 10, 1.0); cq8.g.position.set(sp8[3] - 1.0, 0.3, -1.5); const ar8 = arrowUp(h8, P.green, 0.9); ar8.position.set(sp8[3] + 1.4, 0.3, -1.5);
      const tk8 = sp8.map((x) => { const t_ = tick(h8, P.green, 0.5); t_.position.set(x, 5.0, -1.5); return t_; });
      ANCH.rf_1 = () => V(sp8[0], 6.4, -1.5); ANCH.rf_2 = () => V(sp8[1], 4.8, -1.5); ANCH.rf_3 = () => V(sp8[2], 5.6, -1.5); ANCH.rf_4 = () => V(sp8[3], 4.4, -1.5); wrapAnch(["rf_1", "rf_2", "rf_3", "rf_4"], PL.reflexes); lampAt(h8, 0, 13, 6, 55);
      upd((t) => { showHero("reflexes", h8, t); nb8.forEach((d, i) => popO(d, t, K("rf_on") + 0.3 + i * 0.2, 0.4)); barG(vb8, t, K("rf1"), 5.0, 0.9); barG(pb8, t, K("rf1") + 0.4, 1.6, 0.9); barG(ub8, t, K("rf2"), 4.6, 0.9); barG(ub9, t, K("rf2") + 0.4, 1.8, 0.9);
        popO(ts8, t, K("rf3"), 0.5, 0.7); popO(cl8, t, K("rf3") + 0.2, 0.5); show(q8, t, K("rf3") + 0.6, null, 0.5); q8.rotation.y = t; dropStack(cq8, t, K("rf4"), 0.06, 2); popO(ar8, t, K("rf4") + 0.5, 0.5, 0.9);
        [K("rf1"), K("rf2"), K("rf3"), K("rf4")].forEach((t0, i) => popO(tk8[i], t, t0 + 1.8, 0.45, 0.5)); });

      /* ------------------------------------------------ 9 · cta : bilan, commentaire, abonnement */
      const h9 = grp(PL.cta); pedestal(h9, 9); const rc = [coinStack(h9, 12, 1.2), coinStack(h9, 9, 1.2, P.red), coinStack(h9, 7, 1.2, "#4db8ff")]; rc.forEach((c, i) => c.g.position.set(-5.5 + i * 4.0, 0, 3.4));
      const car9 = jetB(h9, "#f4f7f6", 1.0); car9.position.set(-6.4, 0, -3.8);
      const bub = grp(h9, -2.8, 9.0, 0); { put(bub, rb(5.6, 3.8, 1.2, P.cream, 0.5, mat("#f4f7f6", { roughness: 0.18 })), 0, -3.8, 0); const tail = new THREE.Mesh(new THREE.ConeGeometry(1.0, 1.8, 4), mat("#f4f7f6", { roughness: 0.18 })); tail.rotation.z = Math.PI; tail.position.set(-1.4, -4.1, 0); tail.castShadow = true; bub.add(tail); }
      const dots = [0, 1, 2].map((i) => { const d = sph(0.5, P.navy, 14, mat("#0f3a3f", { roughness: 0.3 })); d.position.set(-1.3 + i * 1.3, -1.9, 0.7); bub.add(d); return d; });
      const btn = grp(h9, 6.5, 6.4, 3); { put(btn, rb(4.4, 2.2, 1.2, P.red, 0.6, mat("#e8483c", { roughness: 0.18 })), 0, -1.1, 0); const tri = new THREE.Mesh(new THREE.ConeGeometry(0.8, 1.2, 3), mat("#ffffff", { roughness: 0.3 })); tri.rotation.z = -Math.PI / 2; tri.position.set(-1.4, -1.1, 0.7); btn.add(tri); put(btn, rb(2.2, 0.3, 0.2, P.white, 0.05), 0.8, -1.1, 0.7); }
      ANCH.ct_car = () => V(-6.4, 3.6, -3.8); ANCH.ct_coin = () => V(-1.5, 4.0, 3.4); ANCH.bubble = () => V(-2.8, 10.2, 0); ANCH.button = () => V(6.5, 8.6, 3); wrapAnch(["ct_car", "ct_coin", "bubble", "button"], PL.cta); lampAt(h9, 0, 13, 6, 55);
      upd((t) => { showHero("cta", h9, t); popO(car9, t, K("sum_on"), 0.5, 1.0); rc.forEach((c, i) => dropStack(c, t, K("sum_on") + 0.5 + i * 0.3, 0.05)); const b = pop(t, K("bubble_on"), 0.6); bub.scale.setScalar(b); bub.position.y = 9.0 + Math.sin(t * 2) * 0.2; dots.forEach((d, i) => { d.scale.setScalar(0.6 + 0.5 * Math.max(0, Math.sin(t * 5 - i * 0.9))); });
        const s = pop(t, K("button_on"), 0.6); const press = 1 - 0.12 * Math.max(0, Math.sin(clamp((t - K("press")) / 0.35) * Math.PI)); btn.scale.setScalar(s * press); btn.rotation.z = Math.sin(t * 2.4) * 0.05; });
