let userScore=0;
let computerScore=0;

const choices= document.querySelectorAll('.choice');
    const computerChoice= ()={
        const options=['rock', 'paper', 'scissors'];
        Math.random();

    }

const playGame=(userChoice)=>{
    console.log("user choice is", userChoice);




choices.forEach((choice)=>{
    choice.addEventListener('click', ()=>{
        const userChoice=choice.getAttribute("id");
        console.log("choice was clicked",userChoice);
        playGame(userChoice)
    });

});
