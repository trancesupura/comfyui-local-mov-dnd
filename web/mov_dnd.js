import { app } from "../../scripts/app.js";

app.registerExtension({
    name: "Local.MovDragAndDrop",
    setup() {
        // キャプチャフェーズ(true)でVHSやComfyUI本体より先にD&Dイベントを捕捉する
        window.addEventListener("drop", (e) => {
            if (e._movPatched || !e.dataTransfer || !e.dataTransfer.files?.length) return;

            const files = Array.from(e.dataTransfer.files);
            const hasMov = files.some((f) => f.name.toLowerCase().endsWith(".mov"));
            if (!hasMov) return;

            // 元のdropイベントを止め、.movのMIMEタイプをvideo/mp4に見せかけた新しいFileリストで再発火する
            e.stopImmediatePropagation();
            e.preventDefault();

            const dt = new DataTransfer();
            for (const f of files) {
                if (f.name.toLowerCase().endsWith(".mov")) {
                    dt.items.add(new File([f], f.name, { type: "video/mp4", lastModified: f.lastModified }));
                } else {
                    dt.items.add(f);
                }
            }

            const patchedEvent = new DragEvent("drop", {
                bubbles: true,
                cancelable: true,
                clientX: e.clientX,
                clientY: e.clientY,
                dataTransfer: dt,
            });
            patchedEvent._movPatched = true;
            e.target.dispatchEvent(patchedEvent);
        }, true);
    },
});