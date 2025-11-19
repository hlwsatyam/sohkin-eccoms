import React, { Fragment, useContext, useState, useEffect, useRef } from "react";
import { useHistory } from "react-router-dom";
import { HomeContext } from "./index";
import { getAllCategory } from "../../admin/categories/FetchApi";
import { getAllProduct, productByPrice } from "../../admin/products/FetchApi";
import "./style.css";
 
import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import { Button, Card, Empty, Spin } from "antd";
import SingleProduct from "./SingleProduct";
 
const apiURL = process.env.REACT_APP_API_URL;

// const CategoryList = () => {
//   const history = useHistory();
//   const { data } = useContext(HomeContext);
//   const [categories, setCategories] = useState(null);

//   useEffect(() => {
//     fetchData();
//   }, []);

//   const fetchData = async () => {
//     try {
//       let responseData = await getAllCategory();
//       if (responseData && responseData.Categories) {
//         setCategories(responseData.Categories);
//       }
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   return (
//     <div className={`${data.categoryListDropdown ? "" : "hidden"} my-4`}>
//       <hr />
//       <div className="py-1 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
//         {categories && categories.length > 0 ? (
//           categories.map((item, index) => {
//             return (
//               <Fragment key={index}>
//                 <div
//                   onClick={(e) =>
//                     history.push(`/products/category/${item._id}`)
//                   }
//                   className="col-span-1 m-2 flex flex-col items-center justify-center space-y-2 cursor-pointer"
//                 >
//                   <img
//                     src={`${apiURL}/uploads/categories/${item.cImage}`}
//                     alt="pic"
//                   />
//                   <div className="font-medium">{item.cName}</div>
//                 </div>
//               </Fragment>
//             );
//           })
//         ) : (
//           <div className="text-xl text-center my-4">No Category</div>
//         )}
//       </div>
//     </div>
//   );
// };











 


 

 

const CategoryList = () => {
  const history = useHistory();
  const { data } = useContext(HomeContext);
  const [categories, setCategories] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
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
    fetchData();
  }, []);

  // Auto slide effect
  useEffect(() => {
    if (categories && categories.length > 0) {
      autoSlideRef.current = setInterval(() => {
        scrollRight();
      }, 3000);
    }

    return () => {
      if (autoSlideRef.current) {
        clearInterval(autoSlideRef.current);
      }
    };
  }, [categories]);

  const fetchData = async () => {
    try {
      setLoading(true);
      let responseData = await getAllCategory();
      if (responseData && responseData.Categories) {
        setCategories(responseData.Categories);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      const scrollAmount = isMobile ? 200 : 300;
      scrollContainerRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      setCurrentSlide(prev => Math.max(0, prev - 1));
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current && categories) {
      const scrollAmount = isMobile ? 200 : 300;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      setCurrentSlide(prev => {
        const visibleItems = Math.floor(scrollContainerRef.current.offsetWidth / (isMobile ? 150 : 160));
        const maxSlides = Math.max(0, categories.length - visibleItems);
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
    if (categories && categories.length > 0) {
      autoSlideRef.current = setInterval(() => {
        scrollRight();
      }, 3000);
    }
  };

  // REMOVED THIS CONDITION - Now it will always show when categories are loaded
  // if (!data.categoryListDropdown) return null;

  if (loading) {
    return (
      <div style={{ 
        display: "flex", 
        justifyContent: "center", 
        alignItems: "center", 
        height: "200px",
        background: "linear-gradient(135deg, #fff5f5 0%, #ffe6e6 100%)",
        borderRadius: "16px",
        margin: "16px 0"
      }}>
        <Spin size="large" />
      </div>
    );
  }

  // Don't return null if no categories, show empty state instead
  if (!categories) return null;

  return (
    <div style={{
      background: "linear-gradient(135deg, #fff5f5 0%, #ffe6e6 100%)",
      borderRadius: "16px",
      padding: isMobile ? "16px" : "24px",
      margin: "20px 0",
      boxShadow: "0 4px 20px rgba(255, 105, 180, 0.1)",
      border: "1px solid rgba(255, 105, 180, 0.2)"
    }}>
      {/* Header */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "20px",
        paddingBottom: "16px",
        borderBottom: "2px solid rgba(255, 105, 180, 0.1)"
      }}>
        <h2 style={{
          margin: 0,
          color: "#ff1493",
          fontSize: isMobile ? "20px" : "24px",
          fontWeight: "bold",
          background: "linear-gradient(45deg, #ff1493, #ff69b4)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent"
        }}>
          Browse Categories
        </h2>
        
        {/* Navigation Arrows */}
        <div style={{ display: "flex", gap: "8px" }}>
          <Button
            type="primary"
            icon={<LeftOutlined />}
            onClick={scrollLeft}
            style={{
              background: "linear-gradient(45deg, #ff69b4, #ff1493)",
              border: "none",
              borderRadius: "50%",
              width: isMobile ? "36px" : "40px",
              height: isMobile ? "36px" : "40px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: isMobile ? "14px" : "16px"
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "scale(1.1)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "scale(1)";
            }}
          />
          <Button
            type="primary"
            icon={<RightOutlined />}
            onClick={scrollRight}
            style={{
              background: "linear-gradient(45deg, #ff69b4, #ff1493)",
              border: "none",
              borderRadius: "50%",
              width: isMobile ? "36px" : "40px",
              height: isMobile ? "36px" : "40px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: isMobile ? "14px" : "16px"
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "scale(1.1)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "scale(1)";
            }}
          />
        </div>
      </div>

      {/* Categories Carousel */}
      {categories.length > 0 ? (
        <div style={{ position: "relative" }}>
          <div 
            ref={scrollContainerRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            style={{
              display: "flex",
              gap: isMobile ? "12px" : "16px",
              overflowX: "auto",
              scrollBehavior: "smooth",
              padding: isMobile ? "12px 6px" : "16px 8px",
              msOverflowStyle: "none",
              scrollbarWidth: "none",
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
                onClick={() => history.push(`/products/category/${item._id}`)}
                style={{
                  minWidth: isMobile ? "140px" : "160px",
                  maxWidth: isMobile ? "140px" : "160px",
                  height: isMobile ? "160px" : "180px",
                  background: "white",
                  border: "2px solid rgba(255, 105, 180, 0.2)",
                  borderRadius: "16px",
                  boxShadow: "0 4px 15px rgba(255, 105, 180, 0.1)",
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
                  padding: isMobile ? "16px 10px" : "20px 12px",
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  textAlign: "center"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)";
                  e.currentTarget.style.boxShadow = "0 12px 30px rgba(255, 105, 180, 0.3)";
                  e.currentTarget.style.borderColor = "#ff69b4";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 4px 15px rgba(255, 105, 180, 0.1)";
                  e.currentTarget.style.borderColor = "rgba(255, 105, 180, 0.2)";
                }}
              >
                {/* Category Image */}
                <div style={{
                  width: isMobile ? "70px" : "80px",
                  height: isMobile ? "70px" : "80px",
                  borderRadius: "50%",
                  overflow: "hidden",
                  marginBottom: isMobile ? "10px" : "12px",
                  border: "3px solid rgba(255, 105, 180, 0.2)",
                  padding: "4px",
                  background: "linear-gradient(45deg, #ff69b4, #ff1493)"
                }}>
                  <img
                    src={`${apiURL}/uploads/categories/${item.cImage}`}
                    alt={item.cName}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      borderRadius: "50%",
                      background: "white"
                    }}
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/80?text=🌹";
                      e.target.style.background = "linear-gradient(45deg, #ff69b4, #ff1493)";
                      e.target.style.color = "white";
                      e.target.style.display = "flex";
                      e.target.style.alignItems = "center";
                      e.target.style.justifyContent = "center";
                      e.target.style.fontSize = isMobile ? "20px" : "24px";
                    }}
                  />
                </div>

                {/* Category Name */}
                <div style={{
                  color: "#ff1493",
                  fontSize: isMobile ? "13px" : "14px",
                  fontWeight: "600",
                  marginBottom: "4px",
                  lineHeight: "1.2",
                  textAlign: "center"
                }}>
                  {item.cName}
                </div>

                {/* View Products Text */}
                <div style={{
                  color: "#666",
                  fontSize: isMobile ? "10px" : "11px",
                  fontWeight: "500",
                  background: "rgba(255, 105, 180, 0.1)",
                  padding: "4px 8px",
                  borderRadius: "12px",
                  marginTop: "4px"
                }}>
                  View Products
                </div>

                {/* Hover Effect Overlay */}
                <div style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: "linear-gradient(45deg, rgba(255, 105, 180, 0.1), rgba(255, 20, 147, 0.1))",
                  opacity: 0,
                  transition: "opacity 0.3s ease",
                  pointerEvents: "none"
                }} />
              </Card>
            ))}
          </div>

          {/* Progress Dots */}
          {categories.length > 4 && (
            <div style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "6px",
              marginTop: "20px"
            }}>
              {Array.from({ length: Math.ceil(categories.length / 4) }).map((_, index) => (
                <div
                  key={index}
                  style={{
                    width: index === currentSlide ? "20px" : "8px",
                    height: "8px",
                    borderRadius: "4px",
                    background: index === currentSlide ? 
                      "linear-gradient(45deg, #ff69b4, #ff1493)" : 
                      "rgba(255, 105, 180, 0.3)",
                    transition: "all 0.3s ease",
                    cursor: "pointer"
                  }}
                  onClick={() => {
                    if (scrollContainerRef.current) {
                      const scrollAmount = index * (isMobile ? 200 : 300);
                      scrollContainerRef.current.scrollTo({ left: scrollAmount, behavior: 'smooth' });
                      setCurrentSlide(index);
                    }
                  }}
                />
              ))}
            </div>
          )}
        </div>
      ) : (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={
            <span style={{ color: "#ff1493", fontSize: "16px" }}>
              No Categories Available
            </span>
          }
          style={{
            padding: "40px 0",
            background: "rgba(255, 255, 255, 0.5)",
            borderRadius: "12px"
          }}
        />
      )}
    </div>
  );
};

 









