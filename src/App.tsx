import './App.css'
import Header from './Components/Header'
import Footer from './Components/Footer'
import Hero from './Components/Hero'
import { useState } from 'react'

function App() {
  const [ subtitle, setSubtitle] = useState<string>("Change text")



  return (
    <>
      <Header />
      <Hero bgColor = "bg-blue-600" changeSubtitle = {()=> setSubtitle("nuovo testo")} subtitle = {subtitle} />
      <Footer bgColor = "bg-gray-600" />
    </>
  )
}

export default App
