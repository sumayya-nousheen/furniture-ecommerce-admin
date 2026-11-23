import { RiMenuLine, RiEditCircleFill } from "react-icons/ri";
import { FaUserPen } from "react-icons/fa6";
import axios from "axios";
import { useEffect, useState } from "react";
import iziToast from 'izitoast';
import { Link } from "react-router-dom";


export default function ViewCountry() {
    let [data, setData] = useState([])
    let [ids, setIds] = useState([])
    let apiBaseUrl = import.meta.env.VITE_APIBASEPATH
    let getcountry = () => {
        axios.get(`${apiBaseUrl}country/view`)
            .then((res) => res.data)
            .then((finalRes) => {
                setData(finalRes.data)
            })
    }
    useEffect(() => {
        getcountry()
    }, [])

    let getCheckValue = (e) => {
        let checValue = e.target.value
        if (e.target.checked) {
            setIds([...ids, checValue])
        } else {
            setIds(ids.filter((v) => v != checValue))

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

    let deletecountry = () => {
        if (ids.length >= 1) {
            axios.post(`${apiBaseUrl}country/delete`, { ids })
                .then((res) => res.data)
                .then((finalRes) => {
                    if (finalRes.status) {
                        iziToast.show({
                            title: "Success",
                            message: finalRes.message,
                            position: "topRight",
                            color: 'green'
                        })

                        getcountry()
                        setIds([])
                    }
                })
        } else {
            iziToast.error({
                title: 'Error',
                message: "Please select one checkbox for delete",
                position: 'topRight'
            });


        }
    }
    let changeStatus = () => {
        if (ids.length >= 1) {
            axios.post(`${apiBaseUrl}country/change-status`, { ids })
                .then((res) => res.data)
                .then((finalRes) => {
                    if (finalRes.status) {
                        iziToast.show({
                            title: "Success",
                            message: finalRes.message,
                            position: "topRight",
                            color: 'green'
                        })
                        getcountry()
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
        <div className="P-4">
            <div className="p-4 border-b border-gray-300 bg-gray-100 mb-3">
                <div className=" gap-5">
                    <span className="hover:text-blue-800">Home </span>
                    <span>/ </span>
                    <span className="hover:text-blue-800">Location</span>
                    <span >/ </span>
                    <span className="text-gray-400">View </span>
                </div>

            </div>
            <div className="border rounded-md border-gray-300 overflow-hidden">
                <div className="flex justify-between items-center px-5 py-4 bg-gray-100 border-b border-gray-300">
                    <h1 className="text-3xl font-semibold"> View Country</h1>
                    <div className="flex items-center gap-3">
                        <button className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-md"><RiMenuLine className="text-2xl" /></button>
                        <button onClick={changeStatus} className="bg-green-700 text-white hover:bg-green-800 px-5 py-2 rounded-md font-semibold">Change Status</button>
                        <button onClick={deletecountry} className="bg-red-700 hover:bg-red-800 text-white px-5 py-2 rounded-md font-semibold">Delete</button>
                    </div>
                </div>


                <div className="flex justify-between items-center p-4 bg-gray-100">

                    <div className="flex items-center gap-3">
                        <input checked={ids.length == data.length} onChange={allCheck} type="checkbox" className="w-4 h-5" />
                        <h1 className="font-semibold">COUNTRY NAME</h1>
                    </div>

                    <div className="grid grid-cols-3 gap-16 text-center">
                        <h1 className="font-semibold">Order</h1>
                        <h1 className="font-semibold">Status</h1>
                        <h1 className="font-semibold">Action</h1>
                    </div>

                </div>
                {
                    data.map((country, index) => (
                        <div
                            key={country._id}
                            className="flex justify-between items-center p-4 hover:bg-gray-50 border-t"
                        >
                            <div className="flex items-center gap-3">
                                <input checked={ids.includes(country._id)} onChange={getCheckValue} value={country._id} type="checkbox" className="w-4 h-4" />

                                <h1 className="font-semibold">
                                    {country.name}
                                </h1>
                            </div>
                            <div className="grid grid-cols-3 gap-16 text-center">
                                <h1>
                                    {country.order}
                                </h1>
                                <button
                                    className={`text-white px-2 py-1 rounded-md ${country.status
                                        ? "bg-green-500"
                                        : "bg-red-500"
                                        }`}
                                >
                                    {country.status ? "Active" : "Deactive"}
                                </button>

                                <Link to={`/country/edit/${country._id}`}>
                                    <FaUserPen className="text-blue-500 text-[30px]" />
                                </Link>

                            </div>

                        </div>
                    ))
                }



            </div>

        </div>
    )

}