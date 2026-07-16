const video = document.getElementById('webcam');
const canvas = document.getElementById('photo-canvas');
const preview = document.getElementById('photo-preview');
const btnStart = document.getElementById('btn-start');
const btnCapture = document.getElementById('btn-capture');

let localStream = null;

// 1. Kích hoạt camera
btnStart.addEventListener('click', () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        alert("Trình duyệt không hỗ trợ truy cập camera.");
        return;
    }

    navigator.mediaDevices.getUserMedia({ video: true, audio: false })
        .then((stream) => {
            localStream = stream;
            video.srcObject = stream;
            btnCapture.disabled = false; // Bật nút chụp ảnh sau khi camera mở thành công
            btnStart.disabled = true;    // Tắt nút mở camera
        })
        .catch((error) => {
            alert(`Không thể truy cập camera: ${error.message}`);
        });
});

// 2. Chụp ảnh từ luồng video hiện tại
btnCapture.addEventListener('click', () => {
    if (!localStream) return;

    // Thiết lập kích thước canvas bằng với kích thước video thực tế
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const context = canvas.getContext('2d');
    
    // Vẽ khung hình hiện tại của video lên canvas
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Chuyển đổi dữ liệu trên canvas thành định dạng ảnh Base64 (PNG)
    const dataUrl = canvas.toDataURL('image/png');

    // Hiển thị ảnh lên thẻ <img> để người dùng xem
    preview.src = dataUrl;
});
