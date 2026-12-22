
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import { Route,Routes } from 'react-router-dom'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import Header from './components/Header'
import Footer from './components/Footer'
import Watch from './pages/Watch'
import History from './pages/History'
import { ToastContainer } from "react-toastify"
import 'react-toastify/dist/ReactToastify.css';


function App() {
  

  return (
    <>
    <Header/>
   <Routes>
    <Route path='/' element={<Landing/>}/>
    <Route path='/dash' element={<Dashboard/>}/> 
    <Route path='/watch' element={<Watch/>}/>  
    <Route path='/his' element={<History/>}/>  
  </Routes> 
  <Footer/> 
  <ToastContainer/>
    </>
  )
}

export default App
