import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { RiEditCircleFill } from "react-icons/ri";
import iziToast from 'izitoast';
import { Link } from 'react-router-dom';

export default function ViewFaq() {
    let [ids, setIds] = useState([])
    let [data, setData] = useState([])
    let apiBaseUrl = import.meta.env.VITE_APIBASEPATH
    let getfaq = () => {
        axios.get(`${apiBaseUrl}faq/view`)
            .then((res) => res.data)
            .then((finalRes) => {
                console.log("FAQ DATA:", JSON.stringify(finalRes.data, null, 2))
                setData(finalRes.data)
            })
    }
    useEffect(() => {
        getfaq()
    }, [])


    let getCheckValue = (e) => {
        let checkValue = e.target.value
        if (e.target.checked) {
            setIds([...ids, checkValue])
        } else {
            setIds(ids.filter((v) => v != checkValue))

        }
        console.log(ids)
    }

    let allCheck = (e) => {
        if (e.target.checked) {
            let allDataIds = data.map((obj) => obj._id)
            setIds(allDataIds)
        } else {
            setIds([])

        }

    }

    let deletefaq = () => {
        if (ids.length >= 1) {
            axios.post(`${apiBaseUrl}faq/delete`, { ids })
                .then((res) => res.data)
                .then((finalRes) => {
                    if (finalRes.status) {
                        iziToast.show({
                            title: "Success",
                            message: finalRes.message,
                            position: "topRight",
                            color: 'green'
                        })
                        getfaq()
                        setIds([])
                    }
                })
        } else {
            iziToast.error({
                title: 'Error',
                message: "please select one check box for delete",
                position: 'topRight'
            });
        }
    }

    let changeStatus = () => {
        if (ids.length >= 1) {
            axios.post(`${apiBaseUrl}faq/change-status`, { ids })
                .then((res) => res.data)
                .then((finalRes) => {
                    if (finalRes.status) {
                        iziToast.show({
                            title: "Success",
                            message: finalRes.message,
                            position: "topRight",
                            color: 'green'
                        })
                        getfaq()
                        setIds([])
                    }
                })
        } else {
            iziToast.error({
                title: 'Error',
                message: "please select one check box for change status",
                position: 'topRight'
            });
        }
    }


    return (
        <div>
            <div className='gap-3 font-semibold p-3 text-[18px] border-b border-b-2 border-gray-300 mb-2 gap-2'>

                <span className='hover:text-blue-600'>
                    <Link to='/dashboard'>Home</Link> </span>
                <span>/</span>
                <span className='hover:text-blue-600'>Faq </span>
                <span>/</span>
                <span className='text-gray-500'>View</span>
            </div>
            <div className='p-4'>
                <div className='border-2 border-gray-300 rounded-md'>

                    <div className='flex justify-between items-center p-4 border-b border-gray-300 bg-gray-50'>

                        <h1 className='font-semibold text-3xl'>View Faq</h1>
                        <div className='flex gap-3'>
                            <button onClick={changeStatus} className='bg-green-800 text-white px-4 py-2 rounded-md hover:bg-green-700'>Changr Status</button>
                            <button onClick={deletefaq} className='bg-red-700 text-white px-4 py-2 cursor-pointer rounded-md hover:bg-red-600'>Delete</button>
                        </div>


                    </div>
                    <div className="grid grid-cols-[60px_2fr_3fr_80px_120px_80px] items-center bg-gray-100 p-4 font-bold uppercase text-sm">
                        <input onChange={allCheck} checked={ids.length == data.length} type="checkbox" className="w-5 h-5" />
                        <h1>Question</h1>
                        <h1>Answer</h1>
                        <h1>Order</h1>
                        <h1>Status</h1>
                        <h1>Action</h1>
                    </div>


                    {data.map((faq, index) => (
                        <div
                            key={faq._id}
                            className="grid grid-cols-[60px_2fr_3fr_80px_120px_80px] items-center p-5 border-b"
                        >
                            <input onChange={getCheckValue} checked={ids.includes(faq._id)} value={faq._id} type="checkbox" className="w-5 h-5" />

                            <p className="font-bold text-[12px]">
                                {
                                    faq.question}
                            </p>

                            <p className="text-gray-600 text-[12px]">
                                {
                                    faq.answer}
                            </p>

                            <p>
                                {faq.order}
                            </p>
                            <p className={faq.status ? "text-green-600 font-bold" : "text-red-600 font-bold"}>
                                {faq.status ? "Active" : "Deactive"}
                            </p>

                            <Link to={`/faqs/edit/${faq._id}`}>
                                <RiEditCircleFill className="text-blue-600 text-5xl px-2 cursor-pointer" />

                            </Link>

                        </div>
                    ))}





                </div>

            </div>



        </div>

    )
}
