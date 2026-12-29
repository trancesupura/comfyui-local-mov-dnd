# ComfyUI Local MOV Drag & Drop (`comfyui-local-mov-dnd`)

[English](#english) | [日本語](#%E6%97%A5%E6%9C%AC%E8%AA%9E)

---

<a id="english"></a>

## English

A lightweight extension for ComfyUI that enables smooth drag-and-drop handling for local `.mov` video files and automatically sets up the **`video/h264-mov-pcm`** export format for **ComfyUI-VideoHelperSuite (VHS)**.

### Features

* **Local `.mov` Drag & Drop**: Drag and drop local `.mov` video files (such as H.264 + PCM `.mov` exports) directly from your file explorer/Finder onto the ComfyUI canvas or compatible video loader nodes without format friction.
* **VHS `video/h264-mov-pcm` Format Support**: Adds the `video/h264-mov-pcm` format preset to **Video Combine (VHS)** in `ComfyUI-VideoHelperSuite`.
* **Automatic `h264-mov-pcm.json` Check & Install**: Automatically checks whether the `h264-mov-pcm.json` configuration file exists in the target VHS formats directory on startup, and installs it automatically if missing.
* **Zero External Dependencies**: Uses only ComfyUI's standard extension APIs—no extra Python packages are required.

### Installation

#### Option 1: ComfyUI Manager (Recommended)

1. Open ComfyUI and go to **Manager** → **Custom Nodes Manager**.
2. Search for **`ComfyUI Local MOV DnD`** (or **`trance-supura`**).
3. Click **Install** and wait for installation to complete.
4. **Restart ComfyUI** and reload your browser tab.

> **Tip:** If it does not appear in search results yet, refresh the node list in ComfyUI Manager and search again. You can also use **Install via Git URL** (if available in your Manager version) with: `https://github.com/trancesupura/comfyui-local-mov-dnd.git`

#### Option 2: Manual Install (Git Clone)

```bash
cd ComfyUI/custom_nodes
git clone https://github.com/trancesupura/comfyui-local-mov-dnd.git
```

Restart ComfyUI after cloning.

### Usage

1. Install and **restart ComfyUI**.
   * On startup, this extension automatically checks for `h264-mov-pcm.json` and installs it if it is not present.
2. **Drag & Drop `.mov` files**: Drag a local `.mov` file from your file explorer/Finder directly onto the ComfyUI canvas or a compatible video loader node.
3. **Export with VHS**: In the **Video Combine (VHS)** node, select **`video/h264-mov-pcm`** from the `format` dropdown.

### License

MIT License

---

<a id="日本語"></a>

## 日本語

ローカルの `.mov` 動画ファイルを ComfyUI へスムーズにドラッグ＆ドロップできるようにする拡張ノードです。あわせて、**ComfyUI-VideoHelperSuite (VHS)** の **Video Combine** 向けに **`video/h264-mov-pcm`** フォーマットを追加し、設定ファイル **`h264-mov-pcm.json`** を自動でセットアップします。

### 主な機能

* **ローカル `.mov` のドラッグ＆ドロップ対応**：エクスプローラー／Finder からローカルの `.mov` 動画ファイル（H.264 + PCM 書き出しの `.mov` など）を ComfyUI のキャンバスや動画読み込みノードへスムーズに D&D できます。
* **Video Combine (VHS) への `video/h264-mov-pcm` フォーマット追加**：`ComfyUI-VideoHelperSuite` の **Video Combine (VHS)** ノードのフォーマット一覧に `video/h264-mov-pcm` を追加します。
* **`h264-mov-pcm.json` の存在チェック＆自動インストール**：ComfyUI の起動時に設定ファイル `h264-mov-pcm.json` が存在するか自動でチェックし、存在しない場合は自動でインストールします。
* **外部ライブラリ不要**：ComfyUI 標準の拡張 API のみで動作し、追加の Python パッケージは不要です。

### インストール方法

#### 方法 1：ComfyUI Manager からインストール（おすすめ）

1. ComfyUI を開き、**Manager** → **Custom Nodes Manager** を開きます。
2. 検索欄に **`ComfyUI Local MOV DnD`**（または **`trance-supura`**）と入力します。
3. 表示された **ComfyUI Local MOV DnD** の **Install** をクリックし、完了まで待ちます。
4. **ComfyUI を再起動**し、ブラウザを再読み込みします。

> **補足：** 検索結果に出てこない場合は、Manager のノード一覧を更新してから再度検索してください。**Install via Git URL** が使える環境では、以下の URL を入力して導入することもできます： `https://github.com/trancesupura/comfyui-local-mov-dnd.git`

#### 方法 2：手動インストール（Git Clone）

```bash
cd ComfyUI/custom_nodes
git clone https://github.com/trancesupura/comfyui-local-mov-dnd.git
```

配置後、ComfyUI を再起動してください。

### 使い方

1. インストール後、**ComfyUI を再起動**します。
   * 起動時に `h264-mov-pcm.json` の存在チェックが自動で行われ、未配置であれば自動でインストールされます。
2. **`.mov` ファイルの D&D**：エクスプローラー／Finder からローカルの `.mov` ファイルを ComfyUI のキャンバスや動画読み込みノードへドラッグ＆ドロップします。
3. **VHS での書き出し**：**Video Combine (VHS)** ノードの `format` プルダウンから **`video/h264-mov-pcm`** を選択します。

### ライセンス

MIT License