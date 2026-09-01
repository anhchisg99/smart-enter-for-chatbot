// --- 1. THÊM GIAO DIỆN VẦNG SÁNG (NEON GRADIENT GLOW) BẰNG CSS ---
const style = document.createElement('style');
style.innerHTML = `
    .custom-gemini-glow {
        outline: none !important;
        /* Hiệu ứng Glow Đa Sắc (Gradient) mô phỏng ảnh mẫu:
           1. Viền sáng mỏng sát mép tạo độ sắc nét
           2. Vầng sáng Hồng (Magenta) mạnh lệch sang TRÁI
           3. Vầng sáng Xanh (Blue) mạnh lệch sang PHẢI
           4. Vầng sáng Tím (Purple) mờ trung hòa ở GIỮA */
        box-shadow: 
            0 0 0 1px rgba(255, 255, 255, 0.1),
            -45px 0 55px -15px rgba(255, 0, 128, 0.75), 
            45px 0 55px -15px rgba(0, 119, 255, 0.75),
            0 0 45px 5px rgba(116, 0, 255, 0.35) !important;
        
        transition: box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1),
                    border-radius 0.3s ease !important;
        z-index: 10 !important;
        
        /* Đảm bảo khung chat có màu nền đục để ánh sáng không hắt ngược vào trong chữ */
        background-color: var(--gem-sys-color--surface, #1e1f20) !important;
    }
    
    /* Ép bo góc tròn mạnh (hình viên thuốc/pill-shape) */
    .custom-gemini-glow-radius {
        border-radius: 40px !important;
    }
`;
document.head.appendChild(style);

// --- 2. HÀM KIỂM TRA FOCUS VÀ BẬT TẮT VẦNG SÁNG ---
let lastHighlightedElement = null;

function isInputFocused() {
    const activeEl = document.activeElement;
    if (!activeEl) return false;
    
    // Kiểm tra thẻ div có thuộc tính contenteditable="true" (theo chuẩn HTML của Gemini)
    const isContentEditable = activeEl.isContentEditable === "true" || activeEl.isContentEditable === true;
    const tag = activeEl.tagName.toLowerCase();
    const isInputOrTextarea = tag === 'input' || tag === 'textarea';
    
    return isInputOrTextarea || isContentEditable;
}

function updateIndicator() {
    // Xóa class vầng sáng ở phần tử cũ khi unfocus
    if (lastHighlightedElement) {
        lastHighlightedElement.classList.remove('custom-gemini-glow', 'custom-gemini-glow-radius');
        lastHighlightedElement = null;
    }

    if (isInputFocused()) {
        const activeEl = document.activeElement;
        
        // TỐI ƯU CỰC KỲ QUAN TRỌNG: 
        // Tìm thẻ div ngoài cùng class="text-input-field" để vầng sáng ôm trọn cả nút [+] và nút [Mic]
        let glowTarget = activeEl.closest('.text-input-field') || activeEl.closest('rich-textarea') || activeEl;
        
        // Thêm vầng sáng Neon
        glowTarget.classList.add('custom-gemini-glow');
        glowTarget.classList.add('custom-gemini-glow-radius');
        
        lastHighlightedElement = glowTarget;
    }
}

// Lắng nghe sự kiện click/chọn vào ô input trên toàn bộ trang web
document.addEventListener('focusin', updateIndicator);
document.addEventListener('focusout', updateIndicator);

// Gọi lần đầu khi vừa load trang
updateIndicator();


// --- 3. LOGIC XỬ LÝ PHÍM ENTER ---
function focusMainInput() {
    // Tối ưu selector chính xác theo HTML: thẻ div có class .ql-editor
    const chatInput = document.querySelector('.ql-editor[contenteditable="true"]') || 
                      document.querySelector('rich-textarea div[contenteditable="true"]') || 
                      document.querySelector('textarea');
    
    if (chatInput) {
        chatInput.focus();
        chatInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

document.addEventListener('keydown', function(event) {
    if (event.key === 'Enter' && !event.shiftKey) { 
        if (!isInputFocused()) {
            event.preventDefault(); 
            focusMainInput();
        } else {
            setTimeout(() => {
                if (document.activeElement) {
                    document.activeElement.blur();
                    updateIndicator(); // Tắt vầng sáng
                }
            }, 50); 
        }
    }
}, { capture: true });


// --- 4. XỬ LÝ KHI CHUYỂN TAB ---
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && document.activeElement) {
        document.activeElement.blur();
        updateIndicator();
    }
});