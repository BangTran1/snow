// Data for messages and reminders
const messages = [
    "Dù hôm nay có chuyện gì xảy ra, chậm lại một chút và hít thở sâu nhé.",
    "Anh biết là em đang cố gắng rất nhiều. Em giỏi lắm!",
    "Đừng quên mỉm cười nhé, nụ cười của em là điều đẹp nhất anh từng thấy.",
    "Nếu thấy mệt mỏi quá, hãy cho phép bản thân được nghỉ ngơi. Không sao đâu.",
    "Bất cứ lúc nào em cần một nơi để dựa vào, anh vẫn ở đây tĩnh lặng đợi em.",
    "Mùa đông năm nay có thể lạnh, nhưng mong trái tim em luôn thấy ấm áp.",
    "Hãy đối xử thật tốt với bản thân mình nhé cô gái.",
    "Mong em một ngày thật nhẹ nhàng, không âu lo, không muộn phiền.",
    "Đôi khi mình không cần phải mạnh mẽ đâu, yếu đuối một chút cũng được mà.",
    "Em biết không, có một người đang mong em hạnh phúc hơn bất cứ ai trên đời.",
    "Hôm nay, anh chúc em gom được trọn vẹn sự dịu dàng của thế giới này.",
    "Sau cơn mưa trời sẽ sáng. Cô gái của lòng anh phải luôn mạnh mẽ nhé.",
    "Hãy nhớ rằng em luôn xứng đáng với những điều tuyệt vời nhất.",
    "Hôm nay em đã uống đủ nước chưa? Hãy cưng chiều bản thân mình nhé.",
    "Trái đất cứ quay, cũng giống như chờ đợi em là điều anh luôn bằng lòng để thực hiện."
];

const remindersList = [
    { text: "Uống đủ 2 lít nước hôm nay", icon: "fa-droplet" },
    { text: "Đừng bỏ bữa, ăn đúng giờ", icon: "fa-bowl-food" },
    { text: "Mặc ấm khi ra ngoài nhé", icon: "fa-mitten" },
    { text: "Không thức quá khuya", icon: "fa-moon" },
    { text: "Dành 15 phút nghe bản nhạc em thích", icon: "fa-headphones" }
];

// Initialize Elements
const timeGreetingEl = document.getElementById('timeGreeting');
const dailyMessageEl = document.getElementById('dailyMessage');
const newMessageBtn = document.getElementById('newMessageBtn');
const reminderListEl = document.getElementById('reminderList');

// 1. Set Time Greeting
function setTimeGreeting() {
    const hour = new Date().getHours();
    let greeting = "";
    
    if (hour < 12) {
        greeting = "Chào buổi sáng rạng rỡ nha ☀️";
    } else if (hour < 18) {
        greeting = "Một buổi chiều thật bình yên nhé ☁️";
    } else {
        greeting = "Buổi tối ấm áp và ngủ thật ngon nhé 🌙";
    }
    
    timeGreetingEl.innerText = greeting;
}

// 2. Random Message Logic
function setRandomMessage() {
    dailyMessageEl.style.opacity = 0;
    
    setTimeout(() => {
        const randomIndex = Math.floor(Math.random() * messages.length);
        dailyMessageEl.innerText = `"${messages[randomIndex]}"`;
        dailyMessageEl.style.transition = "opacity 0.5s ease";
        dailyMessageEl.style.opacity = 1;
    }, 300);
}

// 3. Render Reminders
function renderReminders() {
    reminderListEl.innerHTML = '';
    
    remindersList.forEach((reminder, index) => {
        const li = document.createElement('li');
        
        li.innerHTML = `
            <i class="fa-solid ${reminder.icon}"></i>
            <span class="reminder-text">${reminder.text}</span>
            <div class="check-circle" onclick="toggleCheck(this, ${index})"></div>
        `;
        
        reminderListEl.appendChild(li);
    });
}

// Checkbox toggle function
window.toggleCheck = function(element, index) {
    element.classList.toggle('checked');
    const li = element.closest('li');
    li.classList.toggle('completed');
    
    // Check if all are completed
    const allChecked = document.querySelectorAll('.check-circle.checked').length;
    if (allChecked === remindersList.length) {
        triggerConfettiOrMagic();
    }
}

