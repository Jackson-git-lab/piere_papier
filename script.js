function getComputerChoice(){
    const nombre_aleatoire = Math.floor(Math.random()*3);
    if (nombre_aleatoire === 1){
        return "pierre";
    }else if(nombre_aleatoire === 2){
        return "papier";
    }else{
        return "ciseaux";
    }
}


function getHummainChoice(){
    let choix = prompt("veillez saisir votre choix : ");
    return choix.toLowerCase();
}

let humainScore = 0;
let computerScore = 0;

function playRoun(humainChoice,computerChoice){
    let resultat;
    if(humainChoice === computerChoice){
        return `egalite ${humainChoice} est egale a ${computerChoice}`;
    }else if ((humainChoice === "pierre" && computerChoice === "ciseaux") ||
        (humainChoice === "feuille" && computerChoice === "pierre") ||
        (humainChoice === "ciseaux" && computerChoice === "feuille")
        ){
            humainScore++
            resultat = `vous gagner ${humainChoice} bat ${computerChoice}`;
        }else{
            computerScore++
            resultat = `vous perder ${computerChoice} bat ${humainChoice}`;
        }
        
        return resultat;

}
for (let manche = 1 ; manche < 6; manche++){
    const choixHumain = getHummainChoice();
    const choixOrdi = getComputerChoice();
    const resultat = playRoun(choixHumain,choixOrdi);
    console.log(`manche ${manche} : ${resultat}`)
}
console.log(` score final : vous avez ${humainScore} - l ordinateur a ${computerScore}`)
if(humainScore > computerScore){
    console.log("bravo vous avez gagner")
} else if (humainScore < computerScore){
    console.log("vous avez perdu")
}else{
    console.log("vous avez faire egaliter")
}

