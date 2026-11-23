import React, { useState } from 'react'
import { LuMenu } from "react-icons/lu";
import { CgProfile } from "react-icons/cg";
import { MdOutlineComputer } from "react-icons/md";
import { MdLock } from "react-icons/md";
import { Link } from 'react-router-dom';



export default function Header() {

    let [showMenu, setShowMenu] = useState(false)
    return (
        <header className='flex items-center p-4 border-b border-gray-300 relative'>
            <LuMenu className='text-2xl text-gray-400' />

            <h1 className='text-gray-500 text-[20px] ml-3 '>Dashboard</h1>

            <img onClick={() => setShowMenu(!showMenu)}
                src="https://i.pravatar.cc/50"
                alt="Profile"
                className="w-12 h-12 rounded-full ml-auto object-cover"
            />
            {
                showMenu &&


                <div className='absolute  bg-white shadow-md rounded-md right-4 top-[50px] p-3 border-gray-400 '>
                    <ul>
                        <li className='flex items-center border-b pb-2 hover:bg-gray-200'>
                            <CgProfile className='flex text-2xl font-bold ' />
                            <h4 className='pl-4 text-[16px] '>
                                <Link to="/profiles/profile">Profile</Link> </h4>

                        </li>

                        <li className='flex items-center border-b pb-2 hover:bg-gray-200'>
                            <MdOutlineComputer className='flex text-2xl font-bold ' />
                            <h4 className='pl-4 text-[16px]'>
                                <Link to="/profiles/companyprofile"> Company Profile</Link></h4>

                        </li>
                        <li className='flex items-center pb-2 hover:bg-gray-200'>
                            <MdLock className='flex text-2xl font-bold ' />
                            <h4 className='pl-4 text-[16px]'>Logout</h4>

                        </li>


                    </ul>
                </div>
            }
        </header>
    )
}

