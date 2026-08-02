export default function Keyboard({
addLetter,
submitGuess,
removeLetter,
keyboardStatus
}){


const rows=[
"QWERTYUIOP",
"ASDFGHJKL",
"ZXCVBNM"
];


return(

<div className="keyboard">


{
rows.map(row=>(

<div>

{
row.split("").map(key=>(

<button

className={`key ${keyboardStatus[key]||""}`}

onClick={()=>addLetter(key)}

>

{key}

</button>

))

}

</div>

))
}


<button
className="key"
onClick={submitGuess}
>
ENTER
</button>


<button
className="key"
onClick={removeLetter}
>
⌫
</button>


</div>

)

}