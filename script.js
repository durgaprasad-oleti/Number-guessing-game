const minNum = 1;
const maxNum = 100;
const answer = Math.floor(Math.random() * (maxNum - minNum + 1) + minNum)



let guess;
let attempt = 0;
let running = true;


while(running){
    guess = window.prompt(`guess the number between ${minNum} - ${maxNum}`)
    guess = Number(guess)

    if(isNaN(guess)){
        window.alert("Enter a valid Number")
    }
    else if(guess < 0){
        window.alert("Enter a valid Number")
    }
    else{
        attempt++;
        if (guess < answer){
            window.alert("TOO LOW! Try Again");
        }
        else if(guess > answer){
            window.alert("TOO HIGH! Try again")

        }
        else{
            window.alert(`Correct! the nunber is ${answer}. To take ${attempt} attempts`)
            running = false
        }
    }
}

