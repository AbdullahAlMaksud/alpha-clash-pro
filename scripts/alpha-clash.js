

// function play(){
//     // hide the home screen
//     //  step-1: to hide the screen add the class "hidden" to home section
//     const homeSection = document.getElementById('home-screen');
//     homeSection.classList.add('hidden');

//     const playgroundSection = document.getElementById('play-graound');
//     playgroundSection.classList.remove('hidden')

//     //show the playground

// }

function handleKeyboardKeyUpEvent(event){
    const playerPressed = event.key;
    console.log('Player Pressed', playerPressed);

    //
    // expected to pressed
    const currentAlphabetElement = document.getElementById('current-alphabet');
    const currentAlphabet = currentAlphabetElement.innerText;
    const expectedAlphabet = currentAlphabet.toLocaleLowerCase();
    console.log(playerPressed, expectedAlphabet);

    //Checked Match or not
    if(playerPressed === expectedAlphabet){
        console.log('you get a point');
        continueGame();
    }
    else{
        console.log('You missed, and lost a life!')
    }
}
document.addEventListener('keyup', handleKeyboardKeyUpEvent)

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
    hideElementById('home-screen')
    showElementById('play-graound')
    continueGame()
}