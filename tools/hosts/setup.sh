#!/bin/bash
# Volt's voice on a new machine. Needs the owner's animate-anything kit in /root/aa first (python3 kit/doctor.py until READY)
set -e
P="pip install --break-system-packages -q --root-user-action=ignore"
$P --only-binary=:all: "spacy>=3.8" regex num2words addict pyloudnorm scipy onnxruntime espeakng-loader
$P --no-deps misaki https://github.com/explosion/spacy-models/releases/download/en_core_web_sm-3.8.0/en_core_web_sm-3.8.0-py3-none-any.whl
python3 "$(dirname "$0")/testvoice.py" 2>/dev/null | tail -1    # must say: wrong: 0
