import { Home } from 'lucide-react'
import React from 'react'
import { Route, Routes } from 'react-router-dom'

const App = () => {
  return (
    <div> <h1>rubina banocd</h1>
      <Routes>
        <Route path='/' element={<Home/>} />
         <Route path='/ab' element={<About/>} />
      </Routes>
    </div>
  )
}

export default App
