import { useCallback, useState } from 'react'
import { getStoredUser, setStoredUser, clearStoredUser } from '../utils/auth'

export function useAuth() {
  const [user, setUser] = useState(() => getStoredUser())

  const login = useCallback((userData) => {
    setStoredUser(userData)
    setUser(userData)
  }, [])

  const logout = useCallback(() => {
    clearStoredUser()
    setUser(null)
  }, [])

  return {
    user,
    isLoggedIn: Boolean(user),
    userName: user?.name || 'User',
    login,
    logout,
  }
}
