// // import React, { useEffect, useState } from 'react'
// // import { useParams } from 'react-router-dom'

// // const OrderDetailsPage = () => {
// //   const {id}= useParams();
// //   const [orderDetails,setOrderDetails] = useState()

// //   useEffect(()=>{
// //     const mockOrderDetails= {
// //       _id:id,
// //       createAt: new Date(),
// //       isPaid:true,
// //       isDelivered:false,
// //       paymentMethod:"Razorpay ",
// //       shippindMethod:"Standard",
// //       shippingAddress:{city:"New York",countary:"USA"},
// //       orderItem:[
// //         {
// //           productId:"1",
// //           name:"Shirt",
// //           price:1200,
// //           quantity:1,
// //           image:"https://m.media-amazon.com/images/I/71sYkdV+D7L._UL1500_.jpg"
// //         },
// //         {
// //           productId:"2",
// //           name:"Baggy Jeans",
// //           price:1200,
// //           quantity:5,
// //           image:"https://cdn.fynd.com/v2/falling-surf-7c8bb8/fyprod/wrkr/products/pictures/item/free/original/OD-DN-WL-1226-1-30/V1veKJlci-2.jpg"
// //         },
// //       ]
// //     };
// //     setOrderDetails(mockOrderDetails)
// //   },[id])
// //   return (
// //     <div className='maz-w-7xl mx-auto p-4 sm:p-6'>
// //       <h2 className="text-2-xl md:text-3xl font-bold mb-6">Order Details</h2>
// //       {!orderDetails ? (<p>No Order details found</p>) :(
// //         <div className='p-4 sm:p-6 rounded-lg border'>  
// // <div className="flex flex-col sm:flex-row justify-between mb-8">
// //   <div>
// //     <h3 className="text-lg md:text-xl font-smibold">
// //       Order ID : #{orderDetails._id}
// //     </h3>
// //     <p className="text-gray-600">
// //    {new Date(orderDetails.createAt).toLocaleDateString("en-GB")}
// //     </p>
// //   </div>
// //   <div className="flex flex-col item-start sm:item-end mt-4 sm:mt-0">
// //     <span className={`${
// //       orderDetails.isPaid 
// //       ? "bg-green-100 text-green-700"
// //       :"bg-red-100 text-red-700"
// //      } px-3 py-1 rounded-full text-sm font-medium mb-2`}>
// //       {
// //       orderDetails.isPaid
// //        ? "Approved"
// //        :"Pending" 
// //        }
// //      </span>
// //       <span className={`${
// //       orderDetails.isDelivered
// //       ? "bg-green-100 text-green-700"
// //       :"bg-yellow-100 text-yellow-700"
// //      } px-3 py-1 rounded-full text-sm font-medium mb-2`}>
// //       {
// //       orderDetails.isDeliveredS
// //        ? "Deliverd"
// //        :" Pending Delivery" 
// //        }
// //      </span>
// //   </div>
// // </div>
// // {/* Customer , Payment, Shipping Information */}
// // <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-8">
// //   <div>
// //     <h4 className="text-lg font-semibold mb-2"> Payment Info</h4>
// //     <p>Payment Method :{orderDetails.paymentMethod}</p>
// //     <p>Status: {orderDetails.isPaid ? "Paid" :"Unpaid"}</p>
// //   </div>
// // </div>
// // <h4 className="text-lg font-semibold mb-2">Shipping Info</h4>
// // <p>Shipping Method :{orderDetails.shippindMethod}</p>
// //     <p>Address: `{`${orderDetails.shippingAddress.city}, ${orderDetails.shippingAddress.countary}`}</p>
// //         </div>
// //       )}
// //     </div>
// //   )
// // }

// // export default OrderDetailsPage

//  import React, { useEffect, useState } from 'react'
// import { useParams } from 'react-router-dom'

// const OrderDetailsPage = () => {
//   const { id } = useParams();
//   const [orderDetails, setOrderDetails] = useState();

