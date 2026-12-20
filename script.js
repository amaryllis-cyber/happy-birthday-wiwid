// PIN LOGIC (Password: 201210 -> 20 Desember 2010)
let currentPin = "";
const correctPin = "201210";

function updateDots() {
    const dots = document.querySelectorAll('#pinDots .dot');
    dots.forEach((dot, idx) => {
        dot.classList.toggle('filled', idx < currentPin.length);
    });
}

function pressKey(num) {
    if (currentPin.length < 6) {
        currentPin += num;
        updateDots();
        document.getElementById('pinError').innerText = "";
        if (currentPin.length === 6) setTimeout(checkPin, 250);
    }
}

function deleteKey() {
    currentPin = currentPin.slice(0, -1);
    updateDots();
}

function checkPin() {
    if (currentPin === correctPin) {
        goToPage('page-reveal');
    } else {
        document.getElementById('pinError').innerText = "PIN salah 😜 (Coba: 201210)";
        currentPin = "";
        updateDots();
    }
}

// NAVIGATION
function goToPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    if (pageId === 'page-cake') createConfetti();
}

// TAP TO REVEAL
function revealPhoto() {
    document.getElementById('revealCover').style.display = 'none';
    document.getElementById('revealPhotoBox').style.display = 'block';
    document.getElementById('btnNextCake').style.display = 'inline-block';
}

// CONFETTI
function createConfetti() {
    const container = document.getElementById('confettiContainer');
    container.innerHTML = '';
    const colors = ['#fff', '#ffbe0b', '#fb5607', '#ff006e', '#8338ec'];
    for (let i = 0; i < 45; i++) {
        const div = document.createElement('div');
        div.className = 'confetti';
        div.style.left = Math.random() * 100 + '%';
        div.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        div.style.animationDuration = (Math.random() * 2 + 2) + 's';
        div.style.animationDelay = Math.random() * 2 + 's';
        container.appendChild(div);
    }
}

// POLL & MUSIC & LETTER
function selectPoll(btn) {
    document.querySelectorAll('.poll-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
}

function toggleAudio() {
    const audio = document.getElementById('bgMusic');
    const btn = document.getElementById('playBtn');
    if (audio.paused) {
        audio.play().catch(() => alert("Taruh file lagu.mp3 di folder yang sama untuk memutar musik!"));
        btn.innerText = "⏸";
    } else {
        audio.pause();
        btn.innerText = "▶";
    }
}

function openLetter() {
    document.getElementById('envelopeBox').style.display = 'none';
    document.getElementById('letterPaper').style.display = 'block';
}

function closeLetter() {
    document.getElementById('letterPaper').style.display = 'none';
    document.getElementById('envelopeBox').style.display = 'block';
}

function openLanternWish() {
    const wish = prompt("Tulis harapan terbaikmu di ulang tahun kali ini:");
    if (wish) alert("🏮 Lampion harapanmu: \"" + wish + "\" telah diterbangkan ke langit! Semoga terkabul ya Wiwid! ✨");
}

// CAKE CATCHER GAME
let score = 0, lives = 3, spawnTimer;

function startRealCatcher() {
    goToPage('page-catcher-play');
    score = 0; lives = 3;
    document.getElementById('realScore').innerText = score;
    document.getElementById('realLives').innerText = lives;

    const field = document.getElementById('playfield');
    const basket = document.getElementById('basket');

    const moveBasket = (clientX) => {
        const rect = field.getBoundingClientRect();
        let x = clientX - rect.left - 32;
        if (x < 0) x = 0;
        if (x > rect.width - 65) x = rect.width - 65;
        basket.style.left = x + 'px';
    };

    field.onmousemove = (e) => moveBasket(e.clientX);
    field.ontouchmove = (e) => moveBasket(e.touches[0].clientX);

    clearInterval(spawnTimer);
    spawnTimer = setInterval(() => {
        const item = document.createElement('div');
        const isBomb = Math.random() < 0.25;
        item.innerText = isBomb ? '💣' : '🎂';
        item.style.position = 'absolute';
        item.style.fontSize = '2rem';
        item.style.left = Math.random() * (field.offsetWidth - 40) + 'px';
        item.style.top = '0px';
        field.appendChild(item);

        let topPos = 0;
        const fall = setInterval(() => {
            topPos += 5;
            item.style.top = topPos + 'px';

            const bLeft = basket.offsetLeft;
            const iLeft = item.offsetLeft;

            if (topPos > 445 && topPos < 495 && Math.abs(bLeft - iLeft) < 55) {
                clearInterval(fall);
                item.remove();
                if (isBomb) {
                    lives--;
                    document.getElementById('realLives').innerText = lives;
                    if (lives <= 0) { stopCatcher(); alert("Game Over! Skor akhir Wiwid: " + score + " 🎂"); goToPage('page-catcher-intro'); }
                } else {
                    score++;
                    document.getElementById('realScore').innerText = score;
                }
            } else if (topPos > 520) {
                clearInterval(fall);
                item.remove();
            }
        }, 25);
    }, 850);
}

function stopCatcher() {
    clearInterval(spawnTimer);
    document.querySelectorAll('#playfield div:not(#basket)').forEach(el => el.remove());
}
