import React, { useState } from "react";
import Navbar from "../navbar";
import "./index.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheckToSlot, faIndianRupeeSign } from "@fortawesome/free-solid-svg-icons";

function Checkout() {
    const [activeStep, setActiveStep] = useState(1);

    const handleStepClick = (step) => {
        setActiveStep(step);
    };

    const [activeTab, setActiveTab] = useState("credit");

    // Navigation Click Handler
    const handleTabClick = (tab) => {
        setActiveTab(tab);
    };

    return (
        <>
            <Navbar />

            <div className="container mt-5">
                <div className="row">
                    <div className="col-12">
                        <ul className="stepper">
                            <li
                                className={`step ${activeStep === 1 ? "active" : ""}`}
                                onClick={() => handleStepClick(1)}
                            >
                                <span className="step-icon mt-4">1</span>
                                <span className="step-title">Customer Details</span>
                            </li>
                            <li
                                className={`step ${activeStep === 2 ? "active" : ""}`}
                                onClick={() => handleStepClick(2)}
                            >
                                <span className="step-icon mt-4">2</span>
                                <span className="step-title">Payment Method</span>
                            </li>
                            <li
                                className={`step ${activeStep === 3 ? "active" : ""}`}
                                onClick={() => handleStepClick(3)}
                            >
                                <span className="step-icon mt-4">3</span>
                                <span className="step-title">Confirmation</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="card p-5 mt-4 checkout-main-card mb-4">
                    <h4 className="check-out-head-icon">
                        Checkout <FontAwesomeIcon icon={faCheckToSlot} />
                    </h4>

                    <div className="row">
                        <div className="col-md-12">
                            {activeStep === 1 && (
                                <div className="row">
                                    <div className="col-md-8 border-end">
                                        <p className="checkout-shipping-head border-bottom p-2">SHIPPING DETAILS</p>
                                        <div class="mb-3">
                                            <textarea class="form-control" id="exampleFormControlTextarea1" rows="3"></textarea>
                                        </div>

                                        <div className="text-end mt-4">
                                            <button className="checkout-order-btn">Place Order</button>
                                        </div>

                                    </div>

                                    <div className="col-md-4">

                                        <p className="checkout-shipping-head border-bottom p-2">Order Summary </p>
                                        <div className="d-flex justify-content-between">
                                            <h6>Total Amount Payable</h6>
                                            <p><FontAwesomeIcon icon={faIndianRupeeSign} className="price-rupees-icon" /> 599</p>
                                        </div>

                                        <div className="checkout-savings">
                                            <h6>Total Savings</h6>
                                            <p><FontAwesomeIcon icon={faIndianRupeeSign} className="price-rupees-icon" /> 599</p>
                                        </div>

                                    </div>
                                </div>
                            )}

                            {activeStep === 2 && (
                                <div className="row mt-4">
                                    <div className="col-md-8 card checkout-main-card">
                                    <div className="row">
                                        <div className="col-md-3 checkout-payment-nav p-3">
                                            <ul className="nav flex-column">
                                                <li className="nav-item mt-4">
                                                    <button
                                                        className={`nav-link nav-link-checkout ${activeTab === "credit" ? "active" : ""}`}
                                                        onClick={() => handleTabClick("credit")}
                                                    >
                                                        Credit / Debit Card
                                                    </button>
                                                </li>
                                                <li className="nav-item mt-4">
                                                    <button
                                                        className={`nav-link nav-link-checkout ${activeTab === "netbanking" ? "active" : ""}`}
                                                        onClick={() => handleTabClick("netbanking")}
                                                    >
                                                        Net Banking
                                                    </button>
                                                </li>
                                                <li className="nav-item mt-4">
                                                    <button
                                                        className={`nav-link nav-link-checkout ${activeTab === "upi" ? "active" : ""}`}
                                                        onClick={() => handleTabClick("upi")}
                                                    >
                                                        UPI
                                                    </button>
                                                </li>
                                            
                                                <li className="nav-item mt-4">
                                                    <button
                                                        className={`nav-link nav-link-checkout ${activeTab === "cod" ? "active" : ""}`}
                                                        onClick={() => handleTabClick("cod")}
                                                    >
                                                        Cash on Delivery
                                                    </button>
                                                </li>
                                            </ul>
                                        </div>
                                        <div className="col-md-9 p-5">
                                            {activeTab === "credit" && (
                                                <div>
                                                    <h5 className="checkout-atm-card">Add a Card</h5>
                                                    <div className="form-container">
                                                        <form className="card p-5 checkout-main-card-1">
                                                            <div className="mb-3 text-start">
                                                                <label className="mb-2"><span className="text-danger">*</span> Card number</label>
                                                                <input
                                                                    type="text"
                                                                    className="form-control atm-input-field"
                                                                    placeholder="Enter Card Number"
                                                                />
                                                                <hr />
                                                            </div>

                                                            <div className="row">
                                                                <div className="col-md-6 text-start">
                                                                <label className="mb-2"><span className="text-danger">*</span> Valid thru</label>
                                                                    <input type="text" className="form-control atm-input-field" placeholder="MM / YY" />
                                                                    <hr />
                                                                </div>
                                                                <div className="col-md-6 text-start">
                                                                <label className="mb-2"><span className="text-danger">*</span> CVV</label>
                                                                    <input type="text" className="form-control atm-input-field" placeholder="security code" />
                                                                    <hr />
                                                                </div>
                                                            </div>
                                                            <div className="mt-4 text-end">
                                                                <button className="btn btn-pay-checkout">
                                                                    Place Order & Pay
                                                                </button>
                                                            </div>
                                                        </form>
                                                    </div>
                                                </div>
                                            )}

                                            {/* {activeTab === "netbanking" && (
                                                <div>
                                                    <h5 className="fw-bold">Net Banking</h5>
                                                    <p>Select your bank to proceed with payment.</p>
                                                    <select className="form-select">
                                                        <option>Select Bank</option>
                                                        <option>HDFC Bank</option>
                                                        <option>SBI Bank</option>
                                                        <option>ICICI Bank</option>
                                                    </select>
                                                </div>
                                            )}

                                            {activeTab === "upi" && (
                                                <div>
                                                    <h5 className="fw-bold">UPI Payment</h5>
                                                    <label>Enter UPI ID</label>
                                                    <input type="text" className="form-control" placeholder="example@upi" />
                                                    <button className="btn btn-success mt-3">Verify & Pay</button>
                                                </div>
                                            )}

                                            {activeTab === "wallets" && (
                                                <div>
                                                    <h5 className="fw-bold">Wallets</h5>
                                                    <p>Select a wallet:</p>
                                                    <ul>
                                                        <li>Paytm</li>
                                                        <li>PhonePe</li>
                                                        <li>Google Pay</li>
                                                    </ul>
                                                </div>
                                            )}

                                            {activeTab === "food" && (
                                                <div>
                                                    <h5 className="fw-bold">Food Cards / Pluxee</h5>
                                                    <p>Use your Pluxee balance for this order.</p>
                                                </div>
                                            )}

                                            {activeTab === "cod" && (
                                                <div>
                                                    <h5 className="fw-bold">Cash on Delivery</h5>
                                                    <p>You can pay in cash upon receiving the order.</p>
                                                </div>
                                            )} */}
                                        </div>
                                    </div>
                                    </div>
                                    <div className="col-md-4"></div>
                                </div>
                            )}

                            {activeStep === 3 && (
                                <div>
                                    <p className="checkout-shipping-head border-bottom p-2 text-center">
                                        CONFIRMATION
                                    </p>
                                    <p>Thank you for your order! You will receive a confirmation email shortly.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Checkout;
