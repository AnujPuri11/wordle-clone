import Row from "./Row";


export default function GameBoard({
pastGuesses,
currentGuess
}){


return(

<div className="board">


{
Array.from({length:6}).map((_,i)=>{


let guess=
pastGuesses[i]?.word ||
(i===pastGuesses.length
?currentGuess:"");


let result=
pastGuesses[i]?.result || [];


return(

<Row
key={i}
word={guess}
result={result}
/>

)

})
}


</div>

)

}