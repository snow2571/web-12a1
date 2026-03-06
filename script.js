document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // 1. XỬ LÝ MODAL (HỘP THOẠI) CHO CẢ ẢNH & VIDEO
    // ==========================================
    const cards = document.querySelectorAll('.card, .card-event');
    const modal = document.getElementById('infoModal');
    const closeBtn = document.querySelector('.close-btn');
    
    // Tìm các thẻ đa phương tiện trong Modal
    const modalImg = document.getElementById('modal-img-tag');
    const modalVideo = document.getElementById('modal-video-tag');

    if (cards.length > 0 && modal) {
        cards.forEach(card => {
            card.addEventListener('click', function() {
                // BƯỚC 1: Reset (Ẩn ảnh và tắt video cũ trước khi mở nội dung mới)
                if (modalImg) modalImg.style.display = 'none';
                if (modalVideo) {
                    modalVideo.style.display = 'none';
                    modalVideo.pause(); 
                }

                // BƯỚC 2: Kiểm tra xem thẻ vừa click có Video hay không?
                if (this.dataset.video && modalVideo) {
                    // Nếu CÓ video -> Gán link video và cho hiển thị thẻ <video>
                    modalVideo.src = this.dataset.video;
                    modalVideo.style.display = 'block';
                    modalVideo.play();
                } else if (modalImg) {
                    // Nếu KHÔNG có video -> Lấy ảnh thu nhỏ bên ngoài cho hiển thị thẻ <img>
                    const clickedImg = this.querySelector('img');
                    if (clickedImg) {
                        modalImg.src = clickedImg.src;
                        modalImg.style.display = 'block';
                    }
                }

                // BƯỚC 3: Gán nội dung văn bản (Tiêu đề, Mô tả...)
                document.getElementById('modal-title').textContent = this.dataset.title;
                document.getElementById('modal-line1').innerHTML = `<strong>${this.dataset.label1}:</strong> ${this.dataset.info1}`;
                document.getElementById('modal-line2').innerHTML = `<strong>${this.dataset.label2}:</strong> ${this.dataset.info2}`;
                
                // BƯỚC 4: Hiển thị Modal lên màn hình
                modal.style.display = 'flex';
            });
        });

        // HÀM ĐÓNG MODAL (Rất quan trọng: Phải tắt video khi đóng)
        function closeModal() {
            modal.style.display = 'none';
            if (modalVideo) {
                modalVideo.pause(); // Dừng video ngay lập tức
            }
        }

        // Đóng khi bấm nút X
        closeBtn.addEventListener('click', closeModal);

        // Đóng khi bấm ra vùng viền đen bên ngoài hộp thoại
        window.addEventListener('click', (event) => {
            if (event.target === modal) {
                closeModal();
            }
        });
    }

    // ==========================================
    // 2. XỬ LÝ FORM GÓP Ý (Dùng cho trang gopy.html)
    // ==========================================
    const formGopY = document.getElementById('formGopY');
    if (formGopY) {
        formGopY.addEventListener('submit', function(event) {
            event.preventDefault(); // Ngăn trình duyệt tải lại trang (Chuẩn HTML5/JS)
            document.getElementById('form-section').style.display = 'none';
            document.getElementById('thank-you-screen').style.display = 'block';
        });
    }

    // Nút "Gửi thêm góp ý"
    const resetBtn = document.getElementById('btn-reset');
    if(resetBtn) {
        resetBtn.addEventListener('click', () => {
            formGopY.reset(); // Xóa sạch dữ liệu cũ trong form
            document.getElementById('form-section').style.display = 'block';
            document.getElementById('thank-you-screen').style.display = 'none';
        });
    }
});