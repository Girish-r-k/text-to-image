import {Routes, Route} from 'react-router-dom'
import {ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Result from './pages/Result'
import Home from './pages/Home'
import BuyCredit from './pages/BuyCredit'
import Navbar from './components/Navbartemp'
import Login from './components/Logintemp'
import { useContext } from 'react'
import { AppContext } from './context/AppContext'

function App() {

  const {showLogin}=useContext(AppContext)
  return (
    <div className='px-4 sm:px-10 md:px-14 lg:px-28 min-h-screen bg-gradient-to-b from-teal-50 to-orange-50'>
     <ToastContainer position='bottom-right'/>
     <Navbar />
     {showLogin && <Login/>}
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/result' element={<Result />}/>
        <Route path='/buy' element={<BuyCredit />}/>
      
        
        
        </Routes>
      
    </div>
  )
}

export default App