//   useEffect(() => {
//     const mockOrderDetails = {
//       _id: id,
//       createAt: new Date(),
//       isPaid: true,
//       isDelivered: false,
//       paymentMethod: "Razorpay ",
//       shippindMethod: "Standard",
//       shippingAddress: { city: "New York", countary: "USA" },
//       orderItem: [
//         {
//           productId: "1",
//           name: "Shirt",
//           price: 1200,
//           quantity: 1,
//           image: "https://m.media-amazon.com/images/I/71sYkdV+D7L._UL1500_.jpg"
//         },
//         {
//           productId: "2",
//           name: "Baggy Jeans",
//           price: 1200,
//           quantity: 5,
//           image: "https://cdn.fynd.com/v2/falling-surf-7c8bb8/fyprod/wrkr/products/pictures/item/free/original/OD-DN-WL-1226-1-30/V1veKJlci-2.jpg"
//         },
//       ]
//     };
//     setOrderDetails(mockOrderDetails)
//   }, [id])

//   return (
//     <div className='max-w-7xl mx-auto p-4 sm:p-6'>
//       <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">Order Details</h2>
//       {!orderDetails ? (
//         <p className="text-center">No Order details found</p>
//       ) : (
//         <div className='p-6 rounded-lg border shadow-md w-auto max-w-3xl mx-auto bg-white'>
//           <div className="flex flex-col sm:flex-row justify-between mb-8">
//             <div>
//               <h3 className="text-lg md:text-xl font-semibold">
//                 Order ID : #{orderDetails._id}
//               </h3>
//               <p className="text-gray-600">
//                 {new Date(orderDetails.createAt).toLocaleDateString("en-GB")}
//               </p>
//             </div>
//             <div className="flex flex-col items-start sm:items-end mt-4 sm:mt-0">
//               <span className={`${
//                 orderDetails.isPaid
//                   ? "bg-green-100 text-green-700"
//                   : "bg-red-100 text-red-700"
//               } px-3 py-1 rounded-full text-sm font-medium mb-2`}>
//                 {orderDetails.isPaid ? "Approved" : "Pending"}
//               </span>
//               <span className={`${
//                 orderDetails.isDelivered
//                   ? "bg-green-100 text-green-700"
//                   : "bg-yellow-100 text-yellow-700"
//               } px-3 py-1 rounded-full text-sm font-medium mb-2`}>
//                 {orderDetails.isDelivered ? "Delivered" : "Pending Delivery"}
//               </span>
//             </div>
//           </div>

//           {/* Payment & Shipping Info */}
//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
//             <div>
//               <h4 className="text-lg font-semibold mb-2">Payment Info</h4>
//               <p>Payment Method: {orderDetails.paymentMethod}</p>
//               <p>Status: {orderDetails.isPaid ? "Paid" : "Unpaid"}</p>
//             </div>
//             <div>
//               <h4 className="text-lg font-semibold mb-2">Shipping Info</h4>
//               <p>Shipping Method: {orderDetails.shippindMethod}</p>
//               <p>Address: {`${orderDetails.shippingAddress.city}, ${orderDetails.shippingAddress.countary}`}</p>
//             </div>
//           </div>
//           {/* Product list */}
//           <div className="overflow-x-auto">
//             <h4 className="text-lg font-semibold mb-4">Products</h4>
//             <table className="min-w-full text-gray-600 mb-4">
//               <thead className="bg-gray-100">
//                 <tr>
//                   <th className="py-2 px-4">Name</th>
//                   <th className="py-2 px-4">Unit Price</th>
//                   <th className="py-2 px-4">Quantity</th>
//                   <th className="py-2 px-4">Total</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {orderDetails.orderItem.map((item)=>{
//                  <tr key={item.productId} className='border-b'>
//                   <td className='py-2 px-4 flex item-center'>
//                     <img 
//                      src={item.image} 
//                      alt={item.name} 
//                      className='w-12 h-12 object-cover rounded-lg mr-4' />
//                   </td>
//                  </tr>
//                 })}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }

// export default OrderDetailsPage

import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

