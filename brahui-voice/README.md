# The Brahui AI voice

`model.onnx` and `letters.json` are https://huggingface.co/qkhawaja/brahui-tts-vits-browser by qkhawaja, licence
[CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/): **non-commercial use only, with credit**.

Change made: the weights are stored as 16-bit numbers, which halves the file (114 MB to 58 MB). They are turned back into
32-bit numbers when the model loads.

The voice is modelled on a real speaker who agreed to its release. Its maker asks that it is never used to impersonate
anyone, to deceive, or to put words in a real person's mouth, and that it is always called an AI voice.

`src/lib/server/brahui-voice.ts` runs it, for sentences that have no sound file in `public/brahui/audio`.
