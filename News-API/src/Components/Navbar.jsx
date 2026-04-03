import React from 'react'

const Navbar = (props) => {
  return (
    <>
    <div className='navbar'>
        <h1 className='logo'>Trending News</h1>
        <ul>
            <a>All news</a>
            <a>Top Headlines</a>
        </ul>
        <div className="search-bar">
            <input type="text" placeholder='Search news' onChange={props.handleinput} 
              onKeyDown={(e) => e.key == "Enter" && props.data()}
            />
            <button onClick={props.data}>Search</button>
        </div>

    </div>
    </>
  )
}

export default Navbar