"""Graba con Kokoro (en local, una voz británica y otra americana) todos los textos que la web pronuncia.

Uso, desde la carpeta Web:
    C:\\Users\\ignac\\Tools\\kokoro\\Scripts\\python.exe tools\\make_audio.py [--gb bf_emma] [--us af_heart] [--force]

Deja un MP3 por texto en audio/ y el índice en data/audio.js. Solo graba lo que falta, así que
basta con volver a ejecutarlo después de añadir o cambiar una unidad. Necesita node y ffmpeg.
Las listas de palabras sueltas («cat. cut. cart.») se graban palabra a palabra, con una pausa
entre ellas, para que los pares mínimos se oigan separados.
"""
import argparse, hashlib, json, os, re, subprocess, sys, tempfile

import numpy as np
import soundfile as sf
from kokoro import KPipeline

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "audio")
SR = 24000

ap = argparse.ArgumentParser()
ap.add_argument("--gb", default="bf_emma", help="voz británica")
ap.add_argument("--us", default="af_heart", help="voz americana")
ap.add_argument("--speed", type=float, default=0.9)
ap.add_argument("--force", action="store_true", help="vuelve a grabar todo")
args = ap.parse_args()

texts = json.loads(subprocess.run(["node", os.path.join(ROOT, "tools", "audio_texts.js")],
                                  capture_output=True, check=True, encoding="utf-8").stdout)
os.makedirs(OUT, exist_ok=True)
VOICES = {"gb": ("b", args.gb), "us": ("a", args.us)}  # acento -> (idioma de Kokoro, voz)
pipe, voice = None, None
gap = lambda s: np.zeros(int(SR * s), dtype=np.float32)


def synth(text):
    chunks = [np.asarray(r.audio, dtype=np.float32) for r in pipe(text, voice=voice, speed=args.speed) if r.audio is not None]
    return np.concatenate(chunks) if chunks else gap(0.1)


def render(text):
    parts = [p for p in re.split(r"(?<=[.?!])\s+", text.strip()) if p]
    if len(parts) > 1 and all(len(p.split()) <= 2 for p in parts):
        seq = []
        for p in parts:
            seq += [synth(p), gap(0.35)]
        audio = np.concatenate(seq[:-1])
    else:
        audio = synth(text)
    return np.concatenate([gap(0.08), audio, gap(0.12)])


index, made = {}, 0
for acc, (lang, voice) in VOICES.items():
    pipe = KPipeline(lang_code=lang, repo_id="hexgrad/Kokoro-82M")
    index[acc] = {}
    for i, text in enumerate(texts):
        name = hashlib.sha1((voice + "|" + text).encode("utf-8")).hexdigest()[:12] + ".mp3"
        index[acc][text] = name
        dst = os.path.join(OUT, name)
        if os.path.exists(dst) and not args.force:
            continue
        with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tmp:
            wav = tmp.name
        try:
            sf.write(wav, render(text), SR)
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-ac", "1", "-b:a", "64k", dst], check=True)
        finally:
            os.remove(wav)
        made += 1
        if made % 50 == 0:
            print(f"{acc} {i + 1} / {len(texts)}", flush=True)

keep = {f for acc in index.values() for f in acc.values()}
old = [f for f in os.listdir(OUT) if f.endswith(".mp3") and f not in keep]
for f in old:
    os.remove(os.path.join(OUT, f))
with open(os.path.join(ROOT, "data", "audio.js"), "w", encoding="utf-8", newline="\n") as fh:
    fh.write("/* Generado por tools/make_audio.py (voces " + args.gb + " y " + args.us + "). No editar a mano. */\nwindow.AUDIO = "
             + json.dumps(index, ensure_ascii=False, indent=0, sort_keys=True) + ";\n")
print(f"{len(texts)} textos por acento, {made} grabados ahora, {len(old)} ficheros sobrantes borrados.")
