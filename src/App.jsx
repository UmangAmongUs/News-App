import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import New from './page/New'
import Category from './components/Category'
import Footer from './components/Footer'
import Loader from './components/Loader'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <Navbar classname={'sticky top-0 z-1'}/>
      <Category classname="py-5 sticky top-16 z-1 bg-base-100"/>
      <New classname="py-5"/>
      <Footer/>
      {/* <Loader/> */}
    </div>
  )
}

export default App
