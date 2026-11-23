import React from 'react'
import { Link } from 'react-router'

export default function Login() {
    return (
        <div className='max-w[1320px] fixed bg-white left-[50%] top-[50%] translate-x-[-50%] translate-y-[-50%]'>
            <figure>
                <img className='block mx-auto p-2 mt-2' src="https://www.wscubetech.com/images/wscube-tech-logo-2.svg" alt="" />
            </figure>
            <div className=' w-[500px] bg-gray-100 shadow-md rounded-md p-5'>
                <h1 className='text-center font-bold text-2xl'>Sign in to your account</h1>
                <p>Email</p>
                <input type="text" placeholder='Enter Email' className='w-full border p-2 rounded-md mt-1 mb-2' />
                <p>Password</p>
                <input type="text" placeholder='Enter Password' className='w-full border p-2 rounded-md mt-2 ' />
                <Link to={'/dashboard'}>
                    <button className='w-full border p-2 rounded-md mt-3 mb-3 bg-blue-700 hover:bg-blue-800 text-white text-center p-1'>Sing In</button>
                </Link>

            </div>

        </div>
    )
}
