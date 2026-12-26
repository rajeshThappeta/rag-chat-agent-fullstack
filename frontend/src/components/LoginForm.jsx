import { useForm } from 'react-hook-form'
import { Link, useLocation, useNavigate } from 'react-router'
import { useAuthStore } from '../stores/authStore.js'
import ErrorAlert from './ErrorAlert.jsx'

export default function LoginForm() {
  const login = useAuthStore((state) => state.login)
  const navigate = useNavigate()
  const { state } = useLocation()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  const onSubmit = (data) => {
    login(data)
    navigate('/ingest')
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="card w-full max-w-sm space-y-4">
        <h1 className="text-2xl font-semibold text-brand">Sign in</h1>
        {state?.registered && <p className="text-sm text-gray-700">Account created. Please sign in.</p>}
        <div>
          <input
            type="email"
            placeholder="Email"
            aria-label="Email"
            className="input"
            {...register('email', { required: 'Email is required' })}
          />
          <ErrorAlert message={errors.email?.message} />
        </div>
        <div>
          <input
            type="password"
            placeholder="Password"
            aria-label="Password"
            className="input"
            {...register('password', { required: 'Password is required' })}
          />
          <ErrorAlert message={errors.password?.message} />
        </div>
        <button type="submit" className="btn w-full">Login</button>
        <p className="text-center text-sm">
          New user? <Link to="/register" className="text-brand underline">Register</Link>
        </p>
      </form>
    </div>
  )
}
