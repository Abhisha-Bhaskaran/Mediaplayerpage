
import { Route, Routes } from 'react-router-dom'
import './App.css'
import History from './Pages/History'
import Home from './Pages/Home'
import Landing from './Pages/Landing'
import Header from './Components/Header'
import Footers from './Components/Footers'
import { ToastContainer } from 'react-toastify'




function App() {

  return (
    <>

    <ToastContainer
position="top-center"
autoClose={5000}

closeOnClick={false}

theme="colored"
/>



    <Header/>
     <Routes>
     <Route path="/" element={ <Landing/>}/>
     <Route path="/home" element={<Home/>}/>
     <Route path="/history" element={<History/>}/>

     </Routes>
     <Footers/>
       
    </>
  )
}

export default App
