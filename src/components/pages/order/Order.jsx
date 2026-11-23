import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

export default function Order() {

  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedOrders, setSelectedOrders] = useState([])

  const apiBaseUrl = import.meta.env.VITE_APIBASEPATH

  const handleDeleteOrders = async () => {

    if (selectedOrders.length === 0) {
      alert("Please select at least one order")
      return
    }

    const confirmDelete = window.confirm(
      "Are you sure you want to delete selected orders?"
    )

    if (!confirmDelete) {
      return
    }

    try {

      for (const id of selectedOrders) {

        await axios.delete(
          `${apiBaseUrl}order/delete-order/${id}`
        )

      }

      setOrders(
        orders.filter(
          (order) => !selectedOrders.includes(order._id)
        )
      )

      setSelectedOrders([])

      alert("Order deleted successfully!")

    } catch (error) {

      console.log("Delete Order Error:", error)

      alert(
        error.response?.data?.message || "Order delete failed!"
      )

    }

  }

  useEffect(() => {

    const getOrders = async () => {

      try {

        const res = await axios.get(
          `${apiBaseUrl}order/get-all-order`
        )

        if (res.data.status) {
          setOrders(res.data.data || [])
        }

      } catch (error) {

        console.log("Orders fetch error:", error)

      } finally {

        setLoading(false)

      }

    }

    getOrders()

  }, [])

  return (
    <div className='p-4'>

      <div className='p-4'>

        <div className='gap-3 font-semibold p-3 text-[18px] border-b border-gray-300 mb-2'>

          <span className='hover:text-blue-600'>
            <Link to='/dashboard'>Home /</Link>
          </span>

          <span className='hover:text-blue-600'>
            Orders
          </span>

        </div>

      </div>

      <div className='max-w-[1320px] mx-auto border rounded-md border-gray-300'>

        <h1 className='p-4 text-3xl font-semibold border-b border-gray-300 bg-gray-200'>
          Order's List
        </h1>

        {/* Heading */}

        <div className='grid grid-cols-9 gap-5 p-7 bg-gray-100'>

          <div className='gap-2 col-span-4 grid grid-cols-4'>

            <button
              onClick={handleDeleteOrders}
              className='bg-blue-600 text-white rounded-md font-bold text-[18px] px-4 py-2 hover:bg-blue-700'
            >
              Delete
            </button>

            <h1 className='text-[18px] font-bold uppercase'>
              S. No.
            </h1>

            <h1 className='text-[18px] font-bold uppercase'>
              Order ID
            </h1>

            <h1 className='text-[18px] font-bold uppercase'>
              Name
            </h1>

          </div>

          <div className='col-span-5 grid grid-cols-5 gap-3'>

            <h1 className='text-[18px] font-bold uppercase'>
              Quantity
            </h1>

            <h1 className='text-[18px] font-bold uppercase'>
              Price
            </h1>

            <h1 className='text-[18px] font-bold uppercase'>
              Date
            </h1>

            <h1 className='text-[18px] font-bold uppercase'>
              Status
            </h1>

            <h1 className='text-[18px] font-bold uppercase'>
              View
            </h1>

          </div>

        </div>

        {/* Loading */}

        {loading && (
          <div className='p-7 text-center'>
            Loading orders...
          </div>
        )}

        {/* No Orders */}

        {!loading && orders.length === 0 && (
          <div className='p-7 text-center'>
            No orders found.
          </div>
        )}

        {/* Orders */}

        {!loading && orders.length > 0 && (

          orders.map((order, index) => (

            <div
              key={order._id}
              className='grid grid-cols-9 gap-5 p-7 border-b border-gray-200'
            >

              <div className='gap-2 col-span-4 grid grid-cols-4 items-center'>

                <input
                  type="checkbox"
                  checked={selectedOrders.includes(order._id)}
                  onChange={(e) => {

                    if (e.target.checked) {
                      setSelectedOrders([
                        ...selectedOrders,
                        order._id
                      ])
                    } else {
                      setSelectedOrders(
                        selectedOrders.filter(
                          (id) => id !== order._id
                        )
                      )
                    }

                  }}
                />

                <h1>
                  {index + 1}
                </h1>

                <h1>
                  {order.orderId}
                </h1>

                <h1>
                  {order.shippingAddress?.fullName || "Customer"}
                </h1>

              </div>

              <div className='col-span-5 grid grid-cols-5 gap-3 items-center'>

                <h1 className='text-center'>
                  {order.orderItems?.reduce(
                    (total, item) =>
                      total + Number(item.quantity || 1),
                    0
                  )}
                </h1>

                <h1>
                  ₹ {Number(order.totalAmount || 0).toLocaleString("en-IN")}
                </h1>

                <h1>
                  {new Date(order.createdAt).toLocaleDateString("en-IN")}
                </h1>

                <h1>
                  {order.orderStatus}
                </h1>

                <Link
                  to={`/order/${order._id}`}
                  className='rounded-full bg-white border border-gray-300 px-3 py-1 text-center hover:text-blue-600 hover:bg-gray-300'
                >
                  View
                </Link>

              </div>

            </div>

          ))

        )}

      </div>

    </div>
  )
}