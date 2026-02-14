import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux'
import { register, clearAuthError } from '../../actions/userActions'
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

export default function Register() {
    const [userData, setUserData] = useState({
        name: "",
        email: "",
        password: "",
        password2: ""
    });
    const [avatar, setAvatar] = useState("");
    const [avatarPreview, setAvatarPreview] = useState("/images/default_avatar.png");
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading, error, isAuthenticated } = useSelector(state => state.authState)

    const onChange = (e) => {
        if (e.target.name === 'avatar') {
            const reader = new FileReader();
            reader.onload = () => {
                if (reader.readyState === 2) {
                    setAvatarPreview(reader.result);
                    setAvatar(e.target.files[0])
                }
            }


            reader.readAsDataURL(e.target.files[0])
        } else {
            setUserData({ ...userData, [e.target.name]: e.target.value })
        }
    }

    const submitHandler = (e) => {
        e.preventDefault();

        if (userData.password !== userData.password2) {

            toast.error("Passwords do not match");

        } else {

            const formData = new FormData();
            formData.append('name', userData.name)
            formData.append('email', userData.email)
            formData.append('password', userData.password)
            formData.append('password2', userData.password2)
            formData.append('avatar', avatar);
            dispatch(register(formData))
        }
    }

    useEffect(() => {
        if (isAuthenticated) {
            navigate('/');
            return
        }
        if (error) {
            toast(error, {
                position: toast.POSITION.BOTTOM_RIGHT,
                type: 'error',
                onOpen: () => { dispatch(clearAuthError) }
            })
            return
        }
    }, [error, isAuthenticated, dispatch, navigate])

    return (
        <div className="row wrapper">
            <div className="col-10 col-lg-5">
                <h4 className='title text-center d-lg-block d-none' style={{ fontSize: "27px", marginBottom: '30px' }}>Vanitha Textiles </h4>
                <form onSubmit={submitHandler} className="shadow-lg" encType='multipart/form-data'>
                    <h1 className="mb-3">Register</h1>

                    <div className="form-group">
                        <label htmlFor="email_field">Name</label>
                        <input name='name' onChange={onChange} type="name" id="name_field" className="form-control" />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email_field">Email</label>
                        <input
                            type="email"
                            id="email_field"
                            name='email'
                            onChange={onChange}
                            className="form-control"

                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password_field">Password</label>
                        <input
                            name='password'
                            onChange={onChange}
                            type="password"
                            id="password_field"
                            className="form-control"

                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password_field">Confirm Password</label>
                        <input
                            name='password2'
                            onChange={onChange}
                            type="password"
                            id="password_field"
                            className="form-control"

                        />
                    </div>                    

                    <button
                        id="register_button"
                        type="submit"
                        className="btn btn-block py-3"
                        disabled={loading}
                    >
                        REGISTER
                    </button>
                </form>
            </div>
        </div>
    )
}