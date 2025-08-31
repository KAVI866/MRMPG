import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

// ✅ Reusable Styled Select Component
const StyledSelect = ({ children, value, onChange }) => {
  return (
    <div className="relative w-full">
      <select
        value={value}
        onChange={onChange}
        className="w-full appearance-none p-3 border rounded-lg bg-white 
                   text-gray-700 focus:ring-2 focus:ring-primary focus:border-primary 
                   transition shadow-sm"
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

export const Registration = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
    userlocation:"",
    email: "",
    location: "",
    work: "",
    aadhar: null,
    photo: null,
    plan: "",
  });

  const [errors, setErrors] = useState({});

  // ✅ Validation
// ✅ Validation
const validateStep1 = () => {
  let newErrors = {};
  if (formData.name.length <= 2)
    newErrors.name = "Name must be more than 2 characters";
  if (!formData.age || formData.age <= 15)
    newErrors.age = "Age must be greater than 15";
  if (!formData.gender) newErrors.gender = "Please select gender";
  if (!/^\d{10}$/.test(formData.phone))
    newErrors.phone = "Phone must be 10 digits";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
    newErrors.email = "Enter valid email";
  if (!/^[a-zA-Z0-9\s,.-]+$/.test(formData.userlocation) || formData.userlocation.length < 3) 
    newErrors.userlocation = "Address must contain only letters, numbers, spaces, or , . - and be at least 3 characters";
  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};


  const validateStep2 = () => {
    let newErrors = {};
    if (!formData.location) newErrors.location = "Select location";
    if (!formData.work) newErrors.work = "Select work type";
    if (!formData.aadhar) newErrors.aadhar = "Upload Aadhar";
    if (!formData.photo) newErrors.photo = "Upload photo";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep3 = () => {
    let newErrors = {};
    if (!formData.plan) newErrors.plan = "Select plan";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) setStep(2);
    if (step === 2 && validateStep2()) setStep(3);
  };

  const handleRegister = () => {
    if (validateStep3()) {
      window.location.href = "/thank-you"; // replace with your redirect
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white rounded-2xl shadow-xl grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* LEFT SIDE: Form */}
      <div >
        <h2 className="text-3xl font-bold mb-6 text-primary">
          Registration Form
        </h2>

        {/* Progress Steps */}
        <div className="flex justify-between mb-8">
          {["Personal", "ID", "Plan"].map((label, index) => {
            const current = index + 1;
            return (
              <div key={label} className="flex-1 text-center">
                <span
                  className={`block w-10 h-10 mx-auto rounded-full flex items-center justify-center mb-2 text-white font-bold 
                  ${step >= current ? "bg-primary" : "bg-gray-300"}`}
                >
                  {current}
                </span>
                <p
                  className={`${
                    step === current
                      ? "text-primary font-semibold"
                      : "text-gray-500"
                  }`}
                >
                  {label}
                </p>
              </div>
            );
          })}
        </div>

        {/* Step 1: Personal Details */}
        {step === 1 && (
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Enter your name"
              value={formData.name}
              onChange={(e) => {
                setFormData({ ...formData, name: e.target.value });
                setErrors((prev) => ({ ...prev, name: "" }));
              }}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary"
            />
            {errors.name && (
              <p className="text-red-500 text-sm">{errors.name}</p>
            )}

            <input
              type="number"
              placeholder="Enter your age"
              value={formData.age}
              onChange={(e) => {
                setFormData({ ...formData, age: e.target.value });
                setErrors((prev) => ({ ...prev, age: "" }));
              }}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary"
            />
            {errors.age && <p className="text-red-500 text-sm">{errors.age}</p>}

             <input
              type="text"
              placeholder="Enter your address"
              value={formData.userlocation}
              onChange={(e) => {
                setFormData({ ...formData, userlocation: e.target.value });
                setErrors((prev) => ({ ...prev, userlocation: "" }));
              }}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary"
            />
            {errors.userlocation && (
              <p className="text-red-500 text-sm">{errors.userlocation}</p>
            )}
            
            <StyledSelect
              value={formData.gender}
              onChange={(e) => {
                setFormData({ ...formData, gender: e.target.value });
                setErrors((prev) => ({ ...prev, gender: "" }));
              }}
            >
              <option value="" className="bg-gray-100 text-gray-500">
                Choose Gender
              </option>
              <option className="bg-primary text-white">Male</option>
              <option className="bg-blue-100 text-blue-600">Female</option>
              <option className="bg-purple-100 text-purple-600">Other</option>
            </StyledSelect>
            {errors.gender && (
              <p className="text-red-500 text-sm">{errors.gender}</p>
            )}

            {errors.gender && (
              <p className="text-red-500 text-sm">{errors.gender}</p>
            )}

            <input
              type="text"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={(e) => {
                setFormData({ ...formData, phone: e.target.value });
                setErrors((prev) => ({ ...prev, phone: "" }));
              }}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary"
            />
            {errors.phone && (
              <p className="text-red-500 text-sm">{errors.phone}</p>
            )}

            <input
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={(e) => {
                setFormData({ ...formData, email: e.target.value });
                setErrors((prev) => ({ ...prev, email: "" }));
              }}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary"
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email}</p>
            )}

            <button
              onClick={handleNext}
              className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary transition"
            >
              Next
            </button>
          </div>
        )}

        {/* Step 2: Identification */}
        {step === 2 && (
          <div className="space-y-3">
            <StyledSelect
              value={formData.location}
              onChange={(e) => {
                setFormData({ ...formData, location: e.target.value });
                setErrors((prev) => ({ ...prev, location: "" }));
              }}
            >
              <option value="" className="bg-gray-100 text-gray-500">
                Select Location
              </option>
              <option className="bg-primary text-white">Hyderabad</option>
              <option className="bg-blue-100 text-blue-600">Bangalore</option>
              <option className="bg-purple-100 text-purple-600">Delhi</option>
            </StyledSelect>
            {errors.location && (
              <p className="text-red-500 text-sm">{errors.location}</p>
            )}

            <StyledSelect
              value={formData.work}
              onChange={(e) => {
                setFormData({ ...formData, work: e.target.value });
                setErrors((prev) => ({ ...prev, work: "" }));
              }}
            >
              <option value="" className="bg-gray-100 text-gray-500">
                Select Work
              </option>
              <option className="bg-primary text-white">IT</option>
              <option className="bg-blue-100 text-blue-600">Banking</option>
              <option className="bg-purple-100 text-purple-600">
                Marketing
              </option>
              <option className="bg-purple-100 text-blue-500">Other</option>
            </StyledSelect>
            {errors.work && (
              <p className="text-red-500 text-sm">{errors.work}</p>
            )}

            <input
              type="file"
              onChange={(e) => {
                setFormData({ ...formData, aadhar: e.target.files[0] });
                setErrors((prev) => ({ ...prev, aadhar: "" }));
              }}
              className="w-full p-3 border rounded-lg"
            />
            {errors.aadhar && (
              <p className="text-red-500 text-sm">{errors.aadhar}</p>
            )}

            <input
              type="file"
              onChange={(e) => {
                setFormData({ ...formData, photo: e.target.files[0] });
                setErrors((prev) => ({ ...prev, photo: "" }));
              }}
              className="w-full p-3 border rounded-lg"
            />
            {errors.photo && (
              <p className="text-red-500 text-sm">{errors.photo}</p>
            )}

            <button
              onClick={handleNext}
              className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary transition"
            >
              Next
            </button>
          </div>
        )}

        {/* Step 3: Plan Details */}
        {step === 3 && (
          <div className="space-y-3">
            <label className="block p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
              <input
                type="radio"
                name="plan"
                value="short"
                checked={formData.plan === "short"}
                onChange={(e) => {
                  setFormData({ ...formData, plan: e.target.value });
                  setErrors((prev) => ({ ...prev, plan: "" }));
                }}
                className="mr-2"
              />
              Short Term Accommodation
              <p className="text-sm text-gray-500">
                Ideal for temporary stays such as vacations, exams, or business
                trips. Duration: 1–2 weeks.
              </p>
            </label>

            <label className="block p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
              <input
                type="radio"
                name="plan"
                value="long"
                checked={formData.plan === "long"}
                onChange={(e) => {
                  setFormData({ ...formData, plan: e.target.value });
                  setErrors((prev) => ({ ...prev, plan: "" }));
                }}
                className="mr-2"
              />
              Long Term Accommodation
              <p className="text-sm text-gray-500">
                Perfect for extended accommodation like job postings, studies,
                or relocation. Duration: 1 month or more.
              </p>
            </label>

            {errors.plan && (
              <p className="text-red-500 text-sm">{errors.plan}</p>
            )}

            <button
              onClick={handleRegister}
              className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition"
            >
              Register
            </button>
          </div>
        )}
      </div>

      {/* RIGHT SIDE: Image */}
      <div className="hidden md:block">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=80"
          alt="Modern PG Room"
          className="rounded-2xl shadow-lg h-full object-cover"
        />
      </div>
    </div>
  );
};
