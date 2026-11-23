import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'

export default function ViewOrder() {

    const { id } = useParams()

    const [order, setOrder] = useState(null)
    const [loading, setLoading] = useState(true)

    const [orderStatus, setOrderStatus] = useState("pending")
    const [updating, setUpdating] = useState(false)

    const apiBaseUrl = import.meta.env.VITE_APIBASEPATH

    // Get Order Details

    useEffect(() => {

        const getOrderDetails = async () => {

            try {

                const res = await axios.get(
                    `${apiBaseUrl}order/get-admin-order/${id}`
                )

                if (res.data.status) {
                    setOrder(res.data.data)
                    setOrderStatus(res.data.data.orderStatus)
                }

            } catch (error) {

                console.log("Order Details Error:", error)

            } finally {

                setLoading(false)

            }

        }

        getOrderDetails()

    }, [id])


    // Update Order Status

    const handleUpdateStatus = async () => {

        try {

            setUpdating(true)

            const res = await axios.post(
                `${apiBaseUrl}order/update-order-status/${id}`,
                {
                    orderStatus: orderStatus
                }
            )

            if (res.data.status) {

                setOrder(res.data.data)

                alert("Order status updated successfully!")

            }

        } catch (error) {

            console.log("Update Status Error:", error)

            alert(
                error.response?.data?.message || "Status update failed!"
            )

        } finally {

            setUpdating(false)

        }

    }


    if (loading) {
        return <div className="p-5">Loading order details...</div>
    }

    if (!order) {
        return <div className="p-5">Order not found.</div>
    }


    return (

        <div className="p-5">

            <Link
                to="/order"
                className="text-blue-600"
            >
                ← Back to Orders
            </Link>

            <h1 className="text-3xl font-bold my-5">
                Order Details
            </h1>


            {/* Order Information */}

            <div className="border rounded-lg p-5 space-y-4">

                <h2 className="text-xl font-bold">
                    Order ID: {order.orderId}
                </h2>

                <p>
                    <b>Customer:</b>{" "}
                    {order.shippingAddress?.fullName || "Customer"}
                </p>

                <p>
                    <b>Total Amount:</b>{" "}
                    ₹{Number(order.totalAmount || 0).toLocaleString("en-IN")}
                </p>

                <p>
                    <b>Order Status:</b> {order.orderStatus}
                </p>

                <p>
                    <b>Payment Method:</b> {order.paymentMethod}
                </p>

                <p>
                    <b>Payment Status:</b> {order.paymentStatus}
                </p>

                <p>
                    <b>Order Date:</b>{" "}
                    {new Date(order.createdAt).toLocaleDateString("en-IN")}
                </p>

            </div>


            {/* Update Order Status */}

            <div className="border rounded-lg p-5 mt-6">

                <h2 className="text-2xl font-bold mb-4">
                    Update Order Status
                </h2>

                <div className="flex flex-wrap gap-4 items-center">

                    <select
                        value={orderStatus}
                        onChange={(e) => setOrderStatus(e.target.value)}
                        className="border border-gray-400 rounded-md p-3"
                    >

                        <option value="pending">
                            Pending
                        </option>

                        <option value="processing">
                            Processing
                        </option>

                        <option value="delivered">
                            Delivered
                        </option>

                    </select>

                    <button
                        onClick={handleUpdateStatus}
                        disabled={updating}
                        className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 disabled:opacity-50"
                    >

                        {updating ? "Updating..." : "Update Status"}

                    </button>

                </div>

            </div>


            {/* Products */}

            <h2 className="text-2xl font-bold mt-7 mb-4">
                Products
            </h2>

            {order.orderItems?.map((item, index) => (

                <div
                    key={index}
                    className="border rounded-lg p-4 mb-3"
                >

                    <p>
                        <b>Product:</b> {item.productName || item.name}
                    </p>

                    <p>
                        <b>Quantity:</b> {item.quantity}
                    </p>

                    <p>
                        <b>Price:</b> ₹{item.price}
                    </p>

                </div>

            ))}

        </div>

    )

}