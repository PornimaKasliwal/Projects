// import React, { useState } from 'react';
// import {
// FaBuilding,
// FaUsers,
// FaFileInvoiceDollar,
// FaClipboardList,
// FaCalendarAlt,
// FaBullhorn,
// FaCog,
// FaSearch,
// FaBell,
// FaUserCircle,
// FaTools,
// FaCalendarPlus,
// FaUserPlus,
// FaChartLine,
// FaShieldAlt
// } from 'react-icons/fa';
// import { useNavigate} from 'react-router-dom';

// const SocietyDashboard = () => {
// const [sidebarOpen, setSidebarOpen] = useState(false);
// const [activeTab, setActiveTab] = useState('dashboard');
// const navigate = useNavigate()

// const statsData = [
// { title: 'Total Residents', value: '248', icon: FaUsers, color: 'bg-blue-600', change: '+5 new this month' },
// { title: 'Maintenance Paid', value: '₹65,500', icon: FaFileInvoiceDollar, color: 'bg-green-600', change: '65% collected' },
// { title: 'Maintenance Unpaid', value: '₹19,000', icon: FaFileInvoiceDollar, color: 'bg-red-600', change: 'Pending from 23 flats' },
// { title: 'Upcoming Events', value: '4', icon: FaCalendarAlt, color: 'bg-orange-500', change: 'Next: Society Meeting' }
// ];

// const quickActions = [
// { title: 'Add Resident', icon: FaUserPlus, color: 'bg-blue-600' },
// { title: 'Add Security-Guard', icon: FaShieldAlt, color: 'bg-green-600' },
// { title: 'Add Event', icon: FaBullhorn, color: 'bg-orange-500' },
// { title: 'Add Maintenance', icon: FaFileInvoiceDollar, color: 'bg-purple-600' }
// ];

// return ( <div className="flex h-screen bg-gray-50 font-inter">


//   {/* Sidebar */}
//   <div className={`${sidebarOpen ? 'block' : 'hidden'} md:block bg-gradient-to-b from-blue-600 to-blue-800 text-white w-64 p-6`}>
//     <div className="flex items-center pb-4 border-b border-white/20 mb-6 cursor-pointer">
//       <FaBuilding className="text-2xl mr-3" />
//       <h1 className="text-xl font-bold">Society Saathi</h1>
//     </div>

//     <nav className="space-y-2">
//       {[
//         { id: 'dashboard', label: 'Dashboard', icon: FaBuilding },
//         { id: 'residents', label: 'Residents', icon: FaUsers , },
//         { id: 'maintenance', label: 'Maintenance', icon: FaFileInvoiceDollar },
//         { id: 'payment', label: 'Complaints', icon: FaClipboardList },
//         { id: 'events', label: 'Events', icon: FaCalendarAlt },
//         { id: 'notices', label: 'Notices', icon: FaBullhorn },
//         { id: 'reports', label: 'Reports', icon: FaChartLine },
//         { id: 'security', label: 'Security', icon: FaShieldAlt },
//         { id: 'settings', label: 'Settings', icon: FaCog }
//       ].map(item => (
//         // <button
//         //   key={item.id}
//         //   onClick={() => setActiveTab(item.id)}
//         //   className={`flex items-center w-full p-3 rounded-lg transition-colors cursor-pointer ${activeTab === item.id
            
//         //     ? 'bg-white/20 text-white' : 'text-white/80 hover:bg-white/10 hover:text-white'}`}
//         // >
//         //   <item.icon className="mr-3" />
//         //   <span>{item.label}</span>
//         // </button>

//         <button
//   key={item.id}
//   onClick={() => {
//     setActiveTab(item.id);

//     if (item.id === "residents") {
//       navigate("residents"); // ✅ Residents will navigate
//     }
//     // if (item.id === "maintenance") {
//     //   navigate("maintenance"); // ✅ Residents will navigate
//     // // }
//     // if (item.id === "security") {
//     //   navigate("security"); // ✅ Residents will navigate
//     // }
//     // if (item.id === "events") {
//     //   navigate("events"); // ✅ Residents will navigate
//     // }
//   }}
//   className={`flex items-center w-full p-3 rounded-lg transition-colors cursor-pointer 
//   ${activeTab === item.id 
//     ? 'bg-white/20 text-white' 
//     : 'text-white/80 hover:bg-white/10 hover:text-white'}`}
// >security
//   <item.icon className="mr-3" />
//   <span>{item.label}</span>
// </button>

