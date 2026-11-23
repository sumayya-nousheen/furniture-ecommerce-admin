import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import iziToast from 'izitoast';
import axios from 'axios';



let apiBaseUrl = import.meta.env.VITE_APIBASEPATH



export default function AddCountry() {
    let { id } = useParams()
    let [editData, setEditData] = useState(null)

    let navigate = useNavigate()
    console.log(apiBaseUrl)
    let handleSubmit = (e) => {
        e.preventDefault()
        let obj = {
            name: e.target.name.value,
            order: e.target.order.value
        }
        if (id) {
            axios.put(`${apiBaseUrl}country/update/${id}`, obj)
                .then((res) =>
                    res.data)
                .then((finalRes) => {
                    if (finalRes.status) {
                        iziToast.show({
                            title: 'Success',
                            message: finalRes.message,
                            color: 'green',
                            position: 'topRight'
                        });
                        navigate('/country/viewcountry')

                    } else {
                        iziToast.error({
                            title: 'Error',
                            message: finalRes.error.name,
                            position: 'topRight'
                        });

                    }
                })

        } else {
            axios.post(`${apiBaseUrl}country/create`, obj)
                .then((res) =>
                    res.data)
                .then((finalRes) => {
                    if (finalRes.status) {
                        iziToast.show({
                            title: 'Success',
                            message: finalRes.message,
                            color: 'green',
                            position: 'topRight'
                        });
                        navigate('/country/viewcountry')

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
            axios.get(`${apiBaseUrl}country/details/${id}`)
                .then((res) => res.data)
                .then((finalRes) => {
                    setEditData(finalRes.data)
                })
        } else {
            setEditData(null)
        }
    }, [id])



    return (

        <div className='m-4'>
            <div className='flex gap-2 p-3 border-b border-gray-300'>

                <span className='hover:text-blue-600'>
                    <Link to="/dashboard"> Home</Link></span>

                <span>/</span>
                <span className='hover:text-blue-600'>Country</span>
                <span>/</span>
                <span className='text-gray-400'>Add</span>
            </div>
            <div className='border rounded-md border-gray-300'>
                <div className='max-w-[1320px] mx-auto border-b  border-gray-300 m-3 p-3 '>

                    <h1 className='text-3xl font-semibold '>Add Country</h1>

                </div>
                <form onSubmit={handleSubmit}>
                    <label htmlFor="" className='w-full  rounded-md p-2 m-2'>Category Name</label>
                    <div>
                        <input defaultValue={editData?.name} name='name' type="text" placeholder='Country Name' className='w-[98%] border border-gray-300 hover:border-black rounded-md p-2 m-2' />
                    </div>
                    <label htmlFor="" className='w-full  rounded-md p-2 m-2'>Order</label>
                    <div>
                        <input defaultValue={editData?.order} name='order' type="text" placeholder='Order' className='w-[98%] border border-gray-300 rounded-md p-2 m-2 hover:border-black' />
                    </div>
                    <button type='submit' className='bg-purple-700 font-semibold px-3 py-2 rounded-md m-4 text-white hover:bg-purple-800'>
                        {
                            id ? "update country" : " Add Country"
                        }
                    </button>
                </form>
            </div>

        </div>

    )
}
