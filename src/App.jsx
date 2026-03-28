import { Routes, Route } from 'react-router-dom'
import Navbar from './components/navbar'
import { Home } from './page/Home'
import { Menu } from './page/Menu'
import { Local } from './page/Local'
import { Body } from './components/body'
import { Footer } from './components/Footer'

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Home Page */}
        <Route path="/" element={
          <>
            <Home />
            <Body />
          </>
        } />

        {/* Menu Page */}
        <Route path="/menu" element={<Menu />} />
        {/* Local Food Page */}
        <Route path="/local" element={<Local />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
