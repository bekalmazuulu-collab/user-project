import React from 'react'
import '../App.css'
import { useState,useEffect } from 'react'
const API = "https://jsonplaceholder.typicode.com/photos"
function Home() {
const [count,setCount] = useState(2)
const [list,setList] = useState([])
async function forchPhotos() {
    try {
        const res = await fetch(API)
        const data = await res.json()
        console.log (data)
        setList(data)
    } catch (error) {
        console.log(error)
    }
}
useEffect (()=>{
forchPhotos()
},[count])
  return (
    <div className='card-container'>
        {
      list.slice(0,20).map((item)=>(
                    <div className='card' key={item.id}>
                        <img src={item.url} style={{width: "150px",height:"150px"}}/> 
                        <div>{item.id}</div>
                        <h4>{item.title}</h4>
                        <div>{item.albumId}</div>
                   
                    </div>
      ))            
        }
       
    </div>
  )
}

export default Home