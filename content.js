// =====================================================
// AI FOCUS INDICATOR - HỖ TRỢ GEMINI & DEEPSEEK
// =====================================================

// --- 1. THÊM CSS GIAO DIỆN CHO CẢ 2 NỀN TẢNG ---
const style = document.createElement('style');
style.innerHTML = `
    /* =========================================
       CSS CHO GEMINI (Glow Đa Sắc - Giữ nguyên)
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
       CSS CHO DEEPSEEK (Glow Blue Pulse - Theo bản thiết kế mới)
       ========================================= */
    @keyframes deepseek-glow-pulse {
        0% { box-shadow: 
            0 0 0 2px rgba(100, 150, 255, 0.4),
            0 0 0 4px rgba(100, 150, 255, 0.25),
            0 0 30px 0px rgba(100, 160, 255, 0.6),
            0 0 50px 8px rgba(68, 138, 255, 0.35),
            inset 0 0 15px rgba(100, 160, 255, 0.08);
        }
        50% { box-shadow: 
            0 0 0 2px rgba(100, 160, 255, 0.5),
            0 0 0 4px rgba(100, 150, 255, 0.3),
            0 0 35px 0px rgba(100, 170, 255, 0.7),
            0 0 60px 10px rgba(68, 138, 255, 0.4),
            inset 0 0 20px rgba(100, 160, 255, 0.12);
        }
        100% { box-shadow: 
            0 0 0 2px rgba(100, 150, 255, 0.4),
            0 0 0 4px rgba(100, 150, 255, 0.25),
            0 0 30px 0px rgba(100, 160, 255, 0.6),
            0 0 50px 8px rgba(68, 138, 255, 0.35),
            inset 0 0 15px rgba(100, 160, 255, 0.08);
        }
    }

    .deepseek-input-focused {
        outline: none !important;
        border: none !important;
        /* Blue gradient glow - chính xác theo DeepSeek style */
        box-shadow: 
            0 0 0 2px rgba(100, 150, 255, 0.4),
            0 0 0 4px rgba(100, 150, 255, 0.25),
            0 0 30px 0px rgba(100, 160, 255, 0.6),
            0 0 50px 8px rgba(68, 138, 255, 0.35),
            inset 0 0 15px rgba(100, 160, 255, 0.08) !important;
        
        animation: deepseek-glow-pulse 3s ease-in-out infinite;
        transition: box-shadow 0.2s ease !important;
        border-radius: 28px !important; /* Bo góc mạnh giống thiết kế "Ask anything" */
        background-color: rgba(15, 23, 42, 0.9) !important;
        z-index: 10 !important;
    }

    .deepseek-input-blur {
        outline: none !important;
        box-shadow: none !important;
        animation: none !important;
        border-radius: 28px !important;
    }
`;
document.head.appendChild(style);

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
    // Xóa tất cả các class vầng sáng (cả Gemini và DeepSeek) ở phần tử cũ
    if (currentFocusedContainer) {
        currentFocusedContainer.classList.remove(
            'custom-gemini-glow', 'custom-gemini-glow-radius',
            'deepseek-input-focused', 'deepseek-input-blur'
        );
        
        // Thêm trạng thái blur cho form DeepSeek để mượt mà hơn
        if (window.location.hostname.includes('deepseek')) {
             currentFocusedContainer.classList.add('deepseek-input-blur');
        }
        currentFocusedContainer = null;
    }

    if (isInputFocused()) {
        const activeEl = document.activeElement;
        const hostname = window.location.hostname;
        let glowTarget;

        // PHÂN LOẠI: DEEPSEEK
        if (hostname.includes('deepseek') || activeEl.classList.contains('ds-scroll-area')) {
            // Tìm container bọc ngoài của DeepSeek (bao gồm cả input và các icon)
            glowTarget = activeEl.closest('._020ab5b') || 
                         activeEl.closest('._24fad49') || 
                         (activeEl.tagName.toLowerCase() === 'textarea' ? activeEl.parentElement : activeEl);
            
            glowTarget.classList.remove('deepseek-input-blur');
            glowTarget.classList.add('deepseek-input-focused');
        } 
        // PHÂN LOẠI: GEMINI (Giữ nguyên)
        else {
            glowTarget = activeEl.closest('.text-input-field') || activeEl.closest('rich-textarea') || activeEl;
            glowTarget.classList.add('custom-gemini-glow', 'custom-gemini-glow-radius');
        }
        
        currentFocusedContainer = glowTarget;
    }
}

// Lắng nghe sự kiện click/chọn vào ô input trên toàn bộ trang web
document.addEventListener('focusin', updateIndicator);
document.addEventListener('focusout', updateIndicator);
document.addEventListener('click', () => setTimeout(updateIndicator, 50));

// Gọi lần đầu khi vừa load trang
setTimeout(updateIndicator, 1000);
updateIndicator();


// --- 3. LOGIC XỬ LÝ PHÍM ENTER CHO CẢ 2 NỀN TẢNG ---
function focusMainInput() {
    const hostname = window.location.hostname;
    let chatInput;

    if (hostname.includes('deepseek')) {
        // Tối ưu selector cho DeepSeek (Bao gồm cả form Message hiện tại và form Ask anything mới)
        chatInput = document.querySelector('textarea.ds-scroll-area') || 
                    document.querySelector('textarea[placeholder*="Ask"]') ||
                    document.querySelector('textarea[placeholder*="Message"]') ||
                    document.querySelector('textarea');
    } else {
        // Giữ nguyên selector cho Gemini
        chatInput = document.querySelector('.ql-editor[contenteditable="true"]') || 
                    document.querySelector('rich-textarea div[contenteditable="true"]') || 
                    document.querySelector('textarea');
    }
    
    if (chatInput) {
        chatInput.focus();
        
        // Đưa con trỏ xuống cuối văn bản (Tính năng bổ sung từ bản DeepSeek mới)
        if (chatInput.tagName.toLowerCase() === 'textarea') {
            const val = chatInput.value;
            chatInput.value = '';
            chatInput.value = val;
        }
        
        chatInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

document.addEventListener('keydown', function(event) {
    // Không nhận diện Enter khi có các phím bổ trợ (Shift/Ctrl/Alt)
    if (event.key === 'Enter' && !event.shiftKey && !event.ctrlKey && !event.metaKey && !event.altKey) { 
        if (!isInputFocused()) {
            event.preventDefault(); 
            focusMainInput();
        } else {
            // Khi nhấn Enter để gửi tin nhắn, blur ô input để tắt vầng sáng
            setTimeout(() => {
                if (document.activeElement) {
                    document.activeElement.blur();
                    updateIndicator();
                }
            }, 50); 
        }
    }
}, { capture: true });


// --- 4. XỬ LÝ KHI CHUYỂN TAB VÀ TRẠNG THÁI HIỂN THỊ ---
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
        setTimeout(updateIndicator, 100);
    } else if (document.activeElement) {
        document.activeElement.blur();
        updateIndicator();
    }
});

window.addEventListener('focus', () => setTimeout(updateIndicator, 200));