const starsContainer = document.getElementById("stars");

for (let i = 0; i < 45; i++) {
    const star = document.createElement("span");

    star.textContent = Math.random() > 0.5 ? "✦" : "✧";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.fontSize = (8 + Math.random() * 14) + "px";
    star.style.animationDelay = Math.random() * 3 + "s";

    starsContainer.appendChild(star);
}

const snowContainer = document.getElementById("snow");

for (let i = 0; i < 45; i++) {
    const snowflake = document.createElement("span");

    snowflake.className = "snowflake";
    snowflake.textContent = Math.random() > 0.5 ? "❄" : "✧";
    snowflake.style.left = Math.random() * 100 + "%";
    snowflake.style.fontSize = (7 + Math.random() * 12) + "px";
    snowflake.style.animationDuration = (8 + Math.random() * 12) + "s";
    snowflake.style.animationDelay = -(Math.random() * 15) + "s";

    snowContainer.appendChild(snowflake);
}

const cursorDot = document.querySelector(".cursor-dot");
const cursorGlow = document.querySelector(".cursor-glow");

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.addEventListener("mousemove", (event) => {
        cursorDot.style.left = event.clientX + "px";
        cursorDot.style.top = event.clientY + "px";

        cursorGlow.style.left = event.clientX + "px";
        cursorGlow.style.top = event.clientY + "px";
    });

    document.querySelectorAll("a, button, input, select").forEach(item => {
        item.addEventListener("mouseenter", () => {
            cursorGlow.style.width = "55px";
            cursorGlow.style.height = "55px";
        });

        item.addEventListener("mouseleave", () => {
            cursorGlow.style.width = "35px";
            cursorGlow.style.height = "35px";
        });
    });
}

const music = document.getElementById("music");
const musicButton = document.getElementById("musicButton");
const nextButton = document.getElementById("nextTrack");
const prevButton = document.getElementById("prevTrack");
const trackName = document.getElementById("trackName");
const trackStatus = document.getElementById("trackStatus");
const volume = document.getElementById("volume");

const playlist = [
    {
        name: "French Café Jazz",
        file: "assets/cafe-jazz.mp3"
    },
    {
        name: "Dreamy Vibes",
        file: "assets/jaystacksbeats-solo-levelling-hyperpop-type-beat-492107.mp3"
    },
    {
        name: "Cool Mood",
        file: "assets/Cool.mp3"
    },
    {
        name: "Party Time",
        file: "assets/party.mp3"
    },
    {
        name: "Vibe",
        file: "assets/Vibe.mp3"
    }
];

let currentTrack = 0;

music.volume = Number(volume.value);

function loadTrack(index) {
    currentTrack = (index + playlist.length) % playlist.length;

    music.pause();
    music.src = playlist[currentTrack].file;
    music.load();

    trackName.textContent = playlist[currentTrack].name;
    trackStatus.textContent = "ГОТОВО ДО ВІДТВОРЕННЯ";
    musicButton.textContent = "▶";
}
async function playMusic() {
    try {
        if (music.readyState < 2) {
            await new Promise((resolve, reject) => {
                music.addEventListener("canplay", resolve, { once: true });
                music.addEventListener("error", reject, { once: true });
            });
        }

        await music.play();

        musicButton.textContent = "Ⅱ";
        trackStatus.textContent = "ЗАРАЗ ГРАЄ";
    } catch (error) {
        musicButton.textContent = "▶";
        trackStatus.textContent = "НЕ ВДАЛОСЯ ВІДТВОРИТИ";
        console.error("Помилка відтворення:", error);
    }
}

function pauseMusic() {
    music.pause();
    musicButton.textContent = "▶";
    trackStatus.textContent = "ПАУЗА";
}

musicButton.addEventListener("click", () => {
    if (music.paused) {
        playMusic();
    } else {
        pauseMusic();
    }
});

nextButton.addEventListener("click", async () => {
    const wasPlaying = !music.paused;

    loadTrack(currentTrack + 1);

    if (wasPlaying) {
        await playMusic();
    }
});

prevButton.addEventListener("click", async () => {
    const wasPlaying = !music.paused;

    loadTrack(currentTrack - 1);

    if (wasPlaying) {
        await playMusic();
    }
});

volume.addEventListener("input", () => {
    music.volume = Number(volume.value);
});

music.addEventListener("ended", async () => {
    loadTrack(currentTrack + 1);
    await playMusic();
});

music.addEventListener("error", () => {
    trackStatus.textContent = "ФАЙЛ НЕ ЗНАЙДЕНО";
});

loadTrack(0);
music.volume = 0.5;

music.play()
    .then(() => {
        musicButton.textContent = "Ⅱ";
        trackStatus.textContent = "ЗАРАЗ ГРАЄ";
    })
    .catch(() => {
        musicButton.textContent = "▶";
        trackStatus.textContent = "НАТИСНИ ДЛЯ МУЗИКИ";
    });

const eventDate = new Date(2027, 0, 17, 14, 0, 0);

function updateCountdown() {
    const now = new Date();
    const difference = eventDate.getTime() - now.getTime();
    const countdown = document.getElementById("countdown");

    if (difference <= 0) {
        countdown.innerHTML = "<h2>СВЯТО ВЖЕ ПОЧАЛОСЯ! ★</h2>";
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").textContent = String(days).padStart(2, "0");
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

function launchConfetti() {
    const colors = [
        "#b9eaff",
        "#b6b9f5",
        "#ffffff",
        "#8be0e5"
    ];

    for (let i = 0; i < 80; i++) {
        const piece = document.createElement("span");

        piece.style.position = "fixed";
        piece.style.left = Math.random() * 100 + "vw";
        piece.style.top = "-15px";
        piece.style.width = "8px";
        piece.style.height = "12px";
        piece.style.background = colors[Math.floor(Math.random() * colors.length)];
        piece.style.borderRadius = "2px";
        piece.style.zIndex = "999";
        piece.style.pointerEvents = "none";

        document.body.appendChild(piece);

        const duration = 2000 + Math.random() * 2000;

        const animation = piece.animate(
            [
                {
                    transform: "translateY(0) rotate(0deg)",
                    opacity: 1
                },
                {
                    transform: `translateY(${window.innerHeight + 50}px) rotate(${Math.random() * 900}deg)`,
                    opacity: 0
                }
            ],
            {
                duration: duration,
                easing: "ease-in"
            }
        );

        animation.onfinish = () => piece.remove();
    }
}

function showAnswer(answer) {
    const response = document.getElementById("response");

    response.classList.remove("hidden");

    if (answer === "yes") {
        response.textContent = "УРААА! ЧЕКАЮ НА ТЕБЕ! ♡";
        response.className = "response success-message";
        launchConfetti();
    } else {
        response.textContent = "НІЧОГО СТРАШНОГО! ОБІЙМАЮ! ♡";
        response.className = "response gentle-message";
    }
}

const secretButton = document.getElementById("secretButton");
const secretMessage = document.getElementById("secretMessage");

secretButton.addEventListener("click", () => {
    secretMessage.classList.remove("hidden");
    secretButton.classList.add("hidden");
    launchConfetti();
});