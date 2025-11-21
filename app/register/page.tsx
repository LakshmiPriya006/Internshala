"use client";

import { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import LogoutButton from "@/app/employers/logout/page";

export default function MultiStepForm() {
  const router = useRouter();
  type ValidationErrors = Partial<Record<FieldName, string>>;
  const [step, setStep] = useState(1);
  const [validationErrors, setValidationErrors] = useState<ValidationErrors>({});

  useEffect(() => {
    const savedData = localStorage.getItem("formData");
    if (savedData) {
      setFormData(JSON.parse(savedData));
    }
  }, []);

  const genderOptions = [
    { label: "Female", value: "female", img: "https://internshala.com/static/images/student/profile/gender-female.svg" },
    { label: "Male", value: "male", img: "https://internshala.com/static/images/student/profile/gender-male.svg" },
    { label: "Others", value: "others", img: "https://internshala.com/static/images/student/profile/gender-others.svg" }
  ];

  const languages = ["english", "hindi", "telugu", "tamil", "marathi", "french", "japanese"];

  const types = ["college student", "fresher", "working professional", "school student"];

  const schoolClasses = [
    { label: "Class XII", value: "class 12" },
    { label: "Class XI", value: "class 11" },
    { label: "Class X or Below", value: "class 10 or below" }
  ];

  const courses = [
    { label: "B.Tech", value: "btech" },
    { label: "B.Sc", value: "bsc" },
    { label: "Others", value: "others" },
  ];

  const currentYear = new Date().getFullYear();
  const yearOptions = Array.from({ length: 40 }, (_, i) => currentYear - i);
  const endyearOptions = Array.from({ length: 50 }, (_, i) => currentYear + 10 - i)

  type CollegeDetails = {
    name: string;
    course: string;
    stream: string;
    startYear: string;
    endYear: string;
  };

  type SchoolDetails = {
    classLevel: string;
  };

  type ProfessionalDetails = {
    yearsOfExperience: string;
    education: {
      collegeName: string;
      course: string;
      stream: string;
      startYear: string;
      endYear: string;
    };
  };

  type FormData = {
    firstname: string;
    lastname: string;
    email: string;
    password: string;
    contact: string;
    city: string;
    gender: string;
    languages: string[];
    type: string;
    areaInterest: string;
    careerInterest: string[];
    typeOfWork: string;
    preferredLocation: string;
    collegeDetails: CollegeDetails;
    schoolDetails: SchoolDetails;
    professionalDetails: ProfessionalDetails;
  };

  const [formData, setFormData] = useState<FormData>({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    contact: "",
    city: "",
    gender: "",
    languages: [],
    type: "",
    areaInterest: "",
    careerInterest: [],
    typeOfWork: "",
    preferredLocation: "",
    collegeDetails: {
      name: "",
      course: "",
      stream: "",
      startYear: "",
      endYear: "",
    },
    schoolDetails: {
      classLevel: "",
    },
    professionalDetails: {
      yearsOfExperience: "",
      education: {
        collegeName: "",
        course: "",
        stream: "",
        startYear: "",
        endYear: "",
      },
    },
  });

  type FieldName =
    | "firstname"
    | "lastname"
    | "email"
    | "password"
    | "contact"
    | "city"
    | "collegeName"
    | "name"
    | "stream"
    | "startYear"
    | "endYear"
    | "yearsOfExperience"
    | "areaInterest";

  type AdditionalData = {
    startYear?: string;
    endYear?: string;
  };

  const validateField = (
    name: FieldName,
    value: string,
    additionalData: AdditionalData = {}
  ) => {
    let error = "";

    switch (name) {
      case "firstname":
        if (!value.trim()) error = "*Required";
        break;
      case "email":
        if (!value.trim()) {
          error = "*Required";
        } else if (!value.includes("@")) {
          error = "@ is required";
        }
        break;
      case "password":
        if (!value.trim()) {
          error = "*Required";
        } else if (value.length < 6) {
          error = "Password must be at least 6 characters";
        } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(value)) {
          error = "Password must contain uppercase, lowercase and number";
        }
        break;
      case "contact":
        if (!value.trim()) {
          error = "*Required";
        } else if (value.length !== 10) {
          error = "10 digits are required";
        }
        break;
      case "city":
        if (!value.trim()) error = "*Required";
        break;
      case "lastname":
        if (!value.trim()) error = "*Required";
        break;
      case "collegeName":
      case "name":
        if (!value.trim()) error = "*Required";
        break;
      case "stream":
        if (!value.trim()) error = "*Required";
        break;
      case "startYear":
        if (!value.trim()) {
          error = "*Required";
        } else if (additionalData.endYear && parseInt(value) > parseInt(additionalData.endYear)) {
          error = "Start year should be less than end year";
        }
        break;
      case "endYear":
        if (!value.trim()) {
          error = "*Required";
        } else if (additionalData.startYear && parseInt(additionalData.startYear) > parseInt(value)) {
          error = "End year should be greater than start year";
        }
        break;
      case "yearsOfExperience":
        if (!value.trim()) error = "*Required";
        break;
      case "areaInterest":
        if (!value.trim()) error = "*Required";
        break;
    }

    return error;
  };

  const handleBlur = (fieldName: FieldName, value: string, additionalData: AdditionalData = {}) => {
    const error = validateField(fieldName, value, additionalData);
    setValidationErrors(prev => ({
      ...prev,
      [fieldName]: error
    }));
  };


  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (validationErrors[name as FieldName]) {
      setValidationErrors(prev => ({
        ...prev,
        [name as FieldName]: ""
      }));
    }

    setFormData(prev => ({
      ...prev,
      [name as FieldName]: value
    }));
  };

  const handleArrayChange = (name: keyof FormData, value: string) => {
    if (!Array.isArray(formData[name])) return;
    setFormData((prev) => ({
      ...prev,
      [name]: (prev[name] as string[]).includes(value)
        ? (prev[name] as string[]).filter((item) => item !== value)
        : [...(prev[name] as string[]), value],
    }));
  };

  const isStepOneComplete = () => {
    return (
      formData.firstname &&
      formData.lastname &&
      formData.email &&
      formData.password &&
      formData.contact &&
      formData.city &&
      formData.gender &&
      formData.languages.length > 0 &&
      formData.type
    );
  };

  const isStepTwoComplete = () => {
    return formData.careerInterest;
  };

  const isStepThreeComplete = () => {
    if (formData.type === "college student") {
      const { name, course, stream, startYear, endYear } = formData.collegeDetails;
      return name && course && stream && startYear && endYear;
    } else if (formData.type === "school student") {
      return formData.schoolDetails.classLevel;
    } else {
      const {
        yearsOfExperience,
        education: { collegeName, course, stream, startYear, endYear },
      } = formData.professionalDetails;
      return (
        yearsOfExperience &&
        collegeName &&
        course &&
        stream &&
        startYear &&
        endYear
      );
    }
  };

  const handleNext = () => {
    if (
      (step === 1 && isStepOneComplete()) ||
      (step === 2 && isStepTwoComplete()) ||
      (step === 3 && isStepThreeComplete())
    ) {
      setStep((prev) => prev + 1);
    } else {
      alert("Please complete all required fields.");
    }
  };

  const handlePrev = () => setStep((prev) => prev - 1);

  const handleFinalSubmit = async () => {
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await res.json();

      if (res.ok) {
        // Clear form data from localStorage on successful registration
        localStorage.removeItem("formData");
        alert(`Success: ${result.message}`);
        router.push("/login");
      } else {
        if (result.errors && result.errors.length > 0) {
          alert(`Errors:\n${result.errors.join('\n')}`);
        } else {
          alert(`Error: ${result.message}`);
        }
      }
    } catch (error) {
      console.error("Registration error:", error);
      alert("Network error. Please check your connection and try again.");
    }
  };

  const toggleCareerInterest = (ci: string) => {
    const updatedInterests = formData.careerInterest.includes(ci)
      ? formData.careerInterest.filter((item: string) => item !== ci)
      : [...formData.careerInterest, ci];

    setFormData((prev) => ({
      ...prev,
      careerInterest: updatedInterests
    }));
  };


  useEffect(() => {
    localStorage.setItem("formData", JSON.stringify(formData));
  }, [formData]);


  return (
    <>
      <header className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-3">
              <img
                src="https://res.cloudinary.com/ds9pcviv3/image/upload/v1749545181/Screenshot_2025-06-10_141525_s9ehsl.png"
                className="h-[50px]"
                alt="Internshala Logo"
              />
            </Link>

            <div className="flex items-center space-x-3">
              <Link href="/">
                <button className="border border-[#00a5ec] text-[#00a5ec] px-4 py-1 rounded hover:bg-[#0088c7] hover:text-white">
                  {/* <Home className="w-4 h-4" /> */}
                  <span>Home</span>
                </button>
              </Link>
              <Link href="/login">
                <button className="border border-[#00a5ec] text-[#00a5ec] px-4 py-1 rounded hover:bg-[#0088c7] hover:text-white">
                  {/* <Home className="w-4 h-4" /> */}
                  <span>Login</span>
                </button>
              </Link>
            </div>
          </div>
        </div>
      </header>
      {step === 1 && (
        <div>
          <div className="text-center mb-6">
            <h2 className="text-[20px] font-semibold mt-5 text-[#00a5ec]">Hi there!</h2>
            <h1 className="text-[30px] text-[#475161] font-bold">Let's get started</h1>
          </div>
          <div className="p-6 max-w-xl mx-auto bg-white rounded-xl shadow-md space-y-4">
            <div className="space-y-4">
              <div className="flex justify-between space-x-2">
                <div>
                  <label className="text-[15px] text-[#475161] font-medium">First name</label>
                  <input name="firstname" placeholder="John" value={formData.firstname} onBlur={(e) => handleBlur("firstname", e.target.value)} onChange={handleChange} className="w-full p-3 border border-[#d1d7e0] text-[15px] rounded-lg m-1" />
                  {validationErrors.firstname && (
                    <p className="text-red-500 text-sm mt-1 ml-1">{validationErrors.firstname}</p>
                  )}
                </div>
                <div>
                  <label className="text-[15px] text-[#475161] font-medium">Last name</label>
                  <input name="lastname" placeholder="Doe" value={formData.lastname} onChange={handleChange} onBlur={(e) => handleBlur("lastname", e.target.value)} className="w-full p-3 border border-[#d1d7e0] text-[15px] rounded-lg m-1" />
                  {validationErrors.lastname && (
                    <p className="text-red-500 text-sm mt-1 ml-1">{validationErrors.lastname}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="text-[#475161] text-[15px] font-medium">Email</label>
                <input name="email" placeholder="johndoe123@gmail.com" value={formData.email} onChange={handleChange} onBlur={(e) => handleBlur("email", e.target.value)} className="w-full p-3 border rounded-lg border-[#d1d7e0] text-[15px] m-1" />
                {validationErrors.email && (
                  <p className="text-red-500 text-sm mt-1 ml-1">{validationErrors.email}</p>
                )}
              </div>

              <div>
                <label className="text-[#475161] text-[15px] font-medium">Password</label>
                <input name="password" placeholder="Minumum of 6 characters" value={formData.password || ""} onChange={handleChange} onBlur={(e) => handleBlur("password", e.target.value)} className="w-full p-3 border rounded-lg border-[#d1d7e0] text-[15px] m-1" />
                {validationErrors.password && (
                  <p className="text-red-500 text-sm mt-1 ml-1">{validationErrors.password}</p>
                )}
              </div>

              <div>
                <label className="text-[#475161] text-[15px] font-medium">Contact Number</label>
                <div className="flex items-center border rounded-lg overflow-hidden w-full max-w-md m-1 border-[#d1d7e0] text-[15px]">
                  <input type="text" placeholder="+91" defaultValue="+91" maxLength={3} className="w-16 px-4 py-3 outline-none bg-white text-gray-700 border-r border-[#d1d7e0] text-center" />
                  <input name="contact" type="tel" placeholder="Mobile number" value={formData.contact} onChange={handleChange} onBlur={(e) => handleBlur("contact", e.target.value)} className="w-full px-4 py-3 outline-none bg-white" />
                </div>
                {validationErrors.contact && (
                  <p className="text-red-500 text-sm mt-1 ml-1">{validationErrors.contact}</p>
                )}
              </div>


              <div>
                <label className="text-[#475161] text-[15px] font-medium">Current city</label>
                <p className="text-[13px] text-[grey] font-medium">To connect you with opportunities closer to you </p>
                <input name="city" placeholder="Current location" value={formData.city} onChange={handleChange} onBlur={(e) => handleBlur("city", e.target.value)} className="w-full p-3 border rounded-lg border-[#d1d7e0] text-[15px] m-1" />
                {validationErrors.city && (
                  <p className="text-red-500 text-sm mt-1 ml-1">{validationErrors.city}</p>
                )}
              </div>

              <div>
                <label className="text-[#475161] text-[15px] font-medium mb-2 block">Gender</label>
                <div className="flex space-x-4 m-1">
                  {genderOptions.map((g) => (
                    <div
                      key={g.value}
                      onClick={() => setFormData({ ...formData, gender: g.value })}
                      className={`cursor-pointer border border-[#d1d7e0] rounded-[30px] p-2 flex flex-col items-center space-y-2 w-24 
                    ${formData.gender === g.value ? "bg-[#086cc4] text-white" : "bg-white text-gray-700"}`}
                    >
                      <div className="flex flex-row justify-between space-x-2">
                        <img src={g.img} alt={g.label} className="w-6 h-6" />
                        <span className="text-sm font-medium">{g.label}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[#475161] text-[15px] font-medium mb-2 block">Languages you known</label>
                <div className="flex flex-wrap gap-2 m-1">
                  {languages.map((lang) => {
                    const capitalizedLang = lang.charAt(0).toUpperCase() + lang.slice(1);
                    const isSelected = formData.languages.includes(lang);
                    return (
                      <button
                        key={lang}
                        onClick={() => handleArrayChange("languages", lang)}
                        className={`flex items-center space-x-1 px-4 py-2 border border-[#d1d7e0] rounded-[30px] 
                      ${isSelected ? "bg-[#086cc4] text-white" : "bg-white text-gray-700"}`}
                      >
                        <span>{capitalizedLang}</span>
                        <Plus size={16} />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="text-[#475161] text-[15px] font-medium mb-2 block">Type</label>
                <div className="flex flex-wrap gap-2 m-1">
                  {types.map((type) => {
                    const capitalizedType = type
                      .split(" ")
                      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                      .join(" ");

                    return (
                      <button
                        key={type}
                        onClick={() => setFormData({ ...formData, type })}
                        className={`p-2 px-4 border border-[#d1d7e0] rounded-[30px]  ${formData.type === type ? "bg-[#086cc4] text-white" : "bg-white text-gray-700"
                          }`}
                      >
                        {capitalizedType}
                      </button>
                    );
                  })}
                </div>
              </div>

              {formData.type === "college student" && (
                <div className="space-y-2 mt-6">
                  <div className="mb-4">
                    <label className="text-[#475161] text-[15px] font-medium block mb-1">College Name</label>
                    <input name="name" placeholder="Eg. BITS Pilani" value={formData.collegeDetails.name} onBlur={(e) => handleBlur("name", e.target.value)} onChange={(e) => setFormData({ ...formData, collegeDetails: { ...formData.collegeDetails, name: e.target.value } })} className="w-full p-3 border rounded-lg border-[#d1d7e0] text-[15px] m-1" />
                    {validationErrors.name && (
                      <p className="text-red-500 text-sm mt-1 ml-1">{validationErrors.name}</p>
                    )}
                  </div>
                  <div className="mb-4">
                    <label className="text-[#475161] text-[15px] font-medium block mb-2">Course</label>
                    <div className="flex flex-wrap gap-2">
                      {courses.map((course) => (
                        <button
                          key={course.value}
                          onClick={() =>
                            setFormData({
                              ...formData,
                              collegeDetails: { ...formData.collegeDetails, course: course.value },
                            })
                          }
                          className={`p-2 px-4 border rounded-[25px] border-[#d1d7e0] ${formData.collegeDetails.course === course.value
                            ? "bg-blue-500 text-white"
                            : "bg-white text-gray-700"
                            }`}
                        >
                          {course.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="mb-4">
                    <label className="text-[#475161] text-[15px] font-medium block mb-1">Stream</label>
                    <input name="stream" placeholder="Eg. Computer Science" value={formData.collegeDetails.stream} onBlur={(e) => handleBlur("stream", e.target.value)} onChange={(e) => setFormData({ ...formData, collegeDetails: { ...formData.collegeDetails, stream: e.target.value } })} className="w-full p-3 border rounded-lg border-[#d1d7e0] text-[15px] m-1" />
                    {validationErrors.stream && (
                      <p className="text-red-500 text-sm mt-1 ml-1">{validationErrors.stream}</p>
                    )}
                  </div>
                  <div className="flex justify-between ">
                    <div>
                      <label className="text-[#475161] text-[15px] font-medium block mb-1">Start Year</label>
                      <select name="startYear" value={formData.collegeDetails.startYear} onBlur={(e) => handleBlur("startYear", e.target.value, { endYear: formData.collegeDetails.endYear })}
                        onChange={(e) => {
                          setFormData({ ...formData, collegeDetails: { ...formData.collegeDetails, startYear: e.target.value } });
                        }}
                        className="w-[250px] p-3 border rounded-lg border-[#d1d7e0] text-[15px] m-1" >
                        <option value="">Choose a year</option>
                        {yearOptions.map(year => (
                          <option key={year} value={year}>{year}</option>
                        ))}
                      </select>
                      {validationErrors.startYear && (
                        <p className="text-red-500 text-sm mt-1 ml-1">{validationErrors.startYear}</p>
                      )}
                    </div>
                    <div>
                      <label className="text-[#475161] text-[15px] font-medium block mb-1">End Year</label>
                      <select
                        name="endYear"
                        value={formData.collegeDetails.endYear}
                        onChange={(e) => setFormData({ ...formData, collegeDetails: { ...formData.collegeDetails, endYear: e.target.value } })}
                        onBlur={(e) => handleBlur("endYear", e.target.value, { startYear: formData.collegeDetails.startYear })}
                        className="w-[250px] p-3 border rounded-lg border-[#d1d7e0] text-[15px] m-1"
                      >
                        <option value="">Choose a year</option>
                        {endyearOptions.map(year => (
                          <option key={year} value={year}>{year}</option>
                        ))}
                      </select>
                      {validationErrors.endYear && (
                        <p className="text-red-500 text-sm mt-1 ml-1">{validationErrors.endYear}</p>
                      )}
                    </div>
                  </div>

                </div>
              )}

              {formData.type === "school student" && (
                <div className="space-y-2">
                  <label className="text-[#475161] text-[15px] font-medium mb-2 block">Standard</label>
                  <div className="flex space-x-2 m-1">
                    {schoolClasses.map((cls) => (
                      <button
                        key={cls.value}
                        onClick={() =>
                          setFormData({
                            ...formData,
                            schoolDetails: { classLevel: cls.value },
                          })
                        }
                        className={`px-4 py-2 border border-[#d1d7e0] rounded-[30px] ${formData.schoolDetails.classLevel === cls.value
                          ? "bg-[#086cc4] text-white"
                          : "bg-white text-gray-700"
                          }`}
                      >
                        {cls.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {["fresher", "working professional"].includes(formData.type) && (
                <div className="space-y-2">
                  <label className="text-[#475161] text-[15px] font-medium block mb-1">Years of work experience</label>
                  <input name="yearsOfExperience" placeholder="0+" type="number" value={Number(formData.professionalDetails.yearsOfExperience)} onBlur={(e) => handleBlur("yearsOfExperience", e.target.value)} onChange={(e) => setFormData({ ...formData, professionalDetails: { ...formData.professionalDetails, yearsOfExperience: e.target.value } })} className="w-full p-3 border rounded-lg border-[#d1d7e0] text-[15px] m-1" />
                  {validationErrors.yearsOfExperience && (
                    <p className="text-red-500 text-sm mt-1 ml-1">{validationErrors.yearsOfExperience}</p>
                  )}

                  <div className="space-y-2 mt-6">
                    <div className="mb-4">
                      <label className="text-[#475161] text-[15px] font-medium block mb-1">College Name</label>
                      {/*<input name="name" placeholder="Eg. BITS Pilani" value={formData.professionalDetails.education.collegeName} onChange={(e) => setFormData({ ...formData, collegeDetails: { ...formData.collegeDetails, name: e.target.value } })} className="w-full p-3 border rounded-lg border-[#d1d7e0] text-[15px] m-1" />*/}

                      <input
                        name="name"
                        placeholder="Eg. BITS Pilani"
                        value={formData.professionalDetails.education.collegeName}
                        onChange={(e) => setFormData({
                          ...formData,
                          professionalDetails: {
                            ...formData.professionalDetails,
                            education: {
                              ...formData.professionalDetails.education,
                              collegeName: e.target.value
                            }
                          }
                        })}
                        onBlur={(e) => handleBlur("collegeName", e.target.value)}
                        className="w-full p-3 border rounded-lg border-[#d1d7e0] text-[15px] m-1"
                      />
                      {validationErrors.collegeName && (
                        <p className="text-red-500 text-sm mt-1 ml-1">{validationErrors.collegeName}</p>
                      )}
                    </div>
                    <div className="mb-4">
                      <label className="text-[#475161] text-[15px] font-medium block mb-2">Course</label>
                      <div className="flex flex-wrap gap-2">
                        {courses.map((course) => (
                          <button
                            key={course.value}
                            onClick={() =>
                              setFormData({
                                ...formData,
                                professionalDetails: {
                                  ...formData.professionalDetails,
                                  education: {
                                    ...formData.professionalDetails.education,
                                    course: course.value,
                                  },
                                },
                              })
                            }
                            className={`p-2 px-4 border rounded-[25px] border-[#d1d7e0] ${formData.professionalDetails.education.course === course.value
                              ? "bg-[#086cc4] text-white"
                              : "bg-white text-gray-700"
                              }`}
                          >
                            {course.label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="mb-4">
                      <label className="text-[#475161] text-[15px] font-medium block mb-1">Stream</label>
                      {/* <input name="stream" placeholder="Eg. Computer Science" value={formData.professionalDetails.education.stream} onChange={(e) => setFormData({ ...formData, collegeDetails: { ...formData.collegeDetails, stream: e.target.value } })} className="w-full p-3 border rounded-lg border-[#d1d7e0] text-[15px] m-1" /> */}
                      <input
                        name="stream"
                        placeholder="Eg. Computer Science"
                        value={formData.professionalDetails.education.stream}
                        onBlur={(e) => handleBlur("stream", e.target.value)}
                        onChange={(e) => setFormData({
                          ...formData,
                          professionalDetails: {
                            ...formData.professionalDetails,
                            education: {
                              ...formData.professionalDetails.education,
                              stream: e.target.value
                            }
                          }
                        })}
                        className="w-full p-3 border rounded-lg border-[#d1d7e0] text-[15px] m-1"
                      />
                      {validationErrors.stream && (
                        <p className="text-red-500 text-sm mt-1 ml-1">{validationErrors.stream}</p>
                      )}
                    </div>
                    <div className="flex justify-between ">
                      <div>
                        <label className="text-[#475161] text-[15px] font-medium block mb-1">Start Year</label>
                        {/* <input name="startYear" placeholder="Choose a year" type="number" value={formData.professionalDetails.education.startYear} onChange={(e) => setFormData({ ...formData, collegeDetails: { ...formData.collegeDetails, startYear: e.target.value } })} className="w-[250px] p-3 border rounded-lg border-[#d1d7e0] text-[15px] m-1" /> */}
                        <select
                          name="startYear"
                          value={formData.professionalDetails.education.startYear}
                          onChange={(e) => setFormData({
                            ...formData,
                            professionalDetails: {
                              ...formData.professionalDetails,
                              education: {
                                ...formData.professionalDetails.education,
                                startYear: e.target.value
                              }
                            }
                          })}
                          onBlur={(e) => handleBlur("startYear", e.target.value, { endYear: formData.professionalDetails.education.endYear })}
                          className="w-[250px] p-3 border rounded-lg border-[#d1d7e0] text-[15px] m-1"
                        >
                          <option value="">Choose a year</option>
                          {yearOptions.map(year => (
                            <option key={year} value={year}>{year}</option>
                          ))}
                        </select>
                        {validationErrors.startYear && (
                          <p className="text-red-500 text-sm mt-1 ml-1">{validationErrors.startYear}</p>
                        )}
                      </div>
                      <div>
                        <label className="text-[#475161] text-[15px] font-medium block mb-1">End Year</label>
                        { /*<input name="endYear" placeholder="Choose a year" type="number" value={formData.professionalDetails.education.endYear} onChange={(e) => setFormData({ ...formData, collegeDetails: { ...formData.collegeDetails, endYear: e.target.value } })} className="w-[250px] p-3 border rounded-lg border-[#d1d7e0] text-[15px] m-1" /> */}
                        <select
                          name="endYear"
                          value={formData.professionalDetails.education.endYear}
                          onChange={(e) => setFormData({
                            ...formData,
                            professionalDetails: {
                              ...formData.professionalDetails,
                              education: {
                                ...formData.professionalDetails.education,
                                endYear: e.target.value
                              }
                            }
                          })}
                          className="w-[250px] p-3 border rounded-lg border-[#d1d7e0] text-[15px] m-1"
                        >
                          <option value="">Choose a year</option>
                          {endyearOptions.map(year => (
                            <option key={year} value={year}>{year}</option>
                          ))}
                        </select>
                        {validationErrors.endYear && (
                          <p className="text-red-500 text-sm mt-1 ml-1">{validationErrors.endYear}</p>
                        )}
                      </div>
                    </div>

                  </div>
                </div>
              )}
            </div>
          </div>
          <div className="flex justify-end p-6 pr-[360px]">
            <button onClick={handleNext} className="bg-[#08a4ec] text-white px-16 py-3 font-bold rounded">Next</button>
          </div>
        </div>
      )}



      {step === 2 && (
        <div>
          <div className="text-center mb-6">
            <h1 className="text-[30px] font-medium">Your Preferences</h1>
            <p className="text-[20px] font-medium text-[#4b5157]">Help us match you with the best career opportunities</p>
          </div>
          <div className="p-6 max-w-xl mx-auto bg-white rounded-xl shadow-md space-y-4">
            <div className="space-y-4">
              <div>
                <label className="text-[#475161] text-[15px] font-medium block mb-1">Area(s) of interest</label>
                <input name="areaInterest" placeholder="Areas you want to look in or learn about" value={formData.areaInterest} onBlur={(e) => handleBlur("areaInterest", e.target.value)} onChange={(e) => setFormData({ ...formData, areaInterest: e.target.value })} className="w-full p-3 border rounded-lg border-[#d1d7e0] text-[15px] m-1" />
                {validationErrors.areaInterest && (
                  <p className="text-red-500 text-sm mt-1 ml-1">{validationErrors.areaInterest}</p>
                )}
              </div>
              <label className="text-[#475161] text-[15px] font-medium block mb-1">Popular career interests</label>
              <div className="flex flex-wrap gap-2">
                {["software development", "data science", "ui / ux", "marketing", "software testing", "graphic design", "python development", "web development", "programming", "teaching", "data entry", "video making / editing", "client servicing"].map((ci) => {
                  const formattedLabel = ci
                    .split(" ")
                    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(" ");

                  const isSelected = formData.careerInterest.includes(ci);

                  return (
                    <button
                      key={ci}
                      onClick={() => toggleCareerInterest(ci)}
                      className={`flex items-center gap-1 px-4 py-2 border rounded-[30px] border-[#d1d7e0] mt-1 text-[15px] ${isSelected ? "bg-[#086cc4] text-white" : "bg-white text-gray-700"
                        }`}
                    >
                      {formattedLabel}
                      <Plus size={14} />
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-between">
                <button onClick={handlePrev} className="bg-gray-600 text-white px-4 py-2 rounded">Prev</button>
              </div>
            </div>
          </div>
          <div className="flex justify-end p-6 pr-[360px]">
            <button onClick={handleNext} className="bg-[#08a4ec] text-white px-16 py-3 font-bold rounded">Next</button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div>
          <div className="text-center mb-6">
            <h1 className="text-[30px] font-medium">Your Preferences</h1>
            <p className="text-[20px] font-medium text-[#4b5157]">Help us match you with the best career opportunities</p>
          </div>
          <div className="p-6 max-w-xl mx-auto bg-white rounded-xl shadow-md space-y-4">
            <div className="space-y-4">
              <div>
                <label className="text-[#475161] text-[15px] font-medium block mb-1">Currently looking for</label>
                <div className="flex space-x-2">
                  {["internship", "job"].map((type) => {
                    const formattedType = type.charAt(0).toUpperCase() + type.slice(1);
                    return (
                      <button
                        key={type}
                        onClick={() => setFormData({ ...formData, typeOfWork: type })}
                        className={`flex items-center gap-1 py-2 px-4 border rounded-[30px] border-[#d1d7e0] mt-1 ${formData.typeOfWork === type
                          ? "bg-[#086cc4] text-white"
                          : "bg-white text-gray-700"
                          }`}
                      >
                        {formattedType}
                        <Plus size={14} />
                      </button>
                    );
                  })}
                </div>
              </div>
              <div>
                <label className="text-[#475161] text-[15px] font-medium block mb-1">Work Mode</label>
                <div className="flex space-x-2">
                  {["work from home", "in-office"].map((loc) => {
                    const formattedLoc = loc
                      .split(" ")
                      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                      .join(" ");

                    return (
                      <button
                        key={loc}
                        onClick={() => setFormData({ ...formData, preferredLocation: loc })} // 👈 directly set the string
                        className={`flex items-center gap-1 py-2 px-4 border rounded-[30px] border-[#d1d7e0] mt-1 ${formData.preferredLocation === loc // 👈 single string check
                          ? "bg-[#086cc4] text-white"
                          : "bg-white text-gray-700"
                          }`}
                      >
                        {formattedLoc}
                        <Plus size={14} />
                      </button>
                    );
                  })}

                </div>
              </div>

              <div className="flex justify-between">
                <button onClick={handlePrev} className="bg-gray-600 text-white px-4 py-2 rounded">Prev</button>
              </div>
            </div>
          </div>
          <div className="flex justify-end p-6 pr-[360px]">
            <button onClick={handleFinalSubmit} className="bg-[#08a4ec] text-white px-16 py-3 font-bold rounded">Find me opportunities</button>
          </div>
        </div>
      )}
    </>
  );
}

