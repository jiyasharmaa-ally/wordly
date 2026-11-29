import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import HowToPlay from './pages/HowToPlay'
import Stats from './pages/Stats'
import Play from './pages/Play'
import { ThemeProvider } from "./context/ThemeContext";
function App() {
  return (
      <ThemeProvider>
        <BrowserRouter>
    <Routes>
      <Route path='/' element= {<Home />} />
      <Route path='how-to-play' element= {<HowToPlay />} />
      <Route path='/stats' element= {<Stats />} />
      <Route path='/play' element= {<Play />} />

    </Routes>
    </BrowserRouter>
      </ThemeProvider>
    
  )
}

export default App