import GameBoard from "./components/GameBoard";
import Keyboard from "./components/Keyboard";
import Modal from "./components/Modal";
import useWordle from "./hooks/useWordle";
import "./App.css";


export default function App(){


const game=useWordle();


return(

<div className="app">


<h1>WORDLE</h1>


<GameBoard

pastGuesses={game.pastGuesses}

currentGuess={game.currentGuess}

/>



<Keyboard

addLetter={game.addLetter}

submitGuess={game.submitGuess}

removeLetter={game.removeLetter}

keyboardStatus={game.keyboardStatus}

/>



<Modal

status={game.gameStatus}

answer={game.solutionWord}

reset={game.reset}

/>


</div>

)

}