import LoadingScreen from './components/LoadingScreen.tsx'
import { useState } from 'react';
import './index.css'
import Nav

function App() {
  const [isLoaded, setisLoaded] = useState<boolean>(false)

  return (
    <>
      {!isLoaded && <LoadingScreen onComplete={() => setisLoaded(true)} />}
    </>
  )
}

export default App
