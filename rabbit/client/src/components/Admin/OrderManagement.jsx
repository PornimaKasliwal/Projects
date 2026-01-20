import React from 'react'

const OrderManagement = () => {
    const order =[
        {
            _id: 123123,
            user:{
                name:"Harsha Jadhav"
            }, 
            totalPrice:110,
            status:"Processing"
        }
    ]

    const handleStatusChange = (orderId,status) =>{
        console.log({id: orderId, status});
        
    }
  return <>
                <div className="maz-w-7xl mx-auto p-6">
                 <h2 className="text-2xl font-bold mb-6">Order Management</h2>
            <div className="overflow-x-auto shadow-md sm:rounded-lg">
        <table className='min-w-full text-left text-gray-500'>
            <thead className="mg-gray-100 text-xs uppercase text-gray-700">
                <tr>
                   <th className="py-3 px-4">ORDER ID</th>
                   <th className="py-3 px-4">CUSTOMER</th>
                   <th className="py-3 px-4">TOTAL PICE</th>
                   <th className="py-3 px-4">STATUS</th>
                   <th className="py-3 px-4">ACTIONS</th>
                </tr>
            </thead>
            <tbody>
              {
                   order.length > 0 
                  ? (
                    order.map((order)=>(
                 <tr
                  key={order._id}
                   className='border-b hover:bg-gray-50 cursor-pointer'>
                    <td className='py-4 px-4 font-medium text-gray-900 whitespace-nowrap'>
                        #{order._id}
                    </td>
                    <td className="p-4">{order.user.name}</td>
                    <td className="p-4">${order.totalPrice}</td>
                    <td className="p-4">
                        <select 
                        value={order.status} 
                        onChange={(e) => handleStatusChange(order._id, e.target.value)} 
                         className='bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                         focus:ring-blue-500 focus:border-blue-500 block p-2.5'
                         >
                            <option value="Processing">Processing</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                         </select>
                    </td>
                    <td className="p-4">
                        <button onClick={() => handleStatusChange(order._id, "delivered")} 
                            className='bg-gray-500 text-white px-4 py-2 rounded hover:bg-green-600'>
                                Mark as Delivered
                            </button>
                    </td>
                   </tr>
                    ))
                    ) 
                  : (<tr>
                    <td colSpan={5} className='p-4 text-center text-gray-500 '> No Orders found .</td>
                  </tr>)
                     }
            </tbody>
        </table>
    </div>
  
  </div>
  </>
}

export default OrderManagement



