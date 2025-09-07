import './App.css'
import LoadingScreen from './components/LoadingScreen.tsx'

function App() {
  const [isLoading, setisLoading] = useState<Boolean></Boolean>(false)

  return (
    <>
      <LoadingScreen></LoadingScreen>
    </>
  )
}

export default App
