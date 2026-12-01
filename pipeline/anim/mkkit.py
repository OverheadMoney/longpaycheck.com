#!/usr/bin/env python3
"""Build the M2 render kit for an episode: writes render.sh with frame-exact chunking, copies the engine files,
writes RENDER.md, and refuses to build a kit that still contains a cloud path.

Usage: python3 mkkit.py <ep-tag> <scene.js> <END seconds> <kit dir> --title "..." --mmss 6:39 --publish "Fri Dec 4, 6:00 AM PT" --mix LP-epNN-mix.m4a
  e.g.  mkkit.py LP-ep17 ep17b.js 401.3 /home/claude/kit/LP-ep17-render-kit --title "..." --mmss 6:41 --publish "..." --mix /home/claude/ep17/audio/LP-ep17-mix.m4a

Fixes baked in (found by the M2 on Ep7–Ep11):
  * chunks are a whole number of frames (FPC), so N chunks add up to exactly END
  * the concat list holds bare file names (ffmpeg resolves them relative to the list file)
  * render.sh writes a .ok marker only after a chunk renders to a non-empty file, checks every marker before joining,
    prints RENDER INCOMPLETE and exits if any is missing, checks the mux is 3840x2160 and the right length, then ALL DONE
  * render2.py / index_fx.html use paths relative to the kit folder (no /home/claude anywhere)
"""
import math, os, stat, sys, shutil, subprocess, argparse

FPS = 30
HERE = os.path.dirname(os.path.abspath(__file__))
ap = argparse.ArgumentParser(); ap.add_argument('ep'); ap.add_argument('scene'); ap.add_argument('end', type=float); ap.add_argument('kit')
ap.add_argument('--title', required=True); ap.add_argument('--mmss', required=True); ap.add_argument('--publish', required=True); ap.add_argument('--mix', required=True)
a = ap.parse_args()
ep, scene, end, kit = a.ep, a.scene, a.end, a.kit
os.makedirs(kit, exist_ok=True)
nframes = int(math.ceil(end * FPS - 1e-6))
target = 6.8 * FPS                       # ~6.8 s chunks
N = int(math.ceil(nframes / target)); FPC = int(math.ceil(nframes / N))
sh = f'''#!/bin/bash
# The Long Paycheck — {ep} 4K render (3840x2160, H.264 crf 18). Run:  bash render.sh   (re-runs only redo missing chunks)
cd "$(dirname "$0")"
EP={ep}; END={end}; FPS={FPS}; FPC={FPC}; N={N}; JOBS=${{JOBS:-6}}
# {N} chunks x {FPC} frames = {N * FPC} frames >= {nframes} ({end}s at {FPS} fps); last chunk is clipped to END
if [ ! -d venv ]; then python3 -m venv venv && ./venv/bin/pip install -q playwright && ./venv/bin/playwright install chromium; fi
source venv/bin/activate
python -c "import playwright" 2>/dev/null || {{ pip install -q playwright && playwright install chromium; }}
command -v ffmpeg >/dev/null || {{ echo "ffmpeg missing: brew install ffmpeg"; exit 1; }}
mkdir -p chunks
echo "rendering $N chunks at 3840x2160, $JOBS at a time"
render_one() {{ i=$1; t0=$(python3 -c "print($i*$FPC/$FPS)"); t1=$(python3 -c "print(min(($i+1)*$FPC/$FPS,$END))");
  f=chunks/c$(printf %03d $i).mp4; if [ -s "$f.ok" ]; then return; fi
  rm -f "$f"
  if IDX=index_fx.html FPS=$FPS python render2.py {scene} $t0 $t1 $f --dpr 2 --res 2160 --crf 18 >/dev/null 2>chunks/c$(printf %03d $i).err && [ -s "$f" ]; then
    echo ok > "$f.ok"; echo "chunk $i/$N done"; else echo "chunk $i/$N FAILED (see chunks/c$(printf %03d $i).err)"; fi; }}
export -f render_one; export FPC FPS END N
seq 0 $((N-1)) | xargs -P $JOBS -I{{}} bash -c 'render_one {{}}'
MISSING=""
for i in $(seq 0 $((N-1))); do f=chunks/c$(printf %03d $i).mp4; [ -s "$f.ok" ] && [ -s "$f" ] || MISSING="$MISSING $i"; done
if [ -n "$MISSING" ]; then echo "RENDER INCOMPLETE: chunks$MISSING failed. Run  bash render.sh  again; it only redoes the missing ones."; exit 1; fi
( cd chunks && for i in $(seq 0 $((N-1))); do echo "file 'c$(printf %03d $i).mp4'"; done > list.txt )
ffmpeg -y -v error -f concat -safe 0 -i chunks/list.txt -c copy ${{EP}}-video.mp4 || {{ echo "JOIN FAILED"; exit 1; }}
ffmpeg -y -v error -i ${{EP}}-video.mp4 -i ${{EP}}-mix.m4a -c:v copy -c:a copy -shortest -movflags +faststart ${{EP}}-4k.mp4 || {{ echo "MUX FAILED"; exit 1; }}
RES=$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=s=x:p=0 ${{EP}}-4k.mp4)
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 ${{EP}}-4k.mp4)
[ "$RES" = "3840x2160" ] || {{ echo "WRONG RESOLUTION: $RES"; exit 1; }}
python3 -c "import sys; d=float('$DUR'); sys.exit(0 if d >= $END - 1/$FPS - 0.01 else 1)" || {{ echo "LENGTH MISMATCH: video ${{DUR}}s, audio ${{END}}s"; exit 1; }}
echo "ALL DONE $RES ${{DUR}}s $(pwd)/${{EP}}-4k.mp4"
'''
open(f'{kit}/render.sh', 'w').write(sh); os.chmod(f'{kit}/render.sh', 0o755)
# engine files
for f in ['lib.js', 'kit.js', 'index_fx.html', 'paper.png', 'Anton-Regular.ttf', 'Archivo.ttf', scene]:
    shutil.copy(os.path.join(HERE, f), kit)
