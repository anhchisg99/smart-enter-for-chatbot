// Kiểm tra xem có đang focus vào khung nhập liệu của ChatGPT / Gemini không
function isInputFocused() {
    const activeEl = document.activeElement;
    if (!activeEl) return false;
    
    const tag = activeEl.tagName.toLowerCase();
    const isInputOrTextarea = tag === 'input' || tag === 'textarea';
    const isContentEditable = activeEl.isContentEditable === "true" || activeEl.isContentEditable === true;
    
    return isInputOrTextarea || isContentEditable;
}

// Hàm giả lập nhấn phím
function simulateKeyPress(key) {
    const options = { key: key, code: 'Key' + key.toUpperCase(), bubbles: true, cancelable: true };
    document.dispatchEvent(new KeyboardEvent('keydown', options));
    document.dispatchEvent(new KeyboardEvent('keypress', options));
    document.dispatchEvent(new KeyboardEvent('keyup', options));
}

// Bắt sự kiện nhấn phím
// Thêm { capture: true } để đảm bảo extension bắt được sự kiện trước khi trang web chặn nó
document.addEventListener('keydown', function(event) {
    if (event.key === 'Enter' && !event.shiftKey) { // Bỏ qua nếu nhấn Shift+Enter (xuống dòng)
        if (!isInputFocused()) {
            // YÊU CẦU 1: Không focus -> g + i
            event.preventDefault(); 
            simulateKeyPress('g');
            simulateKeyPress('i');
        } else {
            // YÊU CẦU 2 & 3: Đang focus -> Gửi bình thường, sau đó unfocus
            setTimeout(() => {
                if (document.activeElement) {
                    document.activeElement.blur();
                }
            }, 50); // Có thể tăng lên 100 nếu ChatGPT/Gemini phản hồi việc gửi tin nhắn chậm
        }
    }
}, { capture: true });

// YÊU CẦU 4: Chuyển tab thì unfocus
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && document.activeElement) {
        document.activeElement.blur();
    }
});

// YÊU CẦU 5: Chuyển ứng dụng khác thì unfocus
window.addEventListener('blur', () => {
    if (document.activeElement) {
        document.activeElement.blur();
    }
});
