export default function Modal({
status,
answer,
reset
}){


if(status==="IN_PROGRESS")
return null;


return(

<div className="modal">

<h2>
{
status==="WON"
?"🎉 You Win!"
:"Game Over"
}
</h2>


<p>
Answer: {answer}
</p>


<button onClick={reset}>
New Game
</button>


</div>

)

}