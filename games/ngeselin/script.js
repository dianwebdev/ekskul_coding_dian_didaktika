const gameArea = document.getElementById("gameArea");

const levelText = document.getElementById("levelText");
const patienceText = document.getElementById("patienceText");
const progressBar = document.getElementById("progressBar");

const messageBox = document.getElementById("messageBox");
const toast = document.getElementById("toast");

const wrongSound = document.getElementById("wrongSound");
const correctSound = document.getElementById("correctSound");
const winSound = document.getElementById("winSound");

let currentLevel = 1;

let patience = 100;

let level6Timer = null;

const wrongReaction = document.getElementById("wrongReaction");

const reactionEmoji = document.getElementById("reactionEmoji");

const reactionTitle = document.getElementById("reactionTitle");

const reactionText = document.getElementById("reactionText");

const wrongReactions = [
  {
    emoji: "🤣",
    title: "HAHAHAHA!",
    text: "Serius itu yang kamu klik?",
  },

  {
    emoji: "🫵😂",
    title: "KETAHUAN!",
    text: "Mikirnya kejauhan banget.",
  },

  {
    emoji: "🤡",
    title: "BADUT TERDETEKSI",
    text: "Selamat. Kamu berhasil dibohongi.",
  },

  {
    emoji: "😭",
    title: "KOK BISA?",
    text: "Aku sampai ikut sedih melihatnya.",
  },

  {
    emoji: "🗿",
    title: "....",
    text: "Aku kehabisan kata-kata.",
  },

  {
    emoji: "😏",
    title: "YAKIN?",
    text: "Coba dipikir lagi... kalau bisa.",
  },

  {
    emoji: "💀",
    title: "GAME OVER?",
    text: "Enggak kok. Cuma malu sedikit.",
  },
];

const annoyingMessages = [
  "Serius? Itu yang kamu klik? 😂",

  "Mikirnya kejauhan tuh.",

  "Jawabannya deket banget padahal.",

  "Coba pakai otak... sedikit aja.",

  "Hampir benar. Bohong deng 😭",

  "Kok makin panik?",

  "Santai... ini cuma game.",

  "Dari tadi ngapain aja?",

  "Masa gitu aja nggak bisa?",

  "Aku mulai khawatir sama kamu.",
];

function showWrongReaction() {
  const reaction =
    wrongReactions[Math.floor(Math.random() * wrongReactions.length)];

  reactionEmoji.textContent = reaction.emoji;

  reactionTitle.textContent = reaction.title;

  reactionText.textContent = reaction.text;

  wrongReaction.classList.remove("show");

  void wrongReaction.offsetWidth;

  wrongReaction.classList.add("show");

  setTimeout(() => {
    wrongReaction.classList.remove("show");
  }, 1200);
}

function playSound(sound) {
  sound.currentTime = 0;

  sound.play().catch(() => {});
}

function showToast(text) {
  toast.textContent = text;

  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 1600);
}

function wrong() {

    patience -= 5;

    if (patience < 0) {
        patience = 0;
    }


    patienceText.textContent =
        patience + "%";


    const randomMessage =
        annoyingMessages[
            Math.floor(
                Math.random() *
                annoyingMessages.length
            )
        ];


    messageBox.textContent =
        randomMessage;


    showToast("SALAH 😂");

    showWrongReaction();

    playSound(wrongSound);

}

function correct(message = "Nah... bisa kan? 😏") {
  playSound(correctSound);

  showToast("BENAR! 🎉");

  messageBox.textContent = message;

  setTimeout(() => {
    currentLevel++;

    loadLevel();
  }, 1200);
}

function updateGame() {
  levelText.textContent = currentLevel + " / 10";

  progressBar.style.width = currentLevel * 10 + "%";
}

function loadLevel() {
  clearInterval(level6Timer);

  updateGame();

  switch (currentLevel) {
    case 1:
      level1();

      break;

    case 2:
      level2();

      break;

    case 3:
      level3();

      break;

    case 4:
      level4();

      break;

    case 5:
      level5();

      break;

    case 6:
      level6();

      break;

    case 7:
      level7();

      break;

    case 8:
      level8();

      break;

    case 9:
      level9();

      break;

    case 10:
      level10();

      break;

    default:
      ending();
  }
}

