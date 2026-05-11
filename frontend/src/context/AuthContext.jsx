import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const savedUser = localStorage.getItem('moviemind_user')
    if (savedUser) {
      try { setUser(JSON.parse(savedUser)) } catch { localStorage.removeItem('moviemind_user') }
    }
    setLoading(false)
  }, [])

  const signup = (email, password, name) => {
    const newUser = { id: Date.now().toString(), email, name, createdAt: new Date().toISOString() }
    localStorage.setItem('moviemind_user', JSON.stringify(newUser))
    setUser(newUser)
    return { success: true }
  }

  const signin = (email, password) => {
    // Demo auth — accept any credentials
    const demoUser = { id: '1', email, name: email.split('@')[0], createdAt: new Date().toISOString() }
    localStorage.setItem('moviemind_user', JSON.stringify(demoUser))
    setUser(demoUser)
    return { success: true }
  }

  const signout = () => {
    localStorage.removeItem('moviemind_user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, signup, signin, signout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
