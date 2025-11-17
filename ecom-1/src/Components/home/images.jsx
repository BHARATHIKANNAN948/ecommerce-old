
import React, { useEffect } from "react";
import './index.css'
import Image from "../../Assets/Images/online-shopping-01.png";
import Image2 from "../../Assets/Images/online-shopping-02.jpeg";
import Image3 from "../../Assets/Images/online-shopping-04.png";
import Zepto from "../../Assets/Images/zepto.webp";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleLeft, faAngleRight } from '@fortawesome/free-solid-svg-icons';

function Images() {

    useEffect(() => {
        const carouselElement = document.getElementById('carouselExampleIndicators');
        const carouselInner = carouselElement.querySelector('.carousel-inner');

        const handleSlide = (event) => {
            const activeItem = carouselInner.querySelector('.active');
            const nextItem = event.relatedTarget;

            activeItem.classList.remove('zoomIn');
            activeItem.style.animation = 'zoomOut 2s forwards';

            nextItem.classList.remove('zoomOut');
            nextItem.style.animation = 'zoomIn 2s forwards';
        };

        carouselElement.addEventListener('slide.bs.carousel', handleSlide);

        return () => {
            carouselElement.removeEventListener('slide.bs.carousel', handleSlide);
        };
    }, []);

    return (
        <>
        <div className="container-fluid p-0">
            <div id="carouselExampleIndicators" className="carousel slide" data-bs-ride="carousel" >
                <div className="carousel-indicators">
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1">
                    </button>
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2">
                    </button>
                    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3">
                    </button>
                </div>

                <div className="carousel-inner mt-4">
                    <div className="carousel-item active">
                        <img src={Image2} className="d-block w-100" alt="Slide 1" />
                    </div>
                    <div className="carousel-item">
                        <img src={Image} className="d-block w-100" alt="Slide 2" />
                    </div>
                    <div className="carousel-item">
                        <img src={Image3} className="d-block w-100" alt="Slide 3" />
                    </div>
                </div>

                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
                    <span className="carousel_prev_icon rounded-circle" aria-hidden="true" > 
                    <FontAwesomeIcon icon={faAngleLeft} />
                    </span>
                    <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next" >
                    <span className="carousel_prev_icon rounded-circle" aria-hidden="true" >
                    <FontAwesomeIcon icon={faAngleRight} />
                    </span>
                    <span className="visually-hidden">Next</span>
                </button>
            </div>
        </div>

        <div className="container">

            <div className="row mt-4 mb-4">
                <div className="col-md-2 mt-2">
                    <button className="img_btn_1">Eggs,Meat And Fish</button>
                </div>
                <div className="col-md-2 mt-2">
                    <button className="border-0 bg-transparent"><img className="img_btn_img" src={Zepto} alt="" height='60px' width='150px'/></button>
                </div>
                <div className="col-md-2 mt-3">
                     <button className="img_btn_3">OFFERS</button>
                </div>
                <div className="col-md-2 mt-3">
                <button className="img_btn_4">COMBO STORE</button>
                </div>
                <div className="col-md-2 mt-2" >
                <button className="img_btn_5">SMART PURCHASE</button>
                </div>
                <div className="col-md-2 mt-3">
                <button className="img_btn_6">MORE COMBO'S</button>
                </div>
            </div>
        </div>
        </>  
    )
};

export default Images;
