import { useNavigate } from 'react-router'
import { useAuthStore } from '../stores/authStore.js'

export default function LogoutButton() {
  const logout = useAuthStore((state) => state.logout)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      className="cursor-pointer rounded bg-white px-3 py-1 font-medium text-brand hover:bg-gray-100"
    >
      Logout
    </button>
  )
}
