import React from 'react'
import './Header.css'
import { FiSearch, FiUser, FiShoppingCart, FiPlus } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom';
function Header() {

    const navigate = useNavigate();

    return (
        <div>
            {/* eslint-disable-next-line jsx-a11y/no-distracting-elements */}
            <marquee>✨ Welcome to Our Store   |    Explore New Collections | Shop Your Favorites | Free Shopping Experience | Best Deals Just for You ✨</marquee>
            
            <div className='header'>
                <div>
                    <img height='59hv' src="https://cdn.cartpe.in/images/store_logo_sm/69906fd20664a.jpeg" alt="logo" />
                </div>
                <div className='header-items'>
                    <Link to='/'>Home</Link>
                    <Link to='/shop'>shop</Link>
                    <Link to='/category'>category</Link>
                </div>
                <div className='header-icons'>
                    <FiSearch onClick={() => navigate('/shop')} />
                    {/* <FiHeart/> */}
                    <FiUser onClick={() => navigate('/login')} />
                    <FiShoppingCart onClick={() => navigate('/shoppingcart')} />
                    <Link to='/addproduct'><FiPlus /></Link>
                </div>
            </div>
        </div>
    )
}

export default Header
