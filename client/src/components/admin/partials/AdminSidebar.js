// import React, { Fragment } from "react";
// import { useLocation, useHistory } from "react-router-dom";

// const AdminSidebar = (props) => {
//   const location = useLocation();
//   const history = useHistory();

//   return (
//     <Fragment>
//       <div
//         style={{ boxShadow: "1px 1px 8px 0.2px #aaaaaa" }}
//         id="sidebar"
//         className="hidden md:block sticky top-0 left-0 h-screen md:w-3/12 lg:w-2/12 sidebarShadow bg-white text-gray-600"
//       >
//         <div
//           onClick={(e) => history.push("/admin/dashboard")}
//           className={`${
//             location.pathname === "/admin/dashboard"
//               ? "border-r-4 border-gray-800 bg-gray-100"
//               : ""
//           } hover:bg-gray-200 cursor-pointer flex flex-col items-center justify-center py-6`}
//         >
//           <span>
//             <svg
//               className="w-8 h-8 text-gray-600 hover:text-gray-800"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//               xmlns="http://www.w3.org/2000/svg"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
//               />
//             </svg>
//           </span>
//           <span className="hover:text-gray-800">Dashboard</span>
//         </div>
//         <hr className="border-b border-gray-200" />
//         <div
//           onClick={(e) => history.push("/admin/dashboard/categories")}
//           className={`${
//             location.pathname === "/admin/dashboard/categories"
//               ? "border-r-4 border-gray-800 bg-gray-100"
//               : ""
//           } hover:bg-gray-200 cursor-pointer flex flex-col items-center justify-center py-6`}
//         >
//           <span>
//             <svg
//               className="w-8 h-8 text-gray-600 hover:text-gray-800"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//               xmlns="http://www.w3.org/2000/svg"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
//               />
//             </svg>
//           </span>
//           <span className="hover:text-gray-800">Categories</span>
//         </div>
//         <hr className="border-b border-gray-200" />
//         <div
//           onClick={(e) => history.push("/admin/dashboard/products")}
//           className={`${
//             location.pathname === "/admin/dashboard/products"
//               ? "border-r-4 border-gray-800 bg-gray-100"
//               : ""
//           } hover:bg-gray-200 cursor-pointer flex flex-col items-center justify-center py-6`}
//         >
//           <span>
//             <svg
//               className="w-8 h-8 text-gray-600 hover:text-gray-800"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//               xmlns="http://www.w3.org/2000/svg"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"
//               />
//             </svg>
//           </span>
//           <span className="hover:text-gray-800">Product</span>
//         </div>
//         <hr className="border-b border-gray-200" />
//         <div
//           onClick={(e) => history.push("/admin/dashboard/orders")}
//           className={`${
//             location.pathname === "/admin/dashboard/orders"
//               ? "border-r-4 border-gray-800 bg-gray-100"
//               : ""
//           } hover:bg-gray-200 cursor-pointer flex flex-col items-center justify-center py-6`}
//         >
//           <span>
//             <svg
//               className="w-8 h-8 text-gray-600 hover:text-gray-800"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//               xmlns="http://www.w3.org/2000/svg"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
//               />
//             </svg>
//           </span>
//           <span className="hover:text-gray-800">Order</span>
//         </div>
//         <hr className="border-b border-gray-200" />
//       </div>
//     </Fragment>
//   );
// };

// export default AdminSidebar;









import React, { Fragment, useState } from "react";
import { useLocation, useHistory } from "react-router-dom";
import { 
  MenuFoldOutlined, 
  MenuUnfoldOutlined, 
  DashboardOutlined,
  AppstoreOutlined,
  ShoppingOutlined,
  FileTextOutlined,
  CloseOutlined
} from "@ant-design/icons";
import { Drawer, Button, Layout } from "antd";

const { Sider } = Layout;

const AdminSidebar = (props) => {
  const location = useLocation();
  const history = useHistory();
  const [mobileDrawerVisible, setMobileDrawerVisible] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    {
      key: "dashboard",
      path: "/admin/dashboard",
      icon: <DashboardOutlined />,
      label: "Dashboard",
    },
    {
      key: "categories",
      path: "/admin/dashboard/categories",
      icon: <AppstoreOutlined />,
      label: "Categories",
    },
    {
      key: "products",
      path: "/admin/dashboard/products",
      icon: <ShoppingOutlined />,
      label: "Products",
    },
    {
      key: "orders",
      path: "/admin/dashboard/orders",
      icon: <FileTextOutlined />,
      label: "Orders",
    },
  ];

  const handleMenuClick = (path) => {
    history.push(path);
    setMobileDrawerVisible(false);
  };

  const isActive = (path) => location.pathname === path;

  const sidebarContent = (
    <div className="h-full bg-white" style={{ boxShadow: "2px 0 8px rgba(0,0,0,0.1)" }}>
      {/* Logo/Brand Section */}
      <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="flex items-center justify-between">
          {!collapsed && (
            <h2 className="text-xl font-bold text-gray-800">Admin Panel</h2>
          )}
          <div className="flex items-center space-x-2">
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              className="hidden md:flex"
            />
            <Button
              type="text"
              icon={<CloseOutlined />}
              onClick={() => setMobileDrawerVisible(false)}
              className="md:hidden"
            />
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="py-4">
        {menuItems.map((item) => (
          <div
            key={item.key}
            onClick={() => handleMenuClick(item.path)}
            className={`
              flex items-center mx-2 mb-2 rounded-lg cursor-pointer transition-all duration-200
              ${isActive(item.path) 
                ? "!bg-gradient-to-r !from-blue-500 !to-purple-500 text-black shadow-lg" 
                : "text-gray-600 hover:bg-gray-100 hover:text-gray-800"
              }
              ${collapsed ? "justify-center px-3 py-4" : "px-4 py-4"}
            `}
            style={{
              border: isActive(item.path) ? "none" : "1px solid transparent"
            }}
          >
            <span className="text-xl" style={{ 
              minWidth: "24px",
              marginRight: collapsed ? "0" : "12px"
            }}>
              {item.icon}
            </span>
            {!collapsed && (
              <span className="font-medium">{item.label}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <Fragment>
      {/* Hidden Mobile Button for Navbar to trigger */}
      <Button
        id="mobileSidebarBtn"
        style={{ display: "none" }}
        onClick={() => setMobileDrawerVisible(true)}
      />

      {/* Mobile Drawer */}
      <Drawer
        title={null}
        placement="left"
        closable={false}
        onClose={() => setMobileDrawerVisible(false)}
        open={mobileDrawerVisible}
        width={280}
        styles={{
          body: { padding: 0 },
        }}
      >
        {sidebarContent}
      </Drawer>

      {/* Desktop Sidebar */}
      <div className="hidden md:block sticky top-0 left-0 h-screen z-40">
        <Sider
          collapsible
          collapsed={collapsed}
          onCollapse={setCollapsed}
          width={250}
          collapsedWidth={80}
          style={{
            background: "white",
            boxShadow: "2px 0 8px rgba(0,0,0,0.1)",
          }}
        >
          {sidebarContent}
        </Sider>
      </div>
    </Fragment>
  );
};

export default AdminSidebar;