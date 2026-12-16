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

    console.log(choice);
}

playerChoice()

function score(){
    
}

let player = 0;
let robot = 0;
