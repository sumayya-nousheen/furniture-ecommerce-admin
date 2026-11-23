import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import iziToast from 'izitoast';
import axios from 'axios';

import { useNavigate } from 'react-router-dom'
let apiBaseUrl = import.meta.env.VITE_APIBASEPATH
export default function AddFaq() {
    let { id } = useParams()
    let [editData, setEditData] = useState(null)

    let Navigate = useNavigate()


    let handleSubmit = (e) => {
        e.preventDefault()
        let obj = {
            question: e.target.question.value,
            answer: e.target.answer.value,
            order: e.target.order.value
        }
        if (id) {
            axios.put(`${apiBaseUrl}faq/update/${id}`, obj)
                .then((res) => res.data)
                .then((finalRes) => {
                    if (finalRes.status) {

                        iziToast.show({
                            title: "Success",
                            message: finalRes.message,
                            position: "topRight",
                            color: 'green'
                        })
                        Navigate('/faqs/viewfaq')
                    } else {
                        iziToast.error({
                            title: 'Error',
                            message: finalRes.error.name,
                            position: 'topRight'
                        });
                    }
                })

        } else {
            axios.post(`${apiBaseUrl}faq/create`, obj)
                .then((res) => res.data)
                .then((finalRes) => {
                    if (finalRes.status) {

                        iziToast.show({
                            title: "Success",
                            message: finalRes.message,
                            position: "topRight",
                            color: 'green'
                        })
                        Navigate('/faqs/viewfaq')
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
            axios.get(`${apiBaseUrl}faq/details/${id}`)
                .then((res) => res.data)
                .then((finalRes) => {
                    setEditData(finalRes.data)
                })
        } else {
            setEditData(null)
        }

    }, [id])


    return (
        <div>
            <div className='gap-3 font-semibold p-3 text-[18px] border-b border-b-2 border-gray-300 mb-2 gap-2'>

                <span className='hover:text-blue-600'>
                    <Link to='/dashboard'>Home</Link></span>
                <span>/</span>
                <span className='hover:text-blue-600'>Faq </span>
                <span>/</span>
                <span className='text-gray-500'>Add</span>
            </div>
            <div className='p-3 '>
                <div className='border-2   rounded-md border-gray-300'>
                    <h1 className='p-2 text-3xl border-b-2 border-gray-300 bg-gray-100'>Add Faq</h1>
                    <form className='m-2' onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="" className='font-semibold'>Question</label>
                        </div>
                        <div>
                            <input defaultValue={editData?.question} type="text" name="question" id="" placeholder='Question' className='w-[98%] m-2 p-2 border-2 rounded-md border-gray-300 hover:border-black' />
                        </div>

                        <div className='m-2'>
                            <label htmlFor="" className='font-semibold'>Answer</label>

                        </div>
                        <div>
                            <textarea defaultValue={editData?.answer} name="answer" placeholder='Answer' className='w-[98%] m-2 p-2 border-2 rounded-md border-gray-300  pb-[100px]  hover:border-black' />

                        </div>

                        <div className='m-2 '>
                            <label htmlFor="" className='font-semibold'>Order</label>
                        </div>
                        <div>
                            <input defaultValue={editData?.order} type="text" name="order" id="" placeholder='Order ' className='w-[98%] m-2 p-2 border-2 rounded-md border-gray-300  hover:border-black' />
                        </div>
                        <div className='m-3 mt-8 mb-8'>
                            <button type='submit' className='bg-purple-800 px-4 py-1 rounded-md text-white hover:bg-purple-900'>
                                {
                                    id ? "updateFaq" : " Add Faq"
                                }
                            </button>
                        </div>
                    </form>
                </div >
            </div>
        </div >


    )
}
