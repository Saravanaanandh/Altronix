 
import './App.css'
import AboutPage from './pages/AboutPage'
import HomePage from './pages/HomePage'
import Events from './pages/Events'
import SingleEvent from './components/SingleEvent'
import { Route, Routes } from 'react-router-dom'
import Register from './pages/Register'

function App() { 

  return (
    <div>
      <Routes>
        <Route path='/' element={<HomePage/>}/>
        <Route path='/about' element={<AboutPage/>}/>
        <Route path='/events' element={<Events/>}/>
        <Route path='/events/:eventname' element={<SingleEvent/>}/>
      </Routes>  
      {/* <Register/> */}
    </div>
  )
}

export default App
