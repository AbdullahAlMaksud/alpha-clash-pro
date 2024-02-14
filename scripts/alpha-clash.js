

// function play(){
//     // hide the home screen
//     //  step-1: to hide the screen add the class "hidden" to home section
//     const homeSection = document.getElementById('home-screen');
//     homeSection.classList.add('hidden');

//     const playgroundSection = document.getElementById('play-graound');
//     playgroundSection.classList.remove('hidden')

//     //show the playground

// }

function continueGame(){
    // step-1: Generate a Randome Alphabet
    const alphabet = getARandomAlphabet();
    console.log('Your Random Alphabet', alphabet)

    // set randomly generate alphabet to the screen (showit);
    const currentAlphabetElement = document.getElementById('current-alphabet')
    currentAlphabetElement.innerText = alphabet;


    //

    setBackgroundColorById(alphabet);
}

function play(){
hideElementById('home-screen')
showElementById('play-graound')
continueGame()
}