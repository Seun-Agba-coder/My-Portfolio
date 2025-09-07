import './App.css'
import LoadingScreen from './components/LoadingScreen.tsx'
import { useState } from 'react'

function App() {
  const [isLoaded, setisLoaded] = useState<boolean>(false)

  return (
    <>
      {!isLoaded && <LoadingScreen onComplete={() => setisLoading(true)} />}
    </>
  )
}

export default App
