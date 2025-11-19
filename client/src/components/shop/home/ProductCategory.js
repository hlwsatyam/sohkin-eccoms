// import React, { Fragment, useContext } from "react";
// import ProductCategoryDropdown from "./ProductCategoryDropdown";
// import { HomeContext } from "./index";

// const ProductCategory = (props) => {
//   const { data, dispatch } = useContext(HomeContext);

//   return (
//     <Fragment>
//       <div className="flex justify-between font-medium">
//         <div
//           onClick={(e) =>
//             dispatch({
//               type: "categoryListDropdown",
//               payload: !data.categoryListDropdown,
//             })
//           }
//           className={`flex items-center space-x-1 cursor-pointer ${
//             data.categoryListDropdown ? "text-yellow-700" : ""
//           }`}
//         >
//           <span className="text-md md:text-lg hover:text-yellow-700">
//             Categories
//           </span>
//           <svg
//             className="w-4 h-4 text-yellow-700"
//             fill="none"
//             stroke="currentColor"
//             viewBox="0 0 24 24"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth="2"
//               d="M19 9l-7 7-7-7"
//             ></path>
//           </svg>
//         </div>
//         <div className="flex space-x-2">
//           <div
//             onClick={(e) =>
//               dispatch({
//                 type: "filterListDropdown",
//                 payload: !data.filterListDropdown,
//               })
//             }
//             className={`flex items-center space-x-1 cursor-pointer ${
//               data.filterListDropdown ? "text-yellow-700" : ""
//             }`}
//           >
//             <span className="text-md md:text-lg">Filter</span>
//             <span>
//               <svg
//                 className="w-4 h-4 text-gray-700 text-yellow-700"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//                 xmlns="http://www.w3.org/2000/svg"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth="2"
//                   d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
//                 ></path>
//               </svg>
//             </span>
//           </div>
//           <span>/</span>
//           <div
//             onClick={(e) =>
//               dispatch({
//                 type: "searchDropdown",
//                 payload: !data.searchDropdown,
//               })
//             }
//             className={`flex items-center space-x-1 cursor-pointer ${
//               data.searchDropdown ? "text-yellow-700" : ""
//             }`}
//           >
//             <span className="text-md md:text-lg">Search</span>
//             <span>
//               <svg
//                 className="w-4 h-4 text-gray-700 text-yellow-700"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//                 xmlns="http://www.w3.org/2000/svg"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth="2"
//                   d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
//                 ></path>
//               </svg>
//             </span>
//           </div>
//         </div>
//       </div>
//       <ProductCategoryDropdown />
//     </Fragment>
//   );
// };

// export default ProductCategory;

import React, { Fragment, useContext, useState, useEffect, useRef } from "react";
import { 
  FilterOutlined, 
  SearchOutlined,
  LeftOutlined,
  RightOutlined,
  HeartFilled,
  FireFilled,
  StarFilled,
  GiftFilled,
  CrownFilled,
  AppstoreOutlined
} from "@ant-design/icons";
import { Button, Badge, Space, Divider, Card, Row, Col } from "antd";
import ProductCategoryDropdown from "./ProductCategoryDropdown";
import { HomeContext } from "./index";

