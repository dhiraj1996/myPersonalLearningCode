import React, { useState } from "react";
import NavBarPage from "../NavBarPage";
import homeIcon from "../../assets/home.svg";
import { Link, useLocation, useNavigate } from "react-router-dom";
import blank from "/blankUser.png";
import { MdPhoneIphone } from "react-icons/md";
import { PiAddressBook } from "react-icons/pi";
import ProductAgreement from "./ProductAgreement";
import Agreement from "../agreement";

const FormPageV3 = () => {
  const envUrl = import.meta.env.VITE_API_IMG_URL;
  const navigate = useNavigate();
  const location = useLocation();
  const productData = location.state?.productData;
  const dataAstro = location.state?.dataAstro;
  const [showAgreement, setShowAgreement] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState([]);
  console.log(dataAstro);
  // console.log(productData);
  const selectedAddress = location.state?.selectedAddress;

  // console.log(selectedAddress);
  const gstPercent = Number(productData?.gst);
  const price = Number(productData?.price_inr);
  const gstPrice = (price * gstPercent) / 100;
  const totalPrice = gstPrice + price;

  const handleProceed = () => {
    // const pData = productData;
    // console.log("pdata", pData);
    const product_type = productData?.category?.shop_id === 1 ? "10" : "1";
    const amount = parseFloat(productData?.price_inr || 0);
    const gstPercent = Number(productData?.gst || 18);
    const totalAmount = amount + (amount * gstPercent) / 100;

    const data = {
      type: product_type,
      product_id: productData?.divine_product?.id,
      amount: totalAmount.toFixed(2), // GST સાથે કુલ amount
      gst: gstPercent,
      astrologer_id: productData?.astrologer_id,
    };

    setSelectedProduct(data);
    setShowAgreement(true);
  };

  const closeAgreement = () => {
    setShowAgreement(false);
    setSelectedProduct(null);
  };

  // const handleProceed = () => {
  //   setshowAgreement((prev) => !prev );
  //   console.log("Button clicked")
  // }

  return (
    <>
      <NavBarPage />
      <div className="relative mx-6 lg:mx-11 xl:mx-40 pt-5 lg:pt-8">
        <div className="flex items-center gap-2 md:gap-3 lg:gap-4 font-medium mb-5 lg:mb-8">
          {/* Home icon or back arrow */}
          <Link to="/">
            <img src={homeIcon} alt="home" className="w-4 md:w-6" />
            {/* <span className="md:hidden text-[24px] font-light">&lt;</span> */}
          </Link>
          <span className="">&gt;</span>
          <Link
            onClick={() => navigate(-1)}
            className="text-xs md:text-[15px] text-gray-500 cursor-pointer"
          >
            Shop
          </Link>
          <span className="">&gt;</span>
          {/* <span className="">&lt;</span> */}
          <span className="text-xs md:text-[15px]">Product Summary</span>
        </div>

        <div className="flex justify-start items-center gap-8">
          <div className="flex-1 hidden lg:block">
            <h1 className="text-7xl lg:text-9xl font-extrabold leading-none text-transparent stroke-text">
              Product
            </h1>

            <h1 className="text-6xl lg:text-8xl font-extrabold leading-none mt-2 text-[#ef5862]">
              Summary
            </h1>
          </div>

          <div className="flex-1 w-full mx-auto">
            {/* //Product Summary Card Stars here// */}
            <div className="flex flex-col space-y-4 shadow-sm shadow-primary px-2 py-3 rounded-lg">
              <div className="flex justify-between items-center gap-2 md:gap-4 ">
                <img
                  src={envUrl + productData?.banner_image}
                  className="max-h-20 lg:max-h-28 rounded-xl "
                  alt="product"
                />
                <p className="text-sm lg:text-lg">{productData?.name} x 1</p>
                <p className="font-semibold">₹{productData?.price_inr}</p>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">Gst with {gstPercent}%</span>
                <span className="font-semibold">₹{gstPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">Total Amount</span>
                <span className="font-semibold">₹{totalPrice.toFixed(2)}</span>
              </div>
            </div>
            {/* //Product Summary Card Ends here// */}

            {/* Adress Card starts here  */}
            <div className="my-8 rounded-xl shadow-sm shadow-primary px-2 py-3 ">
              <div className="flex justify-between mb-3">
                <p className="font-semibold">
                  {selectedAddress?.address_title || "Address"}
                </p>
              </div>

              <div className="flex gap-2 items-start">
                <PiAddressBook className="shrink-0" />
                <p className="text-sm">
                  {selectedAddress?.flat_no}, {selectedAddress?.locality},{" "}
                  {selectedAddress?.city} - {selectedAddress?.pincode}
                </p>
              </div>

              <div className="flex justify-between items-center mt-2">
                <div className="flex items-center gap-2">
                  <MdPhoneIphone />
                  <p>{selectedAddress?.phone_no}</p>
                </div>
              </div>
            </div>
            {/* Address Card Ends here  */}

            <button
              className="w-full bg-primary text-xl text-white px-3 py-4 rounded-lg"
              onClick={handleProceed}
            >
              Proceed to pay - ₹{totalPrice.toFixed(2)}
            </button>
          </div>
          {showAgreement && (
            <ProductAgreement
              data={selectedProduct}
              onCancel={closeAgreement}
              address={selectedAddress}
            />
          )}
        </div>
      </div>
    </>
  );
};

export default FormPageV3;
