import { useContext } from 'react'
import { UserProfileContext } from '../context/user-profile-context.js'

export function useUserProfile() {
  const ctx = useContext(UserProfileContext)
  if (!ctx) throw new Error('useUserProfile must be used within UserProfileProvider')
  return ctx
}
