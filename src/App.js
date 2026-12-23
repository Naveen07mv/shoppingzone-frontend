import { Routes, Route } from 'react-router-dom'
import Headers from './Header';
import Home from './page/Home';
import Shop from './page/Shop';
import Category from './page/Category';
import AddProduct from './page/AddProduct';
import ProductDetails from './page/ProductDetails'
import ShoppingCart from './page/ShoppingCart'
import Footer from './Footer';
import Login from './Login';
import OrderSuccess from './page/OrderSuccess';
function App() {
  return (
    <div >
      <Headers />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/shop' element={<Shop />} />
        <Route path='/shop/:category' element={<Shop />} />
        <Route path='/category' element={<Category />} />
        <Route path='/addproduct' element={<AddProduct />} />
        <Route path='/product/:id' element={<ProductDetails />} />
        <Route path='/shoppingcart' element={<ShoppingCart />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/login" element={<Login />} />
        <Route path="/ordersuccess" element={<OrderSuccess />} />
      </Routes>
      <Footer/>
    </div>
  );
}

export default App;
