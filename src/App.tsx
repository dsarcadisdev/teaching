import './App.css'
import Header from './Components/Header'
import Footer from './Components/Footer'
import Hero from './Components/Hero'
import { useState } from 'react'
import DataVisualisationInComponent from './Components/DataVisualisationInComponent'

function App() {
  const [ subtitle, setSubtitle] = useState<string>("Change text")
    const [counter, setCounter] = useState<number>(0)

   const updateCounter = () => {
       setCounter(prev => prev + 1)
    }



  return (
    <>
      <Header counter={counter}/>
      <DataVisualisationInComponent />
      <Hero bgColor = "bg-blue-600" changeSubtitle = {()=> setSubtitle("nuovo testo")} subtitle = {subtitle} updateCounter = {updateCounter} counter={counter} setCounter={setCounter}/>
      <Footer bgColor = "bg-gray-600" />
    </>
  )
}

export default App