//       ))}
//     </nav>
//   </div>

//   {/* Main Content */}
//   <div className="flex-1 flex flex-col overflow-hidden">

//     {/* Header */}
//     <header className="bg-white shadow-sm z-10">
//       <div className="flex items-center justify-between p-4">
//         <div className="flex items-center">
//           <button
//             onClick={() => setSidebarOpen(!sidebarOpen)}
//             className="md:hidden p-2 rounded-md text-gray-600 hover:bg-gray-100 cursor-pointer"
//           >
//             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//             </svg>
//           </button>

//           <div className="relative ml-4 w-64">
//             <div className="flex items-center bg-gray-100 rounded-full px-4 py-2">
//               <FaSearch className="text-gray-400 mr-2 cursor-pointer" />
//               <input type="text" placeholder="Search..." className="bg-transparent border-none focus:outline-none w-full" />
//             </div>
//           </div>
//         </div>

//         <div className="flex items-center space-x-4">
//           <div className="relative cursor-pointer">
//             <FaBell className="text-gray-600 text-xl" />
//             <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">3</span>
//           </div>
//           <div className="flex items-center space-x-2 cursor-pointer">
//             <FaUserCircle className="text-gray-600 text-2xl" />
//             <span className="font-medium">John Doe</span>
//           </div>
//         </div>
//       </div>
//     </header>

//     {/* Dashboard Content */}
//     <main className="flex-1 overflow-y-auto p-6">
//       <div className="mb-8">
//         <h1 className="text-2xl font-bold text-gray-800">Welcome back, John!</h1>
//         <p className="text-gray-600">Here's what's happening in your society today.</p>
//       </div>

//       {/* Stats Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//         {statsData.map((stat, index) => (
//           <div key={index} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer">
//             <div className="flex justify-between items-start mb-4">
//               <h3 className="text-gray-500 font-medium">{stat.title}</h3>
//               <div className={`${stat.color} text-white p-3 rounded-lg`}>
//                 <stat.icon className="text-xl" />
//               </div>
//             </div>
//             <h2 className="text-3xl font-bold mb-2">{stat.value}</h2>
//             <div className="text-sm text-gray-500">{stat.change}</div>
//           </div>
//         ))}
//       </div>

//       {/* Quick Actions */}
//       <div className="mb-8">
//         <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//           {quickActions.map((action, index) => (
//             <button
//               key={index}
//               onClick={() => {
//                 if (action.title === "Add Resident") {
//                  navigate("/residential-register");   // ✅ HI LINE PAGE OPEN KAREL
//                 }
//               }}
//               className="bg-white rounded-xl p-5 text-center shadow-sm hover:shadow-md transition-all hover:bg-blue-600 hover:text-white group cursor-pointer"
//             >
//               <div className={`${action.color} text-white p-3 rounded-lg inline-block group-hover:bg-white group-hover:text-blue-600 mb-2`}>
//                 <action.icon className="text-xl" />
//               </div>
//               <span className="font-medium block">{action.title}</span>
//             </button>
//           ))}
//         </div>
//       </div>
//     </main>
//   </div>
// </div>


// );
// };

// export default SocietyDashboard;

