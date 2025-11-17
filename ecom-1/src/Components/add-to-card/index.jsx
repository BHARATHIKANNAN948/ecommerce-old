import React, { useEffect, useState } from "react";
import './index.css';
import Navbar from "../navbar";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faIndianRupeeSign, faChevronLeft } from '@fortawesome/free-solid-svg-icons';
import Image1 from '../../Assets/Images/addtoo1.png';
import { environment } from "../environment/environment";
import { API_URL } from "../service/endpoint";
import { toast } from "react-toastify";
import { addToCardList } from '../../Components/service/apiservice';
import { deleteProduct } from "../../Components/service/apiservice";
import { NavLink } from "react-router-dom";
import { Modal, Button } from 'react-bootstrap';
import Loading from "../loading";


function Add_to_card() {

    const API_BASE_URL = environment.apiBaseUrl;
    const [list, setList] = useState([]);
    const [loading, setLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [deleteProductId, setDeleteProductId] = useState(null);

    useEffect(() => {
        let multiTimeApiCall = false;

        const fetchData = async () => {
            setLoading(true);
            const client_id = localStorage.getItem("id");

            try {
                const responseData = await addToCardList(client_id);

                if (!multiTimeApiCall) {
                    if (responseData.apiStatus.code === "200") {
                        setList(responseData.Cardetails);
                        // const Cardetails = responseData.responseData.Cardetails;
                        // localStorage.setItem("card_id", Cardetails.cart_id);
                        // localStorage.setItem("card_id", Cardetails.cart_id);
                        // toast.success("Cart list successfully ");
                    } else {
                        toast.error(responseData.apiStatus.message);
                    }
                }
            } catch (error) {
                if (!multiTimeApiCall) {
                    console.error("Error Handled:", error);
                    toast.error("An error occurred while fetching the product list.");
                }
            } finally {
                if (!multiTimeApiCall) {
                    setLoading(false);
                }
            }
        };

        fetchData();

        return () => {
            multiTimeApiCall = true;
        };
    }, []);

    // update + and -,

    const handleIncrease = async (id) => {
        const updatedList = list.map((item) =>
            item.cart_id === id ? { ...item, quantity: Number(item.quantity) + 1 } : item
        );
        setList(updatedList);

        // Make the API call
        const updatedItem = updatedList.find(item => item.cart_id === id);
        try {
            const response = await fetch(`${API_BASE_URL}${API_URL.AddToItemUpdate}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    id: updatedItem.cart_id,
                    quantity: updatedItem.quantity,
                }),
            });
            const result = await response.json();

            if (response.ok) {
                toast.success("Quantity updated successfully!");
            } else {
                toast.error(result.message || "Failed to update quantity.");
            }
        } catch (error) {
            console.error("Error updating quantity:", error);
            toast.error("An error occurred while updating the quantity.");
        }
    };

    const handleDecrease = async (id) => {
        const updatedList = list.map((item) =>
            item.cart_id === id && item.quantity > 1
                ? { ...item, quantity: Number(item.quantity) - 1 }
                : item
        );
        setList(updatedList);

        // Make the API call
        const updatedItem = updatedList.find(item => item.cart_id === id);
        if (updatedItem.quantity < 1) return; // Ensure quantity doesn't go below 1
        try {
            const response = await fetch(`${API_BASE_URL}${API_URL.AddToItemUpdate}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    id: updatedItem.cart_id,
                    quantity: updatedItem.quantity,
                }),
            });
            const result = await response.json();

            if (response.ok) {
                toast.success("Quantity updated successfully!");
            } else {
                toast.error(result.message || "Failed to update quantity.");
            }
        } catch (error) {
            console.error("Error updating quantity:", error);
            toast.error("An error occurred while updating the quantity.");
        }
    };


    const handleDelete = (id) => {
        setDeleteProductId(id);
        setShowModal(true);
    };

    const confirmDelete = async () => {
        setLoading(true);
        try {
            const result = await deleteProduct(deleteProductId);
            if (result.success) {
                toast.success("Product Remove successfully!");
                setList(list.filter(product => product.cart_id !== deleteProductId));
            } else {
                toast.error(result.message);
            }
        } catch (error) {
            console.error("Error during product deletion:", error);
            toast.error("An error occurred while trying to delete the product.");
        } finally {
            setLoading(false);
            setShowModal(false);
        }
    };

    const cancelDelete = () => {
        setShowModal(false);
    };

    const subtotal = list.reduce((total, item) => total + item.price * item.quantity, 0);

    return (
        <>
            <Navbar />
            {loading ? (
                <Loading />
            ) : (
            <div className="container">
                <div className="row">
                    <h3 className="mt-4 mb-4">Shopping Cart</h3>
                    <div className="col-md-12 add-to-card-first-con">
                        <div>
                            <p>
                                <span className="add-card-title-price">Total amount ({list.length} items) :</span> <FontAwesomeIcon icon={faIndianRupeeSign} className="price-rupees-icon" /> {subtotal.toFixed(2)}</p>
                            <p className="text-success"><span className="add-card-title-price">Savings :</span> <FontAwesomeIcon icon={faIndianRupeeSign} className="price-rupees-icon" />122.33</p>
                        </div>

                        <div>
                            <NavLink to="/checkout">
                            <button className="add-card-check-btn mt-3">Checkout</button>
                            </NavLink>
                        </div>

                    </div>
                </div>

                <h5 className="mt-4 text-start mb-4">List Of Cart Items</h5>

                <table className="table">
                    <thead>
                        <tr>
                            <th scope="col">Items ({list.length} items)</th>
                            <th scope="col"></th>
                            <th scope="col">Quantity</th>
                            <th scope="col">Sub-total</th>
                        </tr>
                    </thead>
                    {list && list.length > 0 ? (
                        <tbody>
                            {list.map((value, ind) => (
                                <tr key={value.cart_id}>
                                    <td>
                                        <img
                                            src={value.image_path ? `${API_BASE_URL}${value.image_path}` : "default.png"}
                                            alt="Product Image"
                                            style={{ width: '100px', height: '100px' }}
                                        />
                                    </td>
                                    <td className="text-start">
                                        <h6>{value.name}</h6>
                                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                                        <p>
                                            <strong>
                                                <FontAwesomeIcon icon={faIndianRupeeSign} className="price-rupees-icon" />
                                                {value.price}
                                            </strong>
                                        </p>
                                    </td>
                                    <td>
                                        <div className="input-group mt-4">
                                            <button
                                                className="btn btn-outline-secondary"
                                                onClick={() => handleDecrease(value.cart_id)}
                                            >
                                                -
                                            </button>
                                            <input
                                                type="text"
                                                className="form-control text-center in-de-btn"
                                                value={value.quantity}
                                                readOnly
                                            />
                                            <button
                                                className="btn btn-outline-secondary"
                                                onClick={() => handleIncrease(value.cart_id)}
                                            >
                                                +
                                            </button>
                                        </div>
                                    </td>
                                    <td>
                                        <div className="mt-4">
                                            <FontAwesomeIcon icon={faIndianRupeeSign} className="price-rupees-icon" />
                                            <strong>{(value.price * value.quantity).toFixed(2)}</strong>
                                            <p className="add-card-delete"
                                                onClick={() => handleDelete(value.cart_id)}
                                            >Remove</p>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    ) : (
                        <div className="add-card-main-no">
                            <div>
                            <img src={Image1} height={'150px'} />
                            <h5>Let's fill the empty List</h5>
                                <NavLink to="/">
                                    <button class="btn continue-add-list"> Continue Shopping </button>
                                </NavLink>
                            </div>
                        </div>
                    )}
                </table>
                <Modal show={showModal} onHide={cancelDelete}>
                    <Modal.Header closeButton className="border-0">
                        <Modal.Title className="title-popup-add">Remove the Product</Modal.Title>
                    </Modal.Header>
                    <Modal.Body className="text-center popup-content-add">Are you sure you want to remove this product?</Modal.Body>
                    <Modal.Footer className="border-0 popup-footer-add">
                        <Button onClick={cancelDelete} className="add-t-card-cancel-btn">
                            Cancel
                        </Button>
                        <Button onClick={confirmDelete} className="add-t-card-remove-btn" >
                            Remove
                        </Button>
                    </Modal.Footer>
                </Modal>
            </div>
            )}
        </>
    )
}

export default Add_to_card;