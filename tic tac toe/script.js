console.log("Welcome to Tic Tac Toe")
let music = new Audio("music.mp3")
let audioTurn = new Audio("ting.mp3")
let draw_music = new Audio("draw.mp3")
let turn = "X"
let isgameover = false

// Player name variables
let playerXName = "Player X"
let playerOName = "Player O"
let isOComputer = false

// Scoreboard variables
let scoreX = 0
let scoreO = 0
let scoreDraw = 0

// Function to update the scoreboard display
function updateScoreboard() {
    document.getElementById("score-x").innerText = scoreX
    document.getElementById("score-o").innerText = scoreO
    document.getElementById("score-draw").innerText = scoreDraw
}

// Function to change the turn
const changeTurn = ()=>{
    return turn === "X"? "O": "X"
}

// Function to check for a win or draw
const checkWin = ()=>{
    let boxtext = document.getElementsByClassName('boxtext')
    let wins = [
        [0, 1, 2, 0, 4, 0],
        [3, 4, 5, 0, 9.5, 0],
        [6, 7, 8, 0, 14.5, 0],
        [0, 3, 6,-5, 9.5, 90],
        [1, 4, 7, 0, 9.5, 90],
        [2, 5, 8, 5, 9.5, 90],
        [0, 4, 8, 0, 9.5, 45],
        [2, 4, 6,  0, 9.5, 135],
    ]
    let winFound = false
    wins.forEach(e =>{
        if(
            (boxtext[e[0]].innerText === boxtext[e[1]].innerText) &&
            (boxtext[e[2]].innerText === boxtext[e[1]].innerText) &&
            (boxtext[e[0]].innerText !== "")
        ){
            let winnerName = boxtext[e[0]].innerText === "X" ? playerXName : playerOName
            document.querySelector('.info').innerText = winnerName + " Won"
            isgameover = true
            winFound = true
            document.querySelector('.imgbox').getElementsByTagName('img')[0].style.width = "100px"
            document.querySelector(".line").style.transform = `translate(${e[3]}vw, ${e[4]}vw) rotate(${e[5]}deg)`
            document.querySelector(".line").style.width = "20vw"
            if (boxtext[e[0]].innerText === "X") scoreX++
            else scoreO++
            music.play()
            updateScoreboard()
        }
    })
    // Draw detection
    if (!winFound) {
        let draw = true
        Array.from(boxtext).forEach(box => {
            if (box.innerText === "") draw = false
        })
        if (draw) {
            document.querySelector('.info').innerText = "It's a Draw!"
            isgameover = true
            draw_music.play()
            scoreDraw++
            updateScoreboard()
        }
    }
}

// Computer move logic (random empty cell)
function computerMove() {
    if (isgameover) return
    let emptyBoxes = []
    let boxes = document.getElementsByClassName("box")
    Array.from(boxes).forEach((element) => {
        let boxtext = element.querySelector('.boxtext')
        if (boxtext.innerText === '') emptyBoxes.push(element)
    })
    if (emptyBoxes.length === 0) return
    let move = emptyBoxes[Math.floor(Math.random() * emptyBoxes.length)]
    move.querySelector('.boxtext').innerText = "O"
    audioTurn.play()
    checkWin()
    if (!isgameover) {
        turn = "X"
        document.getElementsByClassName("info")[0].innerText = "Turn for " + playerXName
    }
}

// Handle player name input and start game
const startBtn = document.getElementById("start-game")
if (startBtn) {
    startBtn.addEventListener("click", () => {
        playerXName = document.getElementById("player-x").value || "Player X"
        playerOName = document.getElementById("player-o").value || "Computer"
        isOComputer = !document.getElementById("player-o").value || playerOName.toLowerCase() === "computer"
        turn = "X"
        isgameover = false
        document.getElementsByClassName("info")[0].innerText = "Turn for " + (turn === "X" ? playerXName : playerOName)
        let boxtexts = document.querySelectorAll('.boxtext')
        Array.from(boxtexts).forEach(element => {
            element.innerText = ""
        })
        document.querySelector(".line").style.width = "0vw"
        document.querySelector('.imgbox').getElementsByTagName('img')[0].style.width = "0px"
        if (isOComputer && turn === "O") setTimeout(computerMove, 400)
    })

}

// Game Logic
let boxes = document.getElementsByClassName("box")
Array.from(boxes).forEach(element =>{
    let boxtext = element.querySelector('.boxtext')
    element.addEventListener('click', ()=>{
        if(boxtext.innerText === '' && !isgameover && (!isOComputer || turn === "X")){
            boxtext.innerText = turn
            audioTurn.play()
            checkWin()
            if (!isgameover){
                turn = changeTurn()
                document.getElementsByClassName("info")[0].innerText  = "Turn for " + (turn === "X" ? playerXName : playerOName)
                if (isOComputer && turn === "O") setTimeout(computerMove, 400)
            }
        }
    })
})

// Add onclick listener to reset button
const resetBtn = document.getElementById("reset")
if (resetBtn) {
    resetBtn.addEventListener('click', ()=>{
        let boxtexts = document.querySelectorAll('.boxtext')
        Array.from(boxtexts).forEach(element => {
            element.innerText = ""
        })
        turn = "X"
        isgameover = false
        document.querySelector(".line").style.width = "0vw"
        document.getElementsByClassName("info")[0].innerText  = "Turn for " + (turn === "X" ? playerXName : playerOName)
        document.querySelector('.imgbox').getElementsByTagName('img')[0].style.width = "0px"
        if (isOComputer && turn === "O") setTimeout(computerMove, 400)
            music.pause()
            music.currentTime = 0
    })
}

// Initialize scoreboard on page load
updateScoreboard()