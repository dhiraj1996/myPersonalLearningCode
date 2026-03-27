import React, { useEffect, useState } from 'react'
import NavBarPage from '../NavBarPage'
import Authapi from '../../Server/Authapi';
import { RiDeleteBinLine } from "react-icons/ri";
import { RiEditFill } from "react-icons/ri";
import { PiAddressBook } from "react-icons/pi";
import { MdPhoneIphone } from "react-icons/md";

const FormPage = () => {
 const [address, setAddress] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAddress = async() => {
      try {
        setLoading(true)
        const response = await Authapi.getUserAddress();
        if(response.status_code === 200){
          setAddress(response?.data?.addresses);
        }
      } catch (error) {

      }finally{
        setLoading(false)
      }
    }
    fetchAddress();
   },[])

  return (
    <>
      <NavBarPage />
      <div className="mx-6 lg:mx-11 xl:mx-40 pt-5 lg:pt-8">
        {/* {address ? (

        )} */}
        <div className="my-5 lg:my-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="shadow px-2 py-2 flex flex-col rounded-xl">
            <div className="flex justify-between mb-4">
              <p>Ghar</p>
              <div className="inline-flex gap-5">
                <RiDeleteBinLine className="text-red-700 text-xl" />
                <RiEditFill className="text-xl" />
              </div>
            </div>
            <div className="inline-flex gap-2 justify-start items-center">
              <PiAddressBook />
              <p>address adress adree - pincode</p>
            </div>
            <div className="inline-flex gap-2 justify-between items-center">
              <div className="inline-flex justify-start items-center">
                <MdPhoneIphone />

                <p>673473683467</p>
              </div>
              <div>
                <button className="bg-primary text-white px-2 py-1 rounded-xl">
                  Select
                </button>
              </div>
            </div>
          </div>
        </div>

        <form className="w-full max-w-2xl mx-auto space-y-4 my-10">
          <h2 className="text-xl font-semibold mb-4">Address Details</h2>

          {/* Address Title */}
          <div>
            <label className="block mb-1 text-sm font-medium">
              Address Title
            </label>
            <input
              type="text"
              placeholder="Address Title"
              className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Flat No */}
          <div>
            <label className="block mb-1 text-sm font-medium">Flat No</label>
            <input
              type="text"
              placeholder="Enter flat number"
              className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Locality */}
          <div>
            <label className="block mb-1 text-sm font-medium">Locality</label>
            <input
              type="text"
              placeholder="Enter locality"
              className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Landmark */}
          <div>
            <label className="block mb-1 text-sm font-medium">Landmark</label>
            <input
              type="text"
              placeholder="Enter landmark"
              className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* City */}
          <div>
            <label className="block mb-1 text-sm font-medium">City</label>
            <input
              type="text"
              placeholder="Enter city"
              className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* State */}
          <div>
            <label className="block mb-1 text-sm font-medium">
              State/Province
            </label>
            <input
              type="text"
              placeholder="Enter state"
              className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Pincode */}
          <div>
            <label className="block mb-1 text-sm font-medium">Pincode</label>
            <input
              type="number"
              placeholder="Enter pincode"
              className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Phone Number */}
          <div>
            <label className="block mb-1 text-sm font-medium">Phone No</label>
            <input
              type="tel"
              placeholder="Enter phone number"
              className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-primary text-white py-2 rounded-lg font-medium hover:bg-priHover transition"
          >
            Proceed
          </button>
        </form>
      </div>
    </>
  );
}

export default FormPage