/* =============================

LEVEL 1

============================= */

function level1() {
  gameArea.innerHTML = `

        <div class="level-content">

            <span class="level-number">
                LEVEL 01
            </span>

            <h2 class="level-title">

                Cari tombol

                <span
                    class="secret-text"
                    onclick="correct()"
                >
                    LANJUT
                </span>

            </h2>

            <p class="level-description">

                Pilih salah satu kotak.

                Mungkin tombolnya ada di dalam.

            </p>


            <div class="box-grid">

                ${Array(8)
                  .fill(
                    `
                        <button
                            class="mystery-box"
                            onclick="wrong()"
                        >
                            📦
                        </button>
                    `,
                  )
                  .join("")}

            </div>

        </div>

    `;
}

/* =============================

LEVEL 2

============================= */

function level2() {
  gameArea.innerHTML = `

        <div class="level-content">

            <span class="level-number">
                LEVEL 02
            </span>

            <h2 class="level-title">

                Masukkan Password

            </h2>

            <p class="level-description">

                Password sangat rahasia.

                Jangan sampai salah.

            </p>


            <input

                id="passwordInput"

                class="game-input"

                placeholder="Masukkan password..."

            >


            <br>


            <button

                class="game-button"

                onclick="checkPassword()"

            >

                LOGIN

            </button>

        </div>

    `;
}

function checkPassword() {
  const value = document.getElementById("passwordInput").value.toLowerCase();

  if (value === "password") {
    correct("Passwordnya ya PASSWORD 😭");
  } else {
    wrong();
  }
}

/* =============================

LEVEL 3

============================= */

function level3() {
  gameArea.innerHTML = `

        <div class="level-content">

            <span class="level-number">

                LEVEL 03

            </span>


            <h2 class="level-title">

                Temukan Kunci 🔑

            </h2>


            <p class="level-description">

                Kuncinya mungkin ada

                di keyboard kamu.

            </p>


            <div class="box-grid">

                ${Array(12)
                  .fill(
                    `
                        <button
                            class="mystery-box"
                            onclick="wrong()"
                        >
                            ❓
                        </button>
                    `,
                  )
                  .join("")}

            </div>

        </div>

    `;

  document.onkeydown = function (event) {
    if (currentLevel === 3 && event.key.toLowerCase() === "k") {
      document.onkeydown = null;

      correct("K = Kunci 😭");
    }
  };
}

/* =============================

LEVEL 4

============================= */

function level4() {
  gameArea.innerHTML = `

        <div class="level-content">

            <span class="level-number">

                LEVEL 04

            </span>


            <h2 class="level-title">

                Matikan Lampu

            </h2>


            <p class="level-description">

                Cari sakelarnya.

            </p>


            <div

                style="font-size:100px;

                cursor:pointer"

                onclick="correct('Ya tinggal klik lampunya 😭')"

            >

                💡

            </div>


            <br>


            <button

                class="game-button fake-button"

                onclick="wrong()"

            >

                SAKELAR

            </button>

        </div>

    `;
}

/* =============================

LEVEL 5

============================= */

function level5() {
  gameArea.innerHTML = `

        <div class="level-content">

            <span class="level-number">

                LEVEL 05

            </span>


            <h2 class="level-title">

                8927 × 27 ÷ 13 + 8291 = ?

            </h2>


            <p class="level-description">

                Berapa jumlah tanda tanya

                di layar?

            </p>


            <button

                class="game-button"

                onclick="correct('Cuma ada satu tanda tanya 😭')"

            >

                1

            </button>


            <button

                class="game-button fake-button"

                onclick="wrong()"

            >

                2

            </button>


            <button

                class="game-button fake-button"

                onclick="wrong()"

            >

                3

            </button>


            <button

                class="game-button fake-button"

                onclick="wrong()"

            >

                999

            </button>

        </div>

    `;
}

/* =============================

LEVEL 6

============================= */

