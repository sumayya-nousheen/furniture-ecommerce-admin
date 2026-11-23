import React, { useEffect, useState } from 'react'
import { SiHaystack } from "react-icons/si";
import { RiEditCircleFill } from "react-icons/ri";
import { Link } from 'react-router-dom';
import axios from 'axios';
import iziToast from 'izitoast';

export default function ViewMaterial() {
    let [data, setData] = useState([])
    let [ids, setIds] = useState([])


    let apiBaseUrl = import.meta.env.VITE_APIBASEPATH
    let getmaterial = () => {
        axios.get(`${apiBaseUrl}material/view`)
            .then((res) => res.data)
            .then((finalRes) => {
                setData(finalRes.data)
            })
    }

    useEffect(() => {
        getmaterial()
    }, [])


    let [change, setChange] = useState(false)
    let [Delete, setDelete] = useState(false)
    let [active, setActive] = useState(false)


    let getChangeValue = (e) => {
        let chackValue = e.target.value
        if (e.target.checked) {
            setIds([...ids, chackValue])

        } else {
            setIds(ids.filter((v) => v != chackValue))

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

    let deleteMaterial = () => {
        if (ids.length >= 1) {
            axios.post(`${apiBaseUrl}material/delete`, { ids })
                .then((res) => res.data)
                .then((finalRes) => {
                    if (finalRes.status) {
                        iziToast.show({
                            title: "Success",
                            message: finalRes.message,
                            position: "topRight",
                            color: 'green'
                        })
                        getmaterial()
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
            axios.post(`${apiBaseUrl}material/change-status`, { ids })
                .then((res) => res.data)
                .then((finalRes) => {
                    if (finalRes.status) {
                        iziToast.show({
                            title: "Success",
                            message: finalRes.message,
                            position: "topRight",
                            color: 'green'
                        })
                        getmaterial()
                        setIds([])
                    }
                })
        }
        else {
            iziToast.error({
                title: 'Error',
                message: "please select one check box for change status",
                position: 'topRight'
            });
        }
    }



    return (
        <div>
            <div className='p-4'>
                <div className='gap-3 font-semibold p-3 text-[18px] border-b border-gray-300 mb-2'>

                    <span className='hover:text-blue-600'>
                        <Link to='/dashboard'>Home /</Link>   </span>
                    <span className='hover:text-blue-600'>Material / </span>
                    <span className='text-gray-500'>View </span>
                </div>

                <div className='border-1 border-gray-300 rounded-md'>
                    <div className='flex justify-between items-center border-b border-gray-300'>
                        <h2 className='p-2 font-semibold text-2xl'>View Material</h2>

                        <div className='flex items-center gap-2'>
                            <SiHaystack className=' text-5xl p-2 items-center cursor-pointer text-blue-600' />
                            <button onClick={changeStatus} className={`bg-green-700 py-1 border-3 px-2 rounded-md text-white ${change ? "border-green-300" : "border-transparent"}`}>Change Status</button>
                            <button onClick={deleteMaterial} className={`bg-red-700 text-white border-3 py-1 px-2 rounded-md m-2 ${Delete ? "border-red-300" : "border-transparent"}`}>Delete</button>
                        </div>
                    </div>

                    <div className='flex justify-between text-center bg-gray-100'>
                        <div className='flex items-center gap-5'>
                            <input onChange={allCheck} checked={ids.length == data.length} className='m-2 w-4 h-4' id='check-box-all-search' type="checkbox" />
                            <h3 className=' font-semibold text-[13px]'>MATERIAL NAME</h3>


                        </div>
                        <div className='flex grid grid-cols-3 gap-[100px] text-center p-3'>
                            <h6 className='text-[13px] text-center font-semibold'>ORDER</h6>
                            <h6 className='text-[13px] text-center font-semibold'>STATUS</h6>
                            <h6 className='text-[13px] font-semibold text-center'>ACTION</h6>
                        </div>
                    </div>

                    {
                        data.map((material, index) => (
                            <div key={material._id}
                                className='flex justify-between border-b border-gray-200'>
                                <div className='flex items-center gap-5'>

                                    <input
                                        className='m-2 w-4 h-4'
                                        type="checkbox" value={material._id} onChange={getChangeValue}
                                        checked={ids.includes(material._id)}
                                    />
                                    <h3 className='font-semibold text-[13px]'>
                                        {material.name}
                                    </h3>

                                </div>
                                <div className='flex grid grid-cols-3 gap-[100px] text-center p-2 items-center'>

                                    {/* Code */}
                                    <h6 className='text-[13px] font-semibold text-gray-400'>
                                        {material.order}
                                    </h6>


                                    <h6 className={material.status ? "text-green-600 font-bold" : "text-red-600 font-bold"}>
                                        {material.status ? "Active" : "Deactive"}
                                    </h6>

                                    <Link to={`/material/edit/${material._id}`}>
                                        <RiEditCircleFill
                                            className='text-blue-600 text-[52px] p-2 items-center cursor-pointer'
                                        />
                                    </Link>

                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}
