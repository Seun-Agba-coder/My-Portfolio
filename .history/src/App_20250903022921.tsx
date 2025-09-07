import './App.css'
import LoadingScreen from './components/LoadingScreen.tsx'
import { useState } from 'react'

function App() {
  const [isLoading, setisLoading] = useState<boolean>(false)

  return (
    <>
      {!isLoading && <LoadingScreen onComplete={() => setisLoading(true)} />}
    </>
  )
}

export default App
