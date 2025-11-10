import { useState } from 'react'

import './App.css'



import Hospitalwebhome from "./hospitalweb/pages/Hospitalwebhome.jsx";
import { BrowserRouter, Routes,Route } from 'react-router-dom';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<Hospitalwebhome/>}></Route>
      




    </Routes>
  </BrowserRouter>
      
    </>
  )
}

export default App
