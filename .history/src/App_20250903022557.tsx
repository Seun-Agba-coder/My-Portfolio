import './App.css'
import LoadingScreen from './components/LoadingScreen.tsx'

function App() {
  const [isLoading, setisLoading] = useState<boolean>(false)

  return (
    <>
      {!isLoading && <LoadingScreen/>}
    </> 
  )
}

export default App