import React, { useState } from 'react';
import {
  FaBuilding,
  FaUsers,
  FaFileInvoiceDollar,
  FaClipboardList,
  FaCalendarAlt,
  FaBullhorn,
  FaCog,
  FaSearch,
  FaBell,
  FaUserCircle,
  FaShieldAlt,
  FaUserPlus,
  FaChartLine
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const SocietyDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const navigate = useNavigate();

  const statsData = [
    { title: 'Total Residents', value: '248', icon: FaUsers, color: 'bg-blue-600', change: '+5 new this month' },
    { title: 'Maintenance Paid', value: '₹65,500', icon: FaFileInvoiceDollar, color: 'bg-green-600', change: '65% collected' },
    { title: 'Maintenance Unpaid', value: '₹19,000', icon: FaFileInvoiceDollar, color: 'bg-red-600', change: 'Pending from 23 flats' },
    { title: 'Upcoming Events', value: '4', icon: FaCalendarAlt, color: 'bg-orange-500', change: 'Next: Society Meeting' }
  ];

  const quickActions = [
    { title: 'Add Resident', icon: FaUserPlus, color: 'bg-blue-600' },
    { title: 'Add Security-Guard', icon: FaShieldAlt, color: 'bg-green-600' },
    { title: 'Add Event', icon: FaBullhorn, color: 'bg-orange-500' },
    { title: 'Add Maintenance', icon: FaFileInvoiceDollar, color: 'bg-purple-600' }
  ];

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: FaBuilding, path: '/' },
    { id: 'residents', label: 'Residents', icon: FaUsers, path: '/residents' },
    { id: 'maintenance', label: 'Maintenance', icon: FaFileInvoiceDollar, path: '/maintenance' },
    { id: 'complaints', label: 'Complaints', icon: FaClipboardList, path: '/complaints' },
    { id: 'events', label: 'Events', icon: FaCalendarAlt, path: '/events' },
    { id: 'notices', label: 'Notices', icon: FaBullhorn, path: '/notices' },
    { id: 'reports', label: 'Reports', icon: FaChartLine, path: '/reports' },
    { id: 'security', label: 'Security', icon: FaShieldAlt, path: '/security' },
    { id: 'settings', label: 'Settings', icon: FaCog, path: '/settings' }
  ];

  return (
    <div className="flex h-screen bg-gray-50">

      {/* ✅ SIDEBAR */}
      <div className={`${sidebarOpen ? 'block' : 'hidden'} md:block bg-gradient-to-b from-blue-600 to-blue-800 text-white w-64 p-6`}>
        <div className="flex items-center pb-4 border-b border-white/20 mb-6">
          <FaBuilding className="text-2xl mr-3" />
          <h1 className="text-xl font-bold">Society Saathi</h1>
        </div>

        <nav className="space-y-2">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                navigate(item.path);
              }}
              className={`flex items-center w-full p-3 rounded-lg transition-colors cursor-pointer
                ${activeTab === item.id
                  ? 'bg-white/20 text-white'
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
            >
              <item.icon className="mr-3" />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* ✅ MAIN CONTENT */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* HEADER */}
        <header className="bg-white shadow-sm z-10">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="md:hidden p-2 rounded-md text-gray-600 hover:bg-gray-100"
              >
                ☰
              </button>

              <div className="relative ml-4 w-64">
                <div className="flex items-center bg-gray-100 rounded-full px-4 py-2">
                  <FaSearch className="text-gray-400 mr-2" />
                  <input type="text" placeholder="Search..." className="bg-transparent outline-none w-full" />
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="relative">
                <FaBell className="text-gray-600 text-xl" />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">3</span>
              </div>
              <div className="flex items-center space-x-2">
                <FaUserCircle className="text-gray-600 text-2xl" />
                <span className="font-medium">John Doe</span>
              </div>
            </div>
          </div>
        </header>

        {/* ✅ DASHBOARD BODY */}
        <main className="flex-1 overflow-y-auto p-6">

          {/* STATS */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statsData.map((stat, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-gray-500">{stat.title}</h3>
                  <div className={`${stat.color} text-white p-3 rounded-lg`}>
                    <stat.icon />
                  </div>
                </div>
                <h2 className="text-3xl font-bold mb-2">{stat.value}</h2>
                <div className="text-sm text-gray-500">{stat.change}</div>
              </div>
            ))}
          </div>

          {/* ✅ QUICK ACTIONS */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickActions.map((action, index) => (
              <button
                key={index}
                onClick={() => {
                  if (action.title === "Add Resident") {
                    navigate("/residential-register");
                  }
                }}
                className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md"
              >
                <div className={`${action.color} text-white p-3 rounded-lg inline-block mb-2`}>
                  <action.icon />
                </div>
                <span className="block font-medium">{action.title}</span>
              </button>
            ))}
          </div>

        </main>
      </div>
    </div>
  );
};

export default SocietyDashboard;
