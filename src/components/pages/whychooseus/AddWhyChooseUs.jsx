import React from 'react'
import { FaCloudUploadAlt } from "react-icons/fa";
import { MdKeyboardArrowDown, MdKeyboardArrowUp } from "react-icons/md";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router";
import axios from "axios";
import iziToast from "izitoast";


export default function AddWhyChooseUs() {
    

    let navigate = useNavigate();
    let apiBaseUrl = import.meta.env.VITE_APIBASEPATH

    let handleWhyChooseUs = (e) => {
        e.preventDefault()

        let formData = new FormData(e.target)

        axios.post(
            `${apiBaseUrl}whychooseus/create`,
            formData
        )
            .then((res) => res.data)
            .then((finalRes) => {

                console.log("CREATE RESPONSE:", finalRes);

                if (finalRes.status) {

                    iziToast.show({
                        title: "Success",
                        message: finalRes.message,
                        position: "topRight",
                        color: "green"
                    });

                    navigate('/whychooseus/viewwhychooseus');
                } else {

                    iziToast.error({
                        title: "Error",
                        message: finalRes.message || "Create failed",
                        position: "topRight"
                    });

                }

            })

    }
  

    return (
        <div>
            <div className='h-screen  p-6'>

                <div className='gap-3 font-semibold p-3 text-[18px] border-b border-gray-300 mb-2'>

                    <span className='hover:text-blue-600'>
                        <Link to='/dashboard'>Home /</Link></span>
                    <span className='hover:text-blue-600'>Category / </span>
                    <span className='text-gray-500'>add</span>
                </div>

                <div className='bg-white border border-gray-300 rounded-md'>
                    <div className='bg-gray-100 border-b border-gray-300 px-6 py-4'>
                        <h2 className='text-3xl font-semibold '>Add Why Choose Us</h2>
                    </div>

                    <div className='p-6'>
                        <form onSubmit={handleWhyChooseUs}>
                            <div className='grid grid-cols-[30%_65%] gap-5'>
                                <div>
                                    <label className="block font-semibold text-lg mb-2">
                                        Choose Image
                                    </label>


                                    <input
                                        type="file"
                                        name="image"
                                        id="whychooseusImage"
                                        accept="image/*"

                                    />

                                    <label
                                        htmlFor="whychooseusImage"
                                        className="border-2 border-gray-300 border-dashed
                                       w-80 h-60 flex flex-col justify-center items-center
                                       cursor-pointer hover:border-blue-500 rounded-md"
                                    >
                                        <FaCloudUploadAlt className="text-gray-300 text-7xl mb-4" />

                                        <p className="text-2xl text-gray-400">
                                            Drag and drop
                                        </p>

                                        <p className="text-sm text-gray-400 mt-2">
                                            or click to select image
                                        </p>
                                    </label>
                                </div>


                                <div className='mb-6 relative'>
                                    <label htmlFor="" className='block font-semibold mb-2'> Title</label>
                                    <input name="title" type="text" placeholder='' className=' w-full border border-gray-300 rounded-md px-3 py-2 hover:border-black' />


                                    <label htmlFor="" className='block font-semibold mb-2'>order</label>
                                    <input name="order" type="text" placeholder='' className='w-full border border-gray-300 rounded-md px-3 py-2' />

                                    <label className="block font-semibold mb-2">
                                        Description
                                    </label>

                                    <textarea
                                        name="description"
                                        placeholder="Enter description"
                                        rows={4}
                                        className="w-full border border-gray-300 rounded-md px-3 py-2"
                                    />
                                </div>



                            </div>

                            <button type="submit" className='bg-purple-700 m-6 px-3 py-2 text-white rounded-md hover:bg-purple-800'>Description</button>
                        </form>
                    </div>
                </div>

            </div>

        </div >
    )
}
