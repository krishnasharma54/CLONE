import React, { useState, useEffect } from 'react'
import Navbar from './Components/Navbar'
import Category from './Components/Category'
import Card from './Components/Card'

const App = () => {
  const API_KEY = "457bfe05be8b4ca9b20842b7430575a7";
  const [search, setsearch] = useState("india");
  const [Newsdata, setNewsdata] = useState([]);
  
  const getdata = async ()=>{
    const response = await fetch(`https://newsapi.org/v2/everything?q=${search}&apiKey=${API_KEY}`);
    const jsondata = await response.json();
    setNewsdata(jsondata.articles);
  }

  useEffect(() =>{
    getdata();
  }, [])

  const handleinput = (e)=>{
    setsearch(e.target.value);
  }

  const userinput = async (e) =>{
    const query = e.target.value;
    setsearch(query);
    // Fetch news for the clicked category
    const response = await fetch(`https://newsapi.org/v2/everything?q=${query}&apiKey=${API_KEY}`);
    const jsondata = await response.json();
    setNewsdata(jsondata.articles);
  }
  return (
    <>
    <div><Navbar data={getdata} handleinput={handleinput}/></div>
    <div><Category newssearch={userinput}/></div>
    <div><Card Data ={Newsdata}/></div>
    </>
  )
}

export default App