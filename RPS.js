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

}

function score(){
    
}

let player = 0;
let robot = 0;
