      /* 1 · hook : a barrier lifts, 12.8 Md EUR revenue (bar x0.5 => 6.4) */
      const hHo = grp(PL.hook); put(hHo, rb(1.2, 3.2, 1.2, P.navy, 0.2, mat(P.navy, { roughness: 0.4 })), -5.2, 0, 0); const armHo = grp(hHo, -5.2, 2.6, 0); put(armHo, rb(7, 0.45, 0.45, P.red, 0.1, mat(P.red, { roughness: 0.4 })), 3.5, 0, 0); [1.2, 3.0, 4.8].forEach((x) => put(armHo, rb(0.9, 0.47, 0.47, P.white, 0.05, mat("#f4f7f6", { roughness: 0.4 })), x, 0, 0)); const bHo = barMk(hHo, 3.4, 0, 3.0, P.gold, { roughness: 0.28, metalness: 0.6 });
      wrapAnch([], PL.hook); lampAt(hHo, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("hook", hHo, t); const k0 = pop(t, TT.ho_on, 0.5); hHo.children.forEach((c) => { }); armHo.rotation.z = 1.25 * eInOut(prog(t, TT.ho_up, 0.9)) * k0; armHo.scale.setScalar(Math.max(0.001, k0)); barUpd(bHo, 6.4, t, TT.ho_b); });

      /* 2 · peage : 97 % of revenue from tolls (12.4 of 12.8) */
      const hPe = grp(PL.peage); const scPe = stackCol(hPe, 0, 0, [[6.2, P.gold], [0.2, "#cfd8e0"]], 3.4); scPe.g.scale.y = 0.001;
      wrapAnch([], PL.peage); lampAt(hPe, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("peage", hPe, t); scPe.g.scale.y = Math.max(0.001, pop(t, TT.pe_a, 0.7)); });

      /* 3 · charges : 3.7 Md of costs, 1.5 Md taxes (x0.5 => 1.85 / 0.75) vs revenue ghost 6.4 */
      const hCh = grp(PL.charges); const gCh = band(hCh, -3.8, 0, 3.0, 0, 6.4, "#cfd8e0", 0.3); const scCh = stackCol(hCh, 3.8, 0, [[1.1, P.red], [0.75, P.violet]], 3.0); scCh.g.scale.y = 0.001;
      ANCH.ch_b = () => V(3.8, 2.4, 0); wrapAnch(["ch_b"], PL.charges); lampAt(hCh, 0, 13, 4, 42, "#ffb0a0");
      upd((t) => { showHero("charges", hCh, t); bandUpd(gCh, t, TT.ch_a - 0.4); scCh.g.scale.y = Math.max(0.001, pop(t, TT.ch_a, 0.6)); });

      /* 4 · ebitda : 9.1 Md (4.55) */
      const hEb = grp(PL.ebitda); const gEb = band(hEb, -3.8, 0, 3.0, 0, 6.4, "#cfd8e0", 0.3); const bEb = barMk(hEb, 3.8, 0, 3.0, P.green);
      ANCH.eb_b = () => V(3.8, 5.6, 0); wrapAnch(["eb_b"], PL.ebitda); lampAt(hEb, 0, 13, 4, 42, "#c8ffe6");
      upd((t) => { showHero("ebitda", hEb, t); bandUpd(gEb, t, TT.eb_g); barUpd(bEb, 4.55, t, TT.eb_a); });

      /* 5 · net : 4.3 Md (2.15) vs EBITDA ghost 4.55 */
      const hNe = grp(PL.net); const gNe = band(hNe, -3.8, 0, 3.0, 0, 4.55, "#cfd8e0", 0.3); const bNe = barMk(hNe, 3.8, 0, 3.0, P.green);
      wrapAnch([], PL.net); lampAt(hNe, 0, 13, 4, 42, "#c8ffe6");
      upd((t) => { showHero("net", hNe, t); bandUpd(gNe, t, TT.ne_g); barUpd(bNe, 2.15, t, TT.ne_a); });

      /* 6 · divid : net 4.3 vs dividends 4.4 (2.15 vs 2.2) + coins */
      const hDi = grp(PL.divid); const bDiA = barMk(hDi, -4.8, 0, 2.8, P.green); const bDiB = barMk(hDi, 4.8, 0, 2.8, P.gold, { roughness: 0.28, metalness: 0.6 }); const twDi = coinTowerMk(hDi, 0, 0, 12);
      ANCH.di_a = () => V(4.8, 3.6, 0); wrapAnch(["di_a"], PL.divid); lampAt(hDi, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("divid", hDi, t); bDiA.scale.y = 2.15; bDiA.visible = true; barUpd(bDiB, 2.2, t, TT.di_a); coinTowerUpd(twDi, t, TT.di_b, 0.07); });

      /* 7 · invest : 1.3 Md (0.65) vs EBITDA ghost 4.55 */
      const hIv = grp(PL.invest); const gIv = band(hIv, -3.8, 0, 3.0, 0, 4.55, "#cfd8e0", 0.3); const bIv = barMk(hIv, 3.8, 0, 3.0, P.violet);
      wrapAnch([], PL.invest); lampAt(hIv, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("invest", hIv, t); bandUpd(gIv, t, TT.iv_g); barUpd(bIv, 0.65, t, TT.iv_a); });

      /* 8 · fin : contracts end 2031-2036 (6 blocks) */
      const hFi = grp(PL.fin); const clFi = clockObj(hFi, 1.1); clFi.g.position.set(-3.6, 3.2, 0); clFi.g.scale.setScalar(0.001); const bFi = Array.from({ length: 6 }, (_, i) => barMk(hFi, 0.6 + i * 1.5, 0, 1.2, P.gold, { roughness: 0.28, metalness: 0.6 }));
      wrapAnch([], PL.fin); lampAt(hFi, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("fin", hFi, t); clFi.g.scale.setScalar(Math.max(0.001, 1.1 * pop(t, TT.fi_a, 0.6))); clFi.h1.rotation.z = -t * 0.8; clFi.h2.rotation.z = -t * 3.0; bFi.forEach((b, i) => barUpd(b, 1.2 + 0.1 * i, t, TT.fi_b + i * 0.45)); });

      /* 9 · tri : 5.0 / 7.9 / 9.2 % (bars x0.7) */
      const hTr = grp(PL.tri); const bTrM = barMk(hTr, 0, 0, 2.6, P.gold, { roughness: 0.28, metalness: 0.6 }); const bTrL = barMk(hTr, -5.0, 0, 2.6, P.blue); const bTrR = barMk(hTr, 5.0, 0, 2.6, P.green);
      ANCH.tr_a = () => V(0, 6.4, 0); ANCH.tr_l = () => V(-5.0, 4.4, 0); ANCH.tr_r = () => V(5.0, 7.3, 0); wrapAnch(["tr_a", "tr_l", "tr_r"], PL.tri); lampAt(hTr, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("tri", hTr, t); barUpd(bTrM, 5.53, t, TT.tr_a); barUpd(bTrL, 3.5, t, TT.tr_b); barUpd(bTrR, 6.44, t, TT.tr_b + 0.6); });

      /* 10 · attention : revenue is not profit */
      const hAt = grp(PL.attention); const qmAt = qmark(hAt, 0, 6.2, 0); qmAt.scale.setScalar(0.001); const bAt = barMk(hAt, 5.0, 0, 2.8, P.gold); const bAt2 = barMk(hAt, -5.0, 0, 2.8, P.green);
      wrapAnch([], PL.attention); lampAt(hAt, 0, 13, 4, 42, "#bfd0ff");
      upd((t) => { showHero("attention", hAt, t); qmAt.scale.setScalar(Math.max(0.001, 1.1 * pop(t, TT.at_a, 0.6))); qmAt.rotation.y = Math.sin(t * 1.4) * 0.4; barUpd(bAt, 6.4, t, TT.at_a + 0.3); barUpd(bAt2, 2.15, t, TT.at_b); });

      /* 11 · retenez : lots of cash, but a fixed-term contract */
      const hRt = grp(PL.retenez); const twRt = coinTowerMk(hRt, -3.8, 0, 14); const clRt = clockObj(hRt, 1.1); clRt.g.position.set(3.8, 3.2, 0); clRt.g.scale.setScalar(0.001);
      ANCH.rt_a = () => V(-3.8, 4.6, 0); ANCH.rt_b = () => V(3.8, 7.0, 0); wrapAnch(["rt_a", "rt_b"], PL.retenez); lampAt(hRt, 0, 13, 4, 42, "#ffd9a0");
      upd((t) => { showHero("retenez", hRt, t); coinTowerUpd(twRt, t, TT.rt_a, 0.08); clRt.g.scale.setScalar(Math.max(0.001, 1.1 * pop(t, TT.rt_b, 0.6))); clRt.h1.rotation.z = -t * 0.8; clRt.h2.rotation.z = -t * 3.0; });

