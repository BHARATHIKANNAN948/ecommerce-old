import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Home from './Views/Home/index.jsx'
import { Clientlogin } from './Components/service/apiservice.jsx';
import Edit_Profile from './Components/Login-SignUp/edit-profile/index.jsx';
import Login from './Components/Login-SignUp/index.jsx';
import Add_to_card from './Components/add-to-card/index.jsx';
import Fruits_Veg from './Components/Categorys/Fruits/index.jsx';
import WishList from './Components/wishlist/index.jsx';
import { CartProvider } from './Components/home/cardcontext.jsx';
import Checkout from './Components/add-to-card/checkout.jsx';

function App() {
  return (
    <div className="App">
    <BrowserRouter>
    <CartProvider>

    <Routes>
      <Route path='/'  element={<Home />} />
      <Route path="/clientpop-up/Edit/:id" element={<Edit_Profile/>}/>
      <Route path="/Add-to-card" element={<Add_to_card/>}/>
      <Route path="/Fruits&Vegitables/:id" element={<Fruits_Veg/>}/>
      <Route path="/wishlist" element={<WishList />}/>
      <Route path="/checkout" element={<Checkout />}/>
    </Routes>
    </CartProvider>

    </BrowserRouter>

    <ToastContainer 
       position="bottom-center"
       autoClose={1000}
       hideProgressBar={false}
       closeOnClick={true}
       pauseOnHover={true}
       draggable={true}
       // progress={undefined}
       theme="colored"
     />
    </div>
  );
}

export default App;

