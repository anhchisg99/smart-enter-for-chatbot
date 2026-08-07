// --- 1. TẠO LOGO (ĐÈN BÁO TRẠNG THÁI FOCUS) ---
const focusIndicator = document.createElement('div');
focusIndicator.style.position = 'fixed';
focusIndicator.style.top = '20px';
focusIndicator.style.right = '20px';
focusIndicator.style.width = '14px';
focusIndicator.style.height = '14px';
focusIndicator.style.backgroundColor = '#10a37f'; // Màu xanh lá cây
focusIndicator.style.borderRadius = '50%';
focusIndicator.style.boxShadow = '0 0 10px rgba(16, 163, 127, 0.9)';
focusIndicator.style.zIndex = '2147483647'; // Max z-index để luôn nổi lên trên mọi trang web
focusIndicator.style.display = 'none'; // Mặc định ẩn
focusIndicator.style.pointerEvents = 'none'; // Cho phép click chuột xuyên qua logo

// Chèn logo vào trang (đợi body load xong nếu cần)
function injectIndicator() {
    if (document.body) {
        document.body.appendChild(focusIndicator);
    } else {
        setTimeout(injectIndicator, 100);
    }
}
injectIndicator();

// --- 2. HÀM KIỂM TRA TRẠNG THÁI FOCUS ---
function isInputFocused() {
    const activeEl = document.activeElement;
    if (!activeEl) return false;
    
    const tag = activeEl.tagName.toLowerCase();
    const isInputOrTextarea = tag === 'input' || tag === 'textarea';
    const isContentEditable = activeEl.isContentEditable === "true" || activeEl.isContentEditable === true;
    
    return isInputOrTextarea || isContentEditable;
}

// Bật/tắt logo màu xanh
function updateIndicator() {
    if (isInputFocused()) {
        focusIndicator.style.display = 'block';
    } else {
        focusIndicator.style.display = 'none';
    }
}

// Lắng nghe sự kiện click/chọn vào ô input trên toàn bộ trang web
document.addEventListener('focusin', updateIndicator);
document.addEventListener('focusout', updateIndicator);

// Gọi lần đầu để kiểm tra luôn khi vừa load trang
updateIndicator();


// --- 3. LOGIC XỬ LÝ PHÍM ENTER ---
function simulateKeyPress(key) {
    const options = { key: key, code: 'Key' + key.toUpperCase(), bubbles: true, cancelable: true };
    document.dispatchEvent(new KeyboardEvent('keydown', options));
    document.dispatchEvent(new KeyboardEvent('keypress', options));
    document.dispatchEvent(new KeyboardEvent('keyup', options));
}

document.addEventListener('keydown', function(event) {
    if (event.key === 'Enter' && !event.shiftKey) { 
        if (!isInputFocused()) {
            // YÊU CẦU 1: Đang KHÔNG focus -> giả lập nhấn 'g' rồi 'i'
            event.preventDefault(); 
            simulateKeyPress('g');
            simulateKeyPress('i');
        } else {
            // YÊU CẦU 2 & 3: Đang focus -> Gửi bình thường, sau đó unfocus input
            setTimeout(() => {
                if (document.activeElement) {
                    document.activeElement.blur();
                    updateIndicator(); // Tắt logo ngay lập tức
                }
            }, 50); 
        }
    }
}, { capture: true });


// --- 4. CÁC YÊU CẦU UNFOCUS KHÁC ---
// YÊU CẦU 4: Chuyển tab trên trình duyệt -> unfocus
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && document.activeElement) {
        document.activeElement.blur();
        updateIndicator();
    }
});

// YÊU CẦU 5: Chuyển qua cửa sổ ứng dụng khác (Zalo, Word, v.v.) -> unfocus
window.addEventListener('blur', () => {
    if (document.activeElement) {
        document.activeElement.blur();
        updateIndicator();
    }
});
