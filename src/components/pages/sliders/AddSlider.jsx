
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaCloudUploadAlt } from "react-icons/fa";
import { useNavigate, useParams } from "react-router";
import axios from "axios";
import iziToast from "izitoast";

export default function AddSlider() {
    let [oldImage, setOldImage] = useState("");
    let [previewImage, setPreviewImage] = useState("");
    let navigate = useNavigate();
    let apiBaseUrl = import.meta.env.VITE_APIBASEPATH

    let handleImageChange = (e) => {
        let file = e.target.files[0];

        if (file) {
            setPreviewImage(URL.createObjectURL(file));
        }
    };

    let handleslider = (e) => {
        e.preventDefault();

        let formData = new FormData(e.target);

        let request = id
            ? axios.put(`${apiBaseUrl}slider/update/${id}`, formData)
            : axios.post(`${apiBaseUrl}slider/create`, formData);

        request
            .then((res) => res.data)
            .then((finalRes) => {
                if (finalRes.status) {
                    iziToast.success({
                        title: "Success",
                        message: finalRes.message,
                        position: "topRight"
                    });

                    navigate('/sliders/viewslider');
                } else {
                    iziToast.error({
                        title: "Error",
                        message: finalRes.message || "Operation failed",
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

    let [editData, setEditData] = useState({
        title: "",
        order: ""
    });

    let { id } = useParams();

    useEffect(() => {
        // Add Slider: fields aur image khali rahenge
        if (!id) {
            setEditData({
                title: "",
                order: ""
            });
            setOldImage("");
            return;
        }

        // Edit Slider: purana data fetch hoga
        axios.get(`${apiBaseUrl}slider/details/${id}`)
            .then((res) => {
                console.log("OLD IMAGE:", res.data.data.image);
                console.log("IMAGE PATH:", res.data.path);

                if (res.data.status) {
                    setEditData({
                        title: res.data.data.title || "",
                        order: res.data.data.order ?? ""
                    });

                    setOldImage(res.data.data.image || "");
                }
            })
            .catch((error) => {
                console.log("Slider details error:", error);
            });
    }, [id]);

    return (
        <div>
            <div className='p-4 border-b border-gray-300'>
                <div className='flex gap-2'>
                    <p className='hover:text-blue-700 text-[18px]'>
                        <Link to='/dashboard'>Home </Link></p>
                    <p>  /  </p>
                    <p className='hover:text-blue-700 text-[18px]'> Silder   </p>
                    <p>  /  </p>
                    <p className='text-gray-500 text-[18px]'>  Add</p>
                </div>


            </div>
            <div className='border border-gray-300 rounded-md mt-4'>
                <form onSubmit={handleslider} encType="multipart/form-data">

                    <h1 className='text-3xl border-b border-gray-300 p-5'>Add Slider</h1>
                    <div className='grid grid-cols-[30%_auto] gap-4'>
                        <div>
                            <label className="block font-semibold text-lg mb-2">
                                Choose Image
                            </label>

                            <input
                                type="file"
                                name="image"
                                id="sliderImage"
                                accept="image/*"
                                className="hidden"
                                onChange={handleImageChange}
                            />

                            <label
                                htmlFor="sliderImage"
                                className="border-2 border-gray-300 border-dashed
        w-80 h-60 flex flex-col justify-center items-center
        cursor-pointer hover:border-blue-500 rounded-md overflow-hidden"
                            >
                                {previewImage || oldImage ? (
                                    <img
                                        src={
                                            previewImage ||
                                            `http://localhost:8000/uploads/slider/${encodeURIComponent(oldImage)}`
                                        }
                                        alt="Slider Preview"
                                        className="w-full h-full object-cover"
                                        onError={(e) => {
                                            console.log("Image load nahi hui:", e.target.src);
                                        }}
                                    />
                                ) : (
                                    <>
                                        <FaCloudUploadAlt className="text-gray-300 text-7xl mb-4" />

                                        <p className="text-2xl text-gray-400">
                                            Drag and drop
                                        </p>

                                        <p className="text-sm text-gray-400 mt-2">
                                            or click to select image
                                        </p>
                                    </>
                                )}
                            </label>
                        </div>
                        <div>
                            <label className="block font-semibold text-lg mt-4">
                                Title
                            </label>

                            <input
                                value={editData?.title || ""}
                                onChange={(e) => setEditData({
                                    ...editData,
                                    title: e.target.value
                                })}
                                type="text"
                                name="title"
                                placeholder="Title"
                                className='border block text-lg m-4 w-full border-gray-300 rounded-md mx-auto p-2'

                            />
                            <label className="block font-semibold text-lg mt-4">
                                Order
                            </label>

                            <input
                                value={editData?.order ?? ""}
                                onChange={(e) => setEditData({
                                    ...editData,
                                    order: e.target.value
                                })}
                                type="number"
                                name="order"
                                placeholder="Order"
                                className='border block text-lg m-4 w-full border-gray-300 rounded-md mx-auto p-2 pr-4'

                            />

                        </div>

                    </div>

                    <button
                        type="submit"
                        className="bg-purple-700 text-white px-4 py-2 ml-2 mb-2 mt-4 rounded-md hover:bg-purple-800"
                    >
                        {id ? "Update Slider" : "Add Slider"}
                    </button>
                </form>
            </div>

        </div>

    )
}
