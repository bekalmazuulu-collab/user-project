import { useState } from 'react'
import './App.css'
import { RouterProvider } from 'react-router-dom'
import myRouter from './router'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <RouterProvider router={myRouter}/>
    </>
  )
}
export default App
