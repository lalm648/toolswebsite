# The Brahui AI voice

`reads.onnx`, `speaks.onnx` and `letters.json` are https://huggingface.co/qkhawaja/brahui-tts-vits-browser by qkhawaja, licence
[CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/): **non-commercial use only, with credit**.

Changes made: the weights are stored as 16-bit numbers, which halves the size (114 MB to 58 MB), and are turned back into
32-bit numbers on loading. The model is cut in two, where the letters have been read and before they are spoken, so that
the long vowels e, o and á can be corrected in between and held longer. Its randomness is lowered from
0.667 to 0.5, and that of the length of its letters from 0.8 to 0.3, so that its rhythm is even.

The voice is modelled on a real speaker who agreed to its release. Its maker asks that it is never used to impersonate
anyone, to deceive, or to put words in a real person's mouth, and that it is always called an AI voice.

`src/lib/server/brahui-voice.ts` runs it, for sentences that have no sound file in `public/brahui/audio`.
