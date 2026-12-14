#!/bin/bash
set -e
cd "$(dirname "$0")"
cat video/scenes_head.js video/scenes_body.js > video/scenes.js
cat video/world_head.js video/helpers.js video/scenes.js video/cta.js > video/world.js
cat make_beats_head.py make_beats_over.py make_beats_tail.py > make_beats.py
python3 make_beats.py
python3 make_audio.py | tail -4
python3 assemble.py
cd video && npx --yes hyperframes@0.8.183 check 2>&1 | tail -15
