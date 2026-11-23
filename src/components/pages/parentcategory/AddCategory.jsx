import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import iziToast from 'izitoast';
import { FaCloudUploadAlt } from "react-icons/fa";
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { useEffect } from 'react';

export default function AddCategory() {
    let { id } = useParams()
    let [editData, setEditData] = React.useState(null)
    let [preview, setPreview] = React.useState(null)
    let [oldImage, setOldImage] = React.useState("")

    let apiBaseUrl = import.meta.env.VITE_APIBASEPATH
    let navigate = useNavigate()
    let handleCategory = (e) => {
        e.preventDefault()

        let obj = {
            name: e.target.name.value,
            order: e.target.order.value,
        }

        if (id) {
            axios.put(`${apiBaseUrl}category/update/${id}`, obj)
                .then((res) => res.data)
                .then((finalRes) => {
                    if (finalRes.status) {
                        iziToast.show({
                            title: "Success",
                            message: finalRes.message,
                            position: "topRight",
                            color: 'green'
                        })
                        navigate('/parentcategory/viewcategory')

                    } else {
                        iziToast.error({
                            title: 'Error',
                            message: finalRes.error.name,
                            position: 'topRight'
                        });
                    }
                })


        } else {
            axios.post(`${apiBaseUrl}category/create`, obj)
                .then((res) => res.data)
                .then((finalRes) => {
                    if (finalRes.status) {
                        iziToast.show({
                            title: "Success",
                            message: finalRes.message,
                            position: "topRight",
                            color: 'green'
                        })
                        navigate('/parentcategory/viewcategory')

                    } else {
                        iziToast.error({
                            title: 'Error',
                            message: finalRes.error.name,
                            position: 'topRight'
                        });
                    }
                })

        }






    }


    useEffect(() => {
        if (id) {
            axios.get(`${apiBaseUrl}category/details/${id}`)
                .then((res) => res.data)
                .then((finalRes) => {
                    setEditData(finalRes.data)
                })

        } else {
            setEditData(null)
        }
    }, [id])

    let handleImage = (e) => {
        let file = e.target.files[0]

        if (file) {
            setPreview(URL.createObjectURL(file))
        }
    }


    return (
        <div className='h-screen  p-6'>

            <div className='gap-3 font-semibold p-3 text-[18px] border-b border-gray-300 mb-2'>

                <span className='hover:text-blue-600'>
                    <Link to='/dashboard'>Home /</Link></span>
                <span className='hover:text-blue-600'>Category / </span>
                <span className='text-gray-500'>add</span>
            </div>

            <div className='bg-white border border-gray-300 rounded-md'>
                <div className='bg-gray-100 border-b border-gray-300 px-6 py-4'>
                    <h2 className='text-3xl font-semibold '>Add Category</h2>
                </div>


                <form onSubmit={handleCategory}>
                    <div className='p-6'>
                        <div className='grid grid-cols-[30%_65%] gap-5'>
                            <div>
                                <label className="block mb-2">Choose Image</label>

                                <label className="border-2 border-gray-300 border-dashed w-80 h-60 flex flex-col justify-center items-center cursor-pointer hover:border-blue-500 overflow-hidden">

                                    {preview ? (
                                        <img
                                            src={preview}
                                            alt="Image Preview"
                                            className="w-full h-full object-contain"
                                        />
                                    ) : oldImage ? (
                                        <img
                                            src={oldImage}
                                            alt="Category"
                                            className="w-full h-full object-contain"
                                        />
                                    ) : (
                                        <>
                                            <FaCloudUploadAlt className="text-gray-300 text-7xl mb-4" />

                                            <p className="text-3xl text-gray-300">
                                                Drag and drop
                                            </p>
                                        </>
                                    )}

                                    <input
                                        type="file"
                                        name="image"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={handleImage}
                                    />

                                </label>
                            </div>

                            <div className='mb-6'>
                                <label htmlFor="" className='block font-semibold mb-2'>Category Name</label>
                                <input defaultValue={editData?.name} type="text" name='name' placeholder='Category Name' className='w-full border border-gray-300 rounded-md px-3 py-2' />

                                <label htmlFor="" className='block font-semibold mb-2'>Order</label>
                                <input defaultValue={editData?.order} name='order' type="text" placeholder='Order' className='w-full border border-gray-300 rounded-md px-3 py-2' />

                            </div>



                        </div>
                        <button type='submit' className='bg-purple-700 m-6 px-3 py-2 text-white rounded-md hover:bg-purple-800'>
                            {
                                id ? "update Category" : "Add Category"
                            }


                        </button>
                    </div>
                </form>
            </div>

        </div>

    )
}
