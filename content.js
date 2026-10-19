// =====================================================
// AI FOCUS INDICATOR - HỖ TRỢ GEMINI, DEEPSEEK & CHATGPT
// =====================================================

// --- 1. THÊM CSS GIAO DIỆN CHO CÁC NỀN TẢNG ---
const styleElement = document.createElement('style');
styleElement.textContent = `
    /* =========================================
       CSS CHO GEMINI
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
    if (currentFocusedContainer) {
        currentFocusedContainer.classList.remove(
            'custom-gemini-glow', 'custom-gemini-glow-radius',
            'deepseek--focused', 'deepseek--blur',
            'chatgpt-focus-glow' 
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
            // Chọn đúng ._020ab5b như cấu trúc gốc để giữ nguyên layout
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
        else {
            glowTarget = activeEl.closest('.text-input-field') || activeEl.closest('rich-textarea') || activeEl;
            if (glowTarget) {
                glowTarget.classList.add('custom-gemini-glow', 'custom-gemini-glow-radius');
            }
        }
        
        currentFocusedContainer = glowTarget;
    }
}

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
    } else {
        chatInput = document.querySelector('.ql-editor[contenteditable="true"]') || 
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