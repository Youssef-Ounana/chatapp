import React from 'react'
import { useState } from 'react';
import Button from '../components/button';
import assets from '../assets/assets';



const Login = () => {
  const [state, setState] = useState("login")

  return (
    <div 
      className='flex justify-center items-center min-h-screen p-4' 
      style={{ 
        backgroundImage: `url(${assets.background})`, 
        backgroundSize: 'cover', 
        backgroundPosition: 'center' 
      }}
    >
      {/* Form Card*/}
      <div className='w-full max-w-md bg-white p-8 rounded-xl shadow-2xl'>
        {/*Title  */}
        <h1 className='text-3xl font-bold text-center text-gray-800 mb-8'>
          {state === "login" ? "Welcome Back" : "Create Account"}
        </h1>

        <form className='space-y-6'>

          {state !== 'login' ? 
            <section>
              <label htmlFor="UserName" className='block text-sm font-medium text-gray-700 mb-1'>User Name</label>
              <input 
                type="text" 
                name="username" 
                id="username" 
                placeholder="username"
                className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500'
                required 
              />
            </section>
          : null}
          

          <section>
            <label htmlFor="email" className='block text-sm font-medium text-gray-700 mb-1'>Email</label>
            <input 
              type="email" 
              name="email" 
              id="email" 
              placeholder="example@email.com"
              className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500'
              required 
            />
          </section>

          

          <section>
            <label htmlFor="password">Password</label>
            <input 
              type="password" 
              name="password" 
              id="password" 
              placeholder="Minimum 6 characters"
              className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500'
              required 
            />
          </section>
          <section className='pt-2'>
            <Button type="submit">
              {state === "login" ? "Se connecter" : "S'inscrire"}
            </Button>
          </section> 
          
          {/* change Login/Sign Up */}
          <p className='text-center text-sm text-gray-600 pt-2'>
            {state === "login" ? "Pas encore de compte ?" : "Déjà un compte ?"}
            <span 
              onClick={() => setState(state === "login" ? "signup" : "login")}
              className='text-indigo-600 font-medium cursor-pointer hover:text-indigo-800 ml-1'
            > 
              {state === "login" ? "Créez-en un ici" : "Connectez-vous ici"}
            </span>
          </p>

        </form>

      </div>
    </div>
  )
}

export default Login
