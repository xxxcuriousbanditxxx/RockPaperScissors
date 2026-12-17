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



function getplayerChoice(){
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







function playRound(humanChoice, computerChoice) {
    const p1 = humanChoice;
    const r = computerChoice;

    if(p1 === r){
        return;
    }

    else if(p1 == "rock" && r == "scissors" || p1 == "scissors" && r == "paper" || p1 == "paper" && r == "rock"){
        return "p1win";
    }
    else{
        return "rwin";
    }
}





function playGame(){
    let player = 0;
    let robot = 0;
    let score;
    let result;
    let select;
    

    while(robot < 3 && player < 3){
        const humanSelection = getplayerChoice();
        const computerSelection = getComputerChoice();
        score = playRound(humanSelection, computerSelection);
        if(score =="p1win"){
            player++;
            alert(`round won!! score:   player:${player} robot:${robot}`);
            
        }
        else if(score =="rwin"){
            robot++;
            alert(`round lost!! score:   player:${player} robot:${robot}`);
        }
        else{
            alert("draw");
        }
    }

    if(player === 3){
        result = "You win!!\nPlay again? (Y/N)";
    }
    else if(robot === 3){
        result = "You lose!!\nTry again? (Y/N)";
    }
    
    while(true){
    select = prompt(result);
    if(select.toLocaleLowerCase()==="y"){
        playGame();
    }
    else if(select.toLocaleLowerCase()==="n"){
        break;
    }
    else{
        alert("Y to play again N to exit");
    }
}

}

playGame();