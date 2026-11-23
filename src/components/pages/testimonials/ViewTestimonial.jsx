
import React, { useEffect, useState } from "react";
import { RiEditCircleFill } from "react-icons/ri";
import { SiHaystack } from "react-icons/si";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router";
import axios from "axios";
import iziToast from "izitoast";

export default function ViewTestimonial() {
    const navigate = useNavigate();

    const [ids, setIds] = useState([]);
    const [data, setData] = useState([]);
    const [path, setPath] = useState("");

    const apiBaseUrl = import.meta.env.VITE_APIBASEPATH;

    // Get testimonial data
    const getTestimonial = () => {
        axios
            .get(`${apiBaseUrl}testimonial/view`)
            .then((res) => {
                if (res.data.status) {
                    setData(res.data.data || []);
                    setPath(res.data.path || "");
                    setIds([]);
                }
            })
            .catch((error) => {
                console.log("Testimonial API Error:", error);
            });
    };

    useEffect(() => {
        getTestimonial();
    }, []);

    // Select or unselect one testimonial
    const getCheckValue = (e) => {
        const id = e.target.value;

        if (e.target.checked) {
            setIds((prev) => [...prev, id]);
        } else {
            setIds((prev) => prev.filter((item) => item !== id));
        }
    };

    // Select all testimonials
    const allCheck = (e) => {
        if (e.target.checked) {
            setIds(data.map((obj) => obj._id));
        } else {
            setIds([]);
        }
    };

    // Delete selected testimonials
    const deleteTestimonial = () => {
        if (ids.length === 0) {
            iziToast.error({
                title: "Error",
                message: "Please select at least one testimonial",
                position: "topRight",
            });
            return;
        }

        axios
            .post(`${apiBaseUrl}testimonial/delete`, { ids })
            .then((res) => {
                if (res.data.status) {
                    iziToast.success({
                        title: "Success",
                        message: res.data.message,
                        position: "topRight",
                    });

                    getTestimonial();
                } else {
                    iziToast.error({
                        title: "Error",
                        message: res.data.message || "Delete failed",
                        position: "topRight",
                    });
                }
            })
            .catch((error) => {
                console.log("Delete Error:", error);

                iziToast.error({
                    title: "Error",
                    message: "Unable to delete testimonials",
                    position: "topRight",
                });
            });
    };

    // Change selected testimonials status
    const changeStatus = () => {
        if (ids.length === 0) {
            iziToast.error({
                title: "Error",
                message: "Please select at least one testimonial",
                position: "topRight",
            });
            return;
        }

        axios
            .post(`${apiBaseUrl}testimonial/change-status`, { ids })
            .then((res) => {
                if (res.data.status) {
                    iziToast.success({
                        title: "Success",
                        message: res.data.message,
                        position: "topRight",
                    });

                    getTestimonial();
                } else {
                    iziToast.error({
                        title: "Error",
                        message: res.data.message || "Status change failed",
                        position: "topRight",
                    });
                }
            })
            .catch((error) => {
                console.log("Status Error:", error);

                iziToast.error({
                    title: "Error",
                    message: "Unable to change status",
                    position: "topRight",
                });
            });
    };

    return (
        <div className="w-full min-h-[610px]">
            <div className="max-w-[1220px] mx-auto py-5 px-3">

                {/* Page heading and buttons */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-100 py-3 px-4 rounded-t-md border border-slate-400">
                    <h3 className="text-[26px] font-semibold">
                        View Testimonial
                    </h3>

                    <div className="flex flex-wrap items-center gap-2">

                        <button
                            type="button"
                            title="Filter"
                            className="w-10 h-10 flex items-center justify-center text-white bg-blue-700 rounded-lg border border-blue-700 hover:bg-blue-800"
                        >
                            <SiHaystack className="text-[18px]" />
                        </button>

                        <button
                            type="button"
                            onClick={changeStatus}
                            className="text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5"
                        >
                            Change Status
                        </button>

                        <button
                            type="button"
                            onClick={deleteTestimonial}
                            className="text-white bg-red-700 hover:bg-red-800 focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5"
                        >
                            Delete
                        </button>
                    </div>
                </div>

                {/* Table */}
                <div className="border border-t-0 rounded-b-md border-slate-400">
                    <div className="relative overflow-x-auto shadow-md sm:rounded-b-lg">

                        <table className="w-full text-sm text-left text-gray-500">
                            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                                <tr>
                                    <th scope="col" className="p-4">
                                        <input
                                            type="checkbox"
                                            checked={
                                                data.length > 0 &&
                                                ids.length === data.length
                                            }
                                            onChange={allCheck}
                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500"
                                        />
                                    </th>

                                    <th scope="col" className="px-6 py-3">
                                        Name
                                    </th>

                                    <th scope="col" className="px-3 py-3 w-[10%]">
                                        Image
                                    </th>

                                    <th scope="col" className="px-3 py-3 w-[15%]">
                                        Designation
                                    </th>

                                    <th scope="col" className="px-3 py-3 w-[8%]">
                                        Rating
                                    </th>

                                    <th scope="col" className="px-3 py-3 w-[8%]">
                                        Order
                                    </th>

                                    <th scope="col" className="px-3 py-3 w-[11%]">
                                        Status
                                    </th>

                                    <th scope="col" className="px-3 py-3 w-[6%]">
                                        Action
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {data.map((obj) => (
                                    <tr
                                        key={obj._id}
                                        className="bg-white border-b border-gray-200 hover:bg-gray-50"
                                    >
                                        <td className="w-4 p-4">
                                            <input
                                                type="checkbox"
                                                value={obj._id}
                                                checked={ids.includes(obj._id)}
                                                onChange={getCheckValue}
                                                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500"
                                            />
                                        </td>

                                        <th
                                            scope="row"
                                            className="px-6 py-4 font-semibold text-gray-900 whitespace-nowrap"
                                        >
                                            {obj.name}
                                        </th>

                                        <td className="px-3 py-4">
                                            <img
                                                className="w-10 h-10 rounded-full object-cover"
                                                src={
                                                    obj.image
                                                        ? `${path}${obj.image}`
                                                        : ""
                                                }
                                                alt={obj.name || "Testimonial"}
                                            />
                                        </td>

                                        <td className="px-3 py-4">
                                            {obj.designation}
                                        </td>

                                        <td className="px-3 py-4">
                                            {obj.rating}
                                        </td>

                                        <td className="px-3 py-4">
                                            {obj.order}
                                        </td>

                                        <td className="px-3 py-4">
                                            <span
                                                className={`inline-block text-white font-medium rounded-lg text-xs px-3 py-1.5 ${obj.status
                                                    ? "bg-gradient-to-r from-green-400 via-green-500 to-green-600"
                                                    : "bg-gradient-to-r from-red-400 via-red-500 to-red-600"
                                                    }`}
                                            >
                                                {obj.status ? "Active" : "Deactive"}
                                            </span>
                                        </td>

                                        <td className="px-3 py-4">
                                            <button
                                                type="button"
                                                title="Edit testimonial"
                                                onClick={() =>
                                                    navigate(
                                                        `/testimonials/addtestimonial/${obj._id}`
                                                    )
                                                }
                                                className="w-10 h-10 flex items-center justify-center text-white bg-blue-700 rounded-lg border border-blue-700 hover:bg-blue-800"
                                            >
                                                <Link to={`/testimonials/addtestimonial/${obj._id}`}>
                                                    <RiEditCircleFill />
                                                </Link>
                                            </button>
                                        </td>
                                    </tr>
                                ))}

                                {data.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan="8"
                                            className="px-6 py-8 text-center text-gray-500"
                                        >
                                            No testimonial data found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>

                    </div>
                </div>
            </div>
        </div>
    );
}
