import React from "react";
import './index.css'
import Navbar from "../navbar";
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faListCheck,faChevronLeft } from "@fortawesome/free-solid-svg-icons";
import Image from "../../Assets/Images/card_image_02.webp";


function WishList() {
    return (
        <>

            <Navbar />

            <div className="container">

                <div className="text-start">
                    <NavLink to="/">
                        <button class="btn back-btn mt-4"> <FontAwesomeIcon icon={faChevronLeft} /> Back </button>
                    </NavLink>
                </div>

                <div>
                    <h4 className="mt-4 mb-4"><FontAwesomeIcon icon={faListCheck} /> My WishList </h4>

                    <table class="table mt-4">
                        <thead>
                            <tr>
                                <th scope="col"></th>
                                <th scope="col">Product Name</th>
                                <th scope="col">Price</th>
                                <th scope="col">Status</th>
                                <th scope="col">Actions</th>
                                <th scope="col"></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                {/* <th scope="row"></th> */}
                                <td><img src={Image} alt="bk" height={'50px'} width={'80px'} /></td>
                                <td>Fruits & Vegitables</td>
                                <td>$529</td>
                                <td>Active</td>
                                <td><button className="wishlist-addcard-btn">Add to Card</button></td>
                                <td><p className="wishlist-delete">Delete</p></td>
                            </tr>

                        </tbody>
                    </table>
                </div>

            </div>

        </>
    )
}

export default WishList;