import React from 'react'
import axios from 'axios'
import { useEffect } from 'react'
import { useState } from 'react'
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField'
// import InputAdornment from '@mui/material/InputAdornment'
// import IconButton from '@mui/material/IconButton'
// import SearchIcon from '@mui/icons-material/Search'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import { useParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
// import { FiSearch, FiHeart, FiUser, FiPlus } from 'react-icons/fi'
function Shop() {
  const [products, setProducts] = useState([])
  // const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [searchText, setSearchText] = useState("")
  const { category } = useParams()
  const navigate = useNavigate()

  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  )

  const addToCart = (item) => {
    let newCart = [...cart]
    let found = false

    for (let i = 0; i < newCart.length; i++) {
      if (newCart[i]._id === item._id) {
        newCart[i].quantity = newCart[i].quantity + 1
        found = true
      }
    }

    if (found === false) {
      newCart.push({ ...item, quantity: 1 })
    }

    setCart(newCart)
    localStorage.setItem("cart", JSON.stringify(newCart))
  }
  useEffect(() => {
    axios.get("https://shoppingzone-backend-wyy8.onrender.com/showproduct")
      .then((res) => {
        setProducts(res.data)
      })
      .catch((err) => console.log(err))
      // .finally(() => setLoading(false))
  }, [category])



  const filteredProducts = category
    ? products.filter((item) =>
      item.Category?.toLowerCase() === category.toLowerCase()
    )
    : products

  const searchedProducts = filteredProducts.filter((item) =>
    item.Name.toLowerCase().includes(searchText.toLowerCase())
  )

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "auto auto auto" }}>
        <div style={{
          fontFamily: "'Berkshire Swash', cursive",
          fontSize: "40px",
          fontWeight: "bold",
          color: "black",
          margin: "30px",

        }}>
          All Products
        </div>
        <div style={{ paddingTop: "35px" }}>

          <TextField
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            size="small"
            sx={{
              width: "220px",
              '& .MuiOutlinedInput-root': {
                borderRadius: "15px",
                paddingRight: "0px"
              }
            }}
          />

          <button
            onClick={() => setSearchText(search)}
            style={{
              background: "#000000",
              color: "white",
              width: "20%",
              borderRadius: "10px",
              padding: "10px"

            }}
          >
            ⌕
          </button>


        </div>

        <div style={{
          paddingTop: "0px", fontFamily: " cursive",
          fontSize: "27px"
        }}><h3>{products.length} Products</h3></div>
      </div>
      <div style={{ paddingTop: "50px", display: "grid", gridTemplateColumns: "auto auto auto auto", justifyContent: "space-around" }} >
        {searchedProducts.map((item,) => (
          <div >

            <img width={250}
              height={300}
              src={item.ImageURL}
              alt={item.ImageURL}
              onClick={() => navigate(`/product/${item._id}`)} key={item}
              style={{

                borderRadius: "50px",
                objectFit: "cover",
                display: "block",
                cursor: "pointer",
              }}
            /><br />
            <h3 onClick={() => navigate(`/product/${item._id}`)} key={item} > {item.Name}</h3>
            <span onClick={() => navigate(`/product/${item._id}`)} key={item} style={{ fontWeight: "bold", fontSize: "20px" }}>₹{item.DiscountedPrice}</span>
            <span onClick={() => navigate(`/product/${item._id}`)} key={item} style={{ textDecoration: "line-through" }}>
              ₹{item.Price}
            </span><br />
            <Button onClick={() => navigate(`/product/${item._id}`)} key={item} style={{ background: "#000000", marginBottom: "20px" }} variant="contained">🛒Buy Now</Button>

            <Button
              onClick={() => addToCart(item)}
              style={{

                marginLeft: "10px",
                background: "black",
                marginBottom: "20px"
              }}
              variant="contained"
            >
              <ShoppingCartIcon style={{ marginRight: "8px" }} />
              Add to Cart
            </Button>
          </div>
        ))}

        {filteredProducts.length === 0 && (
          <h2>No products found in this category</h2>
        )}
      </div>
    </div>
  )
}

export default Shop
