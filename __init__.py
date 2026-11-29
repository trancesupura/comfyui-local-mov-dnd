import shutil
from pathlib import Path

# 現在のフォルダ (local_mov_dnd) と VHS の video_formats フォルダのパスを取得
current_dir = Path(__file__).resolve().parent
custom_nodes_dir = current_dir.parent
vhs_formats_dir = custom_nodes_dir / "ComfyUI-VideoHelperSuite" / "video_formats"

src_json = current_dir / "h264-mov-pcm.json"
dst_json = vhs_formats_dir / "h264-mov-pcm.json"

# マスターJSONが存在し、VHSのvideo_formatsフォルダが存在する場合にチェック
if src_json.exists() and vhs_formats_dir.exists():
    # コピー先にファイルが無い、またはマスター側が更新されている場合のみコピーを実行
    if not dst_json.exists() or src_json.stat().st_mtime > dst_json.stat().st_mtime:
        try:
            shutil.copy2(src_json, dst_json)
            print(f"[local_mov_dnd] Copied {src_json.name} to {vhs_formats_dir}")
        except Exception as e:
            print(f"[local_mov_dnd] Failed to copy {src_json.name}: {e}")

WEB_DIRECTORY = "./web"
NODE_CLASS_MAPPINGS = {}
__all__ = ["NODE_CLASS_MAPPINGS"]