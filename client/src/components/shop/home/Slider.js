// import React, { Fragment, useEffect, useContext, useState } from "react";
// import OrderSuccessMessage from "./OrderSuccessMessage";
// import { HomeContext } from "./";
// import { sliderImages } from "../../admin/dashboardAdmin/Action";
// import { prevSlide, nextSlide } from "./Mixins";

// const apiURL = process.env.REACT_APP_API_URL;

// const Slider = (props) => {
//   const { data, dispatch } = useContext(HomeContext);
//   const [slide, setSlide] = useState(0);

//   useEffect(() => {
//     sliderImages(dispatch);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   return (
//     <Fragment>
//       <div className="relative mt-16 bg-gray-100 border-2">
//         {data.sliderImages.length > 0 ? (
//           <img
//             className="w-full"
//             src={`${apiURL}/uploads/customize/${data.sliderImages[slide].slideImage}`}
//             alt="sliderImage"
//           />
//         ) : (
//           ""
//         )}

//         {data?.sliderImages?.length > 0 ? (
//           <>
//             <svg
//               onClick={(e) =>
//                 prevSlide(data.sliderImages.length, slide, setSlide)
//               }
//               className={`z-10 absolute top-0 left-0 mt-64 flex justify-end items-center box-border flex justify-center w-12 h-12 text-gray-700  cursor-pointer hover:text-yellow-700`}
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//               xmlns="http://www.w3.org/2000/svg"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M15 19l-7-7 7-7"
//               />
//             </svg>
//             <svg
//               onClick={(e) =>
//                 nextSlide(data.sliderImages.length, slide, setSlide)
//               }
//               className={`z-10 absolute top-0 right-0 mt-64 flex justify-start items-center box-border flex justify-center w-12 h-12 text-gray-700 cursor-pointer hover:text-yellow-700`}
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//               xmlns="http://www.w3.org/2000/svg"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M9 5l7 7-7 7"
//               />
//             </svg>
//             <div className="absolute inset-0 flex items-center justify-center">
//               <a
//                 href="#shop"
//                 style={{ background: "#303031" }}
//                 className="cursor-pointer box-border text-2xl text-white px-4 py-2 rounded"
//               >
//                 Shop Now
//               </a>
//             </div>
//           </>
//         ) : null}
//       </div>
//       <OrderSuccessMessage />
//     </Fragment>
//   );
// };

// export default Slider;



import React, { Fragment, useEffect, useContext, useState } from "react";
import { Carousel, Button, message } from "antd";
import { LeftOutlined, RightOutlined, ShoppingOutlined } from "@ant-design/icons";
import OrderSuccessMessage from "./OrderSuccessMessage";
import { HomeContext } from "./";
import { sliderImages } from "../../admin/dashboardAdmin/Action";

const apiURL = process.env.REACT_APP_API_URL;

const Slider = (props) => {
  const { data, dispatch } = useContext(HomeContext);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    sliderImages(dispatch);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const carouselSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    beforeChange: (current, next) => setCurrentSlide(next),
    appendDots: dots => (
      <div style={{
        position: "absolute",
        bottom: "20px",
        left: "50%",
        transform: "translateX(-50%)",
      }}>
        <ul style={{ 
          margin: 0, 
          padding: 0, 
          display: "flex", 
          gap: "8px" 
        }}>{dots}</ul>
      </div>
    ),
    customPaging: i => (
      <div style={{
        width: "12px",
        height: "12px",
        borderRadius: "50%",
        background: i === currentSlide ? "#ff4d4f" : "rgba(255,255,255,0.5)",
        cursor: "pointer",
        transition: "all 0.3s ease",
        border: i === currentSlide ? "2px solid #fff" : "2px solid transparent"
      }}></div>
    )
  };

  const handleShopNow = () => {
    message.success("Let's explore our collection!");
    // You can add navigation logic here
  };

  return (
    <Fragment>
      <div style={{
        position: "relative",
        marginTop: "64px",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        borderRadius: "12px",
        overflow: "hidden",
        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
        border: "1px solid rgba(255, 255, 255, 0.1)"
      }}>
        {data.sliderImages.length > 0 ? (
          <Carousel {...carouselSettings}>
            {data.sliderImages.map((image, index) => (
              <div key={index} style={{
                position: "relative",
                height: "500px",
                overflow: "hidden"
              }}>
                <img
                  src={`${apiURL}/uploads/customize/${image.slideImage}`}
                  alt={`slider-${index}`}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center"
                  }}
                />
                
               
              </div>
            ))}
          </Carousel>
        ) : (
          <div style={{
            height: "400px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
            color: "white",
            fontSize: "1.5rem",
            fontWeight: "500"
          }}>
            <div style={{ textAlign: "center" }}>
              <ShoppingOutlined style={{ fontSize: "48px", marginBottom: "16px" }} />
              <div>Loading beautiful flowers...</div>
            </div>
          </div>
        )}

        {/* Custom Navigation Arrows */}
        {data?.sliderImages?.length > 0 && (
          <>
            <Button
              type="text"
              icon={<LeftOutlined />}
              onClick={() => {
                const prev = currentSlide === 0 ? data.sliderImages.length - 1 : currentSlide - 1;
                setCurrentSlide(prev);
              }}
              style={{
                position: "absolute",
                left: "20px",
                top: "50%",
                transform: "translateY(-50%)",
                zIndex: 10,
                background: "rgba(255, 255, 255, 0.2)",
                border: "none",
                borderRadius: "50%",
                width: "50px",
                height: "50px",
                color: "white",
                fontSize: "20px",
                backdropFilter: "blur(10px)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "rgba(255, 255, 255, 0.3)";
                e.target.style.transform = "translateY(-50%) scale(1.1)";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "rgba(255, 255, 255, 0.2)";
                e.target.style.transform = "translateY(-50%) scale(1)";
              }}
            />
            <Button
              type="text"
              icon={<RightOutlined />}
              onClick={() => {
                const next = currentSlide === data.sliderImages.length - 1 ? 0 : currentSlide + 1;
                setCurrentSlide(next);
              }}
              style={{
                position: "absolute",
                right: "20px",
                top: "50%",
                transform: "translateY(-50%)",
                zIndex: 10,
                background: "rgba(255, 255, 255, 0.2)",
                border: "none",
                borderRadius: "50%",
                width: "50px",
                height: "50px",
                color: "white",
                fontSize: "20px",
                backdropFilter: "blur(10px)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "rgba(255, 255, 255, 0.3)";
                e.target.style.transform = "translateY(-50%) scale(1.1)";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "rgba(255, 255, 255, 0.2)";
                e.target.style.transform = "translateY(-50%) scale(1)";
              }}
            />
          </>
        )}
      </div>

      {/* Progress Indicator */}
      {data?.sliderImages?.length > 0 && (
        <div style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "8px",
          marginTop: "20px",
          marginBottom: "20px"
        }}>
          {data.sliderImages.map((_, index) => (
            <div
              key={index}
              style={{
                width: index === currentSlide ? "30px" : "8px",
                height: "8px",
                borderRadius: "4px",
                background: index === currentSlide ? 
                  "linear-gradient(45deg, #ff6b6b, #ff8e8e)" : 
                  "rgba(0, 0, 0, 0.2)",
                transition: "all 0.3s ease",
                cursor: "pointer"
              }}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      )}

      <OrderSuccessMessage />
    </Fragment>
  );
};

export default Slider;