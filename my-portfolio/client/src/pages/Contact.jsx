import { useFormik } from 'formik'
import { useEffect } from 'react'
import { toast } from 'react-toastify'
import * as yup from 'yup'
import { useSendMailMutation } from '../redux/public.api'

const Contact = () => {
    const [sendMail, { isSuccess }] = useSendMailMutation()

    const formik = useFormik({
        initialValues: {
            name: "",
            email: "",
            message: "",
        },
        validationSchema: yup.object({
            name: yup.string().required("Please enter your name"),
            email: yup.string().email("Invalid email").required("Email is required"),
            message: yup.string().required("Please write your message"),
        }),
        onSubmit: (values, { resetForm }) => {
            sendMail(values)
            resetForm()
        }
    })

    useEffect(() => {
        if (isSuccess) {
            toast.success("Message sent successfully")
        }
    }, [isSuccess])

    return (
        <div className=" py-12 px-6 sm:px-12 text-white">
            <form onSubmit={formik.handleSubmit}>
                <div className="max-w-2xl mx-auto">
                    <h3 className="text-3xl sm:text-4xl font-bold text-center text-yellow-500 mb-10">
                        Let's Connect
                    </h3>
                    <div className="space-y-6">
                        <div>
                            <input
                                {...formik.getFieldProps("name")}
                                type="text"
                                placeholder="Your Name"
                                className="w-full border bg-gray-500 border-gray-600 text-black rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                            {formik.touched.name && formik.errors.name && (
                                <p className="text-red-500 text-sm mt-1">{formik.errors.name}</p>
                            )}
                        </div>

                        <div>
                            <input
                                {...formik.getFieldProps("email")}
                                type="email"
                                placeholder="Your Email"
                                className="w-full border bg-gray-500 border-gray-600 text-black rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                            {formik.touched.email && formik.errors.email && (
                                <p className="text-red-500 text-sm mt-1">{formik.errors.email}</p>
                            )}
                        </div>

                        <div>
                            <textarea
                                {...formik.getFieldProps("message")}
                                rows="5"
                                placeholder="Your Message"
                                className="w-full border bg-gray-500 border-gray-600 text-black rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            ></textarea>
                            {formik.touched.message && formik.errors.message && (
                                <p className="text-red-500 text-sm mt-1">{formik.errors.message}</p>
                            )}
                        </div>

                        <div className="text-center">
                            <button
                                type="submit"
                                className="bg-white text-black font-semibold px-8 py-3 rounded-full hover:bg-yellow-500 transition duration-300"
                            >
                                Contact Me
                            </button>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    )
}

export default Contact
