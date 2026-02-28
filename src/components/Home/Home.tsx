'use client'

import React from 'react'
import Menu from '@/components/Menu/Menu'
import { ScrollControls, Scroll } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import Experience from '../ScrollSections/Experience'
import ScrollManager from '../ScrollSections/ScrollManager'
import { SectionProvider } from '../ScrollSections/SectionContext'
import { Interface } from '../ScrollSections/Interface'



const Home = () => {
  return (
    <SectionProvider>
      <Canvas style={{ width: '100vw', height: '100vh' }}>
        <ScrollControls pages={4} damping={0.1}>
          <ScrollManager />
          <Experience />
          <Scroll html>
            <Interface />
          </Scroll>
        </ScrollControls>
      </Canvas>
      <Menu />
    </SectionProvider>
  )
}

export default Home