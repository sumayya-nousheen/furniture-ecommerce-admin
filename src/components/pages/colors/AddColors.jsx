import React, { useEffect, useState } from 'react'
import { SketchPicker } from 'react-color'
import iziToast from 'izitoast';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
let apiBaseUrl = import.meta.env.VITE_APIBASEPATH




export default function AddColors() {
    let { id } = useParams()
    let [editData, setEditData] = useState(null)

    let [color, setColor] = useState("#000")
    let Navigate = useNavigate()

    let handleSubmit = (e) => {
        e.preventDefault()
        let obj = {
            name: e.target.name.value,
            code: color,
            order: e.target.order.value
        }
        if (id) {
            axios.put(`${apiBaseUrl}color/update/${id}`, obj)
                .then((res) => res.data)
                .then((finalRes) => {
                    if (finalRes.status) {
                        iziToast.show({
                            title: "Success",
                            message: finalRes.message,
                            position: "topRight",
                            color: 'green'
                        })
                        Navigate('/colors/viewcolors')

                    } else {
                        iziToast.error({
                            title: 'Error',
                            message: finalRes.error.name,
                            position: 'topRight'
                        });
                    }
                })

        } else {
            axios.post(`${apiBaseUrl}color/create`, obj)
                .then((res) => res.data)
                .then((finalRes) => {
                    if (finalRes.status) {
                        iziToast.show({
                            title: "Success",
                            message: finalRes.message,
                            position: "topRight",
                            color: 'green'
                        })
                        Navigate('/colors/viewcolors')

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
            axios.get(`${apiBaseUrl}color/details/${id}`)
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


            <div className='border rounded-md'>
                <h3 className='font-semibold p-2 text-[18px] rounded-md border-1 hover:bg-gray-100'>Add Color</h3>
                <form onSubmit={handleSubmit} action="">
                    <div className='p-3'>
                        <label htmlFor=""> Color Name</label>
                        <input defaultValue={editData?.name} className='w-full border p-2 rounded-md'
                            name='name'
                            type="text" placeholder='Enter Color Name ' />
                    </div>


                    <div className='p-3'>
                        <label htmlFor="" >
                            Color Code</label>
                        <input defaultValue={editData?.code} className='w-full border p-2 rounded-md'
                            name='code'
                            type="text" placeholder='Enter Color Name ' />
                        <SketchPicker

                            color={color}
                            onChange={(e) => setColor(e.hex)}
                        />
                    </div>
                    <div className='p-3'>
                        <label htmlFor=""> Color Order</label>
                        <input defaultValue={editData?.order} name='order' className='w-full border p-2 rounded-md' type="text" placeholder='Enter Color order ' />
                    </div>
                    <div className='p-4'>
                        <button type='submit' className='bg-purple-800 text-[18px] text-white py-2 px-5 rounded-md hover:bg-purple-700'>
                            {
                                id ? "update color" : "Add Color"
                            }


                        </button>
                    </div>

                </form>
            </div>
        </div>
    )
}
