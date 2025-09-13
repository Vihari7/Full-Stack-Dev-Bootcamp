import React,{ useEffect,useState } from 'react'

function EffectComp() {
    const [value, setValue]=useState(0);
    const[count, setCount]=useState(0);

    useEffect(() => {
        document.title = `${value}`;
    });

    useEffect(() => {
        setTimeout(() => {
            setCount((count) => count + 1);
        }, 500);
    });

  return ( 
    <div>
        <button onClick={()=>setValue(value + 1)}>Click Me</button>
        {/* <h2>Value: {value}</h2> */}
        <h2>Count: {count}</h2>
    </div>
  )
}

export default EffectComp
