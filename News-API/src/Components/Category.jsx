import React from 'react'

const Category = (props) => {
  
  return (
    <>
    <div className='middle-head'>
        <h1>Stay update with Trendy News !</h1>
    </div>
    <div className='category-btn'>
        <button onClick={props.newssearch} value="Sports">Sports</button>
        <button onClick={props.newssearch} value="Politics">Politics</button>
        <button onClick={props.newssearch} value="Entertainment">Entertainment</button>
        <button onClick={props.newssearch} value="Health">Health</button>
        <button onClick={props.newssearch} value="Fitness">Fitness</button>
    </div>
    </>
  )
}

export default Category