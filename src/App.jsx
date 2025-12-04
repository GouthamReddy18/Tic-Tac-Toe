import Square from "./Components/Square"
import React from 'react'
import confetti from 'canvas-confetti'
export default function App(){
const [squares,setSquares]=React.useState(Array(9).fill(null,0,9))
const [player1,setPlayer1]=React.useState(true)
const [player2,setPlayer2]=React.useState(false)
function calculatewinner(){
const lines=[
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
]
for(let i=0;i<lines.length;i++){
  const [a,b,c]=lines[i]
  if(squares[a]&&squares[a]===squares[b]&&squares[a]==squares[c]){
    const obj={
      value:squares[a],
       arr:lines[i],
       lineIndex:i
    }
    return obj
  }
}
return null
    
}

function handleClick(i){
  if(squares[i]||calculatewinner()?.value){
    return;
  }
  const nextSquares=squares.slice()
 if(player1){
  nextSquares[i]="X"
  
  setPlayer1(!player1)
  setPlayer2(!player2)
  calculatewinner()
  setSquares(nextSquares)
  
 }else if(player2){
nextSquares[i]="O"
setPlayer2(!player2)
setPlayer1(!player1)
calculatewinner()
setSquares(nextSquares)

 }
  
  
}
const winner=calculatewinner()
let status;
if(winner){
status="Winner: "+ winner.value

}else if(!winner){
  status="Next Player: "+(player1?"X":"O")
}

React.useEffect(() => {
    if (winner) {
      confetti({
        particleCount: 200,
        spread: 90
      });
    }
  }, [winner])
  return(
    <>
    <div className="status">
      <h3>TIC TAC TOE</h3>
      <b>{status}</b>
      </div>
    <div className="container">
     
      {winner&&<div  className={`strike strike-${winner.lineIndex} ${winner.value=="O"?"strikeO":""}`}></div>}
      <Square value={squares[0]} onsquareclick={()=>handleClick(0)} win={winner&&winner.arr.includes(0)?"win":""} />
      <Square value={squares[1]} onsquareclick={()=>handleClick(1)} win={winner&&winner.arr.includes(1)?"win":""}/>
      <Square value={squares[2]} onsquareclick={()=>handleClick(2)} win={winner&&winner.arr.includes(2)?"win":""}/>
      <Square value={squares[3]} onsquareclick={()=>handleClick(3)} win={winner&&winner.arr.includes(3)?"win":""}/>
      <Square value={squares[4]} onsquareclick={()=>handleClick(4)} win={winner&&winner.arr.includes(4)?"win":""}/>
      <Square value={squares[5]} onsquareclick={()=>handleClick(5)} win={winner&&winner.arr.includes(5)?"win":""}/>
      <Square value={squares[6]} onsquareclick={()=>handleClick(6)} win={winner&&winner.arr.includes(6)?"win":""}/>
      <Square value={squares[7]} onsquareclick={()=>handleClick(7)} win={winner&&winner.arr.includes(7)?"win":""}/>
      <Square value={squares[8]} onsquareclick={()=>handleClick(8)} win={winner&&winner.arr.includes(8)?"win":""}/>
   
    </div>
    
    </>
  )
}