        import React, { useState } from 'react'
import TestNumber from './TestNumber'
        
        const FuncCounter = (props) => {
          const [count, setCount]=useState(88)
          const plus=()=>{
            setCount(count+1)
          }
          const minus=()=>{
            setCount(count-1)
          }
          const resert=()=>{
            setCount(0)
          }
          return (
            <div>
            <h1>Functional Component Counter</h1>
                <h3>{props.num}</h3>
                <button onClick={plus}>+</button>
                <button onClick={resert}>resert</button>
                <button onClick={minus}>-</button>
                <TestNumber san={props.num}/>

            </div>
          )
        }
        
        export default FuncCounter