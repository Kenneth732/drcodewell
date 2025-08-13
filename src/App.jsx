

import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import Portfolio from './components/Portfolio'
import About from './pages/About'
import JoinUs from './components/JoinUs'
import NewsPage from './components/NewsPage'

const App = () => {
  return (
    <div>
      <Router>
        <Navbar />
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/portfolio' element={<Portfolio />} />
          <Route path='/about' element={<About />} />
          <Route path='/joinus' element={<JoinUs />} />
          <Route path='/news' element={<NewsPage />} />
        </Routes>
      </Router>
    </div>
  )
}

export default App