r2 = open(os.path.join(HERE, 'render2.py')).read()
open(f'{kit}/render2.py', 'w').write(r2)
shutil.copy(a.mix, f'{kit}/{ep}-mix.m4a')
md = f'''# The Long Paycheck — {ep.replace("LP-ep", "Episode ")} render kit (4K)

Episode: "{a.title}" — {a.mmss}, 3840x2160, H.264 crf 18, AAC.

## For the local Code chat on the M2
1. Unzip this folder into `~/Movies/Long Paycheck/` (so you get `~/Movies/Long Paycheck/{ep}-render-kit/`).
2. Run `bash render.sh` in that folder, in the background. It makes a Python venv, installs Playwright + Chromium if needed,
   renders {N} chunks six at a time at 4K (each chunk a whole number of frames, so the picture matches the audio to the frame),
   verifies every chunk, joins them, muxes the audio, checks resolution and length, and prints
   `ALL DONE 3840x2160 {end}s <path>` only when everything checked out. If it prints `RENDER INCOMPLETE`, run it again;
   it only redoes the missing chunks. Nothing in this kit needs patching.
3. Re-running `render.sh` skips chunks that already finished.
4. When it says ALL DONE, tell William: the deliverable is `{ep}-4k.mp4` in this folder. William uploads it to YouTube
   Studio as **Private** and tells the cloud chat "{ep.replace("LP-ep", "Ep")} uploaded". The cloud chat handles title, description, tags,
   thumbnails, end screen, captions and the schedule ({a.publish}).

Needs: Python 3.10+, ffmpeg (`brew install ffmpeg`). Set `JOBS=4` in front of the command if the laptop gets hot.
'''
open(f'{kit}/RENDER.md', 'w').write(md)
bad = subprocess.run(['grep', '-rl', '/home/claude', kit, '--include=*.py', '--include=*.js', '--include=*.html', '--include=*.sh', '--include=*.md'], capture_output=True, text=True).stdout.strip()
if bad: print('CLOUD PATHS FOUND, kit refused:\n' + bad); sys.exit(1)
print(f'wrote {kit}/render.sh · {N} chunks x {FPC} frames · kit files copied and checked for cloud paths')
