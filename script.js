let score = 0;
let lives = 3;
let time = 30;

let catPosition;
let bombPosition;

let gameStarted = false;
let timerInterval;

const scoreText = document.getElementById("score");
const highScoreText = document.getElementById("highScore");
const lifeText = document.getElementById("life");
const timerText = document.getElementById("timer");
const messageText = document.getElementById("message");

let highScore =
localStorage.getItem("highScore") || 0;

highScoreText.innerText = highScore;

function generatePositions(){

    catPosition = Math.floor(Math.random() * 9);

    do{
        bombPosition = Math.floor(Math.random() * 9);
    }
    while(bombPosition === catPosition);
}

function updateLives(){

    lifeText.innerText = "❤️".repeat(lives);
}

function resetBoard(){

    const boxes =
    document.querySelectorAll(".box");

    boxes.forEach(box => {

        box.innerHTML = "?";

    });
}

function startGame(){

    clearInterval(timerInterval);

    gameStarted = true;

    score = 0;
    lives = 3;
    time = 30;

    scoreText.innerText = score;

    updateLives();

    timerText.innerText = time;

    messageText.innerText =
    "Cari Kucing 🐱";

    resetBoard();

    generatePositions();

    timerInterval = setInterval(() => {

        time--;

        timerText.innerText = time;

        if(time <= 0){

            endGame("⏱️ Waktu Habis!");

        }

    },1000);
}

function checkBox(position){

    if(!gameStarted){

        alert(
            "Klik Mulai Game terlebih dahulu!"
        );

        return;
    }

    const boxes =
    document.querySelectorAll(".box");

    if(position === catPosition){

        boxes[position].innerHTML = "🐱";

        score++;

        scoreText.innerText = score;

        messageText.innerText =
        "🐱 Kucing ditemukan!";

    }
    else if(position === bombPosition){

        boxes[position].innerHTML = "💣";

        lives--;

        updateLives();

        messageText.innerText =
        "💣 Bom! Nyawa berkurang";

        if(lives <= 0){

            endGame("💀 Nyawa Habis!");

            return;
        }
    }
    else{

        boxes[position].innerHTML = "❌";

        messageText.innerText =
        "❌ Kosong";
    }

    setTimeout(() => {

        resetBoard();

        generatePositions();

    },700);
}

function endGame(reason){

    clearInterval(timerInterval);

    gameStarted = false;

    if(score > highScore){

        highScore = score;

        localStorage.setItem(
            "highScore",
            highScore
        );

        highScoreText.innerText =
        highScore;
    }

    alert(
        reason +
        "\n\nSkor Akhir: " +
        score
    );

    resetBoard();

    messageText.innerText =
    "Tekan Mulai Game";
}