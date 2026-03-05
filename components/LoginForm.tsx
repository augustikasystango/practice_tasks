'use client'
import { loginAdmin } from '@/api/loginAdmin';
import { useMutation } from '@tanstack/react-query';

import { useRouter } from 'next/navigation';
import React, {  useState } from 'react'

const LoginForm = () => {
 
    const router = useRouter();

    const [formData,setFormData]=useState({
        username:"",
        password:"",
        org_name:""
    });
    const [errors,setErrors]=useState({
        username:"",
        password:"",
        org_name:""
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData((prev)=>({
            ...prev,
        [  e.target.name]:e.target.value
        }))
    }
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        loginMutation.mutateAsync(formData);

    }
    const loginMutation = useMutation({
        mutationFn: loginAdmin,
        onSuccess: (data) => {
            localStorage.setItem('token', data.access_token);
            router.push('/users');
            console.log(data);  
        },
        onError: (error) => {
            console.error('Login failed:', error);
         
        }
    })


  return (
    <div>
      <h1>Login</h1>
      <form onSubmit={(e)=>handleSubmit(e)} >
        <div>
            <input
            name='username'
            value={formData.username}
            placeholder='Enter username'
            onChange={(e)=>handleChange(e)}
            />
        </div>
             <div>
            <input
            name='password'
            value={formData.password}
            placeholder='Enter password'
            onChange={(e)=>handleChange(e)}
            />
        </div>
        <div>
            <input
            name='org_name'
            value={formData.org_name}
            placeholder='Enter organization name'
            onChange={(e)=>handleChange(e)}
            />
        </div>
        <button type='submit'>{loginMutation.isPending ? 'Logging in...' : 'Login'}</button>
      </form>
    </div>
  )
}

export default LoginForm

