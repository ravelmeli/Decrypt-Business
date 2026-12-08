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
         NOËL 2026 : 10 places (one per chapter), same engine as Black Friday
         ===================================================================== */
      const barG = (b, t, t0, h, d = 0.9, t1 = null) => { const k = eOut(prog(t, t0, d)) * (t1 == null ? 1 : 1 - eOut(prog(t, t1, 0.3))); b.visible = k > 0.01; b.scale.y = Math.max(0.001, h * k); };
      const ghostify = (g, op = 0.3) => g.traverse((o) => { if (o.material) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = op; } });
      const treeMk = (p, s = 1) => { const g = grp(p); g.scale.setScalar(s); put(g, rb(0.7, 1.2, 0.7, "#7a4b2a", 0.05, mat("#7a4b2a", { roughness: 0.8 })), 0, 0, 0);
        [[2.6, 2.4, 1.0], [2.1, 2.2, 2.4], [1.6, 2.0, 3.7]].forEach(([r, h, y]) => { const c = new THREE.Mesh(new THREE.ConeGeometry(r, h, 16), mat("#2f9e5a", { roughness: 0.7 })); c.position.y = y + h / 2; c.castShadow = true; g.add(c); });
        const st = sph(0.35, P.gold, 10, emis(P.gold, 1.2)); st.position.y = 6.2; g.add(st); [[-0.9, 2.0], [1.0, 3.2], [-0.5, 4.4]].forEach(([x, y], i) => { const b = sph(0.22, [P.red, P.gold, "#4db8ff"][i], 8, emis([P.red, P.gold, "#4db8ff"][i], 0.6)); b.position.set(x, y, 1.1); g.add(b); }); return g; };

      /* ------------------------------------------------ 1 · ouverture : 581 € mais 7 cadeaux au lieu de 9 */
      const h1 = grp(PL.ouverture); const U1 = 0.011;
      const o1bar = barC(h1, -8.2, 2.6, 2.6, "#ffd84a"); const o1up = arrowUp(h1, P.green, 1.0); o1up.position.set(-4.8, 0, 0);
      const g25 = [], g26 = []; for (let i = 0; i < 9; i++) { const g = giftB(h1, "#6f8a90", 0.8); g.position.set(-0.6 + (i % 3) * 1.5, 0, -3.0 + Math.floor(i / 3) * 1.5); g25.push(g); }
      const c26 = [P.red, "#43e0a6", "#4db8ff", "#ff9fc2", "#8f86ff", P.gold, "#ff9a4a"]; for (let i = 0; i < 7; i++) { const g = giftB(h1, c26[i], 1.25); g.position.set(5.4 + (i % 3) * 2.0, 0, -3.0 + Math.floor(i / 3) * 2.0); g26.push(g); }
      const q1 = questionMark(h1, 0.9); q1.position.set(1.8, 0, 4.2);
      ANCH.ou_bar = () => V(-8.2, 6.8, 0); ANCH.ou_up = () => V(-4.8, 4.6, 0); ANCH.ou_g7 = () => V(7.4, 3.2, -2.0); ANCH.ou_g9 = () => V(0.9, 2.6, -2.2); ANCH.ou_q = () => V(1.8, 4.8, 4.2); wrapAnch(["ou_bar", "ou_up", "ou_g7", "ou_g9", "ou_q"], PL.ouverture); lampAt(h1, 0, 13, 6, 55);
      upd((t) => { showHero("ouverture", h1, t); barG(o1bar, t, K("ou_581"), 581 * U1); popO(o1up, t, K("ou_90"), 0.5, 1.0); o1up.position.y = Math.sin(t * 2.5) * 0.15; g26.forEach((g, i) => popO(g, t, K("ou_g7") + i * 0.1, 0.4)); g25.forEach((g, i) => popO(g, t, K("ou_g9") + i * 0.08, 0.4)); show(q1, t, K("ou_q"), null, 0.5); q1.rotation.y = t * 0.8; });

      /* ------------------------------------------------ 2 · budget : moyenne, médiane, 2025, 63 %, un tiers */
      const h2 = grp(PL.budget); const U2 = 0.011;
      const bAv = barC(h2, -9.0, 2.2, 2.2, "#ffd84a"), bMe = barC(h2, -5.8, 2.2, 2.2, "#4db8ff"), bOl = barC(h2, -2.6, 2.2, 2.2, "#8aa0a6");
      const cw2 = []; for (let i = 0; i < 10; i++) { const p_ = px(i, i < 5 ? "#4db8ff" : "#ffd84a", 0.85); h2.add(p_.g); p_.g.position.set(-5.0 + i * 1.1, 0, 4.6); cw2.push(p_); }
      const split2 = rb(0.14, 4.2, 0.14, P.red, 0.03, mat(P.red, { roughness: 0.4 })); split2.position.set(-0.05, 0, 4.6); h2.add(split2);
      const rich2 = [coinStack(h2, 8, 0.7), coinStack(h2, 6, 0.7)]; rich2[0].g.position.set(-5.0 + 8 * 1.1, 0, 3.4); rich2[1].g.position.set(-5.0 + 9 * 1.1, 0, 3.4);
      const p63 = pieMake(h2, [[0.63, P.red], [0.37, "#3a5a64"]], 2.2, 0.3); p63.g.position.set(5.4, 0, -2.2); const p33 = pieMake(h2, [[0.333, P.gold], [0.667, "#3a5a64"]], 2.2, 0.3); p33.g.position.set(9.8, 0, -2.2);
      ANCH.bu_av = () => V(-9.0, 7.6, 0); ANCH.bu_me = () => V(-5.8, 5.4, 0); ANCH.bu_ol = () => V(-2.6, 6.4, 0); ANCH.bu_sp = () => V(-0.05, 4.8, 4.6); ANCH.bu_rich = () => V(4.9, 4.4, 3.4); ANCH.bu_p63 = () => V(5.4, 2.8, -2.2); ANCH.bu_p33 = () => V(9.8, 2.8, -2.2); wrapAnch(["bu_av", "bu_me", "bu_ol", "bu_sp", "bu_rich", "bu_p63", "bu_p33"], PL.budget); lampAt(h2, 0, 13, 6, 55);
      upd((t) => { showHero("budget", h2, t); barG(bAv, t, K("bu_avg"), 581 * U2); barG(bMe, t, K("bu_med"), 400 * U2); barG(bOl, t, K("bu_old"), 491 * U2);
        cw2.forEach((p_, i) => { const k = pop(t, K("bu_split") - 0.6 + i * 0.06, 0.4); const big = i >= 8 ? 1 + 0.5 * eOut(prog(t, K("bu_few"), 0.6)) : 1; p_.g.visible = k > 0.01; p_.g.scale.setScalar(0.85 * k * big); }); show(split2, t, K("bu_split"), null, 0.4);
        rich2.forEach((c, i) => { dropStack(c, t, K("bu_few") + i * 0.2, 0.06, 2); }); show(p63.g, t, K("bu_p63"), null, 0.5); show(p33.g, t, K("bu_third"), null, 0.5); });

      /* ------------------------------------------------ 3 · jouets : cadeaux 340 / 297, Circana, calendrier, licences */
      const h3 = grp(PL.jouets);
      const gA = grp(h3), gB = grp(h3), gC = grp(h3), gD = grp(h3);
      const jb1 = barC(gA, -8.4, 2.0, 2.0, "#ffd84a"), jb2 = barC(gA, -5.6, 2.0, 2.0, "#8aa0a6"), jb3 = barC(gA, -0.8, 2.0, 2.0, "#ffd84a"), jb4 = barC(gA, 2.0, 2.0, 2.0, "#8aa0a6");
      const p30 = pieMake(gA, [[0.3, P.green], [0.7, "#3a5a64"]], 1.9, 0.3); p30.g.position.set(7.6, 0, 0);
      const pile3 = []; for (let i = 0; i < 10; i++) { const g = giftB(gB, [P.red, "#43e0a6", "#4db8ff", "#ff9fc2", P.gold][i % 5], 1.0 + (i % 3) * 0.15); g.position.set(-3.5 + (i % 5) * 1.7, 0, -1.2 + Math.floor(i / 5) * 2.0); pile3.push(g); }
      const ar3 = arrowUp(gB, P.green, 1.3); ar3.position.set(-8.0, 0, 0); const sg3 = grp(gB, 6.8, 6.0, 0); label(sg3, "5 Md €", 5.4, 2.2, "#ffd84a", "#071c20", 170); const qm3 = questionMark(gB, 0.8); qm3.position.set(10.6, 0, 0);
      const cal3 = calendar(gC); cal3.g.scale.setScalar(1.1); cal3.g.position.set(-1.0, 2.9, -1.0); const p43 = pieMake(gC, [[0.43, P.red], [0.57, "#3a5a64"]], 2.2, 0.3); p43.g.position.set(8.4, 0, 2.4);
      const pl3 = pieMake(gD, [[0.33, P.gold], [0.67, "#3a5a64"]], 2.0, 0.3); pl3.g.position.set(-8.2, 0, 0); const ar3b = arrowUp(gD, P.green, 1.3); ar3b.position.set(-3.4, 0, 0); const pa3 = pieMake(gD, [[0.34, "#4db8ff"], [0.66, "#3a5a64"]], 2.0, 0.3); pa3.g.position.set(1.8, 0, 0); const ps3 = pieMake(gD, [[0.483, P.gold], [0.517, "#3a5a64"]], 2.0, 0.3); ps3.g.position.set(7.8, 0, 0);
      ANCH.ju_340 = () => V(-8.4, 6.8, 0); ANCH.ju_297 = () => V(-5.6, 5.8, 0); ANCH.ju_49 = () => V(-0.8, 5.4, 0); ANCH.ju_33 = () => V(2.0, 3.8, 0); ANCH.ju_p30 = () => V(7.6, 2.6, 0); ANCH.ju_arrow = () => V(-8.0, 5.4, 0); ANCH.ju_sign = () => V(6.8, 7.4, 0); ANCH.ju_qm = () => V(10.6, 5.6, 0); ANCH.ju_cal = () => V(-1.0, 5.8, -1.0); ANCH.ju_p43 = () => V(8.4, 2.8, 2.4); ANCH.ju_lic = () => V(-8.2, 2.8, 0); ANCH.ju_card = () => V(-3.4, 5.6, 0); ANCH.ju_12 = () => V(1.8, 2.8, 0); ANCH.ju_spe = () => V(7.8, 2.8, 0);
      wrapAnch(["ju_340", "ju_297", "ju_49", "ju_33", "ju_p30", "ju_arrow", "ju_sign", "ju_qm", "ju_cal", "ju_p43", "ju_lic", "ju_card", "ju_12", "ju_spe"], PL.jouets); lampAt(h3, 0, 13, 6, 55);
      upd((t) => { showHero("jouets", h3, t); show(gA, t, K("ju_a"), K("ju_b") - 0.1, 0.5); show(gB, t, K("ju_b"), K("ju_c") - 0.1, 0.5); show(gC, t, K("ju_c"), K("ju_d") - 0.1, 0.5); show(gD, t, K("ju_d"), null, 0.5);
        barG(jb1, t, K("ju_340"), 340 * 0.018); barG(jb2, t, K("ju_297"), 297 * 0.018); barG(jb3, t, K("ju_49"), 49 * 0.1); barG(jb4, t, K("ju_33"), 33 * 0.1); show(p30.g, t, K("ju_p30"), null, 0.5);
        pile3.forEach((g, i) => popO(g, t, K("ju_b") + 0.2 + i * 0.1, 0.4)); popO(ar3, t, K("ju_11"), 0.5, 1.3); ar3.position.y = Math.sin(t * 2.5) * 0.15; show(sg3, t, K("ju_5"), null, 0.5); show(qm3, t, K("ju_proj"), null, 0.5); qm3.rotation.y = t;
        cal3.cells.forEach((c, i) => { const k = pop(t, K("ju_c") + 0.2 + i * 0.05, 0.35); c.scale.setScalar(Math.max(k, 0.001)); const hot = i >= 10 && t >= K("ju_nov"); c.material = mat(hot ? P.red : "#cfe8f5", { roughness: 0.5 }); c.position.z = 0.2 + (hot ? 0.25 + 0.1 * Math.sin(t * 4) : 0); }); show(p43.g, t, K("ju_43"), null, 0.5);
        show(pl3.g, t, K("ju_d") + 0.4, null, 0.5); popO(ar3b, t, K("ju_card"), 0.5, 1.3); ar3b.position.y = Math.sin(t * 2.5 + 1) * 0.15; show(pa3.g, t, K("ju_12"), null, 0.5); show(ps3.g, t, K("ju_spe"), null, 0.5); });

      /* ------------------------------------------------ 4 · prix : un jouet à 40 €, TVA 6,67 €, 33 € inconnus */
      const h4 = grp(PL.prix); const U4 = 0.15;
      const tag4 = tagB(h4, "40 €", "#ffd84a", "#071c20", 1.3, 160); tag4.position.set(0, 5.2, -4.2);
      const fac4 = factoryB(h4); fac4.scale.setScalar(0.5); fac4.position.set(-9.4, 0, -1.0); const shp4 = shopB(h4, 7, 4, 3.6); shp4.scale.setScalar(0.6); shp4.position.set(-2.8, 0, -1.4); const by4 = px(2, "#4db8ff", 1.1); h4.add(by4.g); by4.g.position.set(3.0, 0, 0.4);
      const fl4a = flow(h4, [-7.4, 1.4, -1.0], [-5.2, 1.4, -1.0], P.gold, 3), fl4b = flow(h4, [-0.6, 1.4, -1.0], [2.2, 1.4, 0.2], P.gold, 3);
      const tv4 = rb(2.6, 1, 2.6, P.red, 0.1, mat(P.red, { roughness: 0.35 })); tv4.position.set(8.2, 0, -1.0); h4.add(tv4); const rs4 = rb(2.6, 1, 2.6, "#5b7b84", 0.1, mat("#5b7b84", { roughness: 0.4 })); h4.add(rs4); const q4 = questionMark(h4, 0.7); q4.position.set(8.2, 5.4, -1.0);
      ANCH.pr_tag = () => V(0, 4.2, -4.2); ANCH.pr_fab = () => V(-9.4, 3.4, -1.0); ANCH.pr_dis = () => V(-2.8, 3.6, -1.4); ANCH.pr_tva = () => V(8.2, 0.9, -1.0); ANCH.pr_rest = () => V(8.2, 4.2, -1.0); ANCH.pr_q = () => V(8.2, 6.6, -1.0); wrapAnch(["pr_tag", "pr_fab", "pr_dis", "pr_tva", "pr_rest", "pr_q"], PL.prix); lampAt(h4, 0, 13, 6, 55);
      upd((t) => { showHero("prix", h4, t); show(tag4, t, K("pr_tag"), null, 0.5); tag4.position.y = 5.2 + Math.sin(t * 2) * 0.12; popO(fac4, t, K("pr_fab"), 0.5, 0.5); popO(shp4, t, K("pr_dis"), 0.5, 0.6); popO(by4.g, t, K("pr_dis") + 0.3, 0.5, 1.1); fl4a.upd(t, K("pr_fab") + 0.4); fl4b.upd(t, K("pr_dis") + 0.6);
        const kt = eOut(prog(t, K("pr_vat"), 0.8)); tv4.visible = kt > 0.01; tv4.scale.y = Math.max(0.001, 6.67 * U4 * kt); const kr = eOut(prog(t, K("pr_rest"), 0.9)); rs4.visible = kr > 0.01; rs4.position.y = 6.67 * U4; rs4.scale.y = Math.max(0.001, 33.33 * U4 * kr); show(q4, t, K("pr_q"), null, 0.5); q4.rotation.y = t; });

      /* ------------------------------------------------ 5 · réveillon : panier +3,4 %, écarts par produit, budgets repas */
      const h5 = grp(PL.reveillon); const U5 = 0.28;
      const gR1 = grp(h5), gR2 = grp(h5);
      const rbx = [-9.1, -6.5, -3.9, -1.3, 1.3, 3.9, 6.5, 9.1]; const rcol = [P.red, P.red, P.red, P.red, P.gold, P.gold, P.gold, "#43e0a6"]; const rbars = rbx.map((x, i) => barC(gR1, x, 2.0, 2.0, rcol[i])); const rval = [19, 9, 8, 6, 2, 1, 1, 1];
      const ap5 = prop("food_apple_01", 1.3, gR1); ap5.position.set(-9.1, 0, 2.6); const wb5 = prop("wine_bottles_01", 1.8, gR1); wb5.position.set(6.5, 0, 2.6);
      const cart5 = cartB(gR1, 1.4); cart5.position.set(0, 0, -5.8); const sg5 = grp(gR1, 0, 4.4, -5.8); label(sg5, "+ 3,4 %", 4.6, 1.8, "#ff6b5e", "#ffffff", 150);
      const sun5 = sph(1.2, P.gold, 16, emis(P.gold, 1.4)); sun5.position.set(-8.0, 9.6, -2.0); h5.add(sun5);
      const rb1 = barC(gR2, -3.2, 2.4, 2.4, P.gold), rb2 = barC(gR2, 3.2, 2.4, 2.4, "#4db8ff"); const ne5 = grp(gR2, 0, 3.6, 0); label(ne5, "≠", 2.0, 2.0, "#ff6b5e", "#ffffff", 190);
      ANCH.re_cart = () => V(0, 6.2, -5.8); ANCH.re_fr = () => V(-9.1, 6.0, 0); ANCH.re_leg = () => V(-6.5, 3.2, 0); ANCH.re_poi = () => V(-3.9, 2.9, 0); ANCH.re_via = () => V(-1.3, 2.4, 0); ANCH.re_buc = () => V(1.3, 1.2, 0); ANCH.re_cho = () => V(3.9, 1.0, 0); ANCH.re_cha = () => V(6.5, 1.0, 0); ANCH.re_foie = () => V(9.1, 1.0, 0); ANCH.re_sun = () => V(-8.0, 11.0, -2.0); ANCH.re_mo = () => V(7.0, 5.4, -2.0); ANCH.re_a = () => V(-3.2, 5.2, 0); ANCH.re_b = () => V(3.2, 6.6, 0); ANCH.re_neq = () => V(0, 5.2, 0);
      wrapAnch(["re_cart", "re_fr", "re_leg", "re_poi", "re_via", "re_buc", "re_cho", "re_cha", "re_foie", "re_sun", "re_mo", "re_a", "re_b", "re_neq"], PL.reveillon); lampAt(h5, 0, 13, 6, 55);
      upd((t) => { showHero("reveillon", h5, t); show(gR1, t, K("re_cart") - 0.2, K("re_cof") - 0.1, 0.5); show(gR2, t, K("re_cof"), null, 0.5);
        const rt = [K("re_fr"), K("re_leg"), K("re_poi"), K("re_via"), K("re_buc"), K("re_cho"), K("re_cha"), K("re_down")]; rbars.forEach((b, i) => barG(b, t, rt[i], rval[i] * U5)); popO(ap5, t, K("re_fr"), 0.5); popO(wb5, t, K("re_cha"), 0.5); popO(sg5, t, K("re_cart"), 0.5); cart5.position.y = 0;
        show(sun5, t, K("re_sun"), K("re_ten") - 0.1, 0.5);
        barG(rb1, t, K("re_a"), 132 * 0.03); barG(rb2, t, K("re_b"), 180 * 0.03); show(ne5, t, K("re_neq"), null, 0.5); });

      /* ------------------------------------------------ 6 · colis : 195 M, renforts, pic, relais, Europe */
      const h6 = grp(PL.colis); const U6 = 0.012;
      const cA = grp(h6), cB = grp(h6), cC = grp(h6);
      const bx6 = []; for (let i = 0; i < 14; i++) { const lvl = i < 8 ? 0 : i < 12 ? 1 : 2; const k = i < 8 ? i : i < 12 ? i - 8 : i - 12; const b = prop("cardboard_box_01", 1.7, cA); b.position.set(-3.2 + (k + (lvl === 1 ? 0.5 : lvl === 2 ? 1.5 : 0)) * 1.8, lvl * 1.7, 0); bx6.push(b); }
      const vn6 = [van(cA, "#ffd84a", 1.5), van(cA, "#f4f7f6", 1.5)]; vn6[0].position.set(-9.0, 0, 3.0); vn6[1].position.set(-9.0, 0, -2.4); const up6 = arrowUp(cA, P.red, 1.2); up6.position.set(8.4, 0, 0);
      const wk6 = []; for (let i = 0; i < 7; i++) { const w_ = worker(null, P.gold, 0.95); cB.add(w_.g); w_.g.position.set(-8.4 + i * 1.1, 0, 3.4); wk6.push(w_); } const sg6 = grp(cB, -5.0, 4.6, 3.4); label(sg6, "3 500", 4.0, 1.5, "#ffd84a", "#071c20", 130); const sp6 = grp(cB, 2.6, 6.2, -2.0); label(sp6, "17 M", 4.8, 2.0, "#ff6b5e", "#ffffff", 170);
      const vn6b = van(cB, "#ffd84a", 1.6); vn6b.position.set(2.4, 0, -2.0); const lk6 = []; for (let i = 0; i < 9; i++) { const b = rb(1.3, 1.5, 1.1, "#4db8ff", 0.1, mat("#4db8ff", { roughness: 0.4 })); b.position.set(6.4 + (i % 3) * 1.4, Math.floor(i / 3) * 1.6, -1.0); cB.add(b); lk6.push(b); } const ar6 = arrowUp(cB, P.green, 1.2); ar6.position.set(9.6, 0, 3.0);
      const c1 = barC(cC, 3.4, 2.4, 2.4, "#ffd84a"), c2 = barC(cC, 7.4, 2.4, 2.4, "#4db8ff"); const gf6 = giftB(cC, P.red, 1.3); gf6.position.set(-7.4, 0, 3.6); const vn6c = van(cC, "#f4f7f6", 1.4); vn6c.position.set(-4.0, 0, 3.6); const by6 = px(4, "#4db8ff", 1.1); cC.add(by6.g); by6.g.position.set(-0.6, 0, 3.6);
      ANCH.co_up = () => V(8.4, 4.8, 0); ANCH.co_ren = () => V(-5.0, 5.8, 3.4); ANCH.co_17 = () => V(2.6, 8.6, -2.0); ANCH.co_rel = () => V(9.6, 4.6, 3.0); ANCH.co_beu = () => V(7.4, 6.8, 0); ANCH.co_bfr = () => V(3.4, 3.4, 0); wrapAnch(["co_up", "co_ren", "co_17", "co_rel", "co_beu", "co_bfr"], PL.colis); lampAt(h6, 0, 13, 6, 55);
      upd((t) => { showHero("colis", h6, t); show(cA, t, K("co_a"), K("co_b") - 0.1, 0.5); show(cB, t, K("co_b"), K("co_c") - 0.1, 0.5); show(cC, t, K("co_c"), null, 0.5);
        bx6.forEach((b, i) => popO(b, t, K("co_a") + 0.2 + i * 0.1, 0.4)); popO(up6, t, K("co_pct"), 0.5, 1.2); up6.position.y = Math.sin(t * 2.5) * 0.15;
        wk6.forEach((w_, i) => { popO(w_.g, t, K("co_ren") + i * 0.08, 0.4, 0.95); walk(w_, t, 6); w_.g.position.y = 0; }); wk6[6].body.material = mat(P.green, { roughness: 0.55 }); show(sg6, t, K("co_ren"), null, 0.5); show(sp6, t, K("co_17"), null, 0.5); popO(vn6b, t, K("co_17"), 0.5, 1.6); lk6.forEach((b, i) => popO(b, t, K("co_rel") - 0.2 + i * 0.06, 0.4)); popO(ar6, t, K("co_rel"), 0.5, 1.2);
        barG(c1, t, K("co_c"), 195 * U6); barG(c2, t, K("co_eu"), 500 * U6); popO(gf6, t, K("co_chain"), 0.5, 1.3); popO(vn6c, t, K("co_chain") + 0.3, 0.5, 1.4); popO(by6.g, t, K("co_chain") + 0.6, 0.5, 1.1); });

      /* ------------------------------------------------ 7 · sapin : 4,5 M, Nordmann 35 €, 80 % cultivés */
      const h7 = grp(PL.sapin); const tr7 = treeMk(h7, 1.5); tr7.position.set(-3.6, 0, 0); const mini7 = []; for (let i = 0; i < 6; i++) { const m = treeMk(h7, 0.55); m.position.set(-9.0 + (i % 3) * 2.0, 0, 3.6 + Math.floor(i / 3) * 2.0); mini7.push(m); }
      const sg7 = grp(h7, -3.6, 11.6, 0); label(sg7, "4,5 M", 5.0, 2.0, "#ffd84a", "#071c20", 170); const tg7 = tagB(h7, "35 €", "#ffd84a", "#071c20", 1.0, 160); tg7.position.set(3.4, 6.0, 0); const p80 = pieMake(h7, [[0.8, P.green], [0.2, "#3a5a64"]], 2.4, 0.3); p80.g.position.set(8.8, 0, 0);
      ANCH.sa_m = () => V(-3.6, 11.4, 0); ANCH.sa_35 = () => V(3.4, 3.8, 0); ANCH.sa_p = () => V(8.8, 3.0, 0); wrapAnch(["sa_m", "sa_35", "sa_p"], PL.sapin); lampAt(h7, 0, 13, 6, 55);
      upd((t) => { showHero("sapin", h7, t); popO(tr7, t, K("sa_on"), 0.6, 1.5); show(sg7, t, K("sa_m"), null, 0.5); mini7.forEach((m, i) => popO(m, t, K("sa_m") + 0.3 + i * 0.1, 0.4, 0.55)); show(tg7, t, K("sa_35"), null, 0.5); tg7.position.y = 6.0 + Math.sin(t * 2) * 0.12; show(p80.g, t, K("sa_p"), null, 0.5); });

      /* ------------------------------------------------ 8 · gagnants : la chaîne, marges inconnues, arbitrage */
      const h8 = grp(PL.gagnants); const fa8 = factoryB(h8); fa8.scale.setScalar(0.5); fa8.position.set(-9.2, 0, 0); const vn8 = van(h8, "#ffd84a", 1.4); vn8.position.set(-4.4, 0, 0); const sh8 = shopB(h8, 7, 4, 3.6); sh8.scale.setScalar(0.6); sh8.position.set(1.8, 0, -0.6); const by8 = px(5, "#4db8ff", 1.1); h8.add(by8.g); by8.g.position.set(7.4, 0, 0.6);
      const fl8a = flow(h8, [-7.0, 1.6, 0], [-5.6, 1.6, 0], P.gold, 2), fl8b = flow(h8, [-2.4, 1.6, 0], [-0.8, 1.6, 0], P.gold, 2), fl8c = flow(h8, [4.0, 1.6, 0], [6.2, 1.6, 0.6], P.gold, 2);
      const cq8 = coinStack(h8, 10, 1.3); cq8.g.position.set(0, 4.0, -4.5); ghostify(cq8.g, 0.35); const q8 = questionMark(h8, 1.0); q8.position.set(0, 4.6, -4.5); const gf8 = [giftB(h8, P.red, 1.5), giftB(h8, "#43e0a6", 1.5), giftB(h8, P.gold, 1.5)]; gf8.forEach((g, i) => g.position.set(5.2 + i * 2.2, 0, 4.0));
      ANCH.ga_fab = () => V(-9.2, 3.4, 0); ANCH.ga_tra = () => V(-4.4, 3.2, 0); ANCH.ga_mag = () => V(1.8, 3.8, -0.6); ANCH.ga_q = () => V(0, 9.4, -4.5); ANCH.ga_gift = () => V(7.4, 3.2, 4.0); wrapAnch(["ga_fab", "ga_tra", "ga_mag", "ga_q", "ga_gift"], PL.gagnants); lampAt(h8, 0, 13, 6, 55);
      upd((t) => { showHero("gagnants", h8, t); popO(fa8, t, K("ga_fab"), 0.5, 0.5); popO(vn8, t, K("ga_tra"), 0.5, 1.4); popO(sh8, t, K("ga_mag"), 0.5, 0.6); popO(by8.g, t, K("ga_mag") + 0.4, 0.5, 1.1); fl8a.upd(t, K("ga_fab") + 0.5); fl8b.upd(t, K("ga_tra") + 0.5); fl8c.upd(t, K("ga_mag") + 0.5); show(cq8.g, t, K("ga_q"), null, 0.5); show(q8, t, K("ga_q"), null, 0.5); q8.rotation.y = t; gf8.forEach((g, i) => popO(g, t, K("ga_arb") + i * 0.25, 0.4)); });

      /* ------------------------------------------------ 9 · reflexes : quatre réflexes */
      const h9 = grp(PL.reflexes); const sp9 = [-9.0, -3.0, 3.0, 9.0]; const nb9 = sp9.map((x, i) => { const d = cyl(2.6, 2.6, 0.3, "#0f3d45", 28, mat("#0f3d45", { roughness: 0.5 })); d.position.set(x, 0.15, -1.5); h9.add(d); const l = label(h9, String(i + 1), 1.6, 1.6, "#ffd84a", "#071c20", 170); l.position.set(x, 0.5, 1.5); l.rotation.x = -0.9; return d; });
      const cs9 = [coinStack(h9, 8, 0.9), coinStack(h9, 6, 0.9, P.red), coinStack(h9, 5, 0.9, "#4db8ff")]; cs9.forEach((c, i) => c.g.position.set(sp9[0] - 1.4 + i * 1.4, 0.3, -1.5)); const cb9 = propM("clipboard", 3.2, h9); cb9.position.set(sp9[0], 0.3, 0.4);
      const pp9 = [px(1, "#ffd84a", 1.0), px(3, "#ff9fc2", 1.0)]; pp9.forEach((p_, i) => { h9.add(p_.g); p_.g.position.set(sp9[1] - 0.9 + i * 1.8, 0.3, -1.5); }); const tg9 = tagB(h9, "÷ 6", "#43e0a6", "#071c20", 0.5, 150); tg9.position.set(sp9[1], 4.6, -1.5);
      const fg9 = prop("food_apple_01", 1.6, h9); fg9.position.set(sp9[2] - 1.5, 0.3, -1.5); const wn9 = prop("wine_bottles_01", 2.0, h9); wn9.position.set(sp9[2] + 0.2, 0.3, -1.5); const au9 = arrowUp(h9, P.red, 0.6); au9.position.set(sp9[2] - 1.5, 2.2, -1.5); const ad9 = arrowDown(h9, P.green, 0.6); ad9.position.set(sp9[2] + 1.6, 4.4, -1.5);
      const vn9 = van(h9, "#ffd84a", 1.3); vn9.position.set(sp9[3] - 1.0, 0.3, -1.5); const bx9 = prop("cardboard_box_01", 1.4, h9); bx9.position.set(sp9[3] + 2.0, 0.3, -1.5); const ck9 = clockObj(h9, 0.5); ck9.g.position.set(sp9[3], 5.2, -1.5);
      const tks9 = sp9.map((x) => { const t_ = tick(h9, P.green, 0.5); t_.position.set(x, 4.8, -1.5); return t_; });
      ANCH.rf_1 = () => V(sp9[0], 3.8, -1.5); ANCH.rf_2 = () => V(sp9[1], 5.6, -1.5); ANCH.rf_3a = () => V(sp9[2] + 0.2, 3.4, -1.5); ANCH.rf_3b = () => V(sp9[2] - 1.5, 3.4, -1.5); ANCH.rf_4 = () => V(sp9[3], 6.2, -1.5); wrapAnch(["rf_1", "rf_2", "rf_3a", "rf_3b", "rf_4"], PL.reflexes); lampAt(h9, 0, 13, 6, 55);
      upd((t) => { showHero("reflexes", h9, t); nb9.forEach((d, i) => popO(d, t, K("rf" + (i + 1)) - 0.3, 0.4)); cs9.forEach((c, i) => dropStack(c, t, K("rf1") + i * 0.3, 0.06, 2)); popO(cb9, t, K("rf1") + 0.3, 0.5); pp9.forEach((p_, i) => popO(p_.g, t, K("rf2") + i * 0.2, 0.5, 1.0)); popO(tg9, t, K("rf2") + 0.6, 0.5, 0.5);
        popO(fg9, t, K("rf3"), 0.5); popO(wn9, t, K("rf3") + 0.2, 0.5); popO(au9, t, K("rf3") + 0.6, 0.5, 0.6); popO(ad9, t, K("rf3") + 0.8, 0.5, 0.6); popO(vn9, t, K("rf4"), 0.5, 1.3); popO(bx9, t, K("rf4") + 0.2, 0.5); popO(ck9.g, t, K("rf4") + 0.4, 0.5, 0.5);
        [K("rf1"), K("rf2"), K("rf3"), K("rf4")].forEach((t0, i) => popO(tks9[i], t, t0 + 1.4, 0.45, 0.5)); });

      /* ------------------------------------------------ 10 · cta : bilan, commentaire, abonnement */
      const h10 = grp(PL.cta); pedestal(h10, 9); const rc = [coinStack(h10, 12, 1.2), coinStack(h10, 9, 1.2, P.red), coinStack(h10, 7, 1.2, "#4db8ff")]; rc.forEach((c, i) => c.g.position.set(-5.5 + i * 4.0, 0, 3.4));
      const cart10 = cartB(h10, 1.5); cart10.position.set(-7.0, 0, -3.8); const gf10 = [giftB(h10, P.red, 1.0), giftB(h10, "#43e0a6", 1.0)]; gf10[0].position.set(-4.6, 0, -3.8); gf10[1].position.set(-3.2, 0, -4.0);
      const bub = grp(h10, -2.8, 9.0, 0); { put(bub, rb(5.6, 3.8, 1.2, P.cream, 0.5, mat("#f4f7f6", { roughness: 0.18 })), 0, -3.8, 0); const tail = new THREE.Mesh(new THREE.ConeGeometry(1.0, 1.8, 4), mat("#f4f7f6", { roughness: 0.18 })); tail.rotation.z = Math.PI; tail.position.set(-1.4, -4.1, 0); tail.castShadow = true; bub.add(tail); }
      const dots = [0, 1, 2].map((i) => { const d = sph(0.5, P.navy, 14, mat("#0f3a3f", { roughness: 0.3 })); d.position.set(-1.3 + i * 1.3, -1.9, 0.7); bub.add(d); return d; });
      const btn = grp(h10, 6.5, 6.4, 3); { put(btn, rb(4.4, 2.2, 1.2, P.red, 0.6, mat("#e8483c", { roughness: 0.18 })), 0, -1.1, 0); const tri = new THREE.Mesh(new THREE.ConeGeometry(0.8, 1.2, 3), mat("#ffffff", { roughness: 0.3 })); tri.rotation.z = -Math.PI / 2; tri.position.set(-1.4, -1.1, 0.7); btn.add(tri); put(btn, rb(2.2, 0.3, 0.2, P.white, 0.05), 0.8, -1.1, 0.7); }
      ANCH.ct_cart = () => V(-7.0, 4.2, -3.8); ANCH.ct_coin = () => V(-1.5, 4.0, 3.4); ANCH.bubble = () => V(-2.8, 10.2, 0); ANCH.button = () => V(6.5, 8.6, 3); wrapAnch(["ct_cart", "ct_coin", "bubble", "button"], PL.cta); lampAt(h10, 0, 13, 6, 55);
      upd((t) => { showHero("cta", h10, t); popO(cart10, t, K("sum_on"), 0.5, 1.5); gf10.forEach((g, i) => popO(g, t, K("sum_on") + 0.3 + i * 0.2, 0.4)); rc.forEach((c, i) => dropStack(c, t, K("sum_on") + 0.5 + i * 0.3, 0.05)); const b = pop(t, K("bubble_on"), 0.6); bub.scale.setScalar(b); bub.position.y = 9.0 + Math.sin(t * 2) * 0.2; dots.forEach((d, i) => { d.scale.setScalar(0.6 + 0.5 * Math.max(0, Math.sin(t * 5 - i * 0.9))); });
        const s = pop(t, K("button_on"), 0.6); const press = 1 - 0.12 * Math.max(0, Math.sin(clamp((t - K("press")) / 0.35) * Math.PI)); btn.scale.setScalar(s * press); btn.rotation.z = Math.sin(t * 2.4) * 0.05; });
