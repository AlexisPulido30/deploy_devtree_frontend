import { Component } from 'react'
import { Outlet } from 'react-router-dom'
import { Toaster } from 'sonner'
import Logo from '../components/logo'

export default class AuthLayout extends Component {
  render() {
    return (
      <>
        <div className='min-h-screen bg-slate-800'>
          <div className='max-w-lg px-5 pt-10 mx-auto '>
            <Logo />
          </div>
          <div className='py-10'>

            <Outlet />

          </div>
        </div>

        <Toaster position="top-right" />

      </>
    )
  }
}