const FilterList = () => {
  const { data, dispatch } = useContext(HomeContext);
  const [range, setRange] = useState(0);

  const rangeHandle = (e) => {
    setRange(e.target.value);
    fetchData(e.target.value);
  };

  const fetchData = async (price) => {
    if (price === "all") {
      try {
        let responseData = await getAllProduct();
        if (responseData && responseData.Products) {
          dispatch({ type: "setProducts", payload: responseData.Products });
        }
      } catch (error) {
        console.log(error);
      }
    } else {
      dispatch({ type: "loading", payload: true });
      try {
        setTimeout(async () => {
          let responseData = await productByPrice(price);
          if (responseData && responseData.Products) {
            console.log(responseData.Products);
            dispatch({ type: "setProducts", payload: responseData.Products });
            dispatch({ type: "loading", payload: false });
          }
        }, 700);
      } catch (error) {
        console.log(error);
      }
    }
  };

  const closeFilterBar = () => {
    fetchData("all");
    dispatch({ type: "filterListDropdown", payload: !data.filterListDropdown });
    setRange(0);
  };

  return (
    <div className={`${data.filterListDropdown ? "" : "hidden"} my-4`}>
      <hr />
      <div className="w-full flex flex-col">
        <div className="font-medium py-2">Filter by price</div>
        <div className="flex justify-between items-center">
          <div className="flex flex-col space-y-2  w-2/3 lg:w-2/4">
            <label htmlFor="points" className="text-sm">
              Price (between 0 and 10$):{" "}
              <span className="font-semibold text-yellow-700">{range}.00$</span>{" "}
            </label>
            <input
              value={range}
              className="slider"
              type="range"
              id="points"
              min="0"
              max="1000"
              step="10"
              onChange={(e) => rangeHandle(e)}
            />
          </div>
          <div onClick={(e) => closeFilterBar()} className="cursor-pointer">
            <svg
              className="w-8 h-8 text-gray-700 hover:bg-gray-200 rounded-full p-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

const Search = () => {
  const { data, dispatch } = useContext(HomeContext);
  const [search, setSearch] = useState("");
  const [productArray, setPa] = useState(null);

  const searchHandle = (e) => {
    setSearch(e.target.value);
    fetchData();
    dispatch({
      type: "searchHandleInReducer",
      payload: e.target.value,
      productArray: productArray,
    });
  };

  const fetchData = async () => {
    dispatch({ type: "loading", payload: true });
    try {
      setTimeout(async () => {
        let responseData = await getAllProduct();
        if (responseData && responseData.Products) {
          setPa(responseData.Products);
          dispatch({ type: "loading", payload: false });
        }
      }, 700);
    } catch (error) {
      console.log(error);
    }
  };

  const closeSearchBar = () => {
    dispatch({ type: "searchDropdown", payload: !data.searchDropdown });
    fetchData();
    dispatch({ type: "setProducts", payload: productArray });
    setSearch("");
  };

  return (
    <div
      className={`${
        data.searchDropdown ? "" : "hidden"
      } my-4 flex items-center justify-between`}
    >
      <input
        value={search}
        onChange={(e) => searchHandle(e)}
        className="px-4 text-xl py-4 focus:outline-none"
        type="text"
        placeholder="Search products..."
      />
      <div onClick={(e) => closeSearchBar()} className="cursor-pointer">
        <svg
          className="w-8 h-8 text-gray-700 hover:bg-gray-200 rounded-full p-1"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </div>
    </div>
  );
};

const ProductCategoryDropdown = (props) => {
  return (
    <Fragment> <FilterList />
      <Search />

 <section className="m-4 border-t-2 md:mx-8 md:my-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        <SingleProduct />
      </section>

      <CategoryList />
     
    </Fragment>
  );
};

export default ProductCategoryDropdown;
