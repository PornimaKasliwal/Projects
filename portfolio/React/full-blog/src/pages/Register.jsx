import axios from 'axios'
import clsx from 'clsx'
import { useFormik } from 'formik'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import * as yup from 'yup'

const Register = () => {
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
            email: "",
            password: "",
            cpassword: "",
        },
        validationSchema: yup.object({
            name: yup.string().required("Enter Name"),
            email: yup.string().required("Enter Email").email(),
            password: yup.string().required("Enter Password"),
            cpassword: yup.string().required("Confirm Password").oneOf([yup.ref("password")])
        }),
        onSubmit: async (values, { resetForm }) => {
            console.log("register success");

            await axios.post("http://localhost:5000/users", values)
            toast.success("register success")
            navigate("/login")
            resetForm()
        }
    })
    return <form onSubmit={formik.handleSubmit}>
        <div class="container">
            <div class="row">
                <div class="col-sm-6 offset-sm-3">
                    <div class="card">
                        <div class="card-header">Signup</div>
                        <div class="card-body">
                            <div>
                                <label for="name" class="form-label">First name</label>
                                <input
                                    {...formik.getFieldProps("name")}
                                    type="text"
                                    class={handleclasses("name")}
                                    id="name"
                                    placeholder="Enter your name"
                                />
                                <div class="valid-feedback">Looks good!</div>
                                <div class="invalid-feedback">{formik.errors.name}</div>
                            </div>
                            <div class="mt-2">
                                <label for="email" class="form-label">First Email</label>
                                <input
                                    {...formik.getFieldProps("email")}
                                    type="text"
                                    class={handleclasses("email")}
                                    id="email"
                                    placeholder="Enter Your Email"
                                />
                                <div class="valid-feedback">Looks good!</div>
                                <div class="invalid-feedback">{formik.errors.email}</div>
                            </div>
                            <div class="mt-2">
                                <label for="password" class="form-label">Password</label>
                                <input
                                    {...formik.getFieldProps("password")}
                                    type="text"
                                    class={handleclasses("password")}
                                    id="password"
                                    placeholder="Enter Your Password"
                                />
                                <div class="valid-feedback">Looks good!</div>
                                <div class="invalid-feedback">{formik.errors.password}</div>
                            </div>
                            <div class="mt-2">
                                <label for="cpassword" class="form-label"
                                >Confirm Password</label
                                >
                                <input
                                    {...formik.getFieldProps("cpassword")}
                                    type="text"
                                    class={handleclasses("cpassword")}
                                    id="cpassword"
                                    placeholder="Confirm Your Password"
                                />
                                <div class="valid-feedback">Looks good!</div>
                                <div class="invalid-feedback">
                                    {formik.errors.cpassword}
                                </div>
                            </div>
                            <button type="submit" class="btn btn-primary w-100 mt-3">
                                Signup
                            </button>
                            <p class="text-center mt-3">
                                Already Have Account? <a href="#">Login</a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </form>
}

export default Register