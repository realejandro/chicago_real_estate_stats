import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { ChartLineComponent } from './components/dashboard/ChartLineComponent'

function App() {
  const [count, setCount] = useState(0)
  

  return (
    <>
      Creating dashboard for Chicago Real Estate economy
      <ChartLineComponent/>
    </>
  )
}

export default App
