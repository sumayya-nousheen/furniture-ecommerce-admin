
import React, { useEffect, useState } from 'react';
import { FaCloudUploadAlt } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { useParams, useNavigate } from "react-router";
import axios from 'axios';
import iziToast from 'izitoast';

export default function AddTestimonial() {
    const { id } = useParams();
    const navigate = useNavigate();

    const apiBaseUrl = import.meta.env.VITE_APIBASEPATH;

    const [name, setName] = useState("");
    const [designation, setDesignation] = useState("");
    const [previewImage, setPreviewImage] = useState("");
    const [selectedFile, setSelectedFile] = useState(null);
    const [message, setMessage] = useState("");
    const [order, setOrder] = useState("");
    const [rating, setRating] = useState("");
    const [oldImage, setOldImage] = useState("");
    const [imagePath, setImagePath] = useState(
        "http://localhost:8000/uploads/testimonial/"
    );
    const [loading, setLoading] = useState(false);

    // EDIT MODE: purana testimonial data fetch karo
    useEffect(() => {
        if (!id) return;

        axios
            .get(`${apiBaseUrl}testimonial/single/${id}`)
            .then((res) => {
                const finalRes = res.data;

                if (!finalRes.status || !finalRes.data) {
                    iziToast.error({
                        title: "Error",
                        message: finalRes.message || "testimonial data not found.",
                        position: "topRight"
                    });
                    return;
                }

                const obj = finalRes.data;

                setName(obj.name || "");
                setDesignation(obj.designation || "");
                setMessage(obj.message || "");
                setOrder(obj.order ?? "");
                setRating(obj.rating ?? "");
                setOldImage(obj.image || "");

                if (finalRes.path) {
                    setImagePath(finalRes.path);
                }
            })
            .catch((err) => {
                console.log(
                    "GET TESTIMONIAL ERROR:",
                    err.response?.data || err
                );

                iziToast.error({
                    title: "Error",
                    message: "Failed to fetch old testimonial data",
                    position: "topRight"
                });
            });
    }, [id, apiBaseUrl]);


    const handleTestimonial = async (e) => {
        e.preventDefault();

        if (loading) return;

        const form = e.currentTarget;
        const selectedImage = form.elements.image.files[0];


        if (!id && !selectedImage) {
            iziToast.warning({
                title: "Warning",
                message: "Please select an image",
                position: "topRight"
            });
            return;
        }

        const formData = new FormData();

        formData.append("name", name);
        formData.append("designation", designation);
        formData.append("message", message);
        formData.append("order", order);
        formData.append("rating", rating);


        if (selectedImage) {
            formData.append("image", selectedImage);
        }

        setLoading(true);

        try {
            const url = id
                ? `${apiBaseUrl}testimonial/update/${id}`
                : `${apiBaseUrl}testimonial/create`;

            const res = id
                ? await axios.put(url, formData)
                : await axios.post(url, formData);

            const finalRes = res.data;

            if (finalRes.status) {
                iziToast.success({
                    title: "Success",
                    message: finalRes.message,
                    position: "topRight"
                });

                navigate('/testimonials/viewtestimonial');
            } else {
                iziToast.error({
                    title: "Error",
                    message: finalRes.message || "Operation failed",
                    position: "topRight"
                });
            }
        } catch (err) {
            console.log(
                "TESTIMONIAL SAVE ERROR:",
                err.response?.data || err
            );

            iziToast.error({
                title: "Error",
                message:
                    err.response?.data?.message ||
                    "Testimonial was not saved.",
                position: "topRight"
            });
        } finally {
            setLoading(false);
        }
    };

    const handleImagePreview = (e) => {
        const file = e.target.files[0];

        if (file) {
            setSelectedFile(file);
            setPreviewImage(URL.createObjectURL(file));
        }
    };

    return (
        <div className="p-3">
            <div className="p-4 border-b border-gray-300 mb-4">
                <Link to="/dashboard">Home</Link>
                <span> / Testimonial / {id ? "Edit" : "Add"}</span>
            </div>

            <div className="border rounded-md border-gray-300 overflow-hidden">
                <div className="px-5 py-4 bg-gray-100 border-b border-gray-300">
                    <h1 className="text-2xl font-semibold">
                        {id ? "Edit Testimonial" : "Add Testimonial"}
                    </h1>
                </div>

                <form
                    onSubmit={handleTestimonial}
                    encType="multipart/form-data"
                >
                    <div className="grid grid-cols-1 md:grid-cols-[40%_60%] gap-4 p-4">


                        <div>
                            <label className="block mb-2">Choose Image</label>

                            <label className="border-2 border-gray-300 border-dashed w-full max-w-80 h-60 flex flex-col justify-center items-center cursor-pointer hover:border-blue-500 rounded-md overflow-hidden p-3">

                                {previewImage || (id && oldImage) ? (
                                    <img
                                        src={previewImage || `${imagePath}${oldImage}`}
                                        alt="Testimonial Preview"
                                        className="w-full h-full object-contain"
                                    />
                                ) : (
                                    <FaCloudUploadAlt className="text-gray-300 text-7xl mb-4" />
                                )}

                                <p className="text-sm text-gray-500 mt-2 text-center">
                                    {previewImage
                                        ? "Image Preview"
                                        : id && oldImage
                                            ? "Click to change image"
                                            : "Choose Image"}
                                </p>


                                <input
                                    type="file"
                                    name="image"
                                    accept="image/*"
                                    required={!id}
                                    className="mt-3 w-full text-sm"
                                    onChange={handleImagePreview}
                                />
                            </label>
                        </div>


                        <div>
                            <label className="block mb-1">Name</label>
                            <input
                                type="text"
                                name="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter Name"
                                required
                                className="border p-2 w-full rounded"
                            />

                            <label className="block mt-4 mb-1">
                                Designation
                            </label>
                            <input
                                type="text"
                                name="designation"
                                value={designation}
                                onChange={(e) => setDesignation(e.target.value)}
                                placeholder="Enter Designation"
                                required
                                className="border p-2 w-full rounded"
                            />

                            <label className="block mt-4 mb-1">Rating</label>
                            <input
                                type="number"
                                name="rating"
                                min="1"
                                max="5"
                                value={rating}
                                onChange={(e) => setRating(e.target.value)}
                                placeholder="Enter Rating"
                                required
                                className="border p-2 w-full rounded"
                            />

                            <label className="block mt-4 mb-1">Order</label>
                            <input
                                type="number"
                                name="order"
                                value={order}
                                onChange={(e) => setOrder(e.target.value)}
                                placeholder="Enter Order"
                                required
                                className="border p-2 w-full rounded"
                            />

                            <label className="block mt-4 mb-1">Message</label>
                            <textarea
                                name="message"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Enter Message"
                                required
                                rows="4"
                                className="border p-2 w-full rounded"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-purple-700 hover:bg-purple-600 disabled:opacity-50 text-white px-4 py-2 rounded-md m-4"
                    >
                        {loading
                            ? "Please wait..."
                            : id
                                ? "Update Testimonial"
                                : "Add Testimonial"}
                    </button>
                </form>
            </div>
        </div>
    );
}
