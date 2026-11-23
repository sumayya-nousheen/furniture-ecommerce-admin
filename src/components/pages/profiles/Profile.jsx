import React from 'react'
import { FaPhoneAlt, FaEnvelope, FaCloudUploadAlt } from "react-icons/fa";
import { Link } from 'react-router-dom';

export default function Profile() {
    return (
        <div>
            <div className='p-3  font-bold text-[16px] border-b border-gray-300 '>
                <span className='text-gray-800 hover:text-blue-600 pl-1'>Home</span>
                <span className='pl-1'>/</span>

                <span className='text-gray-800 hover:text-blue-600 pl-1'>Profile</span>

            </div>

            <div className='grid grid-cols-3 gap-6'>
                <div className='bg-white rounded-md shadow'>
                    <div className='flex flex-col items-center py-10 border-b'>
                        <img className="w-[80px] h-[80px] mx-auto rounded-full" src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/users/59c32aee-61e4-4868-b27c-e9339ab54e9a-1670132624.jpg" alt="Profile"></img>
                        <h2 className='text-2xl mt-4 font-semibold'>Admin</h2>
                    </div>
                    <div className='p-6'>
                        <h3 className='font-bold mb-6'>
                            Contact Information
                        </h3>
                        <div className='flex items-center gap-4 mb-5'>
                            <FaPhoneAlt />
                            <span>1234567890</span>
                        </div>
                        <div className='flex items-center gap-4'>
                            <FaEnvelope />
                            <span>xyz@gmail.com</span>
                        </div>
                    </div>
                </div>

                <div className='col-span-2 bg-white rounded-md shadow p-8'>
                    <div className='flex gap-10 border-b mb-8'>
                        <button className=''>Edit Profile</button>
                        <button>
                            <Link to="profiles/changepassword"> Change Password</Link></button>
                    </div>
                    <div className='grid grid-cols-2 gap-8'>
                        <div>
                            <label htmlFor="" className='font-bold'> Choose Image</label>
                            <div className='border mt-3 h-80 flex flex-col justify-center items-center rounded-md'>
                                <FaCloudUploadAlt className="text-6xl text-gray-400" />
                                <p className='text-gray-400 text-2xl mt-3'>Profile</p>
                            </div>
                            <button className="mt-6 bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-md text-lg">
                                Update Profile
                            </button>
                        </div>

                        <div>
                            <div className='MB-5'>
                                <label htmlFor="" className='font-semibold'>Name</label>
                                <input type="text" placeholder='Name' className='w-full rounded-md p-3 mt-2 border' />
                            </div>

                            <div className='mb-5'>
                                <label htmlFor="" className='font-semibold'>Mobile Number</label>
                                <input type="text" placeholder='Number' className='w-full  rounded-md p-3 mt-2 border' />
                            </div>
                        </div>
                    </div>

                </div>
            </div>


        </div>
    )
}