function level6() {
  let time = 5;

  gameArea.innerHTML = `

        <div class="level-content">

            <span class="level-number">

                LEVEL 06

            </span>


            <h2 class="level-title">

                JANGAN SENTUH APA PUN

            </h2>


            <p class="level-description">

                Tunggu

                <strong id="timer">

                    ${time}

                </strong>

                detik.

            </p>


            <button

                class="game-button"

                onclick="wrong()"

            >

                JANGAN KLIK

            </button>

        </div>

    `;

  level6Timer = setInterval(() => {
    time--;

    const timer = document.getElementById("timer");

    if (timer) {
      timer.textContent = time;
    }

    if (time <= 0) {
      clearInterval(level6Timer);

      correct("Akhirnya nurut juga 😂");
    }
  }, 1000);
}

/* =============================

LEVEL 7

============================= */

function level7() {
  gameArea.innerHTML = `

        <div class="level-content">

            <span class="level-number">

                LEVEL 07

            </span>


            <h2 class="level-title">

                Klik warna

                <span

                    class="secret-text"

                    onclick="correct('Yang diklik tulisannya 😭')"

                >

                    MERAH

                </span>

            </h2>


            <p class="level-description">

                Pilih dengan hati-hati.

            </p>


            <button

                class="game-button"

                style="background:blue"

                onclick="wrong()"

            >

                BIRU

            </button>


            <button

                class="game-button"

                style="background:green"

                onclick="wrong()"

            >

                HIJAU

            </button>


            <button

                class="game-button"

                style="background:orange"

                onclick="wrong()"

            >

                ORANGE

            </button>

        </div>

    `;
}

/* =============================

LEVEL 8

============================= */

function level8() {
  gameArea.innerHTML = `

        <div class="level-content">

            <span class="level-number">

                LEVEL 08

            </span>


            <h2 class="level-title">

                Buka Pintu

            </h2>


            <p class="level-description">

                Tidak perlu kunci.

            </p>


            <div

                style="font-size:130px;

                cursor:pointer"

                onclick="correct('Ya tinggal buka pintunya 😂')"

            >

                🚪

            </div>

        </div>

    `;
}

/* =============================

LEVEL 9

============================= */

let clickCount = 0;

function level9() {
  clickCount = 0;

  gameArea.innerHTML = `

        <div class="level-content">

            <span class="level-number">

                LEVEL 09

            </span>


            <h2 class="level-title">

                Klik tombol

                <span

                    class="secret-text"

                    onclick="correct('Angka 10-nya yang diklik 😭')"

                >

                    10

                </span>

                kali

            </h2>


            <p class="level-description">

                Jumlah klik:

                <strong id="clickCounter">

                    0

                </strong>

            </p>


            <button

                class="game-button"

                onclick="countClick()"

            >

                KLIK AKU

            </button>

        </div>

    `;
}

function countClick() {
  clickCount++;

  if (clickCount >= 9) {
    clickCount = 0;

    wrong();
  }

  document.getElementById("clickCounter").textContent = clickCount;
}

/* =============================

LEVEL 10

============================= */

function level10() {
  gameArea.innerHTML = `

        <div class="level-content">

            <span class="level-number">

                FINAL LEVEL

            </span>


            <h2 class="level-title">

                Selesaikan

                <span

                    class="secret-text"

                    onclick="correct('Serius... segampang itu 😂')"

                >

                    GAME

                </span>

            </h2>


            <p class="level-description">

                Cari cara untuk menyelesaikannya.

            </p>


            <button

                class="game-button fake-button"

                onclick="wrong()"

            >

                SELESAI

            </button>


            <button

                class="game-button fake-button"

                onclick="wrong()"

            >

                MENYERAH

            </button>


            <button

                class="game-button fake-button"

                onclick="wrong()"

            >

                PETUNJUK

            </button>

        </div>

    `;
}

/* =============================

ENDING

============================= */

function ending() {
  progressBar.style.width = "100%";

  playSound(winSound);

  gameArea.innerHTML = `

        <div class="level-content">

            <div class="ending">

                😤

            </div>


            <h2 class="level-title">

                SELAMAT!

            </h2>


            <p class="level-description">

                Kamu berhasil menyelesaikan

                game paling ngeselin.

            </p>


            <h3>

                Sisa Kesabaran:

                ${patience}%

            </h3>


            <br>


            <button

                class="game-button"

                onclick="location.reload()"

            >

                MAIN LAGI

            </button>

        </div>

    `;

  messageBox.textContent = "Jujur... dari tadi kamu ngapain aja? 😂";
}

/* START GAME */

loadLevel();
