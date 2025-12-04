import React from 'react'
export default function Square(props){



    return(
        <>
        <button className={`box ${props.win}`} onClick={props.onsquareclick}>
            <span className={props.value=="X"?"cross":"circle"}>{props.value}</span>
        </button>
        </>
    )
}