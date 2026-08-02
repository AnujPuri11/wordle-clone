export function evaluateGuess(guess, answer){

let result=[
"absent",
"absent",
"absent",
"absent",
"absent"
];


let answerLetters = answer.split("");

let guessLetters = guess.split("");


// Green check

guessLetters.forEach((letter,index)=>{

if(letter===answerLetters[index]){

result[index]="correct";

answerLetters[index]=null;

}

});


// Yellow check

guessLetters.forEach((letter,index)=>{

if(
result[index]==="absent" &&
answerLetters.includes(letter)
){

result[index]="present";

answerLetters[
answerLetters.indexOf(letter)
]=null;

}

});


return result;

}