const OrderDetailsPage = () => {
  const { id } = useParams();
  const [orderDetails, setOrderDetails] = useState();

  useEffect(() => {
    const mockOrderDetails = {
      _id: id,
      createAt: new Date(),
      isPaid: true,
      isDelivered: false,
      paymentMethod: "Razorpay",
      shippindMethod: "Standard",
      shippingAddress: { city: "New York", countary: "USA" },
      orderItem: [
        {
          productId: "1",
          name: "Shirt",
          price: 1200,
          quantity: 1,
          image: "https://m.media-amazon.com/images/I/71sYkdV+D7L._UL1500_.jpg"
        },
        {
          productId: "2",
          name: "Baggy Jeans",
          price: 1200,
          quantity: 5,
          image: "https://cdn.fynd.com/v2/falling-surf-7c8bb8/fyprod/wrkr/products/pictures/item/free/original/OD-DN-WL-1226-1-30/V1veKJlci-2.jpg"
        },
      ]
    };
    setOrderDetails(mockOrderDetails);
  }, [id]);

  return (
    <div className='max-w-7xl mx-auto p-4 sm:p-6'>
      <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">Order Details</h2>
      {!orderDetails ? (
        <p className="text-center">No Order details found</p>
      ) : (
        <div className='p-6 rounded-lg border shadow-md w-auto max-w-3xl mx-auto bg-white'>
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between mb-8">
            <div>
              <h3 className="text-lg md:text-xl font-semibold">
                Order ID : #{orderDetails._id}
              </h3>
              <p className="text-gray-600">
                {new Date(orderDetails.createAt).toLocaleDateString("en-GB")}
              </p>
            </div>
            <div className="flex flex-col items-start sm:items-end mt-4 sm:mt-0">
              <span className={`${
                orderDetails.isPaid
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              } px-3 py-1 rounded-full text-sm font-medium mb-2`}>
                {orderDetails.isPaid ? "Approved" : "Pending"}
              </span>
              <span className={`${
                orderDetails.isDelivered
                  ? "bg-green-100 text-green-700"
                  : "bg-yellow-100 text-yellow-700"
              } px-3 py-1 rounded-full text-sm font-medium mb-2`}>
                {orderDetails.isDelivered ? "Delivered" : "Pending Delivery"}
              </span>
            </div>
          </div>

          {/* Payment & Shipping Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
            <div>
              <h4 className="text-lg font-semibold mb-2">Payment Info</h4>
              <p>Payment Method: {orderDetails.paymentMethod}</p>
              <p>Status: {orderDetails.isPaid ? "Paid" : "Unpaid"}</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-2">Shipping Info</h4>
              <p>Shipping Method: {orderDetails.shippindMethod}</p>
              <p>Address: {`${orderDetails.shippingAddress.city}, ${orderDetails.shippingAddress.countary}`}</p>
            </div>
          </div>

          {/* Product list */}
          <div className="overflow-x-auto">
            <h4 className="text-lg font-semibold mb-4">Products</h4>
            <table className="min-w-full text-gray-600 mb-4 border">
              <thead className="bg-gray-100">
                <tr>
                  <th className="py-2 px-4 text-left">Product</th>
                  <th className="py-2 px-4 text-left">Unit Price</th>
                  <th className="py-2 px-4 text-left">Quantity</th>
                  <th className="py-2 px-4 text-left">Total</th>
                </tr>
              </thead>
              <tbody>
                {orderDetails.orderItem.map((item) => (
                  <tr key={item.productId} className="border-b">
                    <td className="py-2 px-4 flex items-center">
  <img 
    src={item.image} 
    alt={item.name} 
    className="w-12 h-12 object-cover rounded-lg mr-4" 
  />
  <Link to={`/product/${item.productId}`} className="text-blue-600 hover:underline">
    {item.name}
  </Link>
</td>
                    <td className="py-2 px-4">${item.price}</td>
                    <td className="py-2 px-4">{item.quantity}</td>
                    <td className="py-2 px-4">${item.price * item.quantity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        {/* Back to Order Link */}
        <Link to="/my-orders" className='text-blue-500 hover:underline'>
        Back To My Orders
        </Link>
        </div>
      )}
    </div>
  );
};

export default OrderDetailsPage;
