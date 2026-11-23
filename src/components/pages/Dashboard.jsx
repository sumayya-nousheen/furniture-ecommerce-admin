import React from 'react'
import { BsThreeDotsVertical } from "react-icons/bs";

export default function Dashboard() {
    return (
        <div>
            <div className='flex border-b border-gray-300 p-3'>
                <span className='text-[18px] pr-2 hover:text-blue-700'>Home</span>
                <span className='pr-2'>/</span>
                <span className='text-[18px] hover:text-blue-700'>Dashboard</span>

            </div>

            <section className='grid grid-cols-3 mt-3 gap-2'>
                <div className='w-[350px] h-[200px] bg-indigo-500 rounded-md p-3 text-white shadow-md'>
                    <div className='flex justify-between items-center'>
                        <div>
                            <h1 className='text-[20px] font-bold items-center'>26K <span className='text-[20px] items-center'> (-12.4% ↓)</span></h1>
                        </div>
                        <BsThreeDotsVertical className='text-[20px] cursor-pointer items-center' />
                    </div>
                    <h2 className='text-[20px] font-semibold mt-3'>Users</h2>
                </div>

                <div className='w-[350px] h-[200px] bg-amber-500 rounded-md p-5 text-white shadow-md'>
                    <div className='flex justify-between items-center'>
                        <div>
                            <h1 className='text-[20px] font-bold'>$6,200 <span className='text-[20px]'>(40.9% ↑)</span></h1>
                        </div>
                        <BsThreeDotsVertical className='text-[20px] cursor-pointer items-center' />

                    </div>
                    <div>
                        <h2 className='text-[20px] font-semibold mt-3'>Product</h2>
                    </div>
                </div>

                <div className='w-[350px] h-[200px] bg-sky-500 text-white rounded-md shadow-md p-4'>
                    <div className='flex justify-between items-center'>
                        <div>
                            <h1 className='text-[20px] items-center font-bold '>2.49% <span className='text-[20px]'> (84.7% ↑)</span></h1>
                        </div>
                        <BsThreeDotsVertical className='text-[20px] cursor-pointer items-center' />

                    </div>
                    <div>
                        <h2 className='text-[20px] font-semibold mt-3'>Category</h2>
                    </div>
                </div>

                <div className='w-[350px] h-[200px] bg-teal-500 text-white rounded-md shadow-md'>
                    <div className='flex justify-between items-center'>
                        <div>
                            <h1 className='font-bold text-[20px] p-3'>44K <span className='text-[20px]'>(-23.6% ↓)</span></h1>
                        </div>
                        <BsThreeDotsVertical className='text-[20px] cursor-pointer items-center' />

                    </div>
                    <div>
                        <h2 className='text-[20px] font-semibold mt-3 pl-3'>Orders</h2>
                    </div>
                </div>

            </section>





        </div>


    )
}
