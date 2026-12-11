import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import Body from './components/Body'
import NavBar from './components/NavBar'
import './App.css'
import BlueBody from './components/BlueBody'
import MiddleHeader from './components/MiddleHeader'
import MiddleContainer from './components/MiddleContainer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <NavBar/>
    <Body/>
    <BlueBody/>
    <MiddleHeader/>
    <MiddleContainer/>
    
    </>
  )
}

export default App
