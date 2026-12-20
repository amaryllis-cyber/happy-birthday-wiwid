let currentPin = "";
const correctPin = "201210";

function updateDots() {
    document.querySelectorAll('#pinDots .dot').forEach((dot, idx) => {
        dot.classList.toggle('filled', idx < currentPin.length);
    });
}
function pressKey(num) {
    if (currentPin.length < 6) {
        currentPin += num; updateDots();
        document.getElementById('pinError').innerText = "";
        if (currentPin.length === 6) setTimeout(checkPin, 250);
    }
}
function deleteKey() { currentPin = currentPin.slice(0, -1); updateDots(); }
function checkPin() {
    if (currentPin === correctPin) goToPage('page-reveal');
    else { document.getElementById('pinError').innerText = "PIN salah 😜 (Coba: 201210)"; currentPin = ""; updateDots(); }
}

// NAVIGASI ANTI LAYAR PINK KOSONG
function goToPage(pageId) {
    if (pageId === 'page-hub') pageId = 'page-calendar';
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const target = document.getElementById(pageId);
    if (target) target.classList.add('active');
    else document.getElementById('page-calendar').classList.add('active');

    if (pageId === 'page-cake') {
        createConfetti();
        const cake = document.querySelector('.cake');
        if (cake) {
            cake.classList.remove('animate-cake');
            void cake.offsetWidth;
            cake.classList.add('animate-cake');
        }
    }
}

function revealPhoto() {
    const card = document.querySelector('.reveal-card');
    if (card) card.classList.add('is-flipped');
    setTimeout(() => {
        document.getElementById('revealCover').style.display = 'none';
        document.getElementById('revealPhotoBox').style.display = 'block';
        document.getElementById('btnNextCake').style.display = 'inline-block';
    }, 250);
}

function createConfetti() {
    const container = document.getElementById('confettiContainer');
    if (!container) return;
    container.innerHTML = '';
    const colors = ['#fff', '#ffbe0b', '#fb5607', '#ff006e', '#8338ec'];
    for (let i = 0; i < 45; i++) {
        const div = document.createElement('div');
        div.className = 'confetti';
        div.style.left = Math.random() * 100 + '%';
        div.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        div.style.animationDuration = (Math.random() * 2 + 2) + 's';
        div.style.animationDelay = (Math.random() * 1.5 + 1.5) + 's';
        container.appendChild(div);
    }
}

function selectPoll(btn) {
    document.querySelectorAll('.poll-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
}

function openLetter() {
    const env = document.querySelector('.envelope');
    if (env) {
        if (!env.querySelector('.mini-card-peek')) {
            const peek = document.createElement('div');
            peek.className = 'mini-card-peek';
            env.appendChild(peek);
        }
        env.classList.add('is-open');
    }
    setTimeout(() => {
        document.getElementById('envelopeBox').style.display = 'none';
        document.getElementById('letterPaper').style.display = 'block';
        if (env) env.classList.remove('is-open');
    }, 1000);
}

function closeLetter() {
    document.getElementById('letterPaper').style.display = 'none';
    document.getElementById('envelopeBox').style.display = 'block';
}

// PEMUTAR SPOTIFY CAHAYA - TULUS
window.addEventListener('DOMContentLoaded', () => {
    const spBox = document.getElementById('spotifyBox');
    if (spBox) {
        const encoded = "aHR0cHM6Ly9vcGVuLnNwb3RpZnkuY29tL2VtYmVkL3RyYWNrLzJyR0dMQ1NrdjlJU2ZINjRLU1lGQmo/dXRtX3NvdXJjZT1nZW5lcmF0b3ImdGhlbWU9MA==";
        spBox.innerHTML = `<iframe style="border-radius:12px;" src="${atob(encoded)}" width="100%" height="152" frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`;
    }
});

// GAME 1: CAKE CATCHER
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
            if (topPos > 420 && topPos < 480 && Math.abs(basket.offsetLeft - item.offsetLeft) < 55) {
                clearInterval(fall); item.remove();
                if (isBomb) {
                    lives--; document.getElementById('realLives').innerText = lives;
                    if (lives <= 0) { stopCatcher(); alert("Game Over! Skor akhir Wiwid: " + score + " 🎂"); goToPage('page-catcher-intro'); }
                } else { score++; document.getElementById('realScore').innerText = score; }
            } else if (topPos > 500) { clearInterval(fall); item.remove(); }
        }, 25);
    }, 850);
}

function stopCatcher() {
    clearInterval(spawnTimer);
    document.querySelectorAll('#playfield div:not(#basket)').forEach(el => el.remove());
}

// GAME 2: WISH LANTERN
function flyLantern() {
    const input = document.getElementById('wishInput');
    const text = input.value.trim();
    if (!text) return alert("Tulis harapanmu dulu ya!");
    const sky = document.getElementById('skyArea');
    const lantern = document.createElement('div');
    lantern.innerHTML = `<div style="font-size:2.4rem;">🏮</div><div style="background:rgba(255,255,255,0.2); padding:3px 8px; border-radius:10px; font-size:0.75rem;">${text}</div>`;
    lantern.style.position = 'absolute';
    lantern.style.bottom = '0px';
    lantern.style.left = (Math.random() * 60 + 15) + '%';
    lantern.style.transition = 'transform 4s ease-out, opacity 4s ease-in';
    sky.appendChild(lantern);
    input.value = '';
    setTimeout(() => { lantern.style.transform = 'translateY(-420px)'; lantern.style.opacity = '0'; }, 50);
    setTimeout(() => lantern.remove(), 4100);
}

// GAME 3: MEMORY MATCH
function startMemoryGame() {
    goToPage('page-memory');
    const icons = ['🎂', '🎁', '🎈', '💖', '🎂', '🎁', '🎈', '💖', '✨'];
    icons.sort(() => Math.random() - 0.5);
    const grid = document.getElementById('memoryGrid');
    grid.innerHTML = '';
    let firstCard = null, lock = false;

    icons.forEach(icon => {
        const card = document.createElement('div');
        card.className = 'mem-card';
        card.innerText = '?';
        card.onclick = () => {
            if (lock || card.classList.contains('flipped')) return;
            card.classList.add('flipped');
            card.innerText = icon;
            if (!firstCard) { firstCard = card; }
            else {
                if (firstCard.innerText === card.innerText) { firstCard = null; }
                else {
                    lock = true;
                    setTimeout(() => {
                        firstCard.classList.remove('flipped'); firstCard.innerText = '?';
                        card.classList.remove('flipped'); card.innerText = '?';
                        firstCard = null; lock = false;
                    }, 700);
                }
            }
        };
        grid.appendChild(card);
    });
}
// JURUS PAKSA MUNCULIN GAME KALO LAYAR PINK
document.addEventListener('click', (e) => {
    if (e.target.innerText.includes('Mini Game') || e.target.innerText.includes('🎮')) {
        const gamePage = document.getElementById('page-games');
        if (!gamePage) {
            alert("Halaman game belum masuk ke index.html! Cek langkah 2 ya.");
        } else {
            document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
            gamePage.classList.add('active');
        }
    }
});
