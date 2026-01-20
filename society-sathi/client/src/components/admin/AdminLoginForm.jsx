import React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useFormik } from 'formik'
import * as yup from "yup"
import { useAdminLoginMutation } from "@/redux/api/auth.api";

const AdminLoginForm = () => {

    const [adminSignIn] = useAdminLoginMutation()

    const formik = useFormik({
        initialValues: {
            email: "",
            password: "",
        },
        validationSchema: yup.object({
            email: yup.string().required().email(),
            password: yup.string().required(),
        }),
        onSubmit: (values, { resetForm }) => {
            adminSignIn(values)
            resetForm()
        }
    })

    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <form onSubmit={formik.handleSubmit} className="backdrop-blur-md border border-white/20 p-10 rounded-2xl shadow-[0_0_20px_#145EFB] w-full max-w-md">
                <h2 className="text-2xl font-bold mb-8 text-center text-blue-600">
                    Admin Login
                </h2>

                <div className="flex flex-col gap-6">

                    <div className="flex flex-col gap-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                            {...formik.getFieldProps("email")}
                            type="email"
                            id="email"
                            placeholder="Enter Email"
                            className="focus-visible:border-[#145EFB] focus-visible:ring-1 focus-visible:ring-[#145EFB] backdrop-blur-sm"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <Label htmlFor="password">Password</Label>
                        <Input
                            {...formik.getFieldProps("password")}
                            type="password"
                            id="password"
                            placeholder="Enter Password"
                            className="focus-visible:border-[#145EFB] focus-visible:ring-1 focus-visible:ring-[#145EFB] backdrop-blur-sm"
                        />
                    </div>

                </div>

                <div className="mt-8">
                    <Button
                        type="submit"
                        className="bg-[#145EFB] hover:bg-blue-700 cursor-pointer text-white w-full"
                    >
                        Login
                    </Button>
                </div>

            </form>
        </div>
    );
};

export default AdminLoginForm;