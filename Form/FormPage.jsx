import React, { useEffect, useState } from "react";
import NavBarPage from "../NavBarPage";
import Authapi from "../../Server/Authapi";
import { RiDeleteBinLine, RiEditFill } from "react-icons/ri";
import { PiAddressBook } from "react-icons/pi";
import { MdPhoneIphone } from "react-icons/md";

const initialForm = {
  address_id: "",
  address_title: "",
  flat_no: "",
  locality: "",
  landmark: "",
  city: "",
  state: "",
  pincode: "",
  phone_no: "",
};

const FormPage = () => {
  const [addressList, setAddressList] = useState([]);
  const [loading, setLoading] = useState(true);

  console.log(addressList);

  const [isAdding, setIsAdding] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState(initialForm);

  // ✅ Fetch Address
  const fetchAddress = async () => {
    try {
      setLoading(true);
      const res = await Authapi.getUserAddress();
      if (res.status_code === 200) {
        const addresses = res?.data?.addresses || [];
        setAddressList(addresses);
                // setAddressList(res?.data);

        if (addresses.length === 0) {
          setIsAdding(true); // show form if empty
        }
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAddress();
  }, []);

  // ✅ Handle Input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Add / Update Address
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      address_id: isEditing ? formData.address_id : "",
      address_title: formData.address_title.trim(),
      flat_no: formData.flat_no.trim(),
      locality: formData.locality.trim(),
      landmark: formData.landmark.trim(),
      city: formData.city.trim(),
      state: formData.state.trim(),
      pincode: formData.pincode.trim(),
      phone_no: formData.phone_no.trim(),
      alternate_phone_no: "",
    };

    try {
      await Authapi.saveUserAddress(payload);

      setFormData(initialForm);
      setIsAdding(false);
      setIsEditing(false);

      fetchAddress(); // refresh list
    } catch (err) {
      console.log(err);
    }
  };

  // ✅ Delete
  const handleDelete = async (id) => {
    try {
      await Authapi.deleteUserAddress({ address_id: id });
      fetchAddress();
    } catch (err) {
      console.log(err);
    }
  };

  // ✅ Edit
  const handleEdit = (item) => {
    setFormData(item);
    setIsEditing(true);
    setIsAdding(true);
  };

  return (
    <>
      <NavBarPage />

      <div className="mx-6 lg:mx-11 xl:mx-40 pt-5 lg:pt-8">
        {/* ================= ADDRESS LIST ================= */}
        {!isAdding && addressList.length > 0 && (
          <>
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-lg font-semibold">Your Addresses</h2>
              <button
                onClick={() => setIsAdding(true)}
                className="bg-primary text-white px-3 py-1 rounded-lg"
              >
                Add New
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {addressList.map((item) => (
                <div
                  key={item.address_id}
                  className="shadow px-3 py-3 rounded-xl"
                >
                  <div className="flex justify-between mb-3">
                    <p className="font-semibold">{item.address_title}</p>

                    <div className="flex gap-4">
                      <RiDeleteBinLine
                        onClick={() => handleDelete(item.address_id)}
                        className="text-red-600 cursor-pointer"
                      />
                      <RiEditFill
                        onClick={() => handleEdit(item)}
                        className="cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2 items-center">
                    <PiAddressBook />
                    <p className="text-sm">
                      {item.flat_no}, {item.locality}, {item.city} -{" "}
                      {item.pincode}
                    </p>
                  </div>

                  <div className="flex justify-between items-center mt-2">
                    <div className="flex items-center gap-2">
                      <MdPhoneIphone />
                      <p>{item.phone_no}</p>
                    </div>

                    <button className="bg-primary text-white px-2 py-1 rounded">
                      Select
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ================= FORM ================= */}
        {(isAdding || addressList.length === 0) && (
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-2xl mx-auto space-y-4 my-10"
          >
            <h2 className="text-xl font-semibold">
              {isEditing ? "Update Address" : "Add Address"}
            </h2>

            {[
              { label: "Address Title", name: "address_title" },
              { label: "Flat No", name: "flat_no" },
              { label: "Locality", name: "locality" },
              { label: "Landmark", name: "landmark" },
              { label: "City", name: "city" },
              { label: "State", name: "state" },
              { label: "Pincode", name: "pincode" },
              { label: "Phone No", name: "phone_no" },
            ].map((field) => (
              <div key={field.name}>
                <label className="block mb-1 text-sm font-medium">
                  {field.label}
                </label>
                <input
                  type="text"
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary"
                />
              </div>
            ))}

            <button className="w-full bg-primary text-white py-2 rounded-lg">
              {isEditing ? "Update Address" : "Proceed"}
            </button>
          </form>
        )}
      </div>
    </>
  );
};

export default FormPage;