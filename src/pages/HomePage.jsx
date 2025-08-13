import React from 'react'
import Hero from './Hero'
import AboutPage from './AboutPage'
import Projects from '../components/Projects'
import BackendPage from './BackendPage'
import BackendProjects from './BackendProjects'
import Newsletter from '../components/Newsletter'
import ContactPage from '../styles/ContactPage'
import DevSignature from './DevSignature'

const HomePage = () => {
  return (
    <div>
      <DevSignature />
      <Hero />
      <AboutPage />
      <Projects />
      <BackendProjects/>
      <BackendPage />
      <Newsletter />
      <ContactPage />
    </div>
  )
}

export default HomePage
