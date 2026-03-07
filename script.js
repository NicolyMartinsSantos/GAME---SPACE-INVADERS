/* POSIÇÃO DO MISSIL */

let missilePosition = 60;

/* NAVE */

let ship = document.getElementById("ship");
let position = 270;

/* AREA DO JOGO */

let gameArea = document.getElementById("gameArea");

/* ============================= */
/* SCORE */
/* ============================= */

let score = 0;
let scoreDisplay = document.getElementById("score");

/* ============================= */
/* TIMER */
/* ============================= */

let seconds = 0;
let minutes = 0;
let hours = 0;

let timerDisplay = document.getElementById("timer");

/* ============================= */
/* CRIAR VARIOS ALIENS */
/* ============================= */

let aliens = [];
let alienPositions = [];
let totalAliens = 3;

for(let i = 0; i < totalAliens; i++){

    let alien = document.createElement("img");

    alien.src = "img/alien.png";
    alien.classList.add("alien");

    alien.style.left = Math.random() * (window.innerWidth - 50) + "px";
    alien.style.top = Math.random() * 100 + "px";

    gameArea.appendChild(alien);

    aliens.push(alien);
    alienPositions.push(0);
}

/* ============================= */
/* CONTROLE DA NAVE */
/* ============================= */

document.addEventListener("keydown", function(event){

    /* ESQUERDA */

    if(event.key === "ArrowLeft"){

        position -= 10;

        if(position < 0){
            position = 0;
        }

        ship.style.left = position + "px";
    }

    /* DIREITA */

    if(event.key === "ArrowRight"){

        position += 10;

        if(position > window.innerWidth - 60){
            position = window.innerWidth - 60;
        }

        ship.style.left = position + "px";
    }

    /* DISPARO */

    if(event.code === "Space"){

        let missile = document.getElementById("missile");

        missile.style.display = "block";

        let shipPosition = ship.offsetLeft;

        missile.style.left = shipPosition + 20 + "px";

        missilePosition = 60;

        let missileMove = setInterval(function(){

            missilePosition += 10;

            missile.style.bottom = missilePosition + "px";

            if(missilePosition > window.innerHeight){

                clearInterval(missileMove);
                missile.style.display = "none";
            }

            /* ============================= */
            /* COLISÃO MISSIL x ALIEN */
            /* ============================= */

            let missileRect = missile.getBoundingClientRect();

            for(let i = 0; i < aliens.length; i++){

                let alienRect = aliens[i].getBoundingClientRect();

                if(
                    missileRect.left < alienRect.right &&
                    missileRect.right > alienRect.left &&
                    missileRect.top < alienRect.bottom &&
                    missileRect.bottom > alienRect.top
                ){

                    aliens[i].style.top = "-100px";

                    alienPositions[i] = 0;

                    aliens[i].style.left = Math.random() * (window.innerWidth - 50) + "px";

                    /* SOMA PONTO */

                    score += 1;
                    scoreDisplay.innerText = "Pontos: " + score;

                    missile.style.display = "none";

                    clearInterval(missileMove);
                }

            }

        },30);
    }

});

/* ============================= */
/* MOVIMENTO DOS ALIENS */
/* ============================= */

setInterval(function(){

    for(let i = 0; i < aliens.length; i++){

        alienPositions[i] += 2;

        aliens[i].style.top = alienPositions[i] + "px";

        if(alienPositions[i] > window.innerHeight){

            alienPositions[i] = 0;

            aliens[i].style.left = Math.random() * (window.innerWidth - 50) + "px";

        }

    }

},80);

/* ============================= */
/* TIMER DO JOGO */
/* ============================= */

setInterval(function(){

    seconds++;

    if(seconds == 60){
        seconds = 0;
        minutes++;
    }

    if(minutes == 60){
        minutes = 0;
        hours++;
    }

    let s = seconds < 10 ? "0"+seconds : seconds;
    let m = minutes < 10 ? "0"+minutes : minutes;
    let h = hours < 10 ? "0"+hours : hours;

    timerDisplay.innerText = "Tempo: " + h + ":" + m + ":" + s;

},1000);