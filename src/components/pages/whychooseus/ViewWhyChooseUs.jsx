
import React, { useEffect, useState } from 'react';
import { SiHaystack } from "react-icons/si";
import { RiEditCircleFill } from "react-icons/ri";
import { Link } from "react-router-dom";
import axios from 'axios';
import iziToast from 'izitoast';

export default function ViewWhyChooseUs() {
    const [change, setChange] = useState(false);
    const [data, setData] = useState([]);
    const [path, setPath] = useState('');
    const [selectedIds, setSelectedIds] = useState([]);

    const apiBaseUrl = import.meta.env.VITE_APIBASEPATH;

    // GET DATA
    const getwhychooseus = async () => {
        try {
            const res = await axios.get(
                `${apiBaseUrl}whychooseus/view`
            );

            setData(res.data.data || []);
            setPath(res.data.path || '');
        } catch (err) {
            console.log("GET ERROR:", err);

            iziToast.error({
                message: "Failed to fetch data",
                position: "topRight"
            });
        }
    };

    useEffect(() => {
        getwhychooseus();
    }, []);

    // SELECT ALL
    const handleSelectAll = (e) => {
        if (e.target.checked) {
            setSelectedIds(data.map((obj) => obj._id));
        } else {
            setSelectedIds([]);
        }
    };

    // SELECT SINGLE ITEM
    const handleSelect = (id) => {
        setSelectedIds((prev) =>
            prev.includes(id)
                ? prev.filter((item) => item !== id)
                : [...prev, id]
        );
    };

    // DELETE SELECTED ITEMS
    const deleteSelected = async () => {
        if (selectedIds.length === 0) {
            iziToast.error({
                message: "Please select items to delete",
                position: "topRight"
            });
            return;
        }

        if (!window.confirm("Are you sure you want to delete selected items?")) {
            return;
        }

        try {
            const res = await axios.post(
                `${apiBaseUrl}whychooseus/delete`,
                { ids: selectedIds }
            );

            if (res.data.status) {
                iziToast.success({
                    message: "Deleted successfully",
                    position: "topRight"
                });

                setSelectedIds([]);
                await getwhychooseus();
            } else {
                iziToast.error({
                    message: res.data.message || "Delete failed",
                    position: "topRight"
                });
            }
        } catch (err) {
            console.log("DELETE ERROR:", err.response?.data || err.message);

            iziToast.error({
                message: err.response?.data?.message || "Delete failed",
                position: "topRight"
            });
        }
    };

    // CHANGE STATUS BUTTON
    const handleChangeStatus = () => {
        if (selectedIds.length === 0) {
            iziToast.error({
                message: "Please select items first",
                position: "topRight"
            });
            return;
        }

        iziToast.info({
            message: "Connect the backend status API to update status",
            position: "topRight"
        });

        setChange(!change);
    };

    return (
        <div className="p-4">

            {/* BREADCRUMB */}
            <div className="font-semibold p-3 text-[18px] border-b border-gray-300 mb-2">
                <span className="hover:text-blue-600">
                    <Link to="/dashboard">Home /</Link>
                </span>

                <span className="hover:text-blue-600">
                    Why Choose Us /
                </span>

                <span className="text-gray-500">View</span>
            </div>

            <div className="border border-gray-300 rounded-md">

                {/* HEADER */}
                <div className="flex flex-wrap justify-between items-center border-b border-gray-300">

                    <h2 className="p-2 font-semibold text-2xl">
                        View Why Choose Us
                    </h2>

                    <div className="flex flex-wrap items-center gap-2 p-2">
                        <SiHaystack className="text-5xl p-2 text-blue-600" />

                        <button
                            type="button"
                            onClick={handleChangeStatus}
                            className={`bg-green-700 py-1 border-2 px-2 rounded-md text-white ${change ? "border-green-300" : "border-transparent"
                                }`}
                        >
                            Change Status
                        </button>

                        <button
                            type="button"
                            onClick={deleteSelected}
                            className="bg-red-700 text-white border-2 py-1 px-2 rounded-md"
                        >
                            Delete ({selectedIds.length})
                        </button>
                    </div>
                </div>

                {/* TABLE HEADER */}
                <div className="grid grid-cols-2 text-center">

                    <div className="flex items-center gap-5">
                        <input
                            className="m-2 w-4 h-4"
                            type="checkbox"
                            checked={
                                data.length > 0 &&
                                selectedIds.length === data.length
                            }
                            onChange={handleSelectAll}
                        />

                        <h3 className="font-semibold text-[13px]">
                            TITLE
                        </h3>
                    </div>

                    <div className="grid grid-cols-5 gap-3 pt-4 pr-4">
                        <h6 className="text-[13px] font-semibold">IMAGE</h6>
                        <h6 className="text-[13px] font-semibold">DESCRIPTION</h6>
                        <h6 className="text-[13px] font-semibold">ORDER</h6>
                        <h6 className="text-[13px] font-semibold">STATUS</h6>
                        <h6 className="text-[13px] font-semibold">ACTION</h6>
                    </div>
                </div>

                {/* DATA */}
                {data.length > 0 ? (
                    data.map((obj) => (
                        <div
                            key={obj._id}
                            className="grid grid-cols-2 border-t border-gray-200"
                        >
                            <div className="flex items-center gap-2 min-w-0">
                                <input
                                    className="m-2 w-4 h-4 shrink-0"
                                    type="checkbox"
                                    checked={selectedIds.includes(obj._id)}
                                    onChange={() => handleSelect(obj._id)}
                                />

                                <h3 className="font-semibold text-[13px] break-words">
                                    {obj.title}
                                </h3>
                            </div>

                            <div className="grid grid-cols-5 gap-3 pt-4 items-start pr-4">

                                <div className="flex justify-center">
                                    {obj.image && (
                                        <img
                                            className="w-[40px] h-[40px] object-cover"
                                            src={`${path}${obj.image}`}
                                            alt={obj.title || "Why Choose Us"}
                                        />
                                    )}
                                </div>

                                <h6 className="text-[13px] text-gray-500 text-center break-words">
                                    {obj.description}
                                </h6>

                                <h6 className="text-[13px] text-gray-500 text-center">
                                    {obj.order}
                                </h6>

                                <span
                                    className={`rounded-md px-2 py-1 text-center text-sm h-fit ${obj.status
                                            ? "bg-green-500 text-white"
                                            : "bg-red-500 text-white"
                                        }`}
                                >
                                    {obj.status ? "Active" : "Inactive"}
                                </span>

                                <Link
                                    to={`/whychooseus/addwhychooseus/${obj._id}`}
                                    title="Edit"
                                >
                                    <RiEditCircleFill className="text-blue-600 text-4xl cursor-pointer" />
                                </Link>

                            </div>
                        </div>
                    ))
                ) : (
                    <div className="p-5 text-center text-gray-500 border-t">
                        No Why Choose Us data found.
                    </div>
                )}

            </div>
        </div>
    );
}
