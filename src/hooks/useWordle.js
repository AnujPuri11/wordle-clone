import {useState,useEffect} from "react";
import {words} from "../data/words";
import {evaluateGuess} from "../utils/evaluateGuess";


export default function useWordle(){


const [solutionWord,setSolutionWord]=useState(
words[Math.floor(Math.random()*words.length)]
);


const [currentGuess,setCurrentGuess]=useState("");

const [pastGuesses,setPastGuesses]=useState([]);

const [gameStatus,setGameStatus]=useState(
"IN_PROGRESS"
);


const [keyboardStatus,setKeyboardStatus]=useState({});



function addLetter(letter){

if(
currentGuess.length<5 &&
gameStatus==="IN_PROGRESS"
){

setCurrentGuess(
prev=>prev+letter
);

}

}



function removeLetter(){

setCurrentGuess(
prev=>prev.slice(0,-1)
);

}



function submitGuess(){

if(currentGuess.length!==5)
return;


const result=evaluateGuess(
currentGuess,
solutionWord
);



setPastGuesses(prev=>[
...prev,
{
word:currentGuess,
result
}
]);



// keyboard update

let updated={...keyboardStatus};


currentGuess.split("")
.forEach((letter,index)=>{

updated[letter]=result[index];

});


setKeyboardStatus(updated);



if(currentGuess===solutionWord){

setGameStatus("WON");

}

else if(pastGuesses.length===5){

setGameStatus("LOST");

}


setCurrentGuess("");

}



useEffect(()=>{


function handleKeyboard(e){


if(e.key==="Enter")
submitGuess();


else if(e.key==="Backspace")
removeLetter();


else if(/^[a-zA-Z]$/.test(e.key))
addLetter(e.key.toUpperCase());


}



window.addEventListener(
"keydown",
handleKeyboard
);


return ()=>{

window.removeEventListener(
"keydown",
handleKeyboard
);

};


},[
currentGuess,
gameStatus
]);




function reset(){

window.location.reload();

}



return{

solutionWord,
currentGuess,
pastGuesses,
gameStatus,
keyboardStatus,

addLetter,
removeLetter,
submitGuess,
removeLetter,
reset

};


}