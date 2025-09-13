import React, { Component } from 'react'

function Card (props){
    return (
      <div>
        <div className="all-in-center">
           <div className='card'>
          <img src="https://i.pinimg.com/736x/0e/05/5b/0e055bd6fc948f460fe50aa193ac36e6.jpg" alt="logo" className="logo"
          width={400} />
          <h1 className='title' > Hello {props.name}</h1>
          <h2>{props.name}</h2>
        </div>
        </div>
       
      </div>
    );
}

export default Card;
