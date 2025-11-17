import React, { useState, useEffect } from "react";
import './index.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPenToSquare, faChevronLeft, faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import { NavLink, useNavigate, useParams } from "react-router-dom";
import { environment } from '../../environment/environment';
import { toast } from "react-toastify";
import { API_URL } from "../../service/endpoint";
import { clientEditFunction } from '../../service/apiservice';
import Navbar from "../../navbar";
import Loading from "../../loading";

function Edit_Profile() {

    const API_BASE_URL = environment.apiBaseUrl;

    const [clientId, setClientId] = useState('');
    const [firstName, setFirstName] = useState('');
    // const [middleName, setMiddleName] = useState('');
    const [lastName, setLastName] = useState('');
    const [gender, setGenter] = useState('');
    const [contactNo, setContactNo] = useState('');
    const [address, setAddress] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [imageLogo, setImageProfile] = useState('');
    const [currentPassword, setCurrentPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [value, setValue] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showPassword2, setShowPassword2] = useState(false);
    const [showPassword3, setShowPassword3] = useState(false);

    const navigate = useNavigate();

    useEffect(() => {
        const queryParams = window.location.pathname;
        const myArray = queryParams.split("/");
        setValue(myArray[2]);
        console.log(myArray[3], "bk");

        setClientId(myArray[3])
        getMethod(myArray[3]);
        console.log(myArray[2], "s");
        console.log(clientId, "mmmf");

    }, []);


    const togglePasswordVisibility = () => {
        setShowPassword((prevState) => !prevState);
    };

    const togglePasswordVisibility2 = () => {
        setShowPassword2((prevState) => !prevState);
    };


    const togglePasswordVisibility3 = () => {
        setShowPassword3((prevState) => !prevState);
    };



    const updateFunction = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const responseData = await clientEditFunction(
                clientId,
                firstName,
                // middleName,
                lastName,
                gender,
                contactNo,
                address,
                email,
                password,
                confirmPassword,
                imageLogo,
                currentPassword
            );

            if (responseData.apiStatus.code === '200') {

                toast.success(responseData.apiStatus.message);

                navigate('/');
            } else {
                console.error('API response error:', responseData.apiStatus.message);
                toast.error(responseData.apiStatus.message);
            }
        } catch (error) {
            console.error('Error in UpdateFunction:', error);
            toast.error('An error occurred while updating the client.');
        } finally {
            setLoading(false);
        }
    };

    // image
    const handleImageChange = (e) => {
        setImageProfile(e.target.files[0]); // Get the selected file
    };




    // get api

    const getMethod = async (clientId) => {
        // let id = localStorage.getItem("idb");

        try {
            const response = await fetch(`${API_BASE_URL}${API_URL.clientGetProfile}${clientId}`, {
                method: "GET"
            });

            const responseData = await response.json();
            const data = responseData.result.ClientData;

            console.log(data, "data");
            setClientId(data.id);
            setFirstName(data.firstname);
            // setMiddleName(data.middlename);
            setLastName(data.lastname);
            setAddress(data.address);
            setGenter(data.gender);
            setContactNo(data.contact);
            setEmail(data.email);
            // setPassword(data.password);
            // setConfirmPassword(data.confirmPassword);
            setImageProfile(data.avatar);
            // setCurrentPassword(data.password);
        } catch (errors) {
            console.error("Error handled =", errors);
            toast.error("Failed to fetch Client Data");
        }
    };




    return (
        <>

            <Navbar />

            {loading ? (
                <Loading />
            ) : (

                <div className="container">
                    <div className="card mt-4 p-3 mb-4 edit-card-client">
                        <div className="text-start">
                            <NavLink to="/">
                                <button class="btn back-btn m-5F"> <FontAwesomeIcon icon={faChevronLeft} /> Back </button>
                            </NavLink>
                        </div>

                        <h2 className="client-edit-title"> Edit Profile <FontAwesomeIcon icon={faPenToSquare} /></h2>

                        <form className="p-5">
                            <div className="mb-4 row gap-4">
                                <div className="col-md-5 text-start form-input-place">
                                    <label for="firstName" className="form-label edit-form-label">First Name</label>
                                    <input type="text"
                                        className="form-control border-0 form-input-box"
                                        onChange={(e) => setFirstName(e.target.value)}
                                        value={firstName}
                                        id="firstName" />
                                </div>
                                {/* <div className="col-md-4 text-start form-input-place">
                                <label for="middleName" className="form-label edit-form-label">Middle Name</label>
                                <input type="text"
                                    className="form-control border-0 form-input-box"
                                    onChange={(e) => setMiddleName(e.target.value)}
                                    value={middleName}
                                    id="middleName" />
                            </div> */}
                                <div className="col-md-5 text-start form-input-place">
                                    <label for="lastName" className="form-label edit-form-label">Last Name</label>
                                    <input type="text"
                                        className="form-control border-0 form-input-box"
                                        onChange={(e) => setLastName(e.target.value)}
                                        value={lastName}
                                        id="lastName" />
                                </div>
                            </div>

                            <div className="row gap-4 mb-4">
                                <div class="col-md-4 text-start form-input-place">
                                    <label for="gender"
                                        class="form-label edit-form-label"
                                        onChange={(e) => setGenter(e.target.value)}
                                        value={gender}
                                    >Gender</label>
                                    <select class="form-select border-0 form-input-box" id="gender">
                                        <option>Male</option>
                                        <option>Female</option>
                                        <option>Other</option>
                                    </select>
                                </div>

                                <div class="col-md-4 text-start form-input-place">
                                    <label for="contactNumber" class="form-label edit-form-label">Contact Number</label>
                                    <input type="tel"
                                        class="form-control border-0 form-input-box"
                                        onChange={(e) => setContactNo(e.target.value)}
                                        value={contactNo}
                                        id="contactNumber" />
                                </div>
                            </div>

                            <div class="mt-4 text-start">
                                <label for="exampleFormControlTextarea1" class="form-label edit-form-label">Address</label>
                                <textarea class="form-control form-input-box form-input-msg"
                                    id="exampleFormControlTextarea1"
                                    rows="3"
                                    onChange={(e) => setAddress(e.target.value)}
                                    value={address}
                                ></textarea>
                            </div>

                            <div class="mt-4 mb-4 row">
                                <div className="col-md-5 text-start form-input-place">
                                    <label for="email" class="form-label edit-form-label">Email</label>
                                    <input type="email"
                                        class="form-control border-0 form-input-box"
                                        onChange={(e) => setEmail(e.target.value)}
                                        value={email}
                                        id="email" />
                                </div>
                            </div>

                            <div class="mb-4 row mt-4 gap-5">
                                <div className="col-md-5 text-start form-input-place">
                                    <label for="password" class="form-label edit-form-label">Password</label>
                                    <div>
                                        <input type={showPassword ? "text" : "password"}
                                            class="form-control border-0 form-input-box"
                                            onChange={(e) => setPassword(e.target.value)}
                                            value={password}
                                            id="password"
                                            placeholder="Password" />

                                        <button type="button"
                                            className="input-group-text profile-client-eye bg-transparent text-secondary"
                                            onClick={togglePasswordVisibility} >
                                            {showPassword ? (
                                                <FontAwesomeIcon icon={faEyeSlash} />
                                            ) : (
                                                <FontAwesomeIcon icon={faEye} />
                                            )}
                                        </button>
                                    </div>
                                </div>
                                <div className="col-md-5 text-start form-input-place">
                                    <label for="confirmPassword" class="form-label edit-form-label">Confirm Password</label>

                                    <div>
                                        <input type={showPassword2 ? "text" : "password"}
                                            class="form-control border-0 form-input-box"
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            value={confirmPassword}
                                            id="confirmPassword"
                                            placeholder="Confirm Password" />

                                        <button type="button"
                                            className="input-group-text profile-client-eye-1 bg-transparent text-secondary"
                                            onClick={togglePasswordVisibility2} >
                                            {showPassword2 ? (
                                                <FontAwesomeIcon icon={faEyeSlash} />
                                            ) : (
                                                <FontAwesomeIcon icon={faEye} />
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div class="mb-4 mt-4 row">

                                <div className="col-md-5 text-start form-input-place">
                                    <label htmlFor="imageUpload" className="form-label edit-form-label">Image</label>
                                    <input
                                        type="file"
                                        className="form-control border-0 form-input-box"
                                        onChange={handleImageChange}
                                        id="imageUpload"
                                    />
                                </div>
                            </div>

                            <div class="mb-4 row mt-4 gap-5">
                                <div className="col-md-5 text-start form-input-place">
                                    <label for="password" class="form-label edit-form-label">Your Current Password</label>

                                    <input type={showPassword3 ? "text" : "password"}
                                        class="form-control border-0 form-input-box"
                                        id="password"
                                        onChange={(e) => setCurrentPassword(e.target.value)}
                                        value={currentPassword}
                                        placeholder="Current Password" />

                                    <button type="button"
                                        className="input-group-text profile-client-eye-2 bg-transparent text-secondary"
                                        onClick={togglePasswordVisibility3} >
                                        {showPassword3 ? (
                                            <FontAwesomeIcon icon={faEyeSlash} />
                                        ) : (
                                            <FontAwesomeIcon icon={faEye} />
                                        )}
                                    </button>
                                </div>
                            </div>

                            <div className="mt-4 edit-button-main">
                                <button type="submit" class="btn edit-btn-update" onClick={updateFunction} >Update</button>

                                <NavLink
                                    to="/" >
                                    <button type="cancel" class="btn edit-btn-cancel" >Cancel</button>
                                </NavLink>
                            </div>
                        </form>
                    </div>
                </div>
            )}

        </>
    )
}

export default Edit_Profile;