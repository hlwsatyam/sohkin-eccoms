// import React, { Fragment } from "react";

// import AdminNavber from "../partials/AdminNavber";
// import AdminSidebar from "../partials/AdminSidebar";
// import AdminFooter from "../partials/AdminFooter";

// const AdminLayout = ({ children }) => {
//   return (
//     <Fragment>
//       <AdminNavber />
//       <section className="flex bg-gray-100">
//         <AdminSidebar />
//         <div className="w-full md:w-11/12 h-full">
//           {/* All Children pass from here */}
//           {children}
//         </div>
//       </section>
//       <AdminFooter />
//     </Fragment>
//   );
// };

// export default AdminLayout;








import React, { Fragment } from "react";
import AdminNavber from "../partials/AdminNavber";
import AdminSidebar from "../partials/AdminSidebar";
import AdminFooter from "../partials/AdminFooter";

const AdminLayout = ({ children }) => {
  return (
    <Fragment>
      <AdminNavber />
      <section className="flex bg-gray-100 min-h-screen">
        <AdminSidebar />
        <div className="w-full md:w-9/12 lg:w-10/12 xl:w-11/12 h-full p-4">
          {/* All Children pass from here */}
          {children}
        </div>
      </section>
      <AdminFooter />
    </Fragment>
  );
};

export default AdminLayout;