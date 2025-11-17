import React, { useState, useEffect } from "react";
import './index.css';
import Navbar from "../../navbar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faMinus, faIndianRupeeSign, faChevronLeft } from "@fortawesome/free-solid-svg-icons";
import Image from '../../../Assets/Images/card_image_02.webp';
import { CategorySublist } from "../../service/apiservice";
import { environment } from "../../environment/environment";
import { toast } from "react-toastify";
import { useNavigate } from 'react-router-dom';
import { NavLink } from "react-router-dom";

function Fruits_Veg() {
    const navigate = useNavigate();

    const API_BASE_URL = environment.apiBaseUrl;
    const [list, setList] = useState([]);
    const [activeSection, setActiveSection] = useState(null);

    const toggleSection = (section) => {
        setActiveSection(activeSection === section ? null : section);
    };

    const [quantity, setQuantity] = useState(0);

    const handleAddItem = () => {
        setQuantity(1);
    };

    const handleIncrease = () => {
        setQuantity(quantity + 1);
    };

    const handleDecrease = () => {
        if (quantity > 1) {
            setQuantity(quantity - 1);
        } else {
            setQuantity(0);
        }
    };

    const categoryId = localStorage.getItem("categoryId")

    useEffect(() => {
        let multiTimeApiCall = false;

        const fetchData = async () => {
            // setLoading(true);

            try {
                const responseData = await CategorySublist(0, 30, categoryId);

                if (!multiTimeApiCall) {
                    if (responseData.apiStatus.code === "200") {
                        setList(responseData.result.CategoryByProductData);
                        console.log(responseData.result.CategoryByProductData, 'ddd');

                    } else {
                        toast.error(responseData.apiStatus.message);
                    }
                }
            } catch (error) {
                if (!multiTimeApiCall) {
                    console.error("Error handled:", error);
                    toast.error("An error occurred while fetching the product list.");
                }
            } finally {
                if (!multiTimeApiCall) {
                    // setLoading(false);
                }
            }
        };

        fetchData();

        return () => {
            multiTimeApiCall = true;
        };
    }, [categoryId]);

    // dot content

    const [expanded, setExpanded] = useState({});

    const toggleContent = (id) => {
        setExpanded((prev) => ({
            ...prev,
            [id]: !prev[id],
        }));
    };


    return (
        <>
            <Navbar />
            <div className="container">
                <div className="row mt-3 border">
                    <div className="col-md-3 card sidebar-card-01 border-end">
                        <h4>Staples</h4>

                        <div className="mt-4">
                            <button
                                className="btn btn-link d-flex align-items-center text-decoration-none"
                                onClick={() => toggleSection("dals")}
                            >
                                <h6 className="m-1 side-bar-content">  {activeSection === "dals" ? <FontAwesomeIcon icon={faMinus} className="sidebar-plus" /> : <FontAwesomeIcon icon={faPlus} className="sidebar-plus" />} Dals & Pulses</h6>
                            </button>
                            {activeSection === "dals" && (
                                <ul className="list-unstyled ps-3">
                                    <li>Item 1</li>
                                    <li>Item 2</li>
                                    <li>Item 3</li>
                                </ul>
                            )}
                        </div>

                        <div>
                            <button
                                className="btn btn-link d-flex align-items-center text-decoration-none"
                                onClick={() => toggleSection("ghee")}
                            >
                                <h6 className="m-1 side-bar-content"> {activeSection === "ghee" ? <FontAwesomeIcon icon={faMinus} className="sidebar-plus" /> : <FontAwesomeIcon icon={faPlus} className="sidebar-plus" />} Ghee & Oils</h6>
                            </button>
                            {activeSection === "ghee" && (
                                <ul className="list-unstyled ps-3">
                                    <li>All</li>
                                    <li>Blended Oil</li>
                                    <li>Ghee</li>
                                    <li>Sunflower Oil</li>
                                    <li>Rice Bran</li>
                                    <li>Olive Oil</li>
                                    <li>Groundnut Oil</li>
                                    <li>Mustard Oil</li>
                                    <li>Other Oils</li>
                                </ul>
                            )}
                        </div>

                        <div>
                            <button
                                className="btn btn-link d-flex align-items-center text-decoration-none"
                                onClick={() => toggleSection("atta")}
                            >
                                <h6 className="m-1 side-bar-content"> {activeSection === "atta" ? <FontAwesomeIcon icon={faMinus} className="sidebar-plus" /> : <FontAwesomeIcon icon={faPlus} className="sidebar-plus" />}  Atta & Flours</h6>
                            </button>
                            {activeSection === "atta" && (
                                <ul className="list-unstyled ps-3">
                                    <li>Item A</li>
                                    <li>Item B</li>
                                    <li>Item C</li>
                                </ul>
                            )}
                        </div>

                        <div>
                            <button
                                className="btn btn-link d-flex align-items-center text-decoration-none"
                                onClick={() => toggleSection("ghee")}
                            >
                                <h6 className="m-1 side-bar-content"> {activeSection === "ghee" ? <FontAwesomeIcon icon={faMinus} className="sidebar-plus" /> : <FontAwesomeIcon icon={faPlus} className="sidebar-plus" />} Rice & Rice Products</h6>
                            </button>
                            {activeSection === "ghee" && (
                                <ul className="list-unstyled ps-3">
                                    <li>All</li>
                                    <li>Blended Oil</li>
                                    <li>Ghee</li>
                                    <li>Sunflower Oil</li>
                                    <li>Rice Bran</li>
                                    <li>Olive Oil</li>
                                    <li>Groundnut Oil</li>
                                    <li>Mustard Oil</li>
                                    <li>Other Oils</li>
                                </ul>
                            )}
                        </div>

                        <div>
                            <button
                                className="btn btn-link d-flex align-items-center text-decoration-none"
                                onClick={() => toggleSection("atta")}
                            >
                                <h6 className="m-1 side-bar-content"> {activeSection === "atta" ? <FontAwesomeIcon icon={faMinus} className="sidebar-plus" /> : <FontAwesomeIcon icon={faPlus} className="sidebar-plus" />}  Masala's & Spices</h6>
                            </button>
                            {activeSection === "atta" && (
                                <ul className="list-unstyled ps-3">
                                    <li>Item A</li>
                                    <li>Item B</li>
                                    <li>Item C</li>
                                </ul>
                            )}
                        </div>
                    </div>
                    <div className="col-md-9 card sidebar-card-02">
                        {list && list.length > 0 ? (
                            <div className="row p-3">
                                {list.map((value) => (
                                    <div className="card col-md-4 sidebar-second-card-h" key={value.id}>
                                        <div>
                                            <div className="position-relative">
                                                <img src={value.image_path ? `${API_BASE_URL}${value.image_path}` : "bk"}
                                                    className="card-img-top" alt="Banana" />
                                                <span className={`badge ${value.status === "active"
                                                    ? "badge-success" :
                                                    value.status === "inactive"
                                                        ? "badge-danger"
                                                        : "position-absolute top-0 start-0 m-2"
                                                    }`}
                                                    style={
                                                        value.status === "Active"
                                                            ? { backgroundColor: "green" }
                                                            : value.status === "Inactive"
                                                                ? { backgroundColor: "red" }
                                                                : { backgroundColor: "gray" }
                                                    }
                                                >{value.status}</span>
                                            </div>
                                            <h6 className="card-title-product" >{value.name}</h6>

                                            <p className={`content-dis ${expanded[value.id] ? 'dot' : 'truncate'}`}
                                                onClick={() => toggleContent(value.id)} >{value.description}</p>


                                            <p className="mt-2"><FontAwesomeIcon icon={faIndianRupeeSign} />{value.price} <del>$100</del><span className="text-success m-1">33% off</span></p>
                                            <div className="d-flex justify-content-between">
                                                <p className="sidebar-second-add">1L pouch</p>
                                                {quantity === 0 ? (
                                                    <p
                                                        className="sidebar-second-add-item "
                                                        onClick={handleAddItem}
                                                    >
                                                        Add item
                                                    </p>
                                                ) : (
                                                    <div className="mt-1">
                                                        <button className="btn additem-plus border border-end-0" onClick={handleDecrease}><FontAwesomeIcon icon={faMinus} className="sidebar-plus-additem" /></button>
                                                        <span className="add-item-input border ">{quantity}</span>
                                                        <button className="btn additem-minus border border-start-0" onClick={handleIncrease}><FontAwesomeIcon icon={faPlus} className="sidebar-plus-additem" /></button>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                    </div>
                                ))}

                            </div>

                        ) : (
                            <div className="text-center p-5 mt-4">
                                <h4>Data Not Found</h4>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    )

}

export default Fruits_Veg;