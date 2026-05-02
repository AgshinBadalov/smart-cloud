import { useState } from 'react'
import reactLogo from './assets/react.svg'
import './App.css'
import RouterConfig from './config/RouterConfig'
import Navbar from './components/Navbar'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
/*import {ToastContainer} from 'react-toastify'
   <ToastContainer position='top-right' autoClose={2500} /* mesajları gostermesı ıcn */


function App() {
  const [count, setCount] = useState(0)

  return (
  <div>
    <Navbar/>
    <RouterConfig/>
 <ToastContainer />
  </div>
  )
}

export default App
