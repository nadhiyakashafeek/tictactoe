
import { Route, Routes } from 'react-router-dom'
import './App.css'
import LandingPage from './Components/LandingPage'
import Demo from './Components/Demo'


function App() {

  return (
    <>
     <Routes>
      <Route path='/' element={<LandingPage/>}/>
      <Route path='demo' element={<Demo/>}/>

     </Routes>
    </>
  )
}

export default App
