import Tile from "./Tile";


export default function Row({
word,
result
}){


return(

<div className="row">

{
[0,1,2,3,4].map(i=>(

<Tile

key={i}

letter={word[i] || ""}

status={result[i]}

/>

))
}

</div>

)

}