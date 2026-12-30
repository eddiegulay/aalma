# Models

    python3 tools/get_models.py voice james          # recommended
    python3 tools/get_models.py lam                  # only for comparing
    python3 tools/get_models.py james-parts          # only to rebuild James's table

The script takes files from their public pages, checks each against a known SHA-256, and goes on from where it stopped if the connection breaks. Nothing needs an account.

| Name | What it does | Size | Kept in | Source | Licence |
|---|---|---|---|---|---|
| Callable, "tiny" | Voice to face and head motion | 18 MB | `models/callable`, in git | [callable-lipsync](https://github.com/callabledev/callable-lipsync) 0.9.0 | Apache 2.0 |
| `voice` | English voice (Kokoro 82M, `af_heart`). Also speaks Swahili when Era is not there | 93 MB | `talking-face-voice.bin` | [onnx-community/Kokoro-82M-v1.0-ONNX](https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX) | Apache 2.0 |
| `james` | Voice to face motion | 159 MB | `models/james` | [nvidia/Audio2Face-3D-v2.3.1-James](https://huggingface.co/nvidia/Audio2Face-3D-v2.3.1-James) | [NVIDIA Open Model License](https://www.nvidia.com/en-us/agreements/enterprise-software/nvidia-open-model-license/) |
| `lam` | Voice to face motion | 404 MB | `models/lam` | [myned-ai/wav2arkit_cpu](https://huggingface.co/myned-ai/wav2arkit_cpu) | Apache 2.0 |
| Era v4 | Better Swahili voice | see its page | `sources/` | [eddiegulay/era-swahili-tts](https://huggingface.co/eddiegulay/era-swahili-tts) | Limits business use: read its `LICENSE` |

The voice file is Kokoro's public model with one more output, how long each sound lasts. That is 34 bytes at the end of the file, and the script adds them.

## Choosing the face motion

Measured on an Apple Silicon Mac, on the two example lines only.

| | Callable | James | LAM |
|---|---|---|---|
| Lips closed on m, b, p (model alone) | 8 of 11 | 10 of 11 | 0 of 11 |
| Widest mouth, English line | 13.9 mm | 23.6 mm | 8.8 mm |
| Work for 1 s of voice | not measured | about 0.3 s, graphics chip | 0.4 s, processor |
| Head motion | yes | no, Callable's is used | no, Callable's is used |

Callable is the default. James is the strongest on lips and also moves cheeks and brows, but needs a graphics chip: on the processor he is slower than real time.

**To add another model:** give it an entry in `js/motion-models.js`, a loader in `js/motion-worker.js` that returns `{ fps, names, frames }` with ARKit names, and its files in `tools/get_models.py`.

## Era, for Swahili

    sources/era-env/bin/python serve.py --era sources/era --release sources/era-model/v4 --voice asha

Voices: asha, neema, baraka, juma. `sources/era` is [github.com/eddiegulay/era](https://github.com/eddiegulay/era), and `sources/era-model` is the model page above. `sources/era-env` is a Python 3.12 environment with `scipy` and the runtime built from the model's own `source/neutts-2.1.0.tar.gz`. `ffmpeg` sets the pace.
