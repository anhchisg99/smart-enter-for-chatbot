// =====================================================
// AI FOCUS INDICATOR - HỖ TRỢ GEMINI, DEEPSEEK & CHATGPT
// =====================================================

// --- 1. THÊM CSS GIAO DIỆN CHO CẢ 2 NỀN TẢNG ---
const styleElement = document.createElement('style');
styleElement.textContent = `
    /* =========================================
       CSS CHO GEMINI (Giữ nguyên)
       ========================================= */
    .custom-gemini-glow {
        outline: none !important;
        box-shadow: 
            0 0 0 1px rgba(255, 255, 255, 0.1),
            -45px 0 55px -15px rgba(255, 0, 128, 0.75), 
            45px 0 55px -15px rgba(0, 119, 255, 0.75),
            0 0 45px 5px rgba(116, 0, 255, 0.35) !important;
        transition: box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1),
                    border-radius 0.3s ease !important;
        z-index: 10 !important;
        background-color: var(--gem-sys-color--surface, #1e1f20) !important;
    }
    .custom-gemini-glow-radius {
        border-radius: 40px !important;
    }

    /* =========================================
       CSS CHO DEEPSEEK (Apple Siri Blue Glow)
       ========================================= */
    /* Keyframe animation cho glow pulse effect màu Xanh Blue/Cyan */
    @keyframes deepseek-glow-pulse {
        0%, 100% {
            box-shadow: 
                0 0 0 1px rgba(255, 255, 255, 0.3),       /* Viền trắng mờ sát mép */
                0 0 15px 3px rgba(100, 180, 255, 0.6),    /* Vầng sáng cyan gần */
                0 0 40px 10px rgba(40, 120, 255, 0.3),    /* Vầng sáng xanh dương lan tỏa */
                inset 0 0 12px rgba(100, 180, 255, 0.15); /* Hắt sáng nhẹ vào trong */
        }
        50% {
            box-shadow: 
                0 0 0 1.2px rgba(255, 255, 255, 0.6),
                0 0 25px 5px rgba(120, 200, 255, 0.8),
                0 0 50px 15px rgba(60, 140, 255, 0.45),
                inset 0 0 20px rgba(120, 200, 255, 0.25);
        }
    }

    /* Glow focused state */
    .deepseek--focused {
        outline: none !important;
        border: none !important;
        box-shadow: 
            0 0 0 1px rgba(255, 255, 255, 0.3),
            0 0 15px 3px rgba(100, 180, 255, 0.6),
            0 0 40px 10px rgba(40, 120, 255, 0.3),
            inset 0 0 12px rgba(100, 180, 255, 0.15) !important;
        animation: deepseek-glow-pulse 3s ease-in-out infinite;
        transition: box-shadow 0.3s ease, border-radius 0.3s ease, background-color 0.3s ease !important;
        border-radius: 40px !important; /* Bo góc viên thuốc (pill shape) */
        background-color: rgba(20, 30, 45, 0.85) !important; /* Nền xanh đen mờ */
        backdrop-filter: blur(8px) !important; /* Hiệu ứng kính (glassmorphism) */
        z-index: 10 !important;
    }

    /* Glow blur state */
    .deepseek--blur {
        outline: none !important;
        box-shadow: none !important;
        animation: none !important;
        border-radius: 40px !important; 
        transition: box-shadow 0.3s ease, background-color 0.3s ease !important;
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

function updateIndicator() {
    // Xóa tất cả các class vầng sáng ở phần tử cũ
    if (currentFocusedContainer) {
        currentFocusedContainer.classList.remove(
            'custom-gemini-glow', 'custom-gemini-glow-radius',
            'deepseek--focused', 'deepseek--blur'
        );
        
        // Thêm trạng thái blur cho form DeepSeek
        if (window.location.hostname.includes('deepseek')) {
             currentFocusedContainer.classList.add('deepseek--blur');
        }
        currentFocusedContainer = null;
    }

    if (isInputFocused()) {
        const activeEl = document.activeElement;
        const hostname = window.location.hostname;
        let glowTarget;

        // PHÂN LOẠI: DEEPSEEK
        if (hostname.includes('deepseek') || activeEl.classList.contains('ds-scroll-area')) {
            glowTarget = activeEl.closest('._020ab5b');
            if (!glowTarget) {
                glowTarget = activeEl.closest('div:has(> .ec4f5d61)') || 
                             (activeEl.parentElement ? activeEl.parentElement.parentElement : activeEl);
            }
            glowTarget.classList.remove('deepseek--blur');
            glowTarget.classList.add('deepseek--focused');
        } 
        // PHÂN LOẠI: GEMINI & CHATGPT
        else {
            glowTarget = activeEl.closest('.text-input-field') || activeEl.closest('rich-textarea') || activeEl.closest('#prompt-textarea') || activeEl;
            glowTarget.classList.add('custom-gemini-glow', 'custom-gemini-glow-radius');
        }
        
        currentFocusedContainer = glowTarget;
    }
}

document.addEventListener('focusin', updateIndicator);
document.addEventListener('focusout', updateIndicator);
document.addEventListener('click', () => setTimeout(updateIndicator, 50));
setTimeout(updateIndicator, 1000);
updateIndicator();


// --- 3. LOGIC XỬ LÝ PHÍM ENTER ---
function focusMainInput() {
    const hostname = window.location.hostname;
    let chatInput;

    if (hostname.includes('deepseek')) {
        chatInput = document.querySelector('textarea.ds-scroll-area') || 
                    document.querySelector('textarea[placeholder*="Ask"]') ||
                    document.querySelector('textarea[placeholder*="Message"]') ||
                    document.querySelector('textarea');
    } else if (hostname.includes('chatgpt.com') || hostname.includes('openai.com')) {
        // Selector dành riêng cho ChatGPT
        chatInput = document.getElementById('prompt-textarea');
    } else {
        chatInput = document.querySelector('.ql-editor[contenteditable="true"]') || 
                    document.querySelector('rich-textarea div[contenteditable="true"]') || 
                    document.querySelector('textarea');
    }
    
    if (chatInput) {
        chatInput.focus();
        
        // Đưa con trỏ xuống cuối văn bản cho textarea
        if (chatInput.tagName.toLowerCase() === 'textarea') {
            const val = chatInput.value;
            chatInput.value = '';
            chatInput.value = val;
        } 
        // Đưa con trỏ xuống cuối văn bản cho thẻ contenteditable (ChatGPT/Gemini)
        else if (chatInput.isContentEditable) {
            const range = document.createRange();
            const sel = window.getSelection();
            range.selectNodeContents(chatInput);
            range.collapse(false); // false = Đưa về cuối
            sel.removeAllRanges();
            sel.addRange(range);
        }
        
        chatInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

document.addEventListener('keydown', function(event) {
    if (event.key === 'Enter' && !event.shiftKey && !event.ctrlKey && !event.metaKey && !event.altKey) { 
        if (!isInputFocused()) {
            event.preventDefault(); 
            focusMainInput();
        } else {
            // Khi đang focus rồi mà nhấn Enter thì thả focus (gửi tin nhắn)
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