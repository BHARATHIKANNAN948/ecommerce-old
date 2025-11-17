import React, { useState, useEffect } from "react";
import Image from '../../Assets/Images/logo1.png'
import './index.css'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping, faLocationDot, faChevronDown, faSearch } from "@fortawesome/free-solid-svg-icons";
import { faBagShopping, faTag, faAnglesRight, faDolly,faHeartCircleCheck ,faHeartCirclePlus} from '@fortawesome/free-solid-svg-icons';
import { API_URL } from "../service/endpoint";
import { environment } from "../environment/environment";
import { categorylist } from '../service/apiservice'; // Import deleteVendor
import { toast } from "react-toastify";
import Login from "../Login-SignUp";
import { NavLink } from "react-router-dom";
import { useNavigate } from 'react-router-dom';
import WishList from '../../Assets/Images/wishlist.png'
import { useCart } from "../home/cardcontext";

function Navbar() {
    const navigate = useNavigate();
    const { cartCount } = useCart();

    const API_BASE_URL = environment.apiBaseUrl;
    const [list, setList] = useState([]);
    //   const [loading, setLoading] = useState('')


    const links = [
        "Exotic Fruits & Veggies",
        "Tea",
        "Ghee",
        "Honey",
        "Fresh Vegetables",
        "Sweets & Cakes",
        "Honey",
        "Dry Fruits",
        "Snacks",
        "Milk Products",
        "Ice Creams",
    ];

    const MAX_VISIBLE_LINKS = 5;

    const visibleLinks = links.slice(0, MAX_VISIBLE_LINKS);
    const dropdownLinks = links.slice(MAX_VISIBLE_LINKS);

    useEffect(() => {
        let multiTimeApiCall = false;

        const fetchData = async () => {

            try {
                const responseData = await categorylist(0, 30); 

                if (!multiTimeApiCall) { 
                    if (responseData.apiStatus.code === "200") {
                        setList(responseData.result.CategoryData);
                        console.log(responseData.result.CategoryData, 'ddd');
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
    }, []);

    const handleItemClick = (item) => {
        localStorage.setItem("categoryId",item.id)
        navigate(`/Fruits&Vegitables/${item.id}`, { state: { itemDetails: item } });
        
    };

    return (
        <>
            <nav className="navbar navbar-expand-lg py-2 first-nav sticky-top">
                <div className="container container-fluid col-md-12">
                    <NavLink className="navbar-brand" to='/'>
                        <img src={Image} alt="BigBasket Logo" height="50" width="60" />
                    </NavLink>

                    <div className="d-flex flex-grow-1 position-relative">
                        <input type="text" className="form-control search-input" placeholder="Search for Products..." />
                        <FontAwesomeIcon icon={faSearch} className="search-icon position-absolute" />
                    </div>

                    <div className="mx-1">
                        <button className="btn navbar_location">
                            <FontAwesomeIcon icon={faLocationDot} className="text-dark" /> Select Location
                        </button>
                    </div>
                    <div className="mx-2">
                        {/* <button className="btn btn-outline-success like-wishlist">
                            <FontAwesomeIcon icon={faDolly} className="" />
                        </button> */}
                        <NavLink to="/wishlist">
                        <img src={WishList} alt="bk" height={'25px'} width={'25px'}/>
                        {/* <FontAwesomeIcon icon={faHeartCircleCheck} /> */}
                        {/* <FontAwesomeIcon icon={faHeartCirclePlus} className="wishlist-icon"/> */}
                        </NavLink>
                    </div>

                    <div className="mx-2">
                        <NavLink to="/Add-to-card">
                            <button className="btn navbar_login">
                                <FontAwesomeIcon icon={faCartShopping} />
                                {cartCount > 0 && (
                        <span
                            className="badge rounded-pill bg-danger position-absolute translate-middle"
                            style={{ fontSize: "0.8rem",top:"25px" }}
                        >
                            {cartCount}
                        </span>
                    )}
                            </button>
                        </NavLink>
                    </div>

                    <Login />


                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                </div>
            </nav>

            <nav className="navbar navbar-expand-lg navbar_design menu menu-3">
                <div className="container container-fluid">
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav me-auto gap-5">

                            <li className="dropdown">
                                <button className="btn navbar_category mt-2" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    Shop by Category <FontAwesomeIcon icon={faChevronDown} />
                                </button>

                                <div class="dropdown-menu p-3 category-dropdown">
                                    <div class="row">
                                        <div class="col-12 category-list">
                                            <ul class="list-unstyled">
                                                {list
                                                    .filter((value) => value.status === "Active") // Filter active items
                                                    .map((value, ind) => (
                                                        <li key={ind} onClick={() => handleItemClick(value)}>
                                                            <p className="dropdown-item">{value.name}</p>
                                                        </li>
                                                    ))}
                                            </ul>
                                        </div>
                                        {/* <div class="col-6 right-content category-list-right-content" id="rightContent">
                                            <p>Hover over a category to display its content.</p>
                                        </div> */}
                                    </div>
                                </div>
                            </li>

                            {visibleLinks.map((link, index) => (
                                <li key={index} className="nav-item">
                                    <a className="nav-link navbar_list_header" href="#">
                                        {link}
                                    </a>
                                </li>
                            ))}

                            {dropdownLinks.length > 0 && (
                                <li className="nav-item dropdown">
                                    <p className="nav-link" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                        <FontAwesomeIcon icon={faAnglesRight} />
                                    </p>
                                    <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
                                        {dropdownLinks.map((link, index) => (
                                            <li key={index}>
                                                <a className="dropdown-item" href="#">
                                                    {link}
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </li>
                            )}
                            <span className="border-start"></span>
                            <li className="nav-item mt-2">
                                <button className="btn me-2 navbar_smart">
                                    <FontAwesomeIcon icon={faBagShopping} /> Smart purchase
                                </button>
                            </li>
                            <li className="nav-item mt-2">
                                <button className="btn navbar_offer">
                                    <FontAwesomeIcon icon={faTag} /> Offers
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </>
    );
}

export default Navbar;
