// --- 1 & 2. HÀM KIỂM TRA TRẠNG THÁI FOCUS VÀ TẠO VẦNG SÁNG ---
let lastHighlightedElement = null; // Biến lưu lại thẻ đang có vầng sáng

function isInputFocused() {
    const activeEl = document.activeElement;
    if (!activeEl) return false;
    
    const tag = activeEl.tagName.toLowerCase();
    const isInputOrTextarea = tag === 'input' || tag === 'textarea';
    const isContentEditable = activeEl.isContentEditable === "true" || activeEl.isContentEditable === true;
    
    return isInputOrTextarea || isContentEditable;
}

// Bật/tắt vầng sáng quanh ô input
function updateIndicator() {
    // Xóa vầng sáng ở ô input trước đó (nếu có) khi người dùng unfocus
    if (lastHighlightedElement) {
        lastHighlightedElement.style.boxShadow = '';
        lastHighlightedElement.style.transition = '';
        lastHighlightedElement = null;
    }

    if (isInputFocused()) {
        const activeEl = document.activeElement;
        
        // Thêm vầng sáng màu xanh lá cây bao quanh ô input
        activeEl.style.boxShadow = '0 0 15px 2px rgba(16, 163, 127, 0.7)';
        activeEl.style.transition = 'box-shadow 0.2s ease-in-out';
        activeEl.style.outline = 'none'; // Ẩn viền mặc định của trình duyệt để vầng sáng hiển thị đẹp hơn
        
        // (Tùy chọn) Bo góc nhẹ nếu element chưa có border-radius
        if (window.getComputedStyle(activeEl).borderRadius === '0px') {
            activeEl.style.borderRadius = '8px';
        }
        
        lastHighlightedElement = activeEl; // Lưu lại để xóa khi unfocus
    }
}

// Lắng nghe sự kiện click/chọn vào ô input trên toàn bộ trang web
document.addEventListener('focusin', updateIndicator);
document.addEventListener('focusout', updateIndicator);

// Gọi lần đầu để kiểm tra luôn khi vừa load trang
updateIndicator();


// --- 3. LOGIC XỬ LÝ PHÍM ENTER ---
// Hàm tìm và focus trực tiếp vào ô nhập liệu chính của trang
function focusMainInput() {
    // Ưu tiên tìm selector đặc thù của Gemini (thường là thẻ div contenteditable bên trong rich-textarea)
    // Sau đó lùi về tìm textarea hoặc input phổ thông nếu không phải Gemini
    const chatInput = document.querySelector('rich-textarea div[contenteditable="true"]') || 
                      document.querySelector('textarea') || 
                      document.querySelector('div[contenteditable="true"]') || 
                      document.querySelector('input[type="text"]');
    
    if (chatInput) {
        chatInput.focus();
        // Cuộn trang tới đúng vị trí ô chat (nếu cần)
        chatInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

document.addEventListener('keydown', function(event) {
    if (event.key === 'Enter' && !event.shiftKey) { 
        if (!isInputFocused()) {
            // YÊU CẦU 1: Đang KHÔNG focus -> Focus trực tiếp bằng DOM thay vì giả lập phím
            event.preventDefault(); 
            focusMainInput();
        } else {
            // YÊU CẦU 2 & 3: Đang focus -> Gửi bình thường, sau đó unfocus input
            setTimeout(() => {
                if (document.activeElement) {
                    document.activeElement.blur();
                    updateIndicator(); // Tắt vầng sáng ngay lập tức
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
        updateIndicator(); // Tắt vầng sáng khi chuyển tab
    }
});