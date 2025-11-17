import React from "react";
import Title from "../../Components/title";
import Navbar from "../../Components/navbar";
import Images from "../../Components/home/images";
import Card from "../../Components/home/card";
import './index.css';
import Footer from "../../Components/footer";

function Home (){

    return(
        <>
        <Title title ="Online Grocery Store :: Home">
         
         <Navbar />
        
        <Images />

        <Card />

        <Footer />
        
        </Title>
        </>
    )
}

export default Home;