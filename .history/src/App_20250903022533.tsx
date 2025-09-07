import './App.css'
import LoadingScreen from './components/LoadingScreen.tsx'

function App() {
  const [isLoading, setisLoading] = useState<boolean>(true)

  return (
    <>
      {!isLoading}
    </> 
  )
}

export default App
