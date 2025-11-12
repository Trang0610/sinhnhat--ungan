// Lời chúc cuối cùng của bạn
const FINAL_MESSAGE = "Hôm nay là một ngày thật đặc biệt – ngày mà thế giới này may mắn có thêm một người tuyệt vời như bạn. Mong rằng mỗi khoảnh khắc trong ngày hôm nay sẽ tràn ngập niềm vui, tiếng cười, và những điều tốt đẹp nhất mà bạn xứng đáng nhận được.Dung à, bạn không chỉ là một người bạn tuyệt vời, luôn sẵn sàng chia sẻ niềm vui, nỗi buồn, mà còn là một người truyền cảm hứng cho tất cả mọi người xung quanh. Mỗi khi ở bên bạn, ai cũng cảm thấy ấm áp, an yên và được động viên. Tôi thật sự biết ơn vì có bạn trong đời.Chúc bạn luôn khỏe mạnh, hạnh phúc và đạt được tất cả những gì bạn mong muốn. Mong rằng những ước mơ, dự định mà bạn đang theo đuổi sẽ sớm trở thành hiện thực, và cuộc sống luôn mở ra cho bạn những cơ hội tuyệt vời nhất. Hãy cứ giữ nụ cười rạng rỡ ấy, bởi nó làm thế giới này trở nên tươi đẹp hơn rất nhiều.Ngoài ra, chúc bạn luôn gặp may mắn trong công việc, thành công trong học tập, và tình yêu luôn ngọt ngào, ấm áp. Và quan trọng nhất, mong rằng bạn sẽ luôn là chính bạn – tự tin, dũng cảm, và tuyệt vời theo cách riêng của mình.Hôm nay, hãy để tất cả mọi người xung quanh bạn chăm sóc, yêu thương và tạo ra những kỷ niệm khó quên. Sinh nhật này, hãy tận hưởng từng phút giây, cười thật nhiều và biết rằng bạn được trân trọng, yêu thương hơn bất cứ điều gì.Một lần nữa, chúc mừng sinh nhật Dung! Hãy luôn tỏa sáng và hạnh phúc theo cách tuyệt vời nhất mà bạn xứng đáng! 🌟💖Chúc Dung tuổi mới vui vẻ, happy, funny. Chúc tuổi mới bớt đần, pass Giải tích Bách Khoa, nhiều tiền💅. Chúc tuổi mới nhiều điều mới 🏃‍♀️";

const TYPING_SPEED = 10; // Tốc độ gõ chữ (40ms mỗi ký tự)

document.getElementById('startButton').addEventListener('click', function() {
    const song = document.getElementById('birthdaySong');
    
    // 1. Phát nhạc
    song.play().catch(error => {
        console.warn("Không thể phát nhạc tự động:", error);
    });
    
    // 2. Ẩn nút "Bắt Đầu" và dòng giới thiệu
    this.style.display = 'none'; // Ẩn nút
    
    const initialMessage = document.getElementById('initial-message');
    if (initialMessage) {
        // Đảm bảo thẻ p ban đầu không bị ẩn
        initialMessage.style.display = 'block'; 
    }

    const h1 = document.querySelector('h1');
    const p = document.querySelector('p'); // Thẻ p sẽ được dùng để gõ lời chúc

    // Cập nhật tiêu đề ngay lập tức
    h1.textContent = "Chúc Mừng Sinh Nhật Dung Đầnnnn!";
    
    // Chuẩn bị thẻ <p> cho hiệu ứng gõ chữ
    p.id = 'final-message'; 
    
    // **KHẮC PHỤC LỖI:** Xóa nội dung hiện tại của thẻ <p> (ví dụ: "Nhấn vào đây deee")
    p.textContent = ''; 

    // 3. Kích hoạt hiệu ứng gõ chữ cho lời chúc
    typeWriter(p, FINAL_MESSAGE);

    // 4. Kích hoạt hiệu ứng sinh nhật (Confetti và Pháo hoa)
    startBirthdayEffects(); 
});


// -------------------------------------------------------------
// Hàm Tạo Hiệu ứng Gõ Chữ (Typing Effect)
// -------------------------------------------------------------
function typeWriter(element, text, i = 0) {
    if (i < text.length) {
        // Thêm ký tự tiếp theo vào nội dung hiện tại
        element.textContent += text.charAt(i);
        
        // Gọi lại hàm sau một khoảng thời gian (TYPING_SPEED)
        setTimeout(() => {
            typeWriter(element, text, i + 1);
        }, TYPING_SPEED);
    }
}


// -------------------------------------------------------------
// Hàm Kích hoạt Hiệu ứng Confetti và Pháo Hoa
// -------------------------------------------------------------
function startBirthdayEffects() {
    // Hiệu ứng hạt giấy (Confetti)
    confetti({
        particleCount: 150, 
        spread: 90, 
        origin: { y: 0.6 },
        colors: ['#ffcc00', '#ff69b4', '#00bcd4', '#aaff00']
    });

    // Hiệu ứng pháo hoa (fireworks) lặp lại liên tục
    var duration = 20 * 1000; 
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    var interval = setInterval(function() {
        var timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        var particleCount = 70 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 350); 
}