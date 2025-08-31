import { useContext, useState } from "react";
import { ChevronDown } from "react-feather";
import { AppContext } from "../context/AppContext";

const StyledSelect = ({ name, value, onChange, children }) => {
  return (
    <div className="relative w-full">
      <select
        name={name}
        value={value}
        onChange={onChange}
        className="w-full appearance-none p-3 border rounded-lg bg-white 
                   text-gray-700 focus:ring-2 focus:ring-primary
                   transition shadow-sm outline-none"
      >
        {children}
      </select>
      <ChevronDown
        className="absolute right-3 top-1/2 -translate-y-1/2 
                              text-gray-500 pointer-events-none"
      />
    </div>
  );
};

export const Payment = () => {
  const [form, setForm] = useState({
    memberId: "",
    roomNo: "",
    firstname:"",
    pgType: "",
    pgLocation: "",
  });
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    
     window.location.href = "/thank-you";
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-gray-100">
      {/* Left side - Form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md space-y-4"
        >
          <h1 className="text-2xl font-bold text-center text-primary">
            Payment Form
          </h1>

          <input
            type="text"
            name="memberId"
            placeholder="Member ID"
            value={form.memberId}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary outline-none"
            required
          />
           <input
            type="text"
            name="firstname"
            placeholder="First Name"
            value={form.firstname}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary outline-none"
            required
          />
          <input
            type="number"
            name="roomNo"
            placeholder="Room No"
            value={form.roomNo}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary outline-none"
            required
          />

          <StyledSelect name="pgType" value={form.pgType} onChange={handleChange}>
            <option value="">Select PG Type</option>
            <option value="Men">Men's</option>
            <option value="Women">Women's</option>
          </StyledSelect>

          <StyledSelect
            name="pgLocation"
            value={form.pgLocation}
            onChange={handleChange}
            
          >
            <option  value="">Select PG Location</option>
            <option  value="Koramangala">Koramangala</option>
            <option  value="Indiranagar">Indiranagar</option>
            <option  value="Whitefield">Whitefield</option>
            <option  value="HSR Layout">HSR Layout</option>
            <option  value="Electronic City">Electronic City</option>
            <option  value="Marathahalli">Marathahalli</option>
            <option  value="BTM Layout">BTM Layout</option>
          </StyledSelect>

          <button
            type="submit"
            className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-[#c32e3a] transition-all duration-200"
          >
            Submit Payment
          </button>
        </form>
      </div>

      {/* Right side - Image */}
      <div className="flex-1 hidden lg:flex items-center justify-center ">
        <img
          src="data:image/jpeg;base64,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"
          alt="Payment illustration"
          className="w-full h-full object-cover rounded-xl shadow-lg"
        />
      </div>
    </div>
  );
};
