import React, { useEffect, useState } from 'react'
import { SiHaystack } from "react-icons/si";
import { RiEditCircleFill } from "react-icons/ri";
import { Link } from "react-router-dom";
import axios from 'axios';
import iziToast from 'izitoast';


export default function ViewCategory() {
    let [ids, setIds] = useState([])
    let [data, setData] = useState([])
    let [path, setPath] = useState('')
    let apiBaseUrl = import.meta.env.VITE_APIBASEPATH
    let getCategory = () => {
        axios.get(`${apiBaseUrl}category/view`)
            .then((res) => res.data)
            .then((finalRes) => {
                setData(finalRes.data)
                setPath(finalRes.path)
            })
    }


    let getCheckvalue = (e) => {
        let checkValue = e.target.value

        if (e.target.checked) {
            setIds([...ids, checkValue])

        } else {
            setIds(ids.filter((v) => v != checkValue))
        }

    }

    let allCheck = (e) => {
        if (e.target.checked) {
            let allDataIds = data.map((obj) => obj._id)
            setIds(allDataIds)
        } else {
            setIds([])
        }

    }
    let deleteCategory = () => {
        if (ids.length >= 1) {
            axios.post(`${apiBaseUrl}category/delete`, { ids })
                .then((res) => res.data)
                .then((finalRes) => {
                    if (finalRes.status) {
                        iziToast.show({
                            title: "Success",
                            message: finalRes.message,
                            position: "topRight",
                            color: 'green'
                        })
                        getCategory()
                        setIds([])
                    }

                })

        } else {
            iziToast.error({
                title: 'Error',
                message: "Please Select One Check For Delete",
                position: 'topRight'
            });

        }

    }
    let changeStatus = () => {
        if (ids.length >= 1) {
            axios.post(`${apiBaseUrl}category/change-status`, { ids })
                .then((res) => res.data)
                .then((finalRes) => {
                    if (finalRes.status) {
                        iziToast.show({
                            title: "Success",
                            message: finalRes.message,
                            position: "topRight",
                            color: 'green'
                        })
                        getCategory()
                        setIds([])
                    }

                })
        } else {
            iziToast.error({
                title: 'Error',
                message: "Please Select One Check For change Status",
                position: 'topRight'
            });

        }
    }
    useEffect(() => {
        getCategory()

    }, [])


    return (
        <div>
            <div className='p-4'>
                <div className='gap-3 font-semibold p-3 text-[18px] border-b border-gray-300 mb-2'>

                    <span className='hover:text-blue-600'>
                        <Link to='/dashboard'> Home / </Link></span>
                    <span className='hover:text-blue-600'>Category / </span>
                    <span className='text-gray-500'>View </span>
                </div>

                <div className='border-1 border-gray-300 rounded-md'>
                    <div className='flex justify-between items-center border-b border-gray-300'>
                        <h2 className='p-2 font-semibold text-2xl'>View Category</h2>

                        <div className='flex items-center gap-2'>
                            <SiHaystack className=' text-5xl p-2 items-center cursor-pointer text-blue-600' />
                            <button onClick={changeStatus} className={`bg-green-700 py-1 border-3 px-2 rounded-md text-white`}>Change Status</button>
                            <button onClick={deleteCategory} className={`bg-red-700 text-white border-3 py-1 px-2 rounded-md `}>Delete</button>
                        </div>
                    </div>

                    <div className='grid grid-cols-2 text-center'>
                        <div className='flex items-center gap-5'>
                            <input checked={ids.length == data.length} onChange={allCheck} type="checkbox" className='m-2 w-4 h-4' id='check-box-all-search' />
                            <h3 className=' font-semibold text-[13px]'>NAME</h3>

                        </div>
                        <div className='flex grid grid-cols-4 gap-[60px]  pt-4 pr-7'>
                            <h6 className='text-[13px] font-semibold'>IMAGE</h6>
                            <h6 className='text-[13px] font-semibold'>ORDER</h6>
                            <h6 className='text-[13px] font-semibold'>STATUS</h6>
                            <h6 className='text-[13px] font-semibold'>ACTION</h6>
                        </div>
                    </div>

                    {
                        data.map((obj, index) => {
                            return (
                                <div className='grid grid-cols-2' key={obj._id}>

                                    <div className='flex items-center gap-2'>
                                        <input onChange={getCheckvalue}
                                            className='m-2 w-4 h-4'
                                            type="checkbox" value={obj._id}
                                            checked={ids.includes(obj._id)}
                                        />

                                        <h3 className='font-semibold text-[13px]'>
                                            {obj.name}
                                        </h3>
                                    </div>

                                    <div className='flex grid grid-cols-4 gap-[60px] pt-4'>

                                        <img
                                            className='w-[40px] pl-2'
                                            src={path + obj.image}
                                            alt={obj.name}
                                        />

                                        <h6 className='text-[13px] font-semibold text-gray-400 text-center'>
                                            {obj.order}
                                        </h6>

                                        <h6 className={obj.status ? "text-green-600 font-bold" : "text-red-600 font-bold"}>
                                            {obj.status ? "Active" : "Deactive"}
                                        </h6>
                                        <Link to={`/parentcategory/edit/${obj._id}`}>
                                            <RiEditCircleFill className='text-blue-600 text-5xl px-2 items-center cursor-pointer' />
                                        </Link>
                                    </div>
                                </div>
                            )
                        })
                    }

                </div>
            </div>


        </div>
    )
}
