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
       CSS CHO DEEPSEEK (Phong cách VisionOS / Frosted Glass)
       ========================================= */
    .deepseek--focused {
        outline: none !important;
        border: 1px solid rgba(255, 255, 255, 0.16) !important;
        border-top: 1px solid rgba(255, 255, 255, 0.08) !important;
        border-bottom: 1px solid rgba(255, 255, 255, 0.32) !important;
        
        background: linear-gradient(
            180deg, 
            rgba(12, 12, 14, 0.92) 0%, 
            rgba(38, 36, 35, 0.82) 55%, 
            rgba(95, 88, 82, 0.72) 100%
        ) !important;
        
        backdrop-filter: blur(28px) saturate(140%) !important;
        -webkit-backdrop-filter: blur(28px) saturate(140%) !important;
        
        box-shadow: 
            0 22px 45px -10px rgba(0, 0, 0, 0.65),
            0 4px 12px rgba(0, 0, 0, 0.4),
            inset 0 8px 16px -4px rgba(0, 0, 0, 0.8),
            inset 0 -10px 22px -4px rgba(255, 245, 230, 0.22),
            inset 0 -1px 1px rgba(255, 255, 255, 0.35),
            inset 35px 0 35px -20px rgba(255, 235, 200, 0.12) !important;
            
        border-radius: 36px !important;
        transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1) !important;
        z-index: 10 !important;
    }

    .deepseek--focused,
    .deepseek--focused > div,
    .deepseek--focused textarea {
        background-color: transparent !important;
    }

    .deepseek--focused textarea,
    .deepseek--focused input,
    .deepseek--focused [contenteditable="true"] {
        caret-color: #ffefc2 !important;
        color: rgba(255, 255, 255, 0.95) !important;
        text-shadow: 0 0 10px rgba(255, 239, 194, 0.25);
    }

    .deepseek--blur {
        outline: none !important;
        box-shadow: none !important;
        animation: none !important;
        border-radius: 36px !important; 
        transition: all 0.3s ease !important;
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
            glowTarget = activeEl.closest('._020ab5b');
            if (!glowTarget) {
                glowTarget = activeEl.closest('div:has(> .ec4f5d61)') || 
                             (activeEl.parentElement ? activeEl.parentElement.parentElement : activeEl);
            }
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
        chatInput = document.querySelector('textarea.ds-scroll-area') || 
                    document.querySelector('textarea[placeholder*="Ask"]') ||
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