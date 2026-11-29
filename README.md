# ComfyUI Local MOV Drag & Drop (`comfyui-local-mov-dnd`)

A lightweight frontend extension for ComfyUI that enables smooth drag-and-drop handling for local `.mov` video files directly onto the ComfyUI canvas and video loader nodes.

ローカルの `.mov` 動画ファイルを ComfyUI のキャンバスや動画読み込みノードへスムーズにドラッグ＆ドロップできるようにする軽量フロントエンド拡張ノードです。

---

## Features / 主な機能

* **Local `.mov` Drag & Drop / ローカル `.mov` のD&D対応:** Allows dragging and dropping local `.mov` files (such as H.264 + PCM `.mov` exports) directly into ComfyUI workflows without format friction.
* **Zero External Dependencies / 外部ライブラリ不要:** Uses only ComfyUI's standard web extension APIs.

---

## Installation / インストール方法

### Option 1: ComfyUI Manager
1. Open **ComfyUI Manager** → **Install via Git URL**.
2. Paste the repository URL:
   ```text
   https://github.com/trancesupura/comfyui-local-mov-dnd
   ```
3. Restart ComfyUI.

### Option 2: Manual / 手動導入
Navigate to your `ComfyUI/custom_nodes` directory and run:
```bash
git clone https://github.com/trancesupura/comfyui-local-mov-dnd.git
```
Restart ComfyUI.

---

## Usage / 使い方

1. Install and restart ComfyUI.
2. Drag and drop a local `.mov` file from your file explorer/Finder onto the ComfyUI canvas or compatible video loader node.

---

## License / ライセンス

MIT License