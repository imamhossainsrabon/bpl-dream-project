import { Suspense, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Banner from './components/Banner'
import Players from './components/Players/Players'
import { ToastContainer } from 'react-toastify'
const playersPromise = fetch('./players.json').then(res => res.json())
function App() {
    const [coins, setCoins] = useState(500000)


  return (
    <>
        <Navbar coins={coins} />
        <Banner />
        <Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>
          <Players coins={coins} setCoins={setCoins}  playersPromise={playersPromise} />
        </Suspense>
      <ToastContainer />
    </>
  )
}

export default App
