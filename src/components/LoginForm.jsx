import React, { useState } from 'react'
import Input from './Input'
import { useNavigate } from 'react-router-dom'

import {customers} from '../utils/fakeData'

export default function LoginForm() {
    const [cred, setCred] = useState({
        username: '',
        password: ''
    })
   
    const navigate = useNavigate()

    function handleInput(e){
        const {name, value} = e.target
        // setCred({...cred, [name]: value})
        setCred((prev) => {return {...prev, [name]: value}
    })
    }

    
    function handleLogin(e){
        e.preventDefault()

        const cusotmerFound = customers.find(cus => cus.username === cred.username)
        if(!cusotmerFound) return

        if(cred.password !== cusotmerFound.password) return

        navigate('/dashboard')
    }

  return (
    <form onSubmit={handleLogin} className='login-form'>
      <Input name = 'username' type="text" placeholder='username' onChange={handleInput}/>
      <Input name='password' type="password" placeholder='password' onChange={handleInput}/>
      <button>Login</button>
    </form>
  )
}
