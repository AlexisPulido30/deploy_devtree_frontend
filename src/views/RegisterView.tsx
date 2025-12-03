import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form';
import { isAxiosError } from 'axios';
import { toast } from 'sonner'
import { useLocation } from "react-router-dom";
import ErrorMessage from '../components/ErrorMessage';
import type { RegisterForm } from '../types';
import api from '../config/axios';

export default function RegisterViews() {
    const location = useLocation()
    const navigate = useNavigate()

    const initialValues: RegisterForm = {

        name: '',
        email: '',
        handle: location?.state?.handle || '',
        password: '',
        password_confirmation: ''
    }

    const { register, watch, reset, handleSubmit, formState: { errors } } = useForm({ defaultValues: initialValues })

    const password = watch('password')


    const handleRegister = async (formData: RegisterForm) => {
        try {
            const { data } = await api.post(`/auth/register`, formData)
            toast.success(data)
            reset()
            navigate('/auth/login')
        } catch (error) {
            if (isAxiosError(error) && error.response) {

                toast.error(error.response?.data.error)
            }
        }
    }

    return (
        <>

            <div className="flex justify-center mt-10">
                <form
                    onSubmit={handleSubmit(handleRegister)}
                    className="w-full max-w-lg px-8 py-10 space-y-10 bg-white shadow-lg rounded-xl"
                >
                    <h1 className="text-4xl font-bold text-center text-black ">
                        Crear cuenta
                    </h1>
                    <div className="grid grid-cols-1 space-y-3">
                        <label htmlFor="name" className="text-2xl text-slate-500">Nombre</label>
                        <input
                            id="name"
                            type="text"
                            placeholder="Tu Nombre"
                            className="p-3 text-black border-none rounded-lg bg-slate-100 placeholder-slate-400"
                            {...register('name', {
                                required: "El nombre es obligatorio*"
                            })}
                        />
                        {errors.name && <ErrorMessage>{errors.name.message} </ErrorMessage>}
                    </div>


                    <div className="grid grid-cols-1 space-y-3">
                        <label htmlFor="email" className="text-2xl text-slate-500">E-mail</label>
                        <input
                            id="email"
                            type="email"
                            placeholder="Email de Registro"
                            className="p-3 text-black border-none rounded-lg bg-slate-100 placeholder-slate-400"
                            {...register('email', {
                                required: "El email es obligatorio*",
                                pattern: {
                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                    message: "E-mail no válido",
                                },
                            })}
                        />
                        {errors.email && <ErrorMessage>{errors.email.message}</ErrorMessage>}
                    </div>


                    <div className="grid grid-cols-1 space-y-3">
                        <label htmlFor="handle" className="text-2xl text-slate-500">Handle</label>
                        <input
                            id="handle"
                            type="text"
                            placeholder="Nombre de usuario: sin espacios"
                            className="p-3 text-black border-none rounded-lg bg-slate-100 placeholder-slate-400"
                            {...register('handle', {
                                required: "El handle es obligatorio",

                            })}
                        />

                        {errors.handle && <ErrorMessage>{errors.handle.message} </ErrorMessage>}
                    </div>

                    <div className="grid grid-cols-1 space-y-3">
                        <label htmlFor="password" className="text-2xl text-slate-500">Password</label>
                        <input
                            id="password"
                            type="password"
                            placeholder="Password de Registro"
                            autoComplete="new-password"
                            className="p-3 text-black border-none rounded-lg bg-slate-100 placeholder-slate-400"
                            {...register('password', {
                                required: "El password es obligatorio*",
                                minLength: {

                                    value: 8,
                                    message: 'El password debe de ser minimo de 8 caracteres'
                                }
                            })}
                        />
                        {errors.password && <ErrorMessage>{errors.password.message} </ErrorMessage>}
                    </div>

                    <div className="grid grid-cols-1 space-y-3">
                        <label htmlFor="password_confirmation" className="text-2xl text-slate-500">Repetir Password</label>
                        <input
                            id="password_confirmation"
                            type="password"
                            placeholder="Repetir Password"
                            autoComplete="new-password"
                            className="p-3 text-black border-none rounded-lg bg-slate-100 placeholder-slate-400"
                            {...register('password_confirmation', {
                                required: "Repetir el password es obligatorio*",
                                validate: (value) => value === password || 'Los password no son iguales '
                            })}
                        />

                        {errors.password_confirmation && <ErrorMessage>{errors.password_confirmation.message} </ErrorMessage>}
                    </div>

                    <input
                        type="submit"
                        className="w-full p-3 text-lg font-bold uppercase transition rounded-lg cursor-pointer bg-cyan-400 text-slate-700 hover:bg-cyan-500"
                        value="Crear Cuenta"
                    />

                    <nav className="mt-10 text-center">
                <Link className="block text-lg text-cyan-500 hover:underline" to="/auth/login">
                    ¿Ya tienes una cuenta? Inicia sesión
                </Link>
            </nav>
                </form>
            </div>

            
        </>
    );
}
