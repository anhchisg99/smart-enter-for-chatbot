# Smart Enter cho ChatGPT, Gemini, DeepSeek & Claude

Extension Chrome (Manifest V3) giúp quản lý phím Enter và tự động unfocus ô nhập khi chuyển tab/ứng dụng. Khi ô nhập được focus, khung nhập sẽ có hiệu ứng highlight riêng cho từng nền tảng.

## Nền tảng hỗ trợ

| Nền tảng | Domain | Hiệu ứng focus |
|---|---|---|
| ChatGPT | `chatgpt.com`, `chat.openai.com` | Viền đa sắc kiểu Google/Siri |
| Gemini | `gemini.google.com` | Kính xanh 3D (light) / kính navy (dark) |
| DeepSeek | `chat.deepseek.com` | Kính sáng với quầng sáng cam ấm |
| Claude | `claude.ai` | Viên kính tối, viền sáng, vệt cầu vồng kiểu Siri |

## Cài đặt

1. Mở `chrome://extensions`, bật **Developer mode**.
2. Chọn **Load unpacked** và trỏ tới thư mục dự án này.
3. Sau mỗi lần sửa code, bấm reload extension rồi tải lại trang chat.

## Hành vi phím Enter

- Khi **chưa focus** ô nhập: nhấn Enter sẽ focus vào ô nhập chính (`focusMainInput`).
- Khi **đang focus**: Enter vẫn gửi tin như bình thường, sau đó ô nhập bị blur.
- Khi chuyển tab hoặc ứng dụng: ô nhập tự động blur, và cập nhật lại khi quay lại.

## Lịch sử thay đổi

### Thêm hỗ trợ Claude (claude.ai)

- **`manifest.json`**: thêm `*://claude.ai/*` vào `matches`; cập nhật `name` và `description`.
- **`content.js`**:
  - Thêm nhánh `claude.ai` trong `updateIndicator`: tìm thẻ `[data-cds-part="composer-card"]` (fallback: cha của `[data-cds="ChatComposerEditor"]`) và gắn class `claude-focus-glow`.
  - Thêm `claude-focus-glow` vào danh sách class được gỡ khi mất focus.
  - Thêm nhánh `claude.ai` trong `focusMainInput` (selector `[data-testid="chat-input"]`, fallback `div[contenteditable="true"][role="textbox"]`).

### Style focus của Claude: Liquid Glass (light/dark)

Áp dụng cho `.claude-focus-glow`; class `claude-dark` được bật theo `isDarkMode()`. Mô phỏng kính trong của Apple: thân gần như trong suốt, nền phía sau nhòe, mép dày phản quang.

- **Thân kính**: gradient trắng trong suốt sáng ở hai góc chéo + `backdrop-filter: blur(16px) saturate(180%)`.
- **Mép dày**: `box-shadow` inset (viền sáng, ánh sáng tụ ở rìa, tối nhẹ ở đáy) giả hiệu ứng khúc xạ.
- **Vành phản quang** (`::after`): sáng ở góc trên-trái và dưới-phải, trong ở giữa.
- **Vệt phản chiếu chéo** (`::before`): sheen mờ trên mặt kính.
- **Light mode**: kính trong sáng, thêm viền mảnh tối để định hình trên nền sáng, chữ/icon/con trỏ `#14141a`.
- **Dark mode**: kính khói (`rgba(30,34,46,.35)`), viền sáng nổi bật, quầng sáng xanh nhẹ, chữ/icon `#f4f4f8`.
- **Nổi lên khi focus**: `transform: translateY(-4px)` + bóng đổ nhiều lớp mạnh hơn, có transition mượt.
- **Claude Code (claude.ai/code)**: cùng selector `composer-card`. Khi focus, các thẻ cha (`ChatComposerDock`, `fieldset[data-perf-region="composer"]`, `ChatComposer`, `data-composer-card-holder`) được đặt `overflow: visible` để bóng không bị cắt; `ChatComposer` và `card-holder` bỏ nền đặc `bg-ground` để thấy nền nhòe qua kính (qua `:has(.claude-focus-glow)`).
- Nhận diện theme dùng `isDarkMode()` (có đọc thêm `data-mode`).

### Gemini: tương phản light/dark mode

- **Light mode** (mặc định): giữ kính xanh băng sáng, chữ và icon `#0b111e`.
- **Dark mode** (class `gemini-dark`): kính navy (`#22325a` → `#0d162c`), viền sáng xanh băng, quầng sáng xanh, đế kính tối; chữ, icon và con trỏ `#eaf1ff`.
- **`isDarkMode()`** nhận diện theme theo thứ tự:
  1. class/attribute trên `<html>`/`<body>` (`dark-theme`, `light-theme`, `data-theme`, `data-color-scheme`);
  2. độ sáng màu nền của `<body>`;
  3. `prefers-color-scheme`.
- **Đổi theme khi đang focus**: `MutationObserver` trên `<html>`/`<body>` và listener `prefers-color-scheme` gọi lại `updateIndicator`.
- Class `gemini-dark` được bật hoặc tắt mỗi lần focus và được gỡ trong danh sách cleanup.

## Cấu trúc dự án

```
manifest.json   Khai báo extension và danh sách trang áp dụng
content.js      CSS highlight, logic focus/blur, xử lý phím Enter
```

`content.js` gồm 4 phần: (1) CSS cho từng nền tảng, (2) `isInputFocused` / `isDarkMode` / `updateIndicator`, (3) xử lý phím Enter và `focusMainInput`, (4) xử lý chuyển tab.

## Lưu ý

- Các selector của DeepSeek (`._020ab5b`, ...) và Claude (`data-cds-*`) phụ thuộc DOM của trang; nếu site đổi cấu trúc thì highlight có thể ngừng hoạt động và cần cập nhật selector.
- Style Claude và nhận diện dark mode của Gemini chưa được kiểm thử trực quan trên trang thật tại thời điểm viết.
