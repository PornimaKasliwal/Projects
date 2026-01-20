
 import React from 'react'
import { Link } from 'react-router-dom'

const AdminHomePage = () => {
    const orders = [
        { _id: 1, user: { name: "John Doe" }, totalPrice: 1200, status: "Processing" },
    { _id: 2, user: { name: "Jane Smith" }, totalPrice: 950, status: "Shipped" },
    { _id: 3, user: { name: "Michael Lee" }, totalPrice: 1500, status: "Delivered" },
    { _id: 4, user: { name: "Emily Davis" }, totalPrice: 700, status: "Pending" },
        
    ]
    return <>
        <div className="max-w-7xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="p-4 shadow-md rounded-lg">
                    <h2 className="text-xl font-semibold">Revenue</h2>
                    <p className="text-2xl">$1000</p>
                </div>
                <div className="p-4 shadow-md rounded-lg">
                    <h2 className="text-xl font-semibold">Total Orders</h2>
                    <p className="text-2xl">200</p>
                    <Link to="/admin/orders" className='text-blue-500 hover:underline'>Mange Orders</Link>
                </div>
                <div className="p-4 shadow-md rounded-lg">
                    <h2 className="text-xl font-semibold">Total Products</h2>
                    <p className="text-2xl">100</p>
                    <Link to="/admin/products" className='text-blue-500 hover:underline'>Mange Products</Link>
                </div>
            </div>
            <div className="mt-6">
                <h2 className="text-2xl font-bold mb-4">Recent Orders</h2>
                <div className="overflow-x-auto">
                    <table className="min-w-full text-left text-gray-500">
                        <thead className="bg-gray-100 text-xs uppercase text-gray-700">
                            <tr>
                                <th className='py-3 px-4'>Order ID</th>
                                <th className='py-3 px-4'>User</th>
                                <th className='py-3 px-4'>Total Price</th>
                                <th className='py-3 px-4'>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.length > 0
                                ? (orders.map((order) => (
                                    <tr key={order._id}
                                        className='border-b hover:bg-gray-50 cursor-pointer'>
                                        <td className='p-4'>{order._id}</td>
                                        <td className='p-4'>{order.user.name}</td>
                                        <td className='p-4'>{order.totalPrice}</td>
                                        <td className='p-4'>{order.status}</td>
                                    </tr>
                                )))
                                : (
                                    <tr>
                                        <td colSpan={4} className='p-4 text-center text-gray-500 '>
                                            No recent orders found.
                                        </td>
                                    </tr>
                                )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </>
}

export default AdminHomePage

//  import React from "react"
// import { Link } from "react-router-dom"

// const AdminHomePage = () => {
//   const orders = [
//     { _id: 1, user: { name: "John Doe" }, totalPrice: 1200, status: "Processing" },
//     { _id: 2, user: { name: "Jane Smith" }, totalPrice: 950, status: "Shipped" },
//     { _id: 3, user: { name: "Michael Lee" }, totalPrice: 1500, status: "Delivered" },
//     { _id: 4, user: { name: "Emily Davis" }, totalPrice: 700, status: "Pending" },
//   ]

//   const totalRevenue = orders.reduce((sum, order) => sum + order.totalPrice, 0)
//   const totalOrders = orders.length
//   const totalProducts = 100 // replace with API later

//   return (
//     <div className="max-w-7xl mx-auto p-6">
//       <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

//       {/* Dashboard Cards */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//         <div className="p-4 shadow-md rounded-lg bg-white">
//           <h2 className="text-xl font-semibold">Revenue</h2>
//           <p className="text-2xl">${totalRevenue}</p>
//         </div>
//         <div className="p-4 shadow-md rounded-lg bg-white">
//           <h2 className="text-xl font-semibold">Total Orders</h2>
//           <p className="text-2xl">{totalOrders}</p>
//           <Link to="/admin/orders" className="text-blue-500 hover:underline">
//             Manage Orders
//           </Link>
//         </div>
//         <div className="p-4 shadow-md rounded-lg bg-white">
//           <h2 className="text-xl font-semibold">Total Products</h2>
//           <p className="text-2xl">{totalProducts}</p>
//           <Link to="/admin/products" className="text-blue-500 hover:underline">
//             Manage Products
//           </Link>
//         </div>
//       </div>

//       {/* Recent Orders */}
//       <div className="mt-6">
//         <h2 className="text-2xl font-bold mb-4">Recent Orders</h2>
//         <div className="overflow-x-auto">
//           <table className="min-w-full text-left text-gray-500">
//             <thead className="bg-gray-100 text-xs uppercase text-gray-700">
//               <tr>
//                 <th className="py-3 px-4">Order ID</th>
//                 <th className="py-3 px-4">User</th>
//                 <th className="py-3 px-4">Total Price</th>
//                 <th className="py-3 px-4">Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {orders.length > 0 ? (
//                 orders.map((order) => (
//                   <tr key={order._id} className="border-b hover:bg-gray-50">
//                     <td className="p-4">{order._id}</td>
//                     <td className="p-4">{order.user.name}</td>
//                     <td className="p-4">${order.totalPrice}</td>
//                     <td className="p-4">
//                       <span
//                         className={`px-2 py-1 rounded text-sm font-medium ${
//                           order.status === "Delivered"
//                             ? "bg-green-100 text-green-600"
//                             : order.status === "Shipped"
//                             ? "bg-blue-100 text-blue-600"
//                             : order.status === "Processing"
//                             ? "bg-yellow-100 text-yellow-600"
//                             : "bg-gray-100 text-gray-600"
//                         }`}
//                       >
//                         {order.status}
//                       </span>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={4} className="p-4 text-center text-gray-500">
//                     No recent orders found.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default AdminHomePage

