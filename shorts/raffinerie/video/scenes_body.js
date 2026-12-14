      /* 1 · hook : crude vs products, the gap is the revenue */
      const hHo = grp(PL.hook); const bHoA = barMk(hHo, -3.8, 0, 2.8, P.brown); const bHoB = barMk(hHo, 3.8, 0, 2.8, P.red); const gHo = band(hHo, 3.8, 0, 2.8, 4.0, 6.5, P.gold, 0.95);
      ANCH.ho_a = () => V(3.8, 7.4, 0); wrapAnch(["ho_a"], PL.hook); lampAt(hHo, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("hook", hHo, t); barUpd(bHoA, 4.0, t, TT.ho_on); barUpd(bHoB, 6.5, t, TT.ho_on + 0.2); bandUpd(gHo, t, TT.ho_a); });

      /* 2 · crack : product minus crude (illustrative heights) */
      const hCr = grp(PL.crack); const bCrA = barMk(hCr, -3.8, 0, 2.8, P.brown); const bCrB = barMk(hCr, 3.8, 0, 2.8, P.red); const gCr = band(hCr, 3.8, 0, 2.8, 4.0, 6.2, P.gold, 0.95);
      ANCH.cr_g = () => V(3.8, 7.2, 0); wrapAnch(["cr_g"], PL.crack); lampAt(hCr, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("crack", hCr, t); barUpd(bCrA, 4.0, t, TT.cr_b); barUpd(bCrB, 6.2, t, TT.cr_p); bandUpd(gCr, t, TT.cr_g); });

      /* 3 · ormuz : strait closed + attacked refineries */
      const hOr = grp(PL.ormuz); put(hOr, rb(5, 3.4, 5, "#2d3b5a", 0.2, mat("#2d3b5a", { roughness: 0.6 })), -4.2, 0, 0); put(hOr, rb(5, 3.4, 5, "#2d3b5a", 0.2, mat("#2d3b5a", { roughness: 0.6 })), 4.2, 0, 0);
      const brOr = [-4.2, 4.2].map((x) => { const c = cyl(0.9, 0.9, 1.5, P.brown, 16, mat(P.brown, { roughness: 0.5 })); c.position.set(x, 4.2, 0); c.scale.setScalar(0.001); hOr.add(c); return c; });
      const xOr = crossX(hOr, 6); xOr.position.set(0, 5.4, 0); xOr.scale.setScalar(0.001); const faOr = usineB(hOr, 0, -6.5, 0.9); faOr.scale.setScalar(0.001); const flOr = flame(hOr, 3.0, 0, -6.5, 1.0); flOr.scale.setScalar(0.001);
      ANCH.or_a = () => V(0, 8.8, 0); ANCH.or_c = () => V(0, 7.4, -6.5); wrapAnch(["or_a", "or_c"], PL.ormuz); lampAt(hOr, 0, 13, 4, 42, "#ffb0a0");
      upd((t) => { showHero("ormuz", hOr, t); brOr.forEach((c, i) => { c.scale.setScalar(Math.max(0.001, pop(t, TT.or_on + i * 0.2, 0.45))); }); xOr.scale.setScalar(Math.max(0.001, 1.0 * pop(t, TT.or_a, 0.6))); faOr.scale.setScalar(Math.max(0.001, 0.9 * pop(t, TT.or_c, 0.6))); flOr.scale.setScalar(Math.max(0.001, 1.0 * pop(t, TT.or_c + 0.3, 0.5) * (1 + 0.08 * Math.sin(t * 9)))); });

      /* 4 · deficit : 4 % = 1 cube out of 25 */
      const hDe = grp(PL.deficit); const cbDe = Array.from({ length: 24 }, (_, i) => { const c = cubeMk(hDe, -4.2 + (i % 5) * 2.1, -4.2 + Math.floor(i / 5) * 2.1, P.blue); c.scale.setScalar(0.001); return c; }); const rdDe = cubeMk(hDe, -4.2 + 4 * 2.1, -4.2 + 4 * 2.1, P.red); rdDe.scale.setScalar(0.001);
      ANCH.de_b = () => V(4.2, 3.4, 4.2); wrapAnch(["de_b"], PL.deficit); lampAt(hDe, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("deficit", hDe, t); cbDe.forEach((c, i) => { c.scale.setScalar(Math.max(0.001, pop(t, TT.de_a + i * 0.06, 0.4))); }); const k = pop(t, TT.de_b, 0.6); rdDe.scale.setScalar(Math.max(0.001, k)); rdDe.position.y = 0.6 * Math.sin(t * 3) * k; });

      /* 5 · gazole : ~50 then >70 $/b ; essence 40 (bars x0.1) */
      const hGa = grp(PL.gazole); const bGaA = barMk(hGa, -5.2, 0, 2.6, P.gold); const bGaB = barMk(hGa, -1.7, 0, 2.6, P.red); const bGaC = barMk(hGa, 3.4, 0, 2.6, P.blue);
      ANCH.ga_a = () => V(-5.2, 6.0, 0); ANCH.ga_b = () => V(-1.7, 8.2, 0); ANCH.es_a = () => V(3.4, 5.2, 0); wrapAnch(["ga_a", "ga_b", "es_a"], PL.gazole); lampAt(hGa, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("gazole", hGa, t); barUpd(bGaA, 5.0, t, TT.ga_a); barUpd(bGaB, 7.2, t, TT.ga_b); barUpd(bGaC, 4.0, t, TT.es_a); });

      /* 6 · brent : -51 vs -25 $/b (bars x0.1) */
      const hBr = grp(PL.brent); const bBrA = barMk(hBr, -3.8, 0, 2.8, P.blue); const bBrB = barMk(hBr, 3.8, 0, 2.8, P.gold); const arBrA = arrowDown(hBr, -3.8, 7.6, 0); arBrA.scale.setScalar(0.001); const arBrB = arrowDown(hBr, 3.8, 5.0, 0); arBrB.scale.setScalar(0.001);
      ANCH.br_a = () => V(-3.8, 10.2, 0); ANCH.br_b = () => V(3.8, 7.6, 0); wrapAnch(["br_a", "br_b"], PL.brent); lampAt(hBr, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("brent", hBr, t); barUpd(bBrA, 5.1, t, TT.br_a); barUpd(bBrB, 2.5, t, TT.br_b); arBrA.scale.setScalar(Math.max(0.001, 0.9 * pop(t, TT.br_a + 0.5, 0.5))); arBrB.scale.setScalar(Math.max(0.001, 0.9 * pop(t, TT.br_b + 0.5, 0.5))); });

      /* 7 · hausse : +26 % (x0.25 => 6.5), 15 points from crack spread (3.75) */
      const hHa = grp(PL.hausse); const scHa = stackCol(hHa, 0, 0, [[3.75, P.red], [2.75, "#cfd8e0"]], 3.4); scHa.g.scale.y = 0.001;
      ANCH.ha_b = () => V(3.2, 2.2, 0); wrapAnch(["ha_b"], PL.hausse); lampAt(hHa, 0, 13, 4, 42, "#ffb0a0");
      upd((t) => { showHero("hausse", hHa, t); scHa.g.scale.y = Math.max(0.001, pop(t, TT.ha_a, 0.7)); });

      /* 8 · attention : a gap is not a profit */
      const hAt = grp(PL.attention); const qmAt = qmark(hAt, 0, 6.2, 0); qmAt.scale.setScalar(0.001); const dAt = docMk(hAt, 5.0, 0, "#f7c6c0"); dAt.scale.setScalar(0.001);
      wrapAnch([], PL.attention); lampAt(hAt, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("attention", hAt, t); qmAt.scale.setScalar(Math.max(0.001, 1.1 * pop(t, TT.at_a, 0.6))); qmAt.rotation.y = Math.sin(t * 1.4) * 0.4; dAt.scale.setScalar(Math.max(0.001, 1.2 * pop(t, TT.at_b, 0.6))); });

      /* 9 · retenez : pump + refinery */
      const hRt = grp(PL.retenez); const puRt = pumpMk(hRt, 4.0, 0, 1.0); puRt.scale.setScalar(0.001); const fcRt = usineB(hRt, -4.0, 0, 0.9); fcRt.scale.setScalar(0.001);
      ANCH.rt_a = () => V(4.0, 6.6, 0); ANCH.rt_b = () => V(-4.0, 7.2, 0); wrapAnch(["rt_a", "rt_b"], PL.retenez); lampAt(hRt, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("retenez", hRt, t); puRt.scale.setScalar(Math.max(0.001, 1.0 * pop(t, TT.rt_a, 0.6))); fcRt.scale.setScalar(Math.max(0.001, 0.9 * pop(t, TT.rt_b, 0.6))); });

