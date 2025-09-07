var msg1=document.getElementById("msg1");
var msg2=document.getElementById("msg2");
var msg3=document.getElementById("msg3");

var answer = Math.floor(Math.random()*10)+1;
var noofguess=0;
var guessednums=[];

function play(){
    var userguess = Number(document.getElementById("guess").value);

    if (userguess < 1 || userguess > 10 || isNaN(userguess)){
        alert("Please enter a number between 1 and 10");
    }
    else {
        guessednums.push(userguess);
        noofguess++;

        if(userguess < answer){
            msg1.textContent="Your guess is too low";
            msg2.textContent="Number of guesses: " + noofguess;
            msg3.textContent="Guessed numbers: " + guessednums.join(", ");
        }
        else if(userguess > answer){
            msg1.textContent="Your guess is too high";
            msg2.textContent="Number of guesses: " + noofguess;
            msg3.textContent="Guessed numbers: " + guessednums.join(", ");
        }
        else {
            msg1.textContent="🎉 You won the game!";
            msg2.textContent="The number was " + answer + " in " + noofguess + " tries";
            msg3.textContent="Your guesses: " + guessednums.join(", ");
        }
    }
}