const ProductCategory = (props) => {
  const { data, dispatch } = useContext(HomeContext);
  const [isMobile, setIsMobile] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const scrollContainerRef = useRef(null);
  const autoSlideRef = useRef(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile) {
      dispatch({
        type: "categoryListDropdown",
        payload: true,
      });
    }
  }, [isMobile, dispatch]);

  // Auto slide effect
  useEffect(() => {
    autoSlideRef.current = setInterval(() => {
      scrollRight();
    }, 3000);

    return () => {
      if (autoSlideRef.current) {
        clearInterval(autoSlideRef.current);
      }
    };
  }, []);

  const handleCategoryClick = () => {
    dispatch({
      type: "categoryListDropdown",
      payload: !data.categoryListDropdown,
    });
  };

  const handleFilterClick = () => {
    dispatch({
      type: "filterListDropdown",
      payload: !data.filterListDropdown,
    });
  };

  const handleSearchClick = () => {
    dispatch({
      type: "searchDropdown",
      payload: !data.searchDropdown,
    });
  };

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      const scrollAmount = isMobile ? 150 : 250;
      scrollContainerRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      setCurrentSlide(prev => Math.max(0, prev - 1));
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      const scrollAmount = isMobile ? 150 : 250;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      setCurrentSlide(prev => {
        const maxSlides = categories.length - (isMobile ? 2 : 4);
        return prev >= maxSlides ? 0 : prev + 1;
      });
    }
  };

  const handleMouseEnter = () => {
    if (autoSlideRef.current) {
      clearInterval(autoSlideRef.current);
    }
  };

  const handleMouseLeave = () => {
    autoSlideRef.current = setInterval(() => {
      scrollRight();
    }, 3000);
  };

  const categories = [
    { 
      label: "All Categories", 
      icon: <AppstoreOutlined />, 
      badge: false, 
      color: "#ff69b4", 
      count: "50+",
      image: "🌹",
      action: handleCategoryClick 
    },
    { 
      label: "Trending", 
      icon: <FireFilled />, 
      badge: true, 
      color: "#ff4444",
      count: "25",
      image: "🔥"
    },
    { 
      label: "Featured", 
      icon: <StarFilled />, 
      color: "#ffd700",
      count: "18",
      image: "⭐"
    },
    { 
      label: "Roses", 
      icon: <HeartFilled />, 
      color: "#ff1493",
      count: "45",
      image: "🌹"
    },
    { 
      label: "Lilies", 
      icon: <HeartFilled />, 
      color: "#dc143c",
      count: "32",
      image: "💮"
    },
    { 
      label: "Tulips", 
      icon: <HeartFilled />, 
      color: "#ff69b4",
      count: "28",
      image: "🌷"
    },
    { 
      label: "Orchids", 
      icon: <CrownFilled />, 
      color: "#ff1493",
      count: "15",
      image: "🌸"
    },
    { 
      label: "Seasonal", 
      icon: <GiftFilled />, 
      color: "#dc143c",
      count: "38",
      image: "🎁"
    },
    { 
      label: "Birthday", 
      icon: <HeartFilled />, 
      color: "#ff69b4",
      count: "42",
      image: "🎂"
    },
    { 
      label: "Anniversary", 
      icon: <HeartFilled />, 
      color: "#ff1493",
      count: "29",
      image: "💝"
    },
    { 
      label: "Wedding", 
      icon: <HeartFilled />, 
      color: "#dc143c",
      count: "36",
      image: "💒"
    },
    { 
      label: "Sympathy", 
      icon: <HeartFilled />, 
      color: "#ff69b4",
      count: "22",
      image: "🕊️"
    }
  ];

  return (
    <Fragment>
      {/* Main Category Header - Visible on both mobile and desktop */}
      <div style={{
        background: "linear-gradient(135deg, #ff69b4 0%, #ff1493 50%, #dc143c 100%)",
        padding: isMobile ? "16px 12px" : "20px 24px",
        borderRadius: "16px",
        marginBottom: "20px",
        boxShadow: "0 8px 32px rgba(255, 105, 180, 0.3)",
        border: "1px solid rgba(255, 255, 255, 0.2)",
        backdropFilter: "blur(10px)",
        position: "relative",
        overflow: "hidden"
      }}>
        {/* Decorative Elements */}
        <div style={{
          position: "absolute",
          top: "-50px",
          right: "-30px",
          width: "120px",
          height: "120px",
          background: "rgba(255, 255, 255, 0.1)",
          borderRadius: "50%",
        }}></div>
        <div style={{
          position: "absolute",
          bottom: "-30px",
          left: "-30px",
          width: "80px",
          height: "80px",
          background: "rgba(255, 255, 255, 0.1)",
          borderRadius: "50%",
        }}></div>

        {/* Main Content - Always visible */}
        <div style={{
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          justifyContent: "space-between",
          alignItems: isMobile ? "stretch" : "center",
          gap: "16px",
          position: "relative",
          zIndex: 2
        }}>
          {/* Categories Carousel Section - Always visible */}
          <div style={{ 
            flex: 1,
            position: "relative",
            display: "flex",
            alignItems: "center",
            gap: "8px"
          }}>
            {/* Left Arrow - Always visible */}
            <Button
              type="text"
              icon={<LeftOutlined />}
              onClick={scrollLeft}
              style={{
                color: "white",
                background: "rgba(255, 255, 255, 0.2)",
                border: "1px solid rgba(255, 255, 255, 0.3)",
                borderRadius: "50%",
                width: isMobile ? "36px" : "40px",
                height: isMobile ? "36px" : "40px",
                minWidth: isMobile ? "36px" : "40px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                zIndex: 3,
                fontSize: isMobile ? "14px" : "16px"
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "rgba(255, 255, 255, 0.3)";
                e.target.style.transform = "scale(1.1)";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "rgba(255, 255, 255, 0.2)";
                e.target.style.transform = "scale(1)";
              }}
            />

            {/* Categories Carousel with Cards - Always visible */}
            <div 
              ref={scrollContainerRef}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              style={{ 
                display: "flex",
                gap: isMobile ? "10px" : "12px",
                overflowX: "auto",
                scrollBehavior: "smooth",
                padding: isMobile ? "10px 6px" : "12px 8px",
                msOverflowStyle: "none",
                scrollbarWidth: "none",
                flex: 1,
                cursor: "grab",
                '&::-webkit-scrollbar': {
                  display: 'none'
                }
              }}
            >
              {categories.map((item, index) => (
                <Card
                  key={index}
                  hoverable
                  onClick={item.action || (() => {})}
                  style={{
                    minWidth: isMobile ? "130px" : "160px",
                    maxWidth: isMobile ? "130px" : "160px",
                    height: isMobile ? "110px" : "120px",
                    background: index === 0 
                      ? "linear-gradient(135deg, #ff1493, #ff69b4)" 
                      : "rgba(255, 255, 255, 0.15)",
                    border: `1px solid ${item.color}40`,
                    borderRadius: "16px",
                    backdropFilter: "blur(10px)",
                    transition: "all 0.3s ease",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    position: "relative",
                    overflow: "hidden",
                    flexShrink: 0
                  }}
                  bodyStyle={{
                    padding: isMobile ? "12px 8px" : "16px 12px",
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    textAlign: "center"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-4px)";
                    e.currentTarget.style.boxShadow = "0 8px 25px rgba(255, 105, 180, 0.4)";
                    e.currentTarget.style.background = index === 0 
                      ? "linear-gradient(135deg, #ff69b4, #ff1493)" 
                      : "rgba(255, 255, 255, 0.25)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.background = index === 0 
                      ? "linear-gradient(135deg, #ff1493, #ff69b4)" 
                      : "rgba(255, 255, 255, 0.15)";
                  }}
                >
                  {/* Badge - Always visible */}
                  {item.badge && (
                    <Badge 
                      count="HOT" 
                      style={{ 
                        position: "absolute",
                        top: "6px",
                        right: "6px",
                        background: item.color,
                        fontSize: isMobile ? "9px" : "10px",
                        padding: "0 4px",
                        height: isMobile ? "16px" : "18px",
                        lineHeight: isMobile ? "16px" : "18px"
                      }}
                    />
                  )}

                  {/* Icon/Image - Always visible */}
                  <div style={{
                    fontSize: isMobile ? "20px" : "24px",
                    marginBottom: isMobile ? "6px" : "8px",
                    color: index === 0 ? "white" : item.color
                  }}>
                    {item.image}
                  </div>

                  {/* Category Name - Always visible */}
                  <div style={{
                    color: "white",
                    fontSize: isMobile ? "11px" : "13px",
                    fontWeight: "600",
                    marginBottom: "4px",
                    lineHeight: "1.2",
                    textAlign: "center"
                  }}>
                    {item.label}
                  </div>

                  {/* Product Count - Always visible */}
                  <div style={{
                    color: "rgba(255, 255, 255, 0.8)",
                    fontSize: isMobile ? "10px" : "11px",
                    fontWeight: "500"
                  }}>
                    {item.count} items
                  </div>
                </Card>
              ))}
            </div>

            {/* Right Arrow - Always visible */}
            <Button
              type="text"
              icon={<RightOutlined />}
              onClick={scrollRight}
              style={{
                color: "white",
                background: "rgba(255, 255, 255, 0.2)",
                border: "1px solid rgba(255, 255, 255, 0.3)",
                borderRadius: "50%",
                width: isMobile ? "36px" : "40px",
                height: isMobile ? "36px" : "40px",
                minWidth: isMobile ? "36px" : "40px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                zIndex: 3,
                fontSize: isMobile ? "14px" : "16px"
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "rgba(255, 255, 255, 0.3)";
                e.target.style.transform = "scale(1.1)";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "rgba(255, 255, 255, 0.2)";
                e.target.style.transform = "scale(1)";
              }}
            />
          </div>

          {/* Right Section - Filter and Search - Always visible */}
          <Space 
            split={!isMobile && <Divider type="vertical" style={{ borderColor: "rgba(255, 255, 255, 0.3)", height: "24px" }} />}
            wrap
            style={{
              flexShrink: 0,
              justifyContent: isMobile ? "space-between" : "flex-end",
              width: isMobile ? "100%" : "auto",
              marginTop: isMobile ? "12px" : "0"
            }}
          >
            {/* Filter Button - Always visible */}
            <Button
              type="text"
              icon={<FilterOutlined />}
              onClick={handleFilterClick}
              style={{
                color: data.filterListDropdown ? "#ffd700" : "white",
                background: data.filterListDropdown 
                  ? "rgba(255, 215, 0, 0.2)" 
                  : "rgba(255, 255, 255, 0.15)",
                border: data.filterListDropdown 
                  ? "1px solid rgba(255, 215, 0, 0.5)" 
                  : "1px solid rgba(255, 255, 255, 0.2)",
                borderRadius: "20px",
                padding: isMobile ? "10px 14px" : "8px 16px",
                height: "auto",
                fontSize: isMobile ? "12px" : "14px",
                fontWeight: "500",
                backdropFilter: "blur(10px)",
                transition: "all 0.3s ease",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                flex: isMobile ? 1 : "auto",
                justifyContent: "center",
                minWidth: isMobile ? "48%" : "auto"
              }}
              onMouseEnter={(e) => {
                if (!data.filterListDropdown) {
                  e.target.style.background = "rgba(255, 255, 255, 0.25)";
                  e.target.style.transform = "translateY(-1px)";
                }
              }}
              onMouseLeave={(e) => {
                if (!data.filterListDropdown) {
                  e.target.style.background = "rgba(255, 255, 255, 0.15)";
                  e.target.style.transform = "translateY(0)";
                }
              }}
            >
              Filter
              {data.filterListDropdown && (
                <div style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: "#ffd700",
                  marginLeft: "4px"
                }} />
              )}
            </Button>

            {/* Search Button - Always visible */}
            <Button
              type="text"
              icon={<SearchOutlined />}
              onClick={handleSearchClick}
              style={{
                color: data.searchDropdown ? "#ffd700" : "white",
                background: data.searchDropdown 
                  ? "rgba(255, 215, 0, 0.2)" 
                  : "rgba(255, 255, 255, 0.15)",
                border: data.searchDropdown 
                  ? "1px solid rgba(255, 215, 0, 0.5)" 
                  : "1px solid rgba(255, 255, 255, 0.2)",
                borderRadius: "20px",
                padding: isMobile ? "10px 14px" : "8px 16px",
                height: "auto",
                fontSize: isMobile ? "12px" : "14px",
                fontWeight: "500",
                backdropFilter: "blur(10px)",
                transition: "all 0.3s ease",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                flex: isMobile ? 1 : "auto",
                justifyContent: "center",
                minWidth: isMobile ? "48%" : "auto"
              }}
              onMouseEnter={(e) => {
                if (!data.searchDropdown) {
                  e.target.style.background = "rgba(255, 255, 255, 0.25)";
                  e.target.style.transform = "translateY(-1px)";
                }
              }}
              onMouseLeave={(e) => {
                if (!data.searchDropdown) {
                  e.target.style.background = "rgba(255, 255, 255, 0.15)";
                  e.target.style.transform = "translateY(0)";
                }
              }}
            >
              Search
              {data.searchDropdown && (
                <div style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: "#ffd700",
                  marginLeft: "4px"
                }} />
              )}
            </Button>
          </Space>
        </div>
 
         
      </div>

      {/* Dropdown Component - Always visible when categoryListDropdown is true */}
      <ProductCategoryDropdown />
    </Fragment>
  );
};

export default ProductCategory;