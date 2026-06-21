function getComputersChoice() {
    let x = Math.floor(Math.random() * 3 + 1)
    if (x == 1) return "stone";
    else if (x == 2) return "paper";
    else return "scissor"
}

function getHumanChoice() {
    let choice = prompt("choose stone,paper or scissor")
    choice = choice.toLowerCase()
    return choice
}

// console.log(getHumanChoice())

let humanScore = 0
let computerScore = 0

function humanWin() {
    console.log("human wins")
    console.log(`you chose:${humanChoice} computer chose:${computerChoice}`);
    humanScore++
    console.log(humanScore + " : " + computerScore)
}

function computerWin() {
    console.log("computer wins")
    console.log(`you chose:${humanChoice} computer chose:${computerChoice}`)
    computerScore++
    console.log(humanScore + " : " + computerScore)
}

function tie() {
    console.log("tie")
    console.log(`you chose:${humanChoice}  computer chose:${computerChoice}`)
    console.log(humanScore + " : " + computerScore)
}

function playRound(humanChoice, computerChoice) {
    if (humanChoice == "paper" && computerChoice == "stone") {
        return humanWin()
    }
    else if (humanChoice == "stone" && computerChoice == "scissor") {
        return humanWin()
    }
    else if (humanChoice == "stone" && computerChoice == "paper") {
        return computerWin()
    }
    else if (humanChoice == "paper" && computerChoice == "scissor") {
        return computerWin()
    }
    else if (humanChoice == computerChoice) {
        return tie()
    }
}

let humanChoice = getHumanChoice()
let computerChoice = getComputersChoice()

console.log("trial")  


function playGame() {
    for (let index = 0; index < 5; index++) {
        humanChoice = getHumanChoice()
        computerChoice = getComputersChoice()
        playRound(humanChoice, computerChoice)
    }
}

playGame()