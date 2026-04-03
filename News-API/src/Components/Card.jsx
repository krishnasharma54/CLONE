import React from 'react'

const Card = ({Data}) => {
  console.log(Data);

  const openINNewTab = (url)=>{
    window.open(url);
  }
  return (
    <>
    <div className="container">
      {Data.map((currItem , index) => {
        if(!currItem.urlToImage){
          return null;
        } else {
          return (
          <div className="card">
            <img  src={currItem.urlToImage} alt={currItem.title} />
            <div className="cardcontent">
              <a onClick={() => openINNewTab(currItem.url)} target="_blank" rel="noopener noreferrer"o>
                <h3>{currItem.title}</h3>
              </a>
              <p>{currItem.description}</p>
              <button onClick={() => openINNewTab(currItem.url)}>Read More</button>
            </div>
          </div>
        )
        }
        
      })}
    </div>
    </>
  )
}

export default Card