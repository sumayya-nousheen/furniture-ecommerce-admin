
import React from "react";
import { FaFilter, FaEdit, FaSearch } from "react-icons/fa";
import { useState, useEffect } from "react";
import axios from "axios";
import iziToast from "izitoast";
import { Link } from "react-router-dom";

export default function ViewSubCategory() {

    let [ids, setIds] = useState([]);
    let [data, setData] = useState([]);
    let [path, setPath] = useState("");

    let apiBaseUrl = import.meta.env.VITE_APIBASEPATH;

    let getsubcategory = () => {
        axios.get(`${apiBaseUrl}subcategory/view`)
            .then((res) => res.data)
            .then((finalRes) => {
                setData(finalRes.data);
                setPath(finalRes.path);
            });
    };

    // Checkbox function
    let getCheckValue = (e) => {

        let checkValue = e.target.value;

        if (e.target.checked) {

            setIds([...ids, checkValue]);

        } else {

            setIds(ids.filter((v) => v !== checkValue));

        }
    };

    console.log(ids);

    let allCheck = (e) => {
        if (e.target.checked) {
            let allDataIds = data.map((obj) => obj._id)
            setIds(allDataIds)
        } else {
            setIds([])
        }
    }


    let deleteSubCategory = () => {
        if (ids.length >= 1) {
            axios.post(`${apiBaseUrl}subcategory/delete`, { ids: ids })
                .then((res) => res.data)
                .then((finalRes) => {
                    if (finalRes.status) {
                        iziToast.show({
                            title: "Success",
                            message: finalRes.message,
                            position: "topRight",
                            color: 'green'
                        })
                        getsubcategory()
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

    useEffect(() => {
        getsubcategory();
    }, []);

    let changeStatus = () => {
        if (ids.length >= 1) {
            axios.post(`${apiBaseUrl}subcategory/change-status`, { ids: ids })
                .then((res) => res.data)
                .then((finalRes) => {
                    if (finalRes.status) {
                        iziToast.show({
                            title: "Success",
                            message: finalRes.message,
                            position: "topRight",
                            color: 'green'
                        })
                        getsubcategory()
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
        <section className="w-full">

            {/* Breadcrumb */}
            <nav className="border-b-2" aria-label="Breadcrumb">

                <ol className="inline-flex items-center space-x-1 px-6 p-3 md:space-x-2">

                    <li className="inline-flex items-center">

                        <a
                            href="/home"
                            className="inline-flex items-center text-md font-medium text-gray-700 hover:text-blue-600"
                        >
                            Home
                        </a>

                    </li>

                    <li>

                        <div className="flex items-center">

                            <span>/</span>

                            <a
                                href="/category/sub-category/view"
                                className="ms-1 text-md font-medium text-gray-700 hover:text-blue-600 md:ms-2"
                            >
                                Sub Category
                            </a>

                        </div>

                    </li>

                    <li aria-current="page">

                        <div className="flex items-center">

                            <span>/</span>

                            <span className="ms-1 text-md font-medium text-gray-500 md:ms-2">
                                View
                            </span>

                        </div>

                    </li>

                </ol>

            </nav>


            {/* Search Section */}
            <div className="mx-auto mt-10 hidden max-w-[1220px] rounded-lg border border-gray-300 px-5 py-5">

                <form className="grid grid-cols-[40%_35%_5%] items-center gap-[1%]">

                    {/* Parent Category */}
                    <div>

                        <select

                            name="parentCatSelectBox"
                            className="block w-full rounded-lg border border-gray-300 p-3 text-sm text-gray-900 focus:border-gray-500 focus:ring-gray-500"
                        >

                            <option value="">
                                Select Parent Category
                            </option>

                            <option value="Mens">
                                Men's
                            </option>

                            <option value="Women">
                                Women
                            </option>

                            <option value="Sale">
                                Sale
                            </option>

                        </select>

                    </div>


                    {/* Search Input */}
                    <div>

                        <input
                            type="text"
                            id="simple-search"
                            placeholder="Search name..."
                            className="block w-full rounded-lg border border-gray-300 p-3 text-sm text-gray-900 focus:border-gray-500 focus:ring-gray-500"
                        />

                    </div>


                    {/* Search Button */}
                    <div>

                        <button
                            type="submit"
                            className="ms-2 rounded-lg border border-blue-700 bg-blue-700 p-2.5 text-sm font-medium text-white hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300"
                        >

                            <FaSearch />

                            <span className="sr-only">
                                Search
                            </span>

                        </button>

                    </div>

                </form>

            </div>


            {/* Main Content */}
            <div className="min-h-[610px] w-full">

                <div className="mx-auto max-w-[1220px] py-5">


                    {/* Header */}
                    <div className="flex items-center justify-between rounded-t-md border border-slate-400 bg-slate-100 px-4 py-3">

                        <h3 className="text-[26px] font-semibold">
                            View Sub Category
                        </h3>


                        <div className="flex items-center justify-between">


                            {/* Filter Button */}
                            <button
                                type="button"
                                className="mx-3 flex h-[40px] w-[40px] items-center justify-center rounded-lg border border-blue-700 bg-blue-700 text-white hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300"
                            >

                                <FaFilter className="text-[18px]" />

                            </button>


                            {/* Change Status */}
                            <button
                                onClick={changeStatus}
                                type="button"
                                className="me-2 mb-2 rounded-lg bg-green-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-green-800 focus:outline-none focus:ring-4 focus:ring-green-300"
                            >
                                Change Status
                            </button>


                            {/* Delete */}
                            <button
                                type="button"
                                onClick={deleteSubCategory}
                                className="me-2 mb-2 rounded-lg bg-red-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-red-800 focus:outline-none focus:ring-4 focus:ring-red-300"
                            >
                                Delete
                            </button>

                        </div>

                    </div>


                    {/* Table */}
                    <div className="rounded-b-md border border-t-0 border-slate-400">

                        <div className="relative overflow-x-auto">

                            <div className="relative overflow-x-auto shadow-md sm:rounded-lg">

                                <table className="w-full text-left text-sm text-gray-500">


                                    {/* Table Header */}
                                    <thead className="bg-gray-50 text-xs uppercase text-gray-700">

                                        <tr>


                                            {/* Checkbox */}
                                            <th
                                                scope="col"
                                                className="p-4"
                                            >

                                                <div className="flex items-center">

                                                    <input
                                                        id="checkbox-all-search"
                                                        type="checkbox"
                                                        onChange={allCheck}
                                                        checked={ids.length === data.length && data.length > 0}
                                                        className="h-4 w-4 rounded-sm border-gray-300 bg-gray-100 text-blue-600 focus:ring-2 focus:ring-blue-500"
                                                    />

                                                    <label
                                                        htmlFor="checkbox-all-search"
                                                        className="sr-only"
                                                    >
                                                        checkbox
                                                    </label>

                                                </div>

                                            </th>


                                            <th
                                                scope="col"
                                                className="px-6 py-3"
                                            >
                                                Select Parent Category
                                            </th>


                                            <th
                                                scope="col"
                                                className="px-6 py-3"
                                            >
                                                Sub Category Name
                                            </th>


                                            <th
                                                scope="col"
                                                className="w-[12%] px-6 py-3"
                                            >
                                                Image
                                            </th>


                                            <th
                                                scope="col"
                                                className="w-[10%] px-6 py-3"
                                            >
                                                Order
                                            </th>


                                            <th
                                                scope="col"
                                                className="w-[10%] px-6 py-3"
                                            >
                                                Status
                                            </th>


                                            <th
                                                scope="col"
                                                className="w-[6%] px-6 py-3"
                                            >
                                                Action
                                            </th>

                                        </tr>

                                    </thead>


                                    {/* Table Body */}
                                    <tbody>

                                        {
                                            data.map((obj, index) => {

                                                return (

                                                    <tr
                                                        key={obj._id}
                                                        className="border-b border-gray-200 bg-white hover:bg-gray-50"
                                                    >


                                                        {/* Checkbox */}
                                                        <td className="w-4 p-4">

                                                            <div className="flex items-center">

                                                                <input
                                                                    id={`checkbox-table-search-${obj._id}`}
                                                                    type="checkbox"
                                                                    value={obj._id}
                                                                    onChange={getCheckValue}
                                                                    checked={ids.includes(obj._id)}
                                                                    className="h-4 w-4 rounded-sm border-gray-300 bg-gray-100 text-blue-600 focus:ring-2 focus:ring-blue-500"
                                                                />

                                                                <label
                                                                    htmlFor={`checkbox-table-search-${obj._id}`}
                                                                    className="sr-only"
                                                                >
                                                                    checkbox
                                                                </label>

                                                            </div>

                                                        </td>


                                                        {/* Parent Category */}
                                                        <td className="px-6 py-4 text-gray-900">

                                                            {
                                                                obj.parent?.name
                                                            }

                                                        </td>


                                                        {/* Sub Category */}
                                                        <td className="px-6 py-4">

                                                            {
                                                                obj.name
                                                            }

                                                        </td>


                                                        {/* Image */}
                                                        <td className="px-6 py-4">

                                                            {obj.image ? (
                                                                <img
                                                                    src={`${path}${obj.image}`}
                                                                    alt={obj.name}
                                                                    width={50}
                                                                    height={50}
                                                                    className="h-[50px] w-[50px] object-cover rounded"
                                                                    onError={(e) => {
                                                                        console.log("IMAGE NOT FOUND:", e.currentTarget.src);
                                                                        e.currentTarget.style.display = "none";
                                                                    }}
                                                                />
                                                            ) : (
                                                                <span className="text-red-500 text-xs">
                                                                    No Image
                                                                </span>
                                                            )}
                                                        </td>


                                                        {/* Order */}
                                                        <td className="px-6 py-4">

                                                            {
                                                                obj.order
                                                            }

                                                        </td>


                                                        {/* Status */}
                                                        <td className="px-6 py-4">

                                                            <h6 className={obj.status ? "text-green-600 font-bold" : "text-red-600 font-bold"}>
                                                                {obj.status ? "Active" : "Deactive"}
                                                            </h6>
                                                        </td>


                                                        {/* Action */}
                                                        <td className="px-6 py-4">

                                                            <div className="flex h-[40px] w-[40px] items-center justify-center rounded-full bg-blue-700 text-white">
                                                                < Link to={`/subcategory/details/${obj._id}`}>
                                                                    <FaEdit className="text-[18px]" />
                                                                </Link>

                                                            </div>

                                                        </td>

                                                    </tr>

                                                );

                                            })
                                        }

                                    </tbody>

                                </table>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}