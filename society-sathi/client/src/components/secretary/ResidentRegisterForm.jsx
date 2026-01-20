import React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useFormik } from "formik";
import * as yup from "yup";


const ResidentialRegisterForm = () => {
      const formik = useFormik({
            initialValues: {
                name: "",
                email: "",
                mobile: "",
                password: "",
                flatNumber: "",
                floor: "",
                wing: "",
                residentialProfile: null,
            },
            validationSchema: yup.object({
                name: yup.string().required("Enter Name"),
                 email:yup.string().email("Invalid email").required("Email is required"),
      mobile:yup.string()
        .matches(/^[0-9]{10}$/, "Must be 10 digits")
        .required("Mobile is required"),
      password:yup.string().min(6, "Minimum 6 characters").required("Password is required"),
      flatNumber:yup.string().required("Flat number is required"),
      floor:yup.string().required("Floor is required"),
      wing:yup.string().required("Wing is required"),
      residentialProfile:yup.mixed().required("Profile image is required"),
            }),
            onSubmit: (values, { resetForm }) => {
                resetForm()
            }
        })
    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <form className="backdrop-blur-md border border-white/20 p-10 rounded-2xl shadow-[0_0_20px_#145EFB] w-full max-w-4xl">

                <h2 className="text-2xl font-bold mb-8 text-center text-blue-600">
                    Residential Registration
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {/* Name */}
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input {...formik.getFieldProps("name")}
                            id="name"
                            placeholder="Enter Full Name"
                            className="focus-visible:border-[#145EFB] focus-visible:ring-1 focus-visible:ring-[#145EFB] backdrop-blur-sm"
                        />
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="email">Email</Label>
                        <Input {...formik.getFieldProps("email")}
                            type="email"
                            id="email"
                            placeholder="Enter Email"
                            className="focus-visible:border-[#145EFB] focus-visible:ring-1 focus-visible:ring-[#145EFB] backdrop-blur-sm"
                        />
                    </div>

                    {/* Mobile */}
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="mobile">Mobile</Label>
                        <Input {...formik.getFieldProps("mobile")}
                            type="tel"
                            id="mobile"
                            placeholder="Enter Mobile Number"
                            className="focus-visible:border-[#145EFB] focus-visible:ring-1 focus-visible:ring-[#145EFB] backdrop-blur-sm"
                        />
                    </div>

                    {/* Password */}
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="password">Password</Label>
                        <Input {...formik.getFieldProps("password")}
                            type="password"
                            id="password"
                            placeholder="Enter Password"
                            className="focus-visible:border-[#145EFB] focus-visible:ring-1 focus-visible:ring-[#145EFB] backdrop-blur-sm"
                        />
                    </div>

                    {/* Flat Number */}
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="flatNumber">Flat Number</Label>
                        <Input  {...formik.getFieldProps("flatNumber")}
                            id="flatNumber"
                            placeholder="Enter Flat Number"
                            className="focus-visible:border-[#145EFB] focus-visible:ring-1 focus-visible:ring-[#145EFB] backdrop-blur-sm"
                        />
                    </div>

                    {/* Floor */}
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="floor">Floor</Label>
                        <Input {...formik.getFieldProps("floor")} 
                            id="floor"
                            placeholder="Enter Floor"
                            className="focus-visible:border-[#145EFB] focus-visible:ring-1 focus-visible:ring-[#145EFB] backdrop-blur-sm"
                        />
                    </div>

                    {/* Wing */}
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="wing">Wing</Label>
                        <Input {...formik.getFieldProps("wing")} 
                            id="wing"
                            placeholder="Enter Wing"
                            className="focus-visible:border-[#145EFB] focus-visible:ring-1 focus-visible:ring-[#145EFB] backdrop-blur-sm"
                        />
                    </div>

                    {/* Residential Profile */}
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="residentialProfile">Residential Profile</Label>
                        <Input 
                            type="file"
                            id="residentialProfile"
                            className="focus-visible:border-[#145EFB] focus-visible:ring-1 focus-visible:ring-[#145EFB] backdrop-blur-sm"
                        />
                    </div>

                </div>

                <div className="mt-6">
                    <Button
                        type="submit"
                        className="bg-[#145EFB] hover:bg-blue-700 cursor-pointer text-white w-full"
                    >
                        Register
                    </Button>
                </div>

                <p className="mt-4 text-center text-gray-700">
                    Already registered?{" "}
                    <a href="/login" className="text-blue-600 hover:underline">
                        Login here
                    </a>
                </p>

            </form>
        </div>
    );
};

export default ResidentialRegisterForm;