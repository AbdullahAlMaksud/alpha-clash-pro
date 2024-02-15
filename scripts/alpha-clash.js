

// function play(){
//     // hide the home screen
//     //  step-1: to hide the screen add the class "hidden" to home section
//     const homeSection = document.getElementById('home-screen');
//     homeSection.classList.add('hidden');

//     const playgroundSection = document.getElementById('play-graound');
//     playgroundSection.classList.remove('hidden')

//     //show the playground

// }

function handleKeyboardKeyUpEvent(event) {
    const playerPressed = event.key;
    console.log('Player Pressed:', playerPressed)

    //Stop the Game 

    if(playerPressed==='Escape'){
        gameOver();
    }

    // key player is expected
    const currentAlphabetElement = document.getElementById('current-alphabet');
    const currentAlphabet = currentAlphabetElement.innerText;
    const expectedAlphabet = currentAlphabet.toLocaleLowerCase();

    //
    if (playerPressed === expectedAlphabet) {

        const currentScore = getTextElementValueById('current-score');
        const updatedScore = currentScore + 1;
        setTextElementValueById('current-score', updatedScore);


        // console.log('Yay!');
        // console.log('You have prassed rightly', expectedAlphabet);
        //Update Score
        // 1. Get the current Score
        // const currentScoreElement = document.getElementById('current-score');
        // const currentScoreText = currentScoreElement.innerText;
        // const currentScore = parseInt(currentScoreText);


        // console.log(currentScore);
        // // 2. increase the score by 1
        // const newScore = currentScore + 1;
        // // 3. show the updated score
        // currentScoreElement.innerText = newScore;
        //Start a New Round
        removeBackgroundColorById(expectedAlphabet);
        continueGame();
    }
    else {

        const currentLife = getTextElementValueById('current-life');
        const updatedLife = currentLife - 1;
        setTextElementValueById('current-life', updatedLife);

        if (updatedLife === 0) {
            gameOver();
        }



        //--------------------------------------
        // console.log('Vul hoise');
        //1.get the current life number
        // const currentLifeElement = document.getElementById('current-life');
        // const currentLifeText = currentLifeElement.innerText;
        // const currentLife = parseInt(currentLifeText);
        // //2. reduce life score
        // const newLife = currentLife - 1;
        // //3. show the score
        // currentLifeElement.innerText = newLife;
    }


}

document.addEventListener('keyup', handleKeyboardKeyUpEvent);







function continueGame() {
    // step-1: Generate a Randome Alphabet
    const alphabet = getARandomAlphabet();
    console.log('Your Random Alphabet', alphabet)

    // set randomly generate alphabet to the screen (showit);
    const currentAlphabetElement = document.getElementById('current-alphabet')
    currentAlphabetElement.innerText = alphabet;


    //

    setBackgroundColorById(alphabet);
}

function play() {

    //Hide Every THing and show playgraound
    hideElementById('home-screen')
    hideElementById('final-score-screen')
    showElementById('play-ground')
    continueGame()

    //reset score and life
    setTextElementValueById('current-life', 5);
    setTextElementValueById('current-score', 0);
}

function gameOver() {
    hideElementById('play-ground')
    showElementById('final-score-screen')

    const lastScore = getTextElementValueById('current-score');
    setTextElementValueById('final-score', lastScore);

    //Clear the last selected alphabet
    const currentAlphabet = getElementTextById('current-alphabet');
    removeBackgroundColorById(currentAlphabet);
}