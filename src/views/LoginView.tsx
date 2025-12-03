import { Link, useNavigate} from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { isAxiosError } from 'axios'
import ErrorMessage from '../components/ErrorMessage'
import type { LoginForm } from '../types'
import api from '../config/axios'

export default function LoginViews() {
  const navigate = useNavigate()
  const initialValues: LoginForm = {
    email: '',
    password: '',
  }

  const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues: initialValues })

  const handleLogin = async (formData: LoginForm) => {
    try {
      const { data } = await api.post(`/auth/login`, formData)
      localStorage.setItem('AUTH_TOKEN', data)
      navigate('/admin')
      
        } catch (error) {
      if (isAxiosError(error) && error.response) {
        toast.error(error.response?.data.error)
      }
    }
  }

  return (
  <>
    <div className="flex items-center justify-center min-h-screen px-4 bg-slate-800">
      {/* Contenedor principal */}
      <div className="w-full max-w-md px-6 sm:px-8 py-8 bg-white shadow-lg rounded-2xl mt-[-40px] sm:mt-0">
        {/* ↑ mt negativo solo en móvil para acercarlo al logo */}
        
        <h1 className="mb-6 text-3xl font-bold text-center text-slate-700">
          Iniciar Sesión
        </h1>

        <form onSubmit={handleSubmit(handleLogin)} noValidate className="space-y-6">

          <div className="grid grid-cols-1 space-y-2">
            <label htmlFor="email" className="text-lg text-slate-600">E-mail</label>
            <input
              id="email"
              type="email"
              placeholder="Email de Registro"
              className="p-3 rounded-lg bg-slate-100 placeholder-slate-400"
              {...register("email", {
                required: "El Email es obligatorio",
                pattern: {
                  value: /\S+@\S+\.\S+/,
                  message: "E-mail no válido",
                },
              })}
            />
            {errors.email && <ErrorMessage>{errors.email.message}</ErrorMessage>}
          </div>

          <div className="grid grid-cols-1 space-y-2">
            <label htmlFor="password" className="text-lg text-slate-600">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Password de Registro"
              className="p-3 rounded-lg bg-slate-100 placeholder-slate-400"
              {...register("password", { required: "El Password es obligatorio" })}
            />
            {errors.password && <ErrorMessage>{errors.password.message}</ErrorMessage>}
          </div>

          <input
            type="submit"
            value="Iniciar Sesión"
            className="w-full p-3 font-bold text-white uppercase transition-colors rounded-lg cursor-pointer bg-cyan-500 hover:bg-cyan-600"
          />
        </form>

        <nav className="mt-6 text-center">
          <Link to="/auth/register" className="text-sm text-cyan-600 hover:underline">
            ¿No tienes cuenta? Crea una cuenta aquí
          </Link>
        </nav>
      </div>
    </div>
  </>
)

}
