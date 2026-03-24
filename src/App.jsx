import React from 'react'
import DJConsole from './pages/DJConsole'
import Navbar from './components/Navbar'


const App = () => {


  
  return (
    <div className=" flex flex-col bg-black">
      <Navbar/>
      <DJConsole/>
     
    </div>
  )
}

export default App