# Roop Studio

Facetune-style photo editor that runs fully in the browser and installs on iPhone as a home-screen app.

- **Batch editing** — pick up to 30 photos; "Same edit on all" applies every edit to all of them
- **AI Auto Enhance + Pro camera output** — noise reduction, HDR, sharpness, clarity, skin smoothing, DSLR portrait depth; every edit is re-applied to the original pixels and saved at original size or Pro HD 2× (up to 50 MP) as a Q96 4:4:4 JPEG via a streaming encoder
- **Backdrop** — on-device person cut-out with AI auto-fit (size, position, depth blur, light/colour match, edge clean-up, ground shadow); studio, travel, India, kids studio, festive and aesthetic scenes, or your own image
- **AI Studio** — outfit change, kids studio themes and photo-real scenes via Google Gemini image editing (your own API key)
- Filters, adjustments, retouch brushes (smooth, whiten, heal, reshape, detail, restore), crop/rotate, pinch-zoom preview, before/after, undo/redo
- Save straight to Photos via the iOS share sheet

## Install on iPhone
Open https://galhotra87.github.io/roop-studio/ in Safari → Share → **Add to Home Screen**.

## Credits
- Background removal: [@imgly/background-removal](https://github.com/imgly/background-removal-js) (AGPL-3.0) with its small ISNet model, bundled in `vendor/` and `bg/`
- Location photos: [Unsplash](https://unsplash.com) (Unsplash License), loaded at runtime
- AI Studio: Google Gemini API, called directly from the browser with the user's key
- Streaming JPEG encoder adapted from [jpeg-js](https://github.com/jpeg-js/jpeg-js) (BSD-3-Clause)
- AI HD: [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN) realesr-general-x4v3 (BSD-3-Clause), converted to ONNX, run on the phone with [ONNX Runtime Web](https://github.com/microsoft/onnxruntime) (MIT) using WebGPU
- AI face restore: [GPEN](https://github.com/yangxy/GPEN) BFR-256 (non-commercial research licence — personal use) and YOLOv8-face detection, ONNX builds from the [FaceFusion assets](https://github.com/facefusion/facefusion-assets)
- Free cloud AI: the public [CodeFormer](https://huggingface.co/spaces/sczhou/CodeFormer) Space on Hugging Face (S-Lab licence, non-commercial), called with [@gradio/client](https://www.npmjs.com/package/@gradio/client) (Apache-2.0)
