import React from 'react'

const MapComp = () => {
    const data =[
        {
            title:"Frontend",
            subtitile:"React,HTML,CSS,JavaScript"
        },
        {
            title:"Backend",
            subtitile:"Node.js,Express.js,MongoBD"
        },
        {
            title:"Database",
            subtitile:"MySQL,PostgreSQL,SQLite"
        },
    ];
    
  return (
    <div>
      {data.map((value, i) => {
        return (
          <div className="all-in-center" key={i}>
            <div className='card'>
              <img src="https://i.pinimg.com/736x/0e/05/5b/0e055bd6fc948f460fe50aa193ac36e6.jpg" alt="logo" className="logo"
                width={400} />
              <h1 className='title'> Hello {value.title}</h1>
              <h2>{value.subtitile}</h2>
            </div>
          </div>
        );
      })}
    </div>
  )
}

export default MapComp;
