function getComputerChoice(){
    const rng = Math.floor(Math.random() * 3) + 1;
    if(rng == 1){
        return "rock";
    }
    else if(rng == 2){
        return "paper";
    }
    else if(rng == 3){
        return "scissors";
    }
}



function playerChoice(){
    let choice;
    for(;;){
        choice = prompt("Rock/Paper/Scissors: ");
        choice.toLocaleLowerCase();
        if(choice=="rock"|choice=="paper"|choice=="scissors"){
            break;
        }
        else{
            alert("Choose between Rock, Paper or Scissors!!");
          
        }
    }

    return choice;
}




let player = 0;
let robot = 0;



function playRound(humanChoice, computerChoice) {
    const p1 = humanChoice;
    const r = computerChoice;

    if(p1 === robot){
        return;
    }

    else if(p1 == "rock" && r == "scissors" || p1 == "scissors" && r == "paper" || p1 == "paper" && r == "rock"){
        player +=1;
        return;
    }
    else {
        robot +=1;
        return;
    }
    }


const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);
