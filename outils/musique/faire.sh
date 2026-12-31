#!/bin/zsh
# faire.sh <id> : calcule la musique d'un film et la range à sa place. PYTHON = un Python avec numpy et scipy.
set -e
cd "${0:h}/../.."
t=$(mktemp -d); trap 'rm -rf $t' EXIT
PYTHONDONTWRITEBYTECODE=1 ${PYTHON:-python3} outils/musique/$1.py $t/s.wav
ffmpeg -v error -y -i $t/s.wav -c:a aac -b:a 80k src/intro/films/$1.m4a
ffmpeg -i src/intro/films/$1.m4a -af volumedetect -f null - 2>&1 | grep -E "mean_vol|max_vol"
ls -l src/intro/films/$1.m4a | awk '{print $5}'