function triggerConfettiOrMagic() {
    isBlizzard = true;
    const btn = document.querySelector('.btn-refresh');
    btn.innerHTML = "<i class='fa-solid fa-heart'></i> Cảm ơn em đã hoàn thành!";
    setTimeout(() => {
        isBlizzard = false;
        btn.innerHTML = "<i class='fa-solid fa-wand-magic-sparkles'></i> Lời nhắn khác";
    }, 3000);
}

// Snowfall Effect (Canvas)
const canvas = document.getElementById('snowfall');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let width, height;
    let snowflakes = [];
    let isBlizzard = false;

    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
    }

    window.addEventListener('resize', resize);
    resize();

    class Snowflake {
        constructor() {
            this.reset();
            this.y = Math.random() * height; 
        }

        reset(fromTop = true) {
            this.x = Math.random() * width;
            this.y = fromTop ? -10 : Math.random() * height;
            this.size = Math.random() * 3 + 1;
            this.speed = Math.random() * 0.8 + 0.3;
            this.wind = Math.random() * 1 - 0.5;
            this.opacity = Math.random() * 0.6 + 0.2;
        }

        update() {
            this.y += this.speed * (isBlizzard ? 3 : 1);
            this.x += this.wind + (isBlizzard ? 3 : 0);
            
            if (this.y > height) this.reset();
            if (this.x > width) this.x = 0;
            else if (this.x < 0) this.x = width;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
            ctx.fill();
        }
    }

    function initSnowflakes(count) {
        snowflakes = [];
        for (let i = 0; i < count; i++) {
            snowflakes.push(new Snowflake());
        }
    }

    function animateSnow() {
        ctx.clearRect(0, 0, width, height);
        snowflakes.forEach(flake => {
            flake.update();
            flake.draw();
        });
        requestAnimationFrame(animateSnow);
    }

    initSnowflakes(150);
    animateSnow();
}

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    setTimeGreeting();
    setRandomMessage();
    renderReminders();
    
    newMessageBtn.addEventListener('click', setRandomMessage);
});

// Push Notifications Logic
const enableNotificationsBtn = document.getElementById('enableNotificationsBtn');
if (enableNotificationsBtn) {
    enableNotificationsBtn.addEventListener('click', async () => {
        try {
            const permission = await Notification.requestPermission();
            if (permission === 'granted') {
                const registration = await navigator.serviceWorker.register('/sw.js');
                
                const response = await fetch('/api/vapid-public-key');
                const data = await response.json();
                const publicVapidKey = data.publicKey;
                
                if(!publicVapidKey) {
                    alert('Chưa cấu hình VAPID keys trên server.');
                    return;
                }

                function urlBase64ToUint8Array(base64String) {
                    const padding = '='.repeat((4 - base64String.length % 4) % 4);
                    const base64 = (base64String + padding).replace(/\-/g, '+').replace(/_/g, '/');
                    const rawData = window.atob(base64);
                    const outputArray = new Uint8Array(rawData.length);
                    for (let i = 0; i < rawData.length; ++i) {
                        outputArray[i] = rawData.charCodeAt(i);
                    }
                    return outputArray;
                }

                const subscription = await registration.pushManager.subscribe({
                    userVisibleOnly: true,
                    applicationServerKey: urlBase64ToUint8Array(publicVapidKey)
                });

                await fetch('/api/subscribe', {
                    method: 'POST',
                    body: JSON.stringify(subscription),
                    headers: { 'Content-Type': 'application/json' }
                });
                
                enableNotificationsBtn.innerHTML = "<i class='fa-solid fa-check'></i> Đã bật thông báo";
                enableNotificationsBtn.disabled = true;
                alert('Tuyết đã bật thông báo thành công!');
            } else {
                alert('Bạn cần cấp quyền thông báo trong trình duyệt!');
            }
        } catch (error) {
            console.error('Error enabling notifications', error);
            alert('Có lỗi xảy ra: ' + error.message);
        }
    });
}
