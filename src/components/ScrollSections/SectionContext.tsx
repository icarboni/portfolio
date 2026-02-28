'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'

interface SectionContextValue {
  section: number
  setSection: React.Dispatch<React.SetStateAction<number>>
  isMenuOpen: boolean
  setIsMenuOpen: React.Dispatch<React.SetStateAction<boolean>>
}

const SectionContext = createContext<SectionContextValue | null>(null)

export const SectionProvider = ({ children }: { children: React.ReactNode }) => {
  const [section, setSection] = useState(0)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    setIsMenuOpen(false)
  }, [section])

  return (
    <SectionContext.Provider value={{ section, setSection, isMenuOpen, setIsMenuOpen }}>
      {children}
    </SectionContext.Provider>
  )
}

export const useSection = () => {
  const context = useContext(SectionContext)

  if (!context) {
    throw new Error('useSection must be used within a SectionProvider')
  }

  return context
}
