// =====================================================
// AI FOCUS INDICATOR - HỖ TRỢ GEMINI, DEEPSEEK & CHATGPT
// =====================================================

// --- 1. THÊM CSS GIAO DIỆN CHO CÁC NỀN TẢNG ---
const styleElement = document.createElement('style');
styleElement.textContent = `
    /* =========================================
       CSS CHO GEMINI (3D BLUE LIQUID PILL - CONTINUE BUTTON STYLE)
       ========================================= */
    /* Chống cắt hiệu ứng đổ bóng 3D ở thẻ bao ngoài */
    fieldset.input-area-fieldset {
        overflow: visible !important;
        border: none !important;
    }

    /* Khung chính .text-input-field.simplified-input-area khi Focus */
    .text-input-field.custom-gemini-glow {
        position: relative !important;
        outline: none !important;
        overflow: visible !important;
        z-index: 10 !important;
        border-radius: 42px !important;

        /* Bề mặt kính xanh băng (Frosted Cornflower Blue) có vệt sáng vòm ở đỉnh và góc phải */
        background: 
            /* Vệt phản quang trắng bóng ở góc cong trên bên phải */
            radial-gradient(ellipse 32% 45% at 86% 18%, rgba(255, 255, 255, 0.65) 0%, rgba(255, 255, 255, 0) 70%),
            /* Dải sáng vòm dọc theo mép trên */
            radial-gradient(ellipse 75% 35% at 50% 6%, rgba(235, 245, 255, 0.7) 0%, rgba(235, 245, 255, 0) 75%),
            /* Độ sâu màu xanh ở lòng kính phía dưới */
            radial-gradient(ellipse 85% 55% at 50% 92%, rgba(110, 148, 205, 0.55) 0%, transparent 75%),
            /* Lớp nền xanh lam chủ đạo giống hệt nút Continue */
            linear-gradient(180deg, rgba(176, 201, 236, 0.82) 0%, rgba(145, 177, 224, 0.88) 58%, rgba(128, 162, 214, 0.92) 100%) !important;

        /* Độ mờ sương mịn của khối nhựa/kính đục */
        backdrop-filter: blur(24px) saturate(160%) !important;
        -webkit-backdrop-filter: blur(24px) saturate(160%) !important;

        /* Tổ hợp Inset tạo thành kính dày cuộn tròn (Thick 3D Lip) + Đế nổi 3D */
        box-shadow: 
            /* 1. Đường highlight trắng sắc nét sát mép trên cùng */
            inset 0 2.5px 2px -0.5px rgba(255, 255, 255, 0.95),
            /* 2. Độ phồng sáng trắng ở mặt trên của viên thuốc */
            inset 0 8px 14px -2px rgba(235, 244, 255, 0.75),
            /* 3. Vành môi kính dày (Inner Rim/Lip) chạy dọc cạnh dưới và 2 đầu cong */
            inset 0 -5px 4px -1px rgba(185, 208, 242, 0.85),
            /* 4. Rãnh tối tạo khối lõm nhẹ ngay phía trên vành môi dưới */
            inset 0 -12px 16px -4px rgba(88, 122, 178, 0.55),
            /* 5. Độ dày thành kính 2 bên hông (Trái & Phải) */
            inset 6px 0 10px -2px rgba(210, 228, 252, 0.65),
            inset -6px 0 10px -2px rgba(225, 238, 255, 0.8),
            /* 6. Viền ngoài mỏng định hình khối xanh */
            0 0 0 1px rgba(145, 175, 218, 0.65),
            /* 7. Phần đế kính 3D dày (Extruded 3D Base) + Bóng đổ mềm phía dưới */
            0 7px 0 -1px rgba(150, 178, 218, 0.48),
            0 14px 22px -4px rgba(55, 80, 120, 0.28),
            0 24px 38px -6px rgba(45, 68, 105, 0.22),
            0 4px 8px -2px rgba(45, 68, 105, 0.15) !important;

        transition: 
            box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1),
            background 0.4s ease,
            transform 0.35s cubic-bezier(0.16, 1, 0.3, 1) !important;

        transform: translateY(-3px) !important;
    }

    /* Lớp ::after - Vòng phản quang bóng (Glossy Specular Rim) đặc trưng ở mép trên & góc phải */
    .text-input-field.custom-gemini-glow::after {
        content: '' !important;
        position: absolute !important;
        inset: 1px !important;
        border-radius: 41px !important;
        padding: 2px !important;
        
        background: linear-gradient(
            168deg,
            rgba(255, 255, 255, 0.92) 0%,
            rgba(255, 255, 255, 0.75) 32%,
            rgba(180, 206, 242, 0.25) 60%,
            rgba(215, 232, 255, 0.7) 100%
        ) !important;

        -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0) !important;
        -webkit-mask-composite: xor !important;
        mask-composite: exclude !important;
        pointer-events: none !important;
        z-index: 25 !important;
    }

    /* Lớp ::before - Khối chân đế thủy tinh mờ phía dưới (Bottom Glass Pedestal như trong ảnh) */
    .text-input-field.custom-gemini-glow::before {
        content: '' !important;
        position: absolute !important;
        left: 1.5% !important;
        right: 1.5% !important;
        top: 12px !important;
        bottom: -11px !important;
        border-radius: 42px !important;
        background: linear-gradient(
            180deg,
            rgba(140, 172, 218, 0.4) 0%,
            rgba(125, 158, 206, 0.58) 65%,
            rgba(105, 138, 188, 0.35) 100%
        ) !important;
        box-shadow: inset 0 -2px 4px rgba(255, 255, 255, 0.45) !important;
        filter: blur(2px) !important;
        z-index: -1 !important;
        pointer-events: none !important;
    }

    /* ---- LIGHT MODE: chữ/icon đen xanh đậm để đọc rõ trên nền kính xanh sáng ---- */
    .text-input-field.custom-gemini-glow .ql-editor,
    .text-input-field.custom-gemini-glow .ql-editor p,
    .text-input-field.custom-gemini-glow .picker-primary-text,
    .text-input-field.custom-gemini-glow .picker-secondary-text,
    .text-input-field.custom-gemini-glow mat-icon {
        color: #0b111e !important;
        caret-color: #0b111e !important;
    }

    .text-input-field.custom-gemini-glow .ql-editor.ql-blank::before {
        color: rgba(15, 23, 42, 0.6) !important;
    }

    /* ---- DARK MODE: kính xanh navy tối, viền sáng xanh băng, chữ/icon sáng ---- */
    .text-input-field.custom-gemini-glow.gemini-dark {
        background:
            radial-gradient(ellipse 32% 45% at 86% 18%, rgba(150, 190, 255, 0.28) 0%, rgba(150, 190, 255, 0) 70%),
            radial-gradient(ellipse 75% 35% at 50% 6%, rgba(130, 170, 240, 0.25) 0%, rgba(130, 170, 240, 0) 75%),
            radial-gradient(ellipse 85% 55% at 50% 100%, rgba(60, 100, 190, 0.45) 0%, transparent 75%),
            linear-gradient(180deg, rgba(34, 50, 82, 0.92) 0%, rgba(20, 32, 58, 0.95) 58%, rgba(13, 22, 44, 0.97) 100%) !important;

        box-shadow:
            inset 0 2px 2px -0.5px rgba(200, 222, 255, 0.7),
            inset 0 8px 14px -2px rgba(120, 165, 245, 0.22),
            inset 0 -5px 4px -1px rgba(110, 150, 225, 0.45),
            inset 0 -12px 16px -4px rgba(8, 14, 32, 0.7),
            inset 6px 0 10px -2px rgba(110, 150, 225, 0.2),
            inset -6px 0 10px -2px rgba(130, 170, 240, 0.25),
            0 0 0 1px rgba(120, 160, 235, 0.6),
            0 7px 0 -1px rgba(40, 62, 108, 0.7),
            0 0 26px 2px rgba(90, 140, 255, 0.3),
            0 18px 32px -4px rgba(0, 0, 0, 0.65),
            0 4px 8px -2px rgba(0, 0, 0, 0.4) !important;
    }

    .text-input-field.custom-gemini-glow.gemini-dark::after {
        background: linear-gradient(
            168deg,
            rgba(205, 225, 255, 0.85) 0%,
            rgba(160, 195, 250, 0.5) 32%,
            rgba(90, 130, 210, 0.2) 60%,
            rgba(140, 180, 245, 0.55) 100%
        ) !important;
    }

    .text-input-field.custom-gemini-glow.gemini-dark::before {
        background: linear-gradient(
            180deg,
            rgba(40, 66, 120, 0.55) 0%,
            rgba(28, 48, 92, 0.75) 65%,
            rgba(18, 32, 66, 0.5) 100%
        ) !important;
        box-shadow: inset 0 -2px 4px rgba(140, 180, 255, 0.25) !important;
    }

    .text-input-field.custom-gemini-glow.gemini-dark .ql-editor,
    .text-input-field.custom-gemini-glow.gemini-dark .ql-editor p,
    .text-input-field.custom-gemini-glow.gemini-dark .picker-primary-text,
    .text-input-field.custom-gemini-glow.gemini-dark .picker-secondary-text,
    .text-input-field.custom-gemini-glow.gemini-dark mat-icon {
        color: #eaf1ff !important;
        caret-color: #ffffff !important;
    }

    .text-input-field.custom-gemini-glow.gemini-dark .ql-editor.ql-blank::before {
        color: rgba(210, 225, 255, 0.55) !important;
    }

    /* Làm trong suốt toàn bộ các thẻ con bên trong .text-input-field để lộ hoàn toàn bề mặt viên thuốc xanh */
    .text-input-field.custom-gemini-glow .text-input-field-main-area,
    .text-input-field.custom-gemini-glow .text-input-field_textarea-inner,
    .text-input-field.custom-gemini-glow .textarea-wrapper,
    .text-input-field.custom-gemini-glow rich-textarea,
    .text-input-field.custom-gemini-glow .ql-editor,
    .text-input-field.custom-gemini-glow .leading-actions-wrapper,
    .text-input-field.custom-gemini-glow .trailing-actions-wrapper {
        background: transparent !important;
        background-color: transparent !important;
        box-shadow: none !important;
    }

    /* =========================================
       CSS CHO DEEPSEEK (Giữ nguyên 100% Height & Width + Center Warm Glow)
       ========================================= */
    .aaff8b8f,
    ._77cefa5,
    ._9996a53 {
        overflow: visible !important;
    }

    ._020ab5b.deepseek--focused {
        position: relative !important;
        box-sizing: border-box !important;
        outline: none !important;
        overflow: visible !important;
        
        background: 
            radial-gradient(ellipse 32% 28% at 50% 0%, rgba(255, 205, 120, 0.25) 0%, transparent 70%),
            radial-gradient(ellipse 35% 32% at 50% 100%, rgba(255, 190, 100, 0.3) 0%, transparent 70%),
            linear-gradient(180deg, #fcfcfd 0%, #f2f4f8 100%) !important;
        
        box-shadow: 
            -18px 22px 32px -6px rgba(15, 23, 42, 0.16),
            -6px 10px 16px -4px rgba(15, 23, 42, 0.10),
            0 2px 6px rgba(15, 23, 42, 0.05),
            inset 0 2px 2px rgba(255, 255, 255, 1),
            inset 0 -2px 3px rgba(180, 190, 205, 0.35),
            0 0 0 1px rgba(255, 255, 255, 0.95) !important;
            
        border-radius: 28px !important;
        transition: box-shadow 0.35s cubic-bezier(0.16, 1, 0.3, 1),
                    background 0.35s ease !important;
        z-index: 2 !important;
    }

    ._020ab5b.deepseek--focused::before {
        content: '' !important;
        position: absolute !important;
        left: 20% !important;
        right: 20% !important;
        top: -18px !important;
        bottom: -22px !important;
        background: 
            radial-gradient(ellipse 50% 18% at 50% 10%, rgba(255, 235, 180, 1) 0%, rgba(255, 160, 35, 0.85) 45%, rgba(255, 130, 10, 0) 80%),
            radial-gradient(ellipse 55% 22% at 50% 90%, rgba(255, 240, 190, 1) 0%, rgba(255, 145, 20, 0.92) 48%, rgba(255, 110, 0, 0) 82%) !important;
        filter: blur(10px) !important;
        z-index: -1 !important;
        pointer-events: none !important;
    }

    ._020ab5b.deepseek--focused::after {
        content: '' !important;
        position: absolute !important;
        inset: -1.5px !important;
        border-radius: 29px !important;
        padding: 1.5px !important;
        background: 
            radial-gradient(ellipse 22% 14% at 50% 0%, #ffffff 0%, #ff9d1a 55%, transparent 100%),
            radial-gradient(ellipse 25% 16% at 50% 100%, #ffffff 0%, #ff8800 60%, transparent 100%) !important;
        -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0) !important;
        -webkit-mask-composite: xor !important;
        mask-composite: exclude !important;
        pointer-events: none !important;
        z-index: 5 !important;
    }

    ._020ab5b.deepseek--focused ._24fad49,
    ._020ab5b.deepseek--focused .ec4f5d61,
    ._020ab5b.deepseek--focused .b13855df,
    ._020ab5b.deepseek--focused textarea._27c9245 {
        background: transparent !important;
        background-color: transparent !important;
    }

    ._020ab5b.deepseek--blur {
        box-sizing: border-box !important;
        border-radius: 28px !important;
        transition: box-shadow 0.3s ease, background 0.3s ease !important;
    }

    /* =========================================
       CSS CHO CHATGPT (Viền đa sắc - Google/Siri Style)
       ========================================= */
    .chatgpt-focus-glow {
        position: relative !important;
        z-index: 10 !important;
        overflow: visible !important; 
    }

    .chatgpt-focus-glow::after {
        content: '';
        position: absolute;
        inset: -1.5px;
        border-radius: 30px !important;
        padding: 1.5px;
        background: linear-gradient(90deg, #4285f4 0%, #9b72cb 25%, #ea4335 50%, #fbbc04 75%, #34a853 100%);
        -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        -webkit-mask-composite: xor;
        mask-composite: exclude;
        pointer-events: none;
        z-index: 50;
    }

    .chatgpt-focus-glow::before {
        content: '';
        position: absolute;
        inset: -1px;
        border-radius: 30px !important;
        background: linear-gradient(90deg, #4285f4 0%, #9b72cb 25%, #ea4335 50%, #fbbc04 75%, #34a853 100%);
        filter: blur(5px);
        opacity: 0.55;
        z-index: -1;
        pointer-events: none;
    }

    /* =========================================
       CSS CHO CLAUDE - LIQUID GLASS (kính trong, nền nhòe, mép dày phản quang)
       - Light mode (mặc định): kính trong sáng, viền mảnh tối để định hình, chữ tối
       - Dark mode (.claude-dark): kính khói, viền sáng nổi bật, chữ sáng
       ========================================= */
    .claude-focus-glow {
        position: relative !important;
        z-index: 10 !important;
        overflow: visible !important;
        outline: none !important;
        color: #14141a !important;
        caret-color: #14141a !important;
        --cds-text-primary: #14141a;
        --cds-text-muted: rgba(20, 20, 30, 0.55);

        /* Thân kính: gần như trong suốt, sáng ở hai góc chéo như vệt phản chiếu */
        background:
            linear-gradient(135deg, rgba(255, 255, 255, 0.5) 0%, rgba(255, 255, 255, 0.1) 38%, rgba(255, 255, 255, 0.1) 62%, rgba(255, 255, 255, 0.42) 100%),
            rgba(205, 220, 240, 0.2) !important;
        /* Nền phía sau nhòe + rực màu hơn như tấm kính mờ trong ảnh */
        -webkit-backdrop-filter: blur(16px) saturate(180%) brightness(1.06) contrast(1.03) !important;
        backdrop-filter: blur(16px) saturate(180%) brightness(1.06) contrast(1.03) !important;

        box-shadow:
            /* mép dày của kính: viền sáng + ánh sáng tụ ở rìa (giả khúc xạ) */
            inset 0 0 0 1px rgba(255, 255, 255, 0.5),
            inset 0 1.5px 2px rgba(255, 255, 255, 0.95),
            inset 0 -1.5px 2px rgba(255, 255, 255, 0.7),
            inset 0 0 18px 2px rgba(255, 255, 255, 0.42),
            /* chiều sâu: tối nhẹ phía trong đáy */
            inset 0 -12px 22px -12px rgba(90, 125, 185, 0.28),
            /* viền ngoài mảnh + bóng đổ mềm */
            0 0 0 0.5px rgba(30, 45, 80, 0.2),
            0 10px 20px -6px rgba(25, 40, 80, 0.22),
            0 28px 56px -14px rgba(25, 40, 80, 0.4),
            0 3px 8px rgba(25, 40, 80, 0.1) !important;

        /* Nổi lên khi focus */
        transform: translateY(-4px) !important;
        transition:
            box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1),
            background 0.4s ease,
            transform 0.4s cubic-bezier(0.16, 1, 0.3, 1) !important;
    }

    /* Vành phản quang (specular rim): sáng ở góc trên-trái và dưới-phải */
    .claude-focus-glow::after {
        content: '' !important;
        position: absolute !important;
        inset: 0 !important;
        border-radius: inherit !important;
        padding: 2px !important;
        background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 1) 0%,
            rgba(255, 255, 255, 0.35) 22%,
            rgba(255, 255, 255, 0.05) 45%,
            rgba(255, 255, 255, 0.05) 58%,
            rgba(255, 255, 255, 0.4) 78%,
            rgba(255, 255, 255, 1) 100%
        ) !important;
        -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0) !important;
        -webkit-mask-composite: xor !important;
        mask-composite: exclude !important;
        pointer-events: none !important;
        z-index: 5 !important;
    }

    /* Vệt phản chiếu chéo trên mặt kính (sheen) */
    .claude-focus-glow::before {
        content: '' !important;
        position: absolute !important;
        inset: 0 !important;
        border-radius: inherit !important;
        background: linear-gradient(
            112deg,
            transparent 0%,
            transparent 30%,
            rgba(255, 255, 255, 0.28) 44%,
            rgba(255, 255, 255, 0.06) 52%,
            transparent 62%
        ) !important;
        z-index: -1 !important;
        pointer-events: none !important;
    }

    .claude-focus-glow [data-composer-placeholder] {
        color: rgba(20, 20, 30, 0.5) !important;
    }

    /* ---- DARK MODE ---- */
    .claude-focus-glow.claude-dark {
        color: #f4f4f8 !important;
        caret-color: #ffffff !important;
        --cds-text-primary: #f4f4f8;
        --cds-text-muted: rgba(235, 235, 245, 0.55);

        background:
            linear-gradient(135deg, rgba(255, 255, 255, 0.18) 0%, rgba(255, 255, 255, 0.04) 38%, rgba(255, 255, 255, 0.04) 62%, rgba(255, 255, 255, 0.14) 100%),
            rgba(30, 34, 46, 0.35) !important;

        box-shadow:
            inset 0 0 0 1px rgba(255, 255, 255, 0.12),
            inset 0 1.5px 2px rgba(255, 255, 255, 0.6),
            inset 0 -1.5px 2px rgba(255, 255, 255, 0.35),
            inset 0 0 18px 2px rgba(255, 255, 255, 0.08),
            inset 0 -12px 22px -12px rgba(120, 155, 235, 0.3),
            0 0 0 0.5px rgba(255, 255, 255, 0.16),
            0 12px 24px -8px rgba(0, 0, 0, 0.6),
            0 32px 64px -16px rgba(0, 0, 0, 0.85),
            0 0 28px -8px rgba(130, 165, 255, 0.25) !important;
    }

    .claude-focus-glow.claude-dark::after {
        background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.9) 0%,
            rgba(255, 255, 255, 0.25) 22%,
            rgba(255, 255, 255, 0.03) 45%,
            rgba(255, 255, 255, 0.03) 58%,
            rgba(255, 255, 255, 0.3) 78%,
            rgba(255, 255, 255, 0.85) 100%
        ) !important;
    }

    .claude-focus-glow.claude-dark::before {
        background: linear-gradient(
            112deg,
            transparent 0%,
            transparent 30%,
            rgba(255, 255, 255, 0.12) 44%,
            rgba(255, 255, 255, 0.03) 52%,
            transparent 62%
        ) !important;
    }

    .claude-focus-glow.claude-dark [data-composer-placeholder] {
        color: rgba(235, 235, 245, 0.5) !important;
    }

    /* ---- Claude Code (claude.ai/code): composer nằm trong dock có nền đặc & có thể cắt bóng ----
       Khi input focus: bỏ nền đặc phía sau thẻ để thấy kính trong + cho phép bóng đổ tràn ra ngoài */
    [data-cds="ChatComposerDock"]:has(.claude-focus-glow),
    fieldset[data-perf-region="composer"]:has(.claude-focus-glow),
    [data-cds="ChatComposer"]:has(.claude-focus-glow),
    [data-composer-card-holder]:has(.claude-focus-glow) {
        overflow: visible !important;
    }

    [data-cds="ChatComposer"]:has(.claude-focus-glow),
    [data-composer-card-holder]:has(.claude-focus-glow) {
        background: transparent !important;
        background-color: transparent !important;
    }
`;
document.head.appendChild(styleElement);

