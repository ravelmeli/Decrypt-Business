#!/bin/bash
# renders the two lot 10 shorts one after the other; skips a finished MP4
cd "$(dirname "$0")"
for d in creations-entreprises-2026 decharge-economie; do
  if [ ! -f "$d/out/$d-v1.mp4" ]; then
    (cd $d/video && npx --yes hyperframes@0.8.183 render -w 3 --fps 30 -o ../out/$d-v1.mp4) >> $d/out/render.log 2>&1
  fi
done
