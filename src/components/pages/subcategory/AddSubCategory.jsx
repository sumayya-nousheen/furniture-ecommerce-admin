import React, { useEffect, useState } from 'react'
import { MdKeyboardArrowDown } from "react-icons/md";
import { FaCloudUploadAlt } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import iziToast from 'izitoast';

export default function AddSubCategory() {
    let { id } = useParams()
    let [editData, setEditData] = useState(null)





    let [click, setClick] = useState(false)

    let [parentCategory, setParentCategory] = useState([])

    let [parentId, setParentId] = useState('')
    let [parentName, setParentName] = useState('')



    let [preview, setPreview] = useState("")

    let apiBaseUrl = import.meta.env.VITE_APIBASEPATH

    let navigate = useNavigate()


    // GET PARENT CATEGORY
    let getParent = () => {

        axios.get(`${apiBaseUrl}subcategory/parent`)
            .then((res) => res.data)
            .then((finalRes) => {

                setParentCategory(finalRes.data)

            })
    }


    // SELECT PARENT
    let selectParent = (parent) => {

        setParentId(parent._id)

        setParentName(parent.name)

        setClick(false)

    }


    // SUBMIT
    // SUBMIT
    let handlesubCategory = (e) => {

        e.preventDefault();

        let formData = new FormData();

        // Name
        formData.append("name", e.target.name.value);

        // Order
        formData.append("order", e.target.order.value);

        // Parent
        formData.append("parent", parentId);

        // Image
        let imageFile = e.target.image.files[0];

        if (imageFile) {
            formData.append("image", imageFile);
        }

        console.log("NAME:", e.target.name.value);
        console.log("ORDER:", e.target.order.value);
        console.log("PARENT:", parentId);
        console.log("IMAGE:", imageFile);


        // UPDATE
        if (id) {

            axios.put(
                `${apiBaseUrl}subcategory/update/${id}`,
                formData
            )
                .then((res) => res.data)
                .then((finalRes) => {

                    console.log("UPDATE RESPONSE:", finalRes);

                    if (finalRes.status) {

                        iziToast.show({
                            title: "Success",
                            message: finalRes.message,
                            position: "topRight",
                            color: "green"
                        });

                        navigate('/subcategory/viewsubcategory');

                    } else {

                        iziToast.error({
                            title: "Error",
                            message: finalRes.message || "Update failed",
                            position: "topRight"
                        });

                    }

                })
                .catch((err) => {

                    console.log("UPDATE ERROR:", err);
                    console.log("SERVER ERROR:", err.response?.data);

                });

        }


        // CREATE
        else {

            axios.post(
                `${apiBaseUrl}subcategory/create`,
                formData
            )
                .then((res) => res.data)
                .then((finalRes) => {

                    console.log("CREATE RESPONSE:", finalRes);

                    if (finalRes.status) {

                        iziToast.show({
                            title: "Success",
                            message: finalRes.message,
                            position: "topRight",
                            color: "green"
                        });

                        navigate('/subcategory/viewsubcategory');

                    } else {

                        iziToast.error({
                            title: "Error",
                            message: finalRes.message || "Create failed",
                            position: "topRight"
                        });

                    }

                })
                .catch((err) => {

                    console.log("CREATE ERROR:", err);
                    console.log("SERVER ERROR:", err.response?.data);

                });

        }

    };

    useEffect(() => {

        getParent()

    }, [])

    useEffect(() => {

        if (id) {

            axios.get(`${apiBaseUrl}subcategory/details/${id}`)
                .then((res) => res.data)
                .then((finalRes) => {

                    console.log("EDIT DATA:", finalRes.data);

                    setEditData(finalRes.data);

                    setParentId(
                        finalRes.data?.parent?._id ||
                        finalRes.data?.parent ||
                        ""
                    );

                    // Old image preview
                    if (finalRes.data?.image) {

                        setPreview(
                            `http://localhost:8000/uploads/subcategory/${finalRes.data.image}`
                        );

                    } else {

                        setPreview("");

                    }

                })
                .catch((err) => {

                    console.log("DETAIL ERROR:", err);

                });

        } else {

            setEditData(null);
            setParentId("");
            setParentName("");
            setPreview("");

        }

    }, [id]);

    useEffect(() => {

        if (parentCategory.length > 0 && parentId) {

            let selectedParent = parentCategory.find(
                (parent) => parent._id === parentId
            );

            if (selectedParent) {

                setParentName(selectedParent.name);

            }

        }

    }, [parentCategory, parentId]);


    return (

        <div>

            <div className='h-screen p-6'>

                {/* Breadcrumb */}

                <div className='gap-3 font-semibold p-3 text-[18px] border-b border-gray-300 mb-2'>

                    <span className='hover:text-blue-600'>

                        <Link to='/dashboard'>
                            Home /
                        </Link>

                    </span>

                    <span className='hover:text-blue-600'>
                        Category /
                    </span>

                    <span className='text-gray-500'>
                        add
                    </span>

                </div>


                {/* MAIN BOX */}

                <div className='bg-white border border-gray-300 rounded-md'>


                    {/* HEADER */}

                    <div className='bg-gray-100 border-b border-gray-300 px-6 py-4'>

                        <h2 className='text-3xl font-semibold'>
                            Add Sub Category
                        </h2>

                    </div>


                    {/* FORM */}

                    <form
                        onSubmit={handlesubCategory}
                        encType="multipart/form-data"
                        className='p-6'
                    >

                        <div className='p-6'>

                            <div className='grid grid-cols-[30%_65%] gap-5'>


                                {/* IMAGE */}

                                {/* IMAGE */}

                                <div>

                                    <label className='block mb-2'>
                                        Choose Image
                                    </label>

                                    <label className="border-2 border-gray-300 border-dashed w-80 h-60 flex flex-col justify-center items-center cursor-pointer hover:border-blue-500 overflow-hidden">

                                        {preview ? (

                                            <img
                                                src={preview}
                                                alt="Preview"
                                                className="w-full h-full object-contain"
                                            />

                                        ) : (

                                            <>
                                                <FaCloudUploadAlt className="text-gray-300 text-7xl mb-4" />

                                                <p className="text-3xl text-gray-300">
                                                    Drag and drop
                                                </p>

                                                <p className="text-gray-400">
                                                    or click to upload
                                                </p>
                                            </>

                                        )}

                                        <input
                                            name="image"
                                            type="file"
                                            accept="image/*"
                                            className="hidden"
                                            onChange={(e) => {

                                                let file = e.target.files[0];

                                                if (file) {
                                                    setPreview(URL.createObjectURL(file));
                                                }

                                            }}
                                        />

                                    </label>

                                </div>

                                {/* RIGHT SIDE */}

                                <div>


                                    {/* PARENT CATEGORY */}

                                    <div className='mb-6 relative'>

                                        <label className='block font-semibold mb-2'>
                                            Select  Parent Category
                                        </label>


                                        {/* Hidden input - actual parent ID */}

                                        <input
                                            type="hidden"
                                            defaultValue={editData?.parentId}
                                            name="parent"
                                            value={parentId}
                                        />


                                        {/* Selected Parent */}

                                        <div
                                            onClick={() => setClick(!click)}
                                            className='w-full border border-gray-300 rounded-md px-3 py-2 cursor-pointer flex items-center justify-between'
                                        >

                                            <span className={parentName ? 'text-black' : 'text-gray-400'}>

                                                {parentName || "Select Category"}

                                            </span>

                                            <MdKeyboardArrowDown
                                                className="text-2xl text-gray-500"
                                            />

                                        </div>


                                        {/* DROPDOWN */}

                                        {click && (

                                            <div className='absolute z-10 w-full bg-white border rounded-md border-gray-300 mt-1 shadow-md'>

                                                <h2 className='p-2 bg-gray-100 font-semibold'>
                                                    sub Category Name
                                                </h2>


                                                {

                                                    parentCategory.map((parent) => {

                                                        return (

                                                            <h2
                                                                key={parent._id}
                                                                onClick={() => selectParent(parent)}
                                                                className='p-2 hover:bg-blue-700 hover:text-white cursor-pointer'
                                                            >

                                                                {parent.name}

                                                            </h2>

                                                        )

                                                    })

                                                }

                                            </div>

                                        )}

                                    </div>


                                    {/* CATEGORY NAME */}

                                    <div className='mb-6'>

                                        <label className='block font-semibold mb-2'>
                                            Category Name
                                        </label>

                                        <input
                                            name='name'
                                            type="text"
                                            defaultValue={editData?.name}
                                            placeholder='Category Name'
                                            className='w-full border border-gray-300 rounded-md px-3 py-2 hover:border-black'
                                        />

                                    </div>


                                    {/* ORDER */}

                                    <div className='mb-6'>

                                        <label className='block font-semibold mb-2'>
                                            Order
                                        </label>

                                        <input
                                            name='order'
                                            defaultValue={editData?.order}
                                            type="text"
                                            placeholder='Order'
                                            className='w-full border border-gray-300 rounded-md px-3 py-2'
                                        />

                                    </div>


                                </div>

                            </div>


                            {/* BUTTON */}

                            <button
                                type='submit'
                                className='bg-purple-700 m-6 px-3 py-2 text-white rounded-md hover:bg-purple-800'
                            >
                                {
                                    id ? "Update Sub Category" : "Add Sub Category"
                                }

                            </button>


                        </div>

                    </form>

                </div>

            </div>

        </div>

    )

}