// --- 2. HÀM KIỂM TRA FOCUS VÀ BẬT TẮT VẦNG SÁNG ---
let currentFocusedContainer = null;

function isInputFocused() {
    const activeEl = document.activeElement;
    if (!activeEl) return false;
    
    const isContentEditable = activeEl.isContentEditable === "true" || activeEl.isContentEditable === true;
    const tag = activeEl.tagName.toLowerCase();
    const isInputOrTextarea = tag === 'input' || tag === 'textarea';
    
    return isInputOrTextarea || isContentEditable;
}

// Nhận diện light/dark mode của trang (class/attr theme -> độ sáng nền body -> prefers-color-scheme)
function isDarkMode() {
    const root = document.documentElement;
    const body = document.body;
    const hint = [
        root.className, body && body.className,
        root.getAttribute('data-theme'), body && body.getAttribute('data-theme'),
        root.getAttribute('data-color-scheme'), root.getAttribute('data-mode'),
        body && body.getAttribute('data-mode')
    ].join(' ').toLowerCase();
    if (/\bdark(-theme|-mode)?\b/.test(hint)) return true;
    if (/\blight(-theme|-mode)?\b/.test(hint)) return false;

    const rgb = body && getComputedStyle(body).backgroundColor.match(/[\d.]+/g);
    if (rgb && rgb.length >= 3 && !(rgb.length === 4 && parseFloat(rgb[3]) === 0)) {
        const lum = (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255;
        return lum < 0.5;
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function updateIndicator() {
    if (currentFocusedContainer) {
        currentFocusedContainer.classList.remove(
            'custom-gemini-glow', 'custom-gemini-glow-radius',
            'deepseek--focused', 'deepseek--blur',
            'chatgpt-focus-glow',
            'claude-focus-glow', 'claude-dark', 'gemini-dark'
        );
        
        if (window.location.hostname.includes('deepseek')) {
             currentFocusedContainer.classList.add('deepseek--blur');
        }
        currentFocusedContainer = null;
    }

    if (isInputFocused()) {
        const activeEl = document.activeElement;
        const hostname = window.location.hostname;
        let glowTarget;

        if (hostname.includes('deepseek') || activeEl.classList.contains('ds-scroll-area')) {
            glowTarget = activeEl.closest('._020ab5b') || 
                         activeEl.closest('div:has(> .ec4f5d61)') || 
                         activeEl.closest('._77cefa5');
            if (glowTarget) {
                glowTarget.classList.remove('deepseek--blur');
                glowTarget.classList.add('deepseek--focused');
            }
        } 
        else if (hostname.includes('chatgpt.com') || hostname.includes('openai.com')) {
            glowTarget = activeEl.closest('[data-composer-surface="true"]') || 
                         activeEl.closest('[data-composer-footer-responsive]') || 
                         activeEl.closest('[class*="ComposerLayoutFooter-"]') ||
                         activeEl.closest('form') ||
                         activeEl.closest('[data-composer-input]');
            if (glowTarget) {
                glowTarget.classList.add('chatgpt-focus-glow');
            }
        } 
        else if (hostname.includes('claude.ai')) {
            // Composer của Claude: thẻ bao ngoài có data-cds-part="composer-card"
            glowTarget = activeEl.closest('[data-cds-part="composer-card"]') ||
                         activeEl.closest('[data-cds="ChatComposerEditor"]')?.parentElement;
            if (glowTarget) {
                glowTarget.classList.add('claude-focus-glow');
                glowTarget.classList.toggle('claude-dark', isDarkMode());
            }
        }
        else {
            // Bắt chính xác thẻ .text-input-field.simplified-input-area trong cấu trúc DOM của Gemini
            glowTarget = activeEl.closest('.text-input-field.simplified-input-area') || 
                         activeEl.closest('.text-input-field') || 
                         activeEl.closest('fieldset.input-area-fieldset') || 
                         activeEl.closest('rich-textarea') || 
                         activeEl;
            if (glowTarget) {
                glowTarget.classList.add('custom-gemini-glow');
                glowTarget.classList.toggle('gemini-dark', isDarkMode());
            }
        }
        
        currentFocusedContainer = glowTarget;
    }
}

// Cập nhật ngay khi người dùng đổi theme (Gemini đổi class/attr trên <html>/<body>)
const themeObserver = new MutationObserver(() => updateIndicator());
themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme', 'data-color-scheme', 'data-mode'] });
document.addEventListener('DOMContentLoaded', () => {
    if (document.body) themeObserver.observe(document.body, { attributes: true, attributeFilter: ['class', 'data-theme', 'data-mode'] });
});
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => updateIndicator());

document.addEventListener('focusin', updateIndicator);
document.addEventListener('focusout', updateIndicator);
document.addEventListener('click', () => setTimeout(updateIndicator, 50));
document.addEventListener('input', () => setTimeout(updateIndicator, 50));
setTimeout(updateIndicator, 1000);
updateIndicator();

// --- 3. LOGIC XỬ LÝ PHÍM ENTER VÀ FOCUS ---
function focusMainInput() {
    const hostname = window.location.hostname;
    let chatInput;

    if (hostname.includes('deepseek')) {
        chatInput = document.querySelector('textarea._27c9245.ds-scroll-area') ||
                    document.querySelector('textarea.ds-scroll-area') || 
                    document.querySelector('textarea[placeholder*="DeepSeek"]') ||
                    document.querySelector('textarea[placeholder*="Message"]') ||
                    document.querySelector('textarea');
    } else if (hostname.includes('chatgpt.com') || hostname.includes('openai.com')) {
        chatInput = document.querySelector('#prompt-textarea') ||
                    document.querySelector('.ProseMirror[contenteditable="true"]') ||
                    document.querySelector('[data-composer-input] [contenteditable="true"]') ||
                    document.querySelector('div[contenteditable="true"][role="textbox"]');
    } else if (hostname.includes('claude.ai')) {
        chatInput = document.querySelector('[data-testid="chat-input"]') ||
                    document.querySelector('div[contenteditable="true"][role="textbox"]');
    } else {
        chatInput = document.querySelector('.ql-editor.textarea[contenteditable="true"]') ||
                    document.querySelector('.ql-editor[contenteditable="true"]') || 
                    document.querySelector('rich-textarea div[contenteditable="true"]') || 
                    document.querySelector('textarea');
    }
    
    if (chatInput) {
        chatInput.focus();
        
        if (chatInput.tagName.toLowerCase() === 'textarea') {
            const val = chatInput.value;
            chatInput.value = '';
            chatInput.value = val;
        } else if (chatInput.isContentEditable) {
            const range = document.createRange();
            const sel = window.getSelection();
            range.selectNodeContents(chatInput);
            range.collapse(false);
            sel.removeAllRanges();
            sel.addRange(range);
        }
        
        chatInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(updateIndicator, 50);
    }
}

document.addEventListener('keydown', function(event) {
    if (event.key === 'Enter' && !event.shiftKey && !event.ctrlKey && !event.metaKey && !event.altKey) { 
        if (!isInputFocused()) {
            event.preventDefault(); 
            focusMainInput();
        } else {
            setTimeout(() => {
                if (document.activeElement) {
                    document.activeElement.blur();
                    updateIndicator();
                }
            }, 50); 
        }
    }
}, { capture: true });

// --- 4. XỬ LÝ KHI CHUYỂN TAB ---
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
        setTimeout(updateIndicator, 100);
    } else if (document.activeElement) {
        document.activeElement.blur();
        updateIndicator();
    }
});

window.addEventListener('focus', () => setTimeout(updateIndicator, 200));