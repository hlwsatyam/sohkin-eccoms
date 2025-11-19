// import React, { Fragment } from "react";
// import moment from "moment";

// const AdminFooter = (props) => {
//   return (
//     <Fragment>
//       <footer
//         style={{ background: "#303031", color: "#87898A" }}
//         className="z-10 py-6 px-4 md:px-12 text-center"
//       >
//         Develop & Design Hasan-py © Copyright {moment().format("YYYY")}
//       </footer>
//     </Fragment>
//   );
// };

// export default AdminFooter;








import React from "react";
import { HeartFilled } from "@ant-design/icons";

const AdminFooter = () => {
  return (
    <footer style={{
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      color: "white",
      padding: "20px 0",
      marginTop: "auto"
    }}>
      <div className="text-center">
        <p style={{ margin: 0, fontSize: "14px" }}>
          © {new Date().getFullYear()} Sohkin Flowers Admin. Made with{" "}
          <HeartFilled style={{ color: "#ff6b6b" }} /> by Your Team
        </p>
        <p style={{ margin: "5px 0 0 0", fontSize: "12px", opacity: 0.8 }}>
          Admin Dashboard v1.0
        </p>
      </div>
    </footer>
  );
};

export default AdminFooter;