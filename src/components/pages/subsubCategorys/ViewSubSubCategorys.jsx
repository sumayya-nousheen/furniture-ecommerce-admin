import React from "react";
import { FaFilter } from "react-icons/fa";
import { RiEditCircleFill } from "react-icons/ri";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios, { all } from "axios";
import iziToast from "izitoast";

export default function ViewSubSubCategory() {
    let [ids, setIds] = useState([])
    let [data, setData] = useState([])
    let [path, setPath] = useState('')
    let apiBaseUrl = import.meta.env.VITE_APIBASEPATH
    let getsubSubCategory = () => {
        axios.get(`${apiBaseUrl}subsubcategory/view`)
            .then((res) => res.data)
            .then((finalRes) => {
                setData(finalRes.data)
                setPath(finalRes.path)
            })
    }
    useEffect(() => {
        getsubSubCategory()

    }, [])

    let getcheckValue = (e) => {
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
            axios.post(`${apiBaseUrl}subsubcategory/delete`, {
                ids: ids
            })
                .then((res) => res.data)
                .then((finalRes) => {
                    if (finalRes.status) {
                        iziToast.show({
                            title: "Success",
                            message: finalRes.message,
                            position: "topRight",
                            color: 'green'
                        })
                        getsubSubCategory()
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
            axios.post(`${apiBaseUrl}subsubcategory/change-status`, { ids: ids })
                .then((res) => res.data)
                .then((finalRes) => {
                    if (finalRes.status) {
                        iziToast.show({
                            title: "Success",
                            message: finalRes.message,
                            position: "topRight",
                            color: 'green'
                        })

                        setIds([])
                        getsubSubCategory()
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

        <div className="w-full min-h-[610px]">
            <div className='gap-3 font-semibold pb-2 text-[15px] border-b mt-3 border-gray-300 '>

                <span className='hover:text-blue-600'>
                    <Link to='/dashboard'>Home /</Link></span>
                <span className='hover:text-blue-600'> Sub Sub Category / </span>
                <span className='text-gray-500'>View</span>
            </div>
            <div className="max-w-[1220px] mx-auto py-5">


                <div className="flex items-center justify-between bg-slate-100 py-3 px-4 rounded-t-md border border-slate-400">

                    <h3 className="text-[26px] font-semibold">
                        View Sub Category
                    </h3>


                    <div className="flex items-center justify-between">


                        <div className="cursor-pointer text-white mx-3 w-[40px] h-[40px] flex items-center justify-center bg-blue-700 rounded-lg border border-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300">
                            <FaFilter className="text-[18px]" />
                        </div>


                        <button
                            onClick={changeStatus}
                            type="button"
                            className="focus:outline-none text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2"
                        >
                            Change Status
                        </button>


                        <button
                            type="button"
                            onClick={deleteCategory}
                            className="focus:outline-none text-white bg-red-700 hover:bg-red-800 focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2"
                        >
                            Delete
                        </button>

                    </div>
                </div>


                <div className="border border-t-0 rounded-b-md border-slate-400">

                    <div className="relative overflow-x-auto">

                        <div className="relative overflow-x-auto shadow-md sm:rounded-lg">

                            <table className="w-full text-sm text-left text-gray-500">


                                <thead className="text-xs text-gray-700 uppercase bg-gray-50">

                                    <tr>


                                        <th scope="col" className="p-4">
                                            <div className="flex items-center">

                                                <input
                                                    onChange={allCheck}
                                                    checked={ids.length == data.length}
                                                    id="checkbox-all-search"
                                                    type="checkbox"
                                                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 focus:ring-2"
                                                />

                                                <label
                                                    htmlFor="checkbox-all-search"
                                                    className="sr-only"
                                                >
                                                    checkbox
                                                </label>

                                            </div>
                                        </th>

                                        <th scope="col" className="px-0 py-3">
                                            Name
                                        </th>

                                        <th scope="col" className="px-0 py-3">
                                            parent
                                        </th>

                                        <th scope="col" className="px-0 py-3 text-[15px]">
                                            sub Category
                                        </th>

                                        <th scope="col" className="w-[12%]">
                                            Image
                                        </th>

                                        <th scope="col" className="w-[6%] text-[15px]">
                                            Order
                                        </th>

                                        <th scope="col" className="w-[10%] text-[15px]">
                                            Status
                                        </th>

                                        <th scope="col" className="w-[6%] text-[15px]">
                                            Action
                                        </th>

                                    </tr>

                                </thead>
                                {
                                    data.map((obj, index) => {
                                        return (
                                            <tbody key={obj._id}>

                                                <tr className="bg-white border-gray-200 hover:bg-gray-50">


                                                    <td className="w-4 p-4">

                                                        <div className="flex items-center">

                                                            <input
                                                                id="checkbox-table-search-1"
                                                                type="checkbox"
                                                                value={obj._id}
                                                                onChange={getcheckValue}
                                                                checked={ids.includes(obj._id)}
                                                                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 focus:ring-2"
                                                            />

                                                            <label
                                                                htmlFor="checkbox-table-search-1"
                                                                className="sr-only"
                                                            >
                                                                checkbox
                                                            </label>

                                                        </div>

                                                    </td>


                                                    <td className="px-6 py-4 text-gray-900">
                                                        {obj.name}
                                                    </td>


                                                    <td className="py-4">
                                                        {obj?.parent?.name}
                                                    </td>


                                                    <td className="py-4">
                                                        {obj?.subCategory?.name}
                                                    </td>


                                                    <td className="py-4">
                                                        <img src={path + obj.image} width={50} alt="" />
                                                    </td>


                                                    <td className="py-4">
                                                        {obj.order}
                                                    </td>


                                                    <td className="py-4">

                                                        <h6 className={obj.status ? "text-green-600 font-bold" : "text-red-600 font-bold"}>
                                                            {obj.status ? "Active" : "Deactive"}
                                                        </h6>

                                                    </td>



                                                    <td className="py-4">
                                                        <Link to={`/subsubcategorys/edit/${obj._id}`}>
                                                            <div className="rounded-full text-white w-[40px] h-[40px] flex items-center justify-center bg-blue-700 border border-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300">
                                                                <RiEditCircleFill className="text-[15px]" />
                                                            </div>
                                                        </Link>
                                                    </td>


                                                </tr>

                                            </tbody>

                                        )

                                    })
                                }




                            </table>

                        </div>

                    </div>

                </div>

            </div>
        </div>
    );
}
