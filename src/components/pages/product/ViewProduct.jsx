import React from 'react'

import { FaEye, FaEdit } from "react-icons/fa";
import { Link, useParams } from 'react-router-dom';
import { useEffect } from 'react';
import axios from 'axios';
import { useState } from 'react';

export default function ViewProduct() {

    let [data, setData] = useState([])
    let [path, setPath] = useState('')
    let [selectedProduct, setSelectedProduct] = useState(null)
    let apiBaseUrl = import.meta.env.VITE_APIBASEPATH
    let getProduct = () => {
        axios.get(`${apiBaseUrl}product/view`)
            .then((res) => res.data)
            .then((finalRes) => {
                setData(finalRes.data)
                setPath(finalRes.path)
            })
    }


    let getProductDetails = (product) => {
        setSelectedProduct(product)
    }
   

    useEffect(() => {
        getProduct()

    }, [])





    return (
        <div>
            <div className='p-2  font-bold text-[16px] border-b border-gray-300'>
                <span className='text-gray-800 hover:text-blue-600'><Link to='/dashboard'>Home /</Link></span>
                <span className='text-gray-800 hover:text-blue-600'>Product  / </span>
                <span className='text-gray-600'> Product Items </span>
            </div>

            <div className='border rounded-md border-gray-300 m-1'>
                <h1 className='border-b border-gray-300 p-3 text-2xl font-bold'>Product Items</h1>

                <table className='w-full '>
                    <thead className='bg-gray-100 uppercase '>
                        <tr>
                            <th className="p-4">Delete</th>
                            <th className="p-4">S. No.</th>
                            <th className="p-4">Product Name</th>
                            <th className="p-4">Description</th>
                            <th className="p-4">Short Description</th>
                            <th className="p-4">Thumbnail</th>
                            <th className="p-4">Action</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">Price</th>
                            <th className="p-4">Stock</th>
                            <th className="p-4">Type</th>
                            <th className="p-4">Order</th>
                        </tr>
                    </thead>


                    <tbody>

                        {data.map((obj, index) => {

                            return (
                                <tr
                                    key={obj._id}
                                    className='border-t border-gray-300 hover:bg-gray-50'
                                >

                                    {/* Delete */}
                                    <td className='p-8 text-center'>
                                        <input
                                            type="checkbox"
                                            className='scale-150 cursor-pointer'
                                            value={obj._id}
                                        />
                                    </td>

                                    {/* S. No. */}
                                    <td className="p-4 text-center text-gray-500">
                                        {index + 1}
                                    </td>

                                    {/* Product Name */}
                                    <td className="p-4 text-center text-gray-500">
                                        {obj.name}
                                    </td>

                                    {/* Description */}
                                    <td>
                                        <div
                                            dangerouslySetInnerHTML={{ __html: obj.description }}
                                        />
                                    </td>

                                    {/* Short Description */}
                                    <td className="p-4 text-center text-gray-500">
                                        {obj.shortDescription}
                                    </td>

                                    {/* Thumbnail */}
                                    <td className="p-4 text-center">
                                        <img
                                            className='rounded-md w-[100px] h-[100px] object-cover mx-auto'
                                            src={`${path}${obj.image}`}
                                            alt={obj.name}
                                        />
                                    </td>

                                    {/* Action */}
                                    <td>
                                        <div className="flex justify-center gap-4 items-center">

                                            {/* View */}
                                            <FaEye
                                                className="text-blue-500 cursor-pointer text-lg"
                                                onClick={() => getProductDetails(obj)}
                                            />

                                            <span>|</span>

                                            {/* Edit */}
                                            <Link to={`/product/edit/${obj._id}`}>
                                                <FaEdit
                                                    className="text-yellow-500 cursor-pointer text-lg"
                                                />
                                            </Link>

                                        </div>
                                    </td>

                                    {/* Status */}
                                    <td className="p-4 text-center text-gray-500">
                                        {obj.status ? "Active" : "Inactive"}
                                    </td>

                                    {/* Price */}
                                    <td className="p-4 text-center text-gray-500">
                                        ₹{obj.salePrice}
                                    </td>

                                    {/* Stock */}
                                    <td className="p-4 text-center text-gray-500">
                                        {obj.stocks}
                                    </td>

                                    {/* Type */}
                                    <td className="p-4 text-center text-gray-500">
                                        {obj.productType}
                                    </td>

                                    {/* Order */}
                                    <td className="p-4 text-center text-gray-500">
                                        {obj.order}
                                    </td>

                                </tr>
                            )

                        })}

                    </tbody>

                    {selectedProduct && (
                        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

                            <div className="bg-white w-[700px] max-h-[90vh] rounded-lg shadow-lg overflow-y-auto">

                                {/* Header */}
                                <div className="flex justify-between items-center p-4 border-b">
                                    <h2 className="text-xl font-bold">
                                        Product Details
                                    </h2>

                                    <button
                                        onClick={() => setSelectedProduct(null)}
                                        className="text-gray-500 text-xl"
                                    >
                                        ✕
                                    </button>
                                </div>


                                <div className="p-5 space-y-3">

                                    <div>
                                        <b>Product Name:</b> {selectedProduct.name}
                                    </div>

                                    <div>
                                        <b>Status:</b>{" "}
                                        {selectedProduct.status ? "Active" : "Inactive"}
                                    </div>

                                    <div>
                                        <b>Parent Category:</b>{" "}
                                        {selectedProduct.parent?.name}
                                    </div>

                                    <div>
                                        <b>Sub Category:</b>{" "}
                                        {selectedProduct.subCategory?.name}
                                    </div>

                                    <div>
                                        <b>Sub Sub Category:</b>{" "}
                                        {selectedProduct.subSubCategory?.name}
                                    </div>

                                    <div>
                                        <b>Material:</b>{" "}
                                        {selectedProduct.material?.name}
                                    </div>

                                    <div>
                                        <b>Color:</b>{" "}
                                        {Array.isArray(selectedProduct.color)
                                            ? selectedProduct.color.map((c) => c.name).join(", ")
                                            : selectedProduct.color?.name}
                                    </div>

                                    <div>
                                        <b>Product Type:</b>{" "}
                                        {selectedProduct.productType}
                                    </div>

                                    <div>
                                        <b>Best Selling:</b>{" "}
                                        {selectedProduct.bestSelling ? "Yes" : "No"}
                                    </div>

                                    <div>
                                        <b>Actual Price:</b>{" "}
                                        ₹{selectedProduct.actualPrice}
                                    </div>

                                    <div>
                                        <b>Sale Price:</b>{" "}
                                        ₹{selectedProduct.salePrice}
                                    </div>

                                    <div>
                                        <b>Stock:</b>{" "}
                                        {selectedProduct.stocks}
                                    </div>

                                    <div>
                                        <b>Order:</b>{" "}
                                        {selectedProduct.order}
                                    </div>

                                    <div>
                                        <b>Description:</b>

                                        <div
                                            dangerouslySetInnerHTML={{
                                                __html: selectedProduct.description
                                            }}
                                            className="mt-1"
                                        />
                                    </div>

                                    {/* Product Image */}
                                    <div>
                                        <b>Product Image:</b>

                                        <div className="mt-2">
                                            <img
                                                src={`${path}${selectedProduct.image}`}
                                                className="w-32 h-32 object-cover rounded"
                                                alt={selectedProduct.name}
                                            />
                                        </div>
                                    </div>

                                    {/* Back Image */}
                                    <div>
                                        <b>Back Image:</b>

                                        <div className="mt-2">
                                            <img
                                                src={`${path}${selectedProduct.backImage}`}
                                                className="w-32 h-32 object-cover rounded"
                                                alt="Back"
                                            />
                                        </div>
                                    </div>

                                    {/* Gallery Images */}
                                    <div>
                                        <b>Gallery:</b>

                                        <div className="flex gap-3 flex-wrap mt-2">
                                            {selectedProduct.gallery?.map((image, index) => (
                                                <img
                                                    key={index}
                                                    src={`${path}${image}`}
                                                    alt={`Gallery ${index + 1}`}
                                                    className="w-24 h-24 object-cover rounded border"
                                                />
                                            ))}
                                        </div>
                                    </div>

                                </div>

                                {/* Close */}
                                <div className="border-t p-4 flex justify-end">
                                    <button
                                        onClick={() => setSelectedProduct(null)}
                                        className="bg-gray-600 text-white px-5 py-2 rounded"
                                    >
                                        Close
                                    </button>
                                </div>

                            </div>

                        </div>
                    )}

                </table>
            </div>

        </div>
    )
}
