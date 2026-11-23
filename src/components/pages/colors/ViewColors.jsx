import React, { useEffect, useState } from 'react'
import { SiHaystack } from "react-icons/si";
import { RiEditCircleFill } from "react-icons/ri";
import iziToast from 'izitoast';
import { Link } from 'react-router-dom';
import axios from 'axios';



export default function ViewColors() {



    let [data, setData] = useState([])
    let [ids, setIds] = useState([])
    let apiBaseUrl = import.meta.env.VITE_APIBASEPATH
    let getColor = () => {
        axios.get(`${apiBaseUrl}color/view`)
            .then((res) => res.data)
            .then((finalRes) => {
                setData(finalRes.data)
            })
    }
    useEffect(() => {
        getColor()

    }, [])

    let getCheckValue = (e) => {
        let checkValue = e.target.value
        if (e.target.checked) {
            setIds([...ids, checkValue])
        }
        else {
            setIds(ids.filter((v) => v != checkValue))
        }
    }
    console.log(ids)

    let [active, setActive] = useState(false)
    let [changestatus, setChangeStatus] = useState(false)
    let [Delete, setDelete] = useState(false)

    // Sample colors data
    const colorsData = [
        { id: 1, name: 'Red', code: '#er33rv', order: 1, status: 'Active' },
        { id: 2, name: 'Blue', code: '#5b21b6', order: 2, status: 'Active' },
        { id: 3, name: 'Green', code: '#16a34a', order: 3, status: 'Inactive' },
    ]
    let allCheck = (e) => {
        if (e.target.checked) {
            let allDataIds = data.map((obj) => obj._id)
            setIds(allDataIds)
        }
        else {
            setIds([])
        }

    }
    let deleteColor = () => {
        if (ids.length >= 1) {
            axios.post(`${apiBaseUrl}color/delete`, { ids })
                .then((res) => res.data)
                .then((finalRes) => {
                    if (finalRes.status) {
                        iziToast.show({
                            title: "Success",
                            message: finalRes.message,
                            position: "topRight",
                            color: 'green'
                        })
                        getColor()
                        setIds([])
                    }
                })

        }
        else {
            iziToast.error({
                title: 'Error',
                message: "please select one check box for delete",
                position: 'topRight'
            });
        }

    }

    let changeStatus = () => {
        if (ids.length >= 1) {
            axios.post(`${apiBaseUrl}color/change-status`, { ids })
                .then((res) => res.data)
                .then((finalRes) => {
                    if (finalRes.status) {
                        iziToast.show({
                            title: "Success",
                            message: finalRes.message,
                            position: "topRight",
                            color: 'green'
                        })
                        getColor()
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
        <div className='p-4'>
            {/* Breadcrumb */}
            <div className='gap-3 font-semibold p-4 text-[18px] border-b border-gray-300 mb-4'>
                <span className='hover:text-blue-600'>
                    <Link to='/dashboard'> Home/  </Link>
                </span>
                <span className='hover:text-blue-600'>Color / </span>
                <span className='text-gray-500'>View </span>
            </div>

            {/* Table Container */}
            <div className='border border-gray-300 rounded-md overflow-hidden'>
                {/* Header Section */}
                <div className='flex justify-between items-center border-b border-gray-300 bg-gray-100 p-4 rounded-t-md'>
                    <h1 className='font-semibold text-3xl'>View Color</h1>
                    <div className='flex items-center gap-2'>
                        <SiHaystack className='text-4xl cursor-pointer text-blue-700' />
                        <button
                            onClick={changeStatus}
                            className={`bg-green-800 text-white border-3 rounded-md px-3 py-2 ${changestatus ? "border-green-500" : "border-transparent"}`}
                        >
                            Change status
                        </button>
                        <button
                            onClick={deleteColor}
                            className={`bg-red-800 cursor-pointer text-white border-3 rounded-md px-3 py-2 ${Delete ? "border-red-300" : "border-transparent"}`}
                        >
                            Delete
                        </button>
                    </div>
                </div>

                {/* Table */}
                <table className='w-full border-collapse'>
                    <thead>
                        <tr className='border-b border-gray-300 bg-gray-50'>
                            <th className='px-6 py-3 text-left'>
                                <input className='w-4 h-4' type="checkbox" id='check-box-all ' checked={ids.length == data.length} onChange={allCheck} />
                            </th>
                            <th className='px-6 py-3 text-left font-semibold'>COLOR NAME</th>
                            <th className='px-6 py-3 text-left font-semibold'>CODE</th>
                            <th className='px-6 py-3 text-left font-semibold'>ORDER</th>
                            <th className='px-6 py-3 text-left font-semibold'>STATUS</th>
                            <th className='px-6 py-3 text-left font-semibold'>ACTION</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((color, index) => (

                            <tr key={color._id} className='border-b border-gray-200 hover:bg-gray-50'>

                                <td className='px-6 py-4'>
                                    <input onChange={getCheckValue} className='w-4 h-4' type="checkbox" value={color._id}
                                        checked={ids.includes(color._id)} />
                                </td>
                                <td className='px-6 py-4 font-semibold'>{index + 1}</td>
                                <td className='px-6 py-4 font-semibold'>{color.name}</td>
                                <td className='px-6 py-4 text-gray-400'>{color.code}</td>
                                <td className='px-6 py-4 text-gray-400'>{color.order}</td>

                                <td className={color.status ? "text-green-600 font-bold" : "text-red-600 font-bold"}>
                                    {color.status ? "Active" : "Deactive"}
                                </td>


                                <td className='px-6 py-4'>
                                    <Link to={`/colors/edit/${color._id}`}>
                                        <RiEditCircleFill className='text-blue-800 text-2xl cursor-pointer hover:text-blue-600' />
                                    </Link>



                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
