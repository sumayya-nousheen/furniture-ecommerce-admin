import React, { useEffect, useState } from 'react'

import { RiEditCircleFill } from "react-icons/ri";
import { Link } from "react-router-dom";
import axios from 'axios';
import iziToast from "izitoast";
import { useNavigate } from "react-router";

export default function ViewSlider() {
    let navigate = useNavigate();
    let [ids, setIds] = useState([])
    let [data, setData] = useState([])
    let [path, setPath] = useState('')
    let apiBaseUrl = import.meta.env.VITE_APIBASEPATH;

    let getSlider = () => {
        axios.get(`${apiBaseUrl}slider/view`)
            .then((finalRes) => {
                setData(finalRes.data.data);
                setPath(finalRes.data.path);
            })
            .catch((error) => {
                console.log("Slider API Error:", error);
            });
    };

    let getCheckValue = (e) => {
        let checkValue = e.target.value;

        if (e.target.checked) {
            setIds((prevIds) => [...prevIds, checkValue]);
        } else {
            setIds((prevIds) => prevIds.filter((id) => id !== checkValue));
        }
    };


    let allCheck = (e) => {
        if (e.target.checked) {
            let allDataIds = data.map((obj) => obj._id);
            setIds(allDataIds);
        } else {
            setIds([]);
        }
    };
    useEffect(() => {
        getSlider()
    }, [])

    let deleteSlider = () => {
        if (ids.length === 0) {
            iziToast.error({
                title: "Error",
                message: "Please select at least one checkbox to delete",
                position: "topRight"
            });
            return;
        }

        axios.post(`${apiBaseUrl}slider/delete`, { ids })
            .then((res) => {
                let finalRes = res.data;

                if (finalRes.status) {
                    iziToast.success({
                        title: "Success",
                        message: finalRes.message,
                        position: "topRight"
                    });

                    setIds([]);
                    getSlider();
                } else {
                    iziToast.error({
                        title: "Error",
                        message: finalRes.message || "Slider delete failed",
                        position: "topRight"
                    });
                }
            })
            .catch((error) => {
                console.log(error);

                iziToast.error({
                    title: "Error",
                    message: "Something went wrong while deleting slider",
                    position: "topRight"
                });
            });
    };

    let changeStatus = () => {
        if (ids.length === 0) {
            iziToast.error({
                title: "Error",
                message: "Please select at least one checkbox",
                position: "topRight"
            });
            return;
        }

        axios.post(`${apiBaseUrl}slider/change-status`, { ids })
            .then((res) => {
                let finalRes = res.data;

                if (finalRes.status) {
                    iziToast.success({
                        title: "Success",
                        message: finalRes.message,
                        position: "topRight"
                    });

                    setIds([]);
                    getSlider();
                } else {
                    iziToast.error({
                        title: "Error",
                        message: finalRes.message || "Status change failed",
                        position: "topRight"
                    });
                }
            })
            .catch((error) => {
                console.log(error);

                iziToast.error({
                    title: "Error",
                    message: "Something went wrong",
                    position: "topRight"
                });
            });
    };



    return (

        <div>
            <div className='p-4'>
                <div className='gap-3 font-semibold p-3 text-[18px] border-b border-gray-300 mb-2 gap-2'>

                    <span className='hover:text-blue-600'>
                        <Link to='/dashboard'>Home</Link> </span>
                    <span>/</span>
                    <span className='hover:text-blue-600'>Slider </span>
                    <span>/</span>
                    <span className='text-gray-500'>View </span>
                </div>

                <div className='border-1 border-gray-300 rounded-md'>
                    <div className='flex justify-between items-center border-b border-gray-300'>
                        <h2 className='p-2 font-semibold text-2xl'>View Slider</h2>

                        <div className='flex items-center gap-2'>

                            <button
                                onClick={changeStatus}
                                className="bg-green-700 py-1 border-3 px-2 rounded-md text-white"
                            >
                                Change Status
                            </button>
                            <button
                                onClick={deleteSlider}
                                className="bg-red-700 text-white border-3 py-1 px-2 rounded-md m-2"
                            >
                                Delete
                            </button>
                        </div>
                    </div>

                    <div className='grid grid-cols-2 text-center'>
                        <div className='flex items-center gap-5'>
                            <input
                                checked={data.length > 0 && ids.length === data.length}
                                onChange={allCheck}
                                className="m-2 w-4 h-4"
                                type="checkbox"
                            />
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
                                <div key={obj._id} className='grid grid-cols-2 '>
                                    <div className='flex items-center gap-2'>
                                        <input
                                            onChange={getCheckValue}
                                            checked={ids.includes(obj._id)}
                                            className="m-2 w-4 h-4"
                                            type="checkbox"
                                            value={obj._id}
                                        />
                                        <h3 className=' font-semibold text-[13px]'>{obj.title}</h3>

                                    </div>
                                    <div className='flex grid grid-cols-4 gap-[60px]  pt-4 '>
                                        <img className='w-[40px] pl-2' src={path + obj.image} alt="" />
                                        <h6 className='text-[13px] font-semibold text-gray-400 text-center'>{obj.order}</h6>
                                        <button
                                            className={`text-white rounded-md px-2 py-1 h-fit ${obj.status ? "bg-green-500" : "bg-red-500"
                                                }`}
                                        >
                                            {obj.status ? "Active" : "Inactive"}
                                        </button>
                                        <RiEditCircleFill
                                            onClick={() => navigate(`/sliders/addslider/${obj._id}`)}
                                            className="text-blue-600 text-5xl px-2 items-center cursor-pointer"
                                        />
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
