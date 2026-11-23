import axios from 'axios'

import { Link, useNavigate, useParams } from 'react-router-dom'
import iziToast from 'izitoast';
import { useEffect, useState } from 'react';


let apiBaseUrl = import.meta.env.VITE_APIBASEPATH

export default function AddMaterial() {
    let { id } = useParams()
    let [editData, setEditData] = useState(null)

    let Navigate = useNavigate()

    let handleSubmit = (e) => {
        e.preventDefault()
        let obj = {
            name: e.target.name.value,

            order: e.target.order.value
        }
        if (id) {
            axios.put(`${apiBaseUrl}material/update/${id}`, obj)
                .then((res) => res.data)
                .then((finalRes) => {
                    if (finalRes.status) {
                        iziToast.show({
                            title: "Success",
                            message: finalRes.message,
                            position: "topRight",
                            color: 'green'
                        })
                        Navigate('/material/viewmaterial')

                    } else {
                        iziToast.error({
                            title: 'Error',
                            message: finalRes.error.name,
                            position: 'topRight'
                        });

                    }


                })

        } else {
            axios.post(`${apiBaseUrl}material/create`, obj)
                .then((res) => res.data)
                .then((finalRes) => {
                    if (finalRes.status) {
                        iziToast.show({
                            title: "Success",
                            message: finalRes.message,
                            position: "topRight",
                            color: 'green'
                        })
                        Navigate('/material/viewmaterial')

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
            axios.get(`${apiBaseUrl}material/details/${id}`)
                .then((res) => res.data)
                .then((finalRes) => {
                    setEditData(finalRes.data)
                })
        } else {
            setEditData(null)
        }

    }, [id])
    return (
        <div className='p-4'>

            <div className='gap-3 font-semibold  text-[18px] border-b border-gray-300 mb-2'>

                <span className='hover:text-blue-600'>
                    <Link to='/dashboard'>Home /</Link> </span>
                <span className='hover:text-blue-600'>Material / </span>
                <span className='text-gray-500'>View </span>
            </div>

            <div className='border  rounded-md border-gray-300 '>
                <h1 className='text-3xl font-semibold border-b w-full pb-2 p-3 bg-gray-100  border-gray-300'>Add Material</h1>
                <form onSubmit={handleSubmit}>
                    <div className='p-3'>
                        <label htmlFor="" className='font-semibold'> Color Name</label>
                        <input defaultValue={editData?.name} name='name' className='w-full border border-gray-300 p-2 rounded-md' type="text" placeholder='Enter Color Name ' />
                    </div>
                    <div className='p-3'>
                        <label htmlFor="" className='font-semibold'> Color Order</label>
                        <input defaultValue={editData?.order} name='order' className='w-full border border-gray-300 p-2 rounded-md' type="text" placeholder='Enter Color order ' />
                    </div>
                    <div className='p-4'>
                        <button type='submit' className='bg-purple-700 font-semibold text-white py-2 px-5 rounded-md hover:bg-purple-800'>

                            {
                                id ? "update material" : " Add Material"
                            }
                        </button>
                    </div>
                </form>

            </div>


        </div>


    )
}
