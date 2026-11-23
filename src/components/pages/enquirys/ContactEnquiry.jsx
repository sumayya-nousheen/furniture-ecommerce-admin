import { useState } from "react";
import { SiHaystack } from "react-icons/si";
import { RiEditCircleFill } from "react-icons/ri";
import { Outlet } from "react-router-dom";
import { Link } from "react-router-dom";


export default function ContactEnquiry() {
    let [change, setChange] = useState(false)
    let [Delete, setDelete] = useState(false)
    return (

        <div className='p-4'>

            <div className='gap-3 font-semibold p-3 text-[18px] border-b border-gray-300 mb-2'>

                <span className='hover:text-blue-600'>
                    <Link to="/dashboard">Home</Link></span>
                <span>/</span>
                <span className='hover:text-blue-600'>Enquiry  </span>
                <span>/</span>
                <span className='text-gray-500'>View </span>
            </div>

            <div className='border-1 border-gray-300 rounded-md'>
                <div className='flex justify-between items-center border-b border-gray-300'>
                    <h2 className='p-2 font-semibold text-2xl'>Contact Enquiry Managemeent</h2>

                    <div className='flex items-center gap-2'>
                        <SiHaystack className=' text-5xl p-2 items-center cursor-pointer text-blue-600' />
                        <button onClick={() => setChange(!change)} className={`bg-green-700 py-1 border-3 px-2 rounded-md text-white ${change ? "border-green-300" : "border-transparent"}`}>Change Status</button>
                        <button onClick={() => setDelete(!Delete)} className={`bg-red-700 text-white border-3 py-1 px-2 rounded-md m-2 ${Delete ? "border-red-300" : "border-transparent"}`}>Delete</button>
                    </div>
                </div>

                <div className='flex justify-between text-center bg-gray-100'>
                    <div className='flex items-center gap-5'>
                        <input className='m-2 w-4 h-4' id='check-box-all-search' type="checkbox" />
                        <h3 className=' font-semibold text-[13px]'>USER INFO</h3>

                    </div>
                    <div className='flex grid grid-cols-4 gap-[100px] text-center p-3'>
                        <h6 className='text-[13px] font-semibold'>SUBJECT</h6>
                        <h6 className='text-[13px] font-semibold'>MESSAGE</h6>
                        <h6 className='text-[13px] font-semibold'>STATUS</h6>
                        <h6 className='text-[13px] font-semibold'>ACTION</h6>
                    </div>
                </div>

                <div className='flex justify-between '>
                    <div className='flex items-center gap-5'>
                        <input className='m-2 w-4 h-4' id='check-box-all-search' type="checkbox" />
                        <h3 className=' font-semibold text-[13px]'>Neil Sims</h3>

                    </div>
                    <div className='flex grid grid-cols-4 gap-[100px] text-center p-2 items-center'>
                        <h6 className='text-[13px] font-semibold text-gray-400'>xyz@gmail.com</h6>
                        <h6 className='text-[13px] font-semibold text-gray-400'>9876543210</h6>
                        <button className='bg-green-500 text-white rounded-md px-3 py-1 h-fit hover:bg-green-600'>Active</button>
                        <RiEditCircleFill className='text-blue-600 text-5xl p-2 items-center cursor-pointer ' />
                    </div>
                </div>


                <div className='flex justify-between '>
                    <div className='flex items-center gap-5'>
                        <input className='m-2 w-4 h-4' id='check-box-all-search' type="checkbox" />
                        <h3 className=' font-semibold text-[13px]'>Neil Sims</h3>

                    </div>
                    <div className='flex grid grid-cols-4 gap-[100px] p-2 items-center'>
                        <h6 className='text-[13px] font-semibold text-gray-400'>xyz@gmail.com</h6>
                        <h6 className='text-[13px] font-semibold text-gray-400'>9876543210</h6>
                        <button className='bg-red-500 text-white rounded-md px-3 py-1 h-fit hover:bg-red-600'>Deactive</button>
                        <RiEditCircleFill className='text-blue-600 text-5xl p-2 items-center cursor-pointer ' />
                    </div>
                </div>




            </div>
        </div>



    )
}
