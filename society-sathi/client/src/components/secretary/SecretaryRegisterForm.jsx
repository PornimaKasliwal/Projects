import React from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';

const SecretaryRegisterForm = () => {
    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <form className="backdrop-blur-md border border-white/20 p-10 rounded-2xl shadow-[0_0_20px_#145EFB] w-full max-w-4xl">
                <h2 className="text-2xl font-bold mb-8 text-center text-blue-600">
                    Secretary Registration
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="societyName">Society Name</Label>
                        <Input
                            id="societyName"
                            placeholder="Enter Society Name"
                            className="focus-visible:border-[#145EFB] focus-visible:ring-1 focus-visible:ring-[#145EFB] backdrop-blur-sm"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <Label htmlFor="societyAddress">Society Address</Label>
                        <Input
                            id="societyAddress"
                            placeholder="Enter Address"
                            className="focus-visible:border-[#145EFB] focus-visible:ring-1 focus-visible:ring-[#145EFB] backdrop-blur-sm"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <Label htmlFor="societyImage">Society Image</Label>
                        <Input
                            type="file"
                            id="societyImage"
                            className="focus-visible:border-[#145EFB] focus-visible:ring-1 focus-visible:ring-[#145EFB] backdrop-blur-sm"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <Label htmlFor="secretaryName">Secretary Name</Label>
                        <Input
                            id="secretaryName"
                            placeholder="Enter Secretary Name"
                            className="focus-visible:border-[#145EFB] focus-visible:ring-1 focus-visible:ring-[#145EFB] backdrop-blur-sm"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                            type="email"
                            id="email"
                            placeholder="Enter Email"
                            className="focus-visible:border-[#145EFB] focus-visible:ring-1 focus-visible:ring-[#145EFB] backdrop-blur-sm"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <Label htmlFor="mobile">Mobile</Label>
                        <Input
                            type="tel"
                            id="mobile"
                            placeholder="Enter Mobile Number"
                            className="focus-visible:border-[#145EFB] focus-visible:ring-1 focus-visible:ring-[#145EFB] backdrop-blur-sm"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <Label htmlFor="password">Password</Label>
                        <Input
                            type="password"
                            id="password"
                            placeholder="Enter Password"
                            className="focus-visible:border-[#145EFB] focus-visible:ring-1 focus-visible:ring-[#145EFB] backdrop-blur-sm"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <Label htmlFor="secretaryProfile">Secretary Profile</Label>
                        <Input
                            type="file"
                            id="secretaryProfile"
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
                    Already registered?{' '}
                    <a href="/login" className="text-blue-600 hover:underline">
                        Login here
                    </a>
                </p>

            </form>
        </div>
    );
};

export default SecretaryRegisterForm;
