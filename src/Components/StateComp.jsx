import {useState} from 'react'

const StateComp = () => {
    const [value, setValue]=useState(0);

  return (
    <div>  
        <h1>Value: {value}</h1>
        <button onClick={() => setValue(value + 1)}>Increment</button>
        <button onClick={() => setValue(value - 1)}>Dicrement</button>
        <button onClick={() =>setValue(0)}>Reset</button>
    </div>
  );
}

export default StateComp
