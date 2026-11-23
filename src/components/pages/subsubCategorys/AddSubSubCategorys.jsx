import React, { useEffect, useState } from 'react'
import { FaCloudUploadAlt } from "react-icons/fa";
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import iziToast from 'izitoast';
export default function AddSubCategory() {


    let { id } = useParams()
    let [editData, setEditData] = useState(null)



    let apiBaseUrl = import.meta.env.VITE_APIBASEPATH
    let [parentCategory, setParentCategory] = useState([])
    let [subCategoryData, setSubCategoryData] = useState([])


    let [selectedParent, setSelectedParent] = useState("")
    let [selectedSubCategory, setSelectedSubCategory] = useState("")

    let navigate = useNavigate()
    let getParents = () => {
        axios.get(`${apiBaseUrl}subsubcategory/parent`)
            .then((res) => res.data)
            .then((finalRes) => {
                setParentCategory(finalRes.data)
            })
            .catch((err) => {
                console.log(err)
            })
    }

    let getSubCategory = (event) => {

        let parentId = event.target.value

        setSelectedParent(parentId)
        setSelectedSubCategory("")

        if (!parentId) {
            setSubCategoryData([])
            return
        }

        axios.get(`${apiBaseUrl}subsubcategory/sub-category/${parentId}`)
            .then((res) => res.data)
            .then((finalRes) => {

                console.log("SUB CATEGORY LIST =", finalRes.data)

                setSubCategoryData(finalRes.data)

            })
            .catch((err) => {
                console.log(err)
            })
    }


    let handleSubsubCategory = (e) => {
        e.preventDefault()

        let formData = new FormData(e.target)

        for (let [key, value] of formData.entries()) {
            console.log(key, value)
        }
        if (id) {

            axios.put(`${apiBaseUrl}subsubcategory/update/${id}`, formData)
                .then((res) => res.data)
                .then((finalRes) => {
                    if (finalRes.status) {
                        iziToast.show({
                            title: "Success",
                            message: finalRes.message,
                            position: "topRight",
                            color: 'green'
                        })
                        navigate('/subsubCategorys/viewsubsubcategory')

                    }

                    else {
                        iziToast.error({
                            title: 'Error',
                            message: finalRes.error.name,
                            position: 'topRight'
                        });
                    }




                })
                .catch((err) => {
                    console.log(err.response?.data)
                })

        } else {
            axios.post(`${apiBaseUrl}subsubcategory/create`, formData)
                .then((res) => res.data)
                .then((finalRes) => {
                    if (finalRes.status) {
                        iziToast.show({
                            title: "Success",
                            message: finalRes.message,
                            position: "topRight",
                            color: 'green'
                        })
                        navigate('/subsubCategorys/viewsubsubcategory')

                    }

                    else {
                        iziToast.error({
                            title: 'Error',
                            message: finalRes.error.name,
                            position: 'topRight'
                        });
                    }




                })
                .catch((err) => {
                    console.log(err.response?.data)
                })

        }


    }

    useEffect(() => {

        if (id) {

            axios.get(`${apiBaseUrl}subsubcategory/details/${id}`)
                .then((res) => res.data)
                .then((finalRes) => {

                    console.log("EDIT DATA =", finalRes.data)

                    setEditData(finalRes.data)

                    // Parent ID nikalo
                    let parentId =
                        finalRes.data?.parent?._id ||
                        finalRes.data?.parent ||
                        ""

                    // Sub Category ID nikalo
                    let subCategoryId =
                        finalRes.data?.subCategory?._id ||
                        finalRes.data?.subCategory ||
                        ""

                    console.log("PARENT ID =", parentId)
                    console.log("SUB CATEGORY ID =", subCategoryId)

                    setSelectedParent(parentId)
                    setSelectedSubCategory(subCategoryId)

                    // Parent ke according sub-category list lao
                    if (parentId) {

                        axios.get(
                            `${apiBaseUrl}subsubcategory/sub-category/${parentId}`
                        )
                            .then((res) => res.data)
                            .then((subRes) => {

                                console.log(
                                    "SUB CATEGORY LIST =",
                                    subRes.data
                                )

                                setSubCategoryData(subRes.data)

                            })
                            .catch((err) => {
                                console.log(
                                    "SUB CATEGORY ERROR =",
                                    err
                                )
                            })
                    }

                })
                .catch((err) => {
                    console.log(
                        "DETAIL ERROR =",
                        err
                    )
                })

        } else {

            setEditData(null)
            setSelectedParent("")
            setSelectedSubCategory("")
            setSubCategoryData([])

        }

    }, [id])



    useEffect(() => {
        getParents()
    }, [])
    return (
        <div>
            <div className=' p-6'>

                <div className='gap-3 font-semibold pb-2 text-[15px] border-b mt-3 border-gray-300 '>

                    <span className='hover:text-blue-600'>
                        <Link to='/dashboard'>Home /</Link></span>
                    <span className='hover:text-blue-600'> sub Category / </span>
                    <span className='text-gray-500'>add</span>
                </div>

                <div className='bg-white border border-gray-300 rounded-md mt-2'>
                    <div className='bg-gray-100 border-b border-gray-300 px-3 py-2'>
                        <h2 className='text-2xl font-semibold '>Add sub Category</h2>
                    </div>
                    <form onSubmit={handleSubsubCategory}>
                        <div className='p-6'>
                            <div className='grid grid-cols-[35%_65%] gap-3'>
                                <div>
                                    <label
                                        htmlFor="image"
                                        className='block mb-3 font-semibold'
                                    >
                                        Category Image
                                    </label>

                                    <label
                                        htmlFor="image"
                                        className="border-2 border-gray-300 border-dashed w-full max-w-80 h-60 flex flex-col justify-center items-center cursor-pointer hover:border-blue-500 overflow-hidden"
                                    >

                                        {
                                            editData?.image ? (

                                                <img
                                                    src={`${apiBaseUrl}../uploads/subsubcategory/${editData.image}`}
                                                    alt="Sub Sub Category"
                                                    className="w-full h-full object-cover"
                                                />

                                            ) : (

                                                <>
                                                    <FaCloudUploadAlt className="text-gray-300 text-7xl" />

                                                    <p className="text-3xl text-gray-300">
                                                        Drag and drop
                                                    </p>
                                                </>

                                            )
                                        }

                                        <input
                                            type="file"
                                            name="image"
                                            id="image"
                                            className="hidden"
                                        />

                                    </label>
                                </div>


                                <div className="w-full">


                                    <div className="mb-5">

                                        <label
                                            htmlFor="parentCatSelectBox"
                                            className="block mb-2 text-md font-medium text-gray-900"
                                        >
                                            Parent Category Name
                                        </label>

                                        <select
                                            onChange={getSubCategory}
                                            name="parent"
                                            id="parentCatSelectBox"
                                            value={selectedParent}
                                            className="border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2"
                                        >
                                            <option value="">
                                                Select parent Category
                                            </option>

                                            {
                                                parentCategory.map((parent) => {

                                                    return (
                                                        <option
                                                            key={parent._id}
                                                            value={parent._id}
                                                        >
                                                            {parent.name}
                                                        </option>
                                                    )

                                                })
                                            }

                                        </select>

                                    </div>



                                    <div className="mb-5">

                                        <label
                                            htmlFor="subCatSelectBox"
                                            className="block mb-2 text-md font-medium text-gray-900"
                                        >
                                            Sub Category Name
                                        </label>

                                        <select
                                            name="subCategory"
                                            id="subCatSelectBox"
                                            value={selectedSubCategory}
                                            onChange={(e) => setSelectedSubCategory(e.target.value)}
                                            className="border-2 border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-3"
                                        >
                                            <option value="">
                                                Select Sub Category
                                            </option>

                                            {
                                                subCategoryData.map((obj) => {

                                                    return (
                                                        <option
                                                            key={obj._id}
                                                            value={obj._id}
                                                        >
                                                            {obj.name}
                                                        </option>
                                                    )

                                                })
                                            }

                                        </select>

                                    </div>



                                    <div className="mb-5">

                                        <label
                                            htmlFor="categoryName"
                                            className="block mb-2 text-md font-medium text-gray-900"
                                        >
                                            Category Name
                                        </label>

                                        <input
                                            type="text"
                                            defaultValue={editData?.name}
                                            name="name"
                                            id="categoryName"
                                            className="text-[19px] border-2 shadow-sm border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full py-2.5 px-3"
                                            placeholder="Category Name"
                                        />

                                    </div>

                                    <div className="mb-5">

                                        <label
                                            htmlFor="code"
                                            className="block mb-2 text-md font-medium text-gray-900"
                                        >
                                            Code
                                        </label>

                                        <input
                                            type="text"
                                            defaultValue={editData?.code}
                                            name="code"
                                            id="code"
                                            className="text-[19px] border-2 shadow-sm border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full py-2.5 px-3"
                                            placeholder="Enter Code"
                                        />

                                    </div>



                                    <div className="mb-5">

                                        <label

                                            htmlFor="order"
                                            className="block mb-2 text-md font-medium text-gray-900"
                                        >
                                            Order
                                        </label>

                                        <input
                                            type="number"
                                            defaultValue={editData?.order}
                                            name="order"
                                            id="order"
                                            className="text-[19px] border-2 shadow-sm border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full py-2.5 px-3"
                                            placeholder="Enter Order"
                                        />
                                    </div>
                                </div>
                            </div>
                            <button
                                type="submit"
                                className='bg-purple-700 my-7 px-3 py-2 text-white rounded-md hover:bg-purple-800'
                            >
                                {id ? "Update Sub Sub Category" : "Add Sub Sub Category"}
                            </button>
                        </div>
                    </form>
                </div>

            </div>
        </div>
    )
}
