import React from 'react'
import { FaCloudUploadAlt } from "react-icons/fa";

export default function CompanyProfile() {
    return (
        <div className='p-3'>
            <div className=' rounded-md  '>
                <div className='p-4 shadow-md '>
                    <h1 className='font-semibold'>Company Profile</h1>
                    <span className='text-blue-600'>Dashboard</span>
                    <span>/</span>
                    <span className='text-gray-400'>Company Profile</span>
                </div>
                <div className=' grid grid-cols-[30%_70%] gap-5 bg-white p-3'>
                    <div className='p-3'>
                        <label htmlFor="" className='font-bold'> Choose Image</label>
                        <div className='border mt-3 h-80 flex flex-col justify-center items-center rounded-md'>
                            <FaCloudUploadAlt className="text-6xl text-gray-400" />
                            <p className='text-gray-400 text-2xl mt-3'>Profile</p>

                        </div>



                    </div>

                    <div>
                        <div className='mb-5'>
                            <label htmlFor="" className='font-semibold'>Name</label>
                            <input type="text" placeholder='Name' className='w-full border rounded-md p-2 mt-3 ' />
                        </div>

                        <div className='mb-5'>
                            <label htmlFor="" className='font-semibold'>Email</label>
                            <input type="text" placeholder='Email' className='w-full border rounded-md p-2 mt-2' />
                        </div>

                        <div className='mb-5'>
                            <label htmlFor="" className='font-semibold'>Mobile Number</label>
                            <input type="text" placeholder='Mobile Number' className='w-full border rounded-md p-2 mt-2' />
                        </div>
                    </div>

                </div>
                <div className="mt-4 shadow">
                    <label className="font-semibold">Address</label>
                    <textarea
                        rows="4"
                        className="w-full border rounded-md p-2 mt-2"
                    ></textarea>
                </div>
                <div className="mt-4 shadow">
                    <label className="font-semibold">Google Map URL</label>
                    <textarea
                        rows="4" placeholder='Google Map URL'
                        className="w-full border rounded-md p-2 mt-2"
                    ></textarea>
                </div>

                <div className="mb-5">
                    <label className="font-semibold">Location</label>

                    <iframe
                        title="Google Map"
                        src="https://www.google.com/maps/embed?pb=YOUR_EMBED_LINK"
                        className="w-full h-72 rounded-md border mt-2"
                        loading="lazy"
                        allowFullScreen
                    ></iframe>
                </div>


            </div>
        </div>
    )
}
