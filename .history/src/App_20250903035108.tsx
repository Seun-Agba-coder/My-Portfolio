import LoadingScreen from './components/LoadingScreen.tsx'
import { useState } from 'react';
import './index.css'
import { NavBar } from './components/NavBar.tsx';

function App() {
  const [isLoaded, setisLoaded] = useState<boolean>(false)
  const [menuOPen, setMenuOpen] = useState<boolean></boolean>

  return (
    <>
      {!isLoaded && <LoadingScreen onComplete={() => setisLoaded(true)} />}
      <div className={`min-h-screen transistion-opacity duration-700 ${isLoaded ? 'opacity-100': "opacity-0"} bg-black text-gray-100`}>
        <NavBar/>

      </div>
    </>
  )
}

export default App
