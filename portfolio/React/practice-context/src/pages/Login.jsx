import axios from 'axios'
import { useFormik } from 'formik'
import React from 'react'
import { useNavigate } from 'react-router-dom'
import * as yup from 'yup'

const Login = ({ setLoggedIn }) => {
    const navigate = useNavigate()
    const formik = useFormik({
        initialValues: {
            email: "",
            password: "",
        },
        validationSchema: yup.object({
            email: yup.string().required("Enter email"),
            password: yup.string().required("Enter password"),
        }),
        onSubmit: async (values, { resetForm }) => {
            const { data } = await axios.get(" http://localhost:5000/users", { params: values })
            if (data.length === 0) {
                console.log("invalide email or password");

            } else {
                console.log(data);
                setLoggedIn(data[0])
                navigate("/admin")
                console.log("login success");

            }
            resetForm()
        }
    })
    return <form onSubmit={formik.handleSubmit}>
        <input type="text" {...formik.getFieldProps("email")} />
        <input type="text" {...formik.getFieldProps("password")} />
        <button>login</button>
    </form>
}

export default Login