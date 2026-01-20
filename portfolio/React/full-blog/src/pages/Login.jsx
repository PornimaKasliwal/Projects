import axios from 'axios'
import clsx from 'clsx'
import { useFormik } from 'formik'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import * as yup from 'yup'

const Login = () => {
    const navigate = useNavigate()
    const handleclasses = (key) => {
        const x = clsx({
            "form-control": true,
            "is-invalid": formik.touched[key] && formik.errors[key],
            "is-valid": formik.touched[key] && !formik.errors[key]
        })
        return x
    }

    const formik = useFormik({
        initialValues: {
            name: "",
            password: "",
        },
        validationSchema: yup.object({
            name: yup.string().required("Enter Name"),
            password: yup.string().required("Enter password"),
        }),
        onSubmit: async (values, { resetForm }) => {

            // ✖ do not use this logic in production
            const { data } = await axios.get("http://localhost:5000/users", { params: values })
            if (data.length === 0) {
                toast.error("kuch toe gd bd hai daya")
            } else {
                toast.success("login success");
                navigate("/login")

            }
            resetForm()
        }
    })
    return <form onSubmit={formik.handleSubmit}>
        <div class="container">
            <div class="row">
                <div class="col-sm-6 offset-sm-3">
                    <div class="card">
                        <div class="card-header">Login</div>
                        <div class="card-body">
                            <div>
                                <label for="email" class="form-label">First Email</label>
                                <input
                                    {...formik.getFieldProps("name")}
                                    type="text"
                                    class={handleclasses("name")}
                                    id="email"
                                    placeholder="Enter Your Email"
                                />
                                <div class="valid-feedback">Looks good!</div>
                                <div class="invalid-feedback">Please choose a username.</div>
                            </div>
                            <div class="mt-2">
                                <label for="password" class="form-label">Password</label>
                                <input
                                    {...formik.getFieldProps("password")}
                                    type="password"
                                    class={handleclasses("password")}
                                    id="password"
                                    placeholder="Enter Your Password"
                                />
                                <div class="valid-feedback">Looks good!</div>
                                <div class="invalid-feedback">{formik.errors.password}</div>
                            </div>
                            <button type="submit" class="btn btn-primary w-100 mt-3">
                                Login
                            </button>
                            <p class="text-center mt-3">
                                Dont Have Account? <a href="#">Create Account</a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </form>
}

export default Login