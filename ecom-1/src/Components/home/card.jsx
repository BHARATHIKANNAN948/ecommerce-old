import React, { useEffect, useState } from "react";
import DefaultImage from "../../Assets/Images/default-img.jpg";
import './index.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart, faIndianRupeeSign, faPlus, faMinus } from '@fortawesome/free-solid-svg-icons';
import { environment } from "../environment/environment";
import { useNavigate } from "react-router-dom";
import { AddToCardMain, clientProductList } from "../service/apiservice";
import { toast } from "react-toastify";
import Loading from "../loading";
import Add_to_card from "../add-to-card";
import { useCart } from "../home/cardcontext";
import { API_URL } from "../service/endpoint";
import { addToCardList } from '../../Components/service/apiservice';

function Card() {
    const { incrementCartCount } = useCart();
    const API_BASE_URL = environment.apiBaseUrl;
    const [list, setList] = useState([]);
    const [cartlist, setCartList] = useState([]);
    const [name, setName] = useState('');
    const [loading, setLoading] = useState('');
    const navigate = useNavigate();
    const [addedItems, setAddedItems] = useState({});

    // add-to-card list,

        const fetchDatas = async () => {
            setLoading(true);
            const client_id = localStorage.getItem("id");

            try {
                const responseData = await addToCardList(client_id);

               
                    if (responseData.apiStatus.code === "200") {
                        setCartList(responseData.Cardetails);
                    } else {
                        toast.error(responseData.apiStatus.message);
                    }
                
            } catch (error) {
                
                    console.error("Error Handled:", error);
                    toast.error("An error occurred while fetching the product list.");
                
            } finally {
               
                    setLoading(false);
                
            }
        };

    // client-ProductList,

    useEffect(() => {
        let multiTimeApiCall = false;

        const fetchData = async () => {
            setLoading(true);

            try {
                const responseData = await clientProductList(0, 20);

                if (!multiTimeApiCall) {
                    if (responseData.apiStatus.code === "200") {
                        setList(responseData.result.VendorData);
                        console.log(responseData.result.VendorData, 'bk');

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
                    setLoading(false);
                }
            }
        };

        fetchData();

        return () => {
            multiTimeApiCall = true;
        }
    }, []);

    // AddToCard,

    const [matchName,setMatchName]=useState("");

    const AddToBtn = async (e, product) => {
        e.preventDefault();
        console.log(product, 'lkjhgfdsdfghj');
        const client_ids = localStorage.getItem("id");
        if (!client_ids) {
            toast.error("Client ID not found.");
            return;
        }
        // setLoading(true);
        try {
            const products = [
                {
                    product_name: product.name,
                    quantity: 1,
                }
            ];
            const responseData = await AddToCardMain(client_ids, products);
            setMatchName(product.name)

            if (responseData.apiStatus?.code === "200") {
                toast.success(responseData.apiStatus.message || "Added to Cart successfully!");
                incrementCartCount();

                setAddedItems(prevState => ({
                    ...prevState,
                    [product.id]: true // Mark the product as added
                }));

                // setList((prevList) =>
                //     prevList.map((item) =>
                //         item.id === product.id ? { ...item, cart_id: responseData.cart_id, quantity: 1 } : item
                //     )
                // );
                fetchDatas();
            } else {
                toast.error(responseData.apiStatus.message || "Failed to add to cart.");
            }
        } catch (error) {
            toast.error("An error occurred while adding to the cart.");
        } finally {
            setLoading(false);
        }
    };

    // dot content

    const [expanded, setExpanded] = useState({});

    const toggleContent = (id) => {
        setExpanded((prev) => ({
            ...prev,
            [id]: !prev[id],
        }));
    };
    
    // add-to-card update,
    
    const handleIncrease = async () => {
        console.log(matchName,'namess');
        // Find the item by matching the name
        const matchedItem = cartlist.find(item => item.name === matchName);
        console.log(matchedItem,'namessItem');

        if (!matchedItem) {
            toast.error("No matching product found in the cart.");
            return;
        }
    
        const updatedList = cartlist.map((item) =>
            item.name === matchedItem.name
                ? { ...item, quantity: Number(item.quantity) + 1 }
                : item
        );
        setCartList(updatedList); //thaslim 

        console.log("Updated list", updatedList);
        const updatedItem = updatedList.find(item => item.cart_id === matchedItem.cart_id);
        if (!updatedItem) return;
    
        try {
            const response = await fetch(`${API_BASE_URL}${API_URL.AddToItemUpdate}`, {
                method: "PUT",
               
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

    const handleDecrease = async () => {
        console.log(matchName,'namess');
        // Find the item by matching the name
        const matchedItem = cartlist.find(item => item.name === matchName);
        console.log(matchedItem,'namessItem');

        if (!matchedItem) {
            toast.error("No matching product found in the cart.");
            return;
        }
    
        const updatedList = cartlist.map((item) =>
            item.name === matchedItem.name
                ? { ...item, quantity: Number(item.quantity) - 1 }
                : item
        );
        setCartList(updatedList); //thaslim 

        console.log("Updated list", updatedList);
        const updatedItem = updatedList.find(item => item.cart_id === matchedItem.cart_id);
        if (!updatedItem) return;
    
        try {
            const response = await fetch(`${API_BASE_URL}${API_URL.AddToItemUpdate}`, {
                method: "PUT",
               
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

    return (
        <>

            {loading ? (
                <Loading />
            ) : (
                <div className="container my-4 card_container">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <h6 className="mt-4">My Smart Products</h6>
                        <div className="mt-4">
                            <a href="#" className="m-3 text-decoration-underline text-secondary">View All</a>
                            <button className="btn btn-light border me-2">&lt;</button>
                            <button className="btn btn-light border">&gt;</button>
                        </div>
                    </div>
                    <div className="row">
                        {list.map((value) => (
                            <div className="col-md-3 mb-4">
                                <div className="card">

                                    <div className="card-body text-start" key={value.id}>
                                        <div className="position-relative">
                                            <img src={value.image_path ? `${API_BASE_URL}${value.image_path}` : DefaultImage}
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

                                        <span className=" card-price-product">Price : <FontAwesomeIcon icon={faIndianRupeeSign} className="price-rupees-icon" /> {value.price}</span>
                                        {/* <del className="text-muted">₹63.01</del> */}

                                        <div className="d-flex justify-content-between gap-4 mt-4">
                                            <div>
                                                <button className="btn btn-outline-danger"> <FontAwesomeIcon icon={faHeart} /></button>
                                            </div>
                                            {/* <button className="btn btn-outline-danger add_btn_card" onClick={AddToBtn}>Add</button>
                                             */}

                                            <div className="d-flex justify-content-between">
                                                {addedItems[value.id] ? (
                                                   <div className="input-group">
                                                   <button
                                                       className="btn btn-outline-secondary"
                                                       onClick={() => handleDecrease(value)}
                                                   >
                                                       -
                                                   </button>
                                                   <input
                                                       type="text"
                                                       className="form-control text-center"
                                                       value={value.quantity || 1} 
                                                       readOnly
                                                   />
                                                   <button
                                                       className="btn btn-outline-secondary"
                                                       onClick={() => handleIncrease(value)}
                                                   >
                                                       +
                                                   </button>
                                               </div>
                                                ) : (
                                                    <p className="sidebar-second-add-item" onClick={(e) => AddToBtn(e, value)}>
                                                        Add item
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        ))}

                    </div>
                </div>
            )}

        </>
    )
}

export default Card;

