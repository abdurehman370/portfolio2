import React, { Suspense, lazy } from 'react'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import LazySection from './components/LazySection'

const About = lazy(() => import('./components/About'))
const TechnicalSkills = lazy(() => import('./components/TechnicalSkills'))
const Services = lazy(() => import('./components/Services'))
const Projects = lazy(() => import('./components/Projects'))
const Experience = lazy(() => import('./components/Experience'))
const SoftSkills = lazy(() => import('./components/SoftSkills'))
const Contact = lazy(() => import('./components/Contact'))
const Footer = lazy(() => import('./components/Footer'))

function App() {
  return (
    <>
      <Preloader />
      <Navbar />
      <Hero />
      <Suspense fallback={null}>
        <LazySection><About /></LazySection>
        <LazySection><TechnicalSkills /></LazySection>
        <LazySection><Services /></LazySection>
        <LazySection><Projects /></LazySection>
        <LazySection><Experience /></LazySection>
        <LazySection><SoftSkills /></LazySection>
        <LazySection><Contact /></LazySection>
        <LazySection><Footer /></LazySection>
      </Suspense>
    </>
  )
}

export default App
