import React, { useState } from 'react'
import Button from '@mui/material/Button'
import { useNavigate } from 'react-router-dom'
function ShoppingCart() {
    const navigate = useNavigate()
    const [cart, setCart] = useState(
        JSON.parse(localStorage.getItem("cart")) || []
    )

    const removeCart = (id) => {
        let newCart = []

        for (let i = 0; i < cart.length; i++) {
            if (cart[i]._id !== id) {
                newCart.push(cart[i])
            }
        }

        setCart(newCart)
        localStorage.setItem("cart", JSON.stringify(newCart))
    }

    let totalPrice = 0

    for (let i = 0; i < cart.length; i++) {

        totalPrice = totalPrice + Number(cart[i].DiscountedPrice) * cart[i].quantity

    }

    return (

        <div style={{ padding: "30px" }}>

            <center>

                <h1>Shopping Cart</h1>

                <h3>{cart.length} Products</h3>

            </center>

            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(4,1fr)",
                gap: "20px"
            }}>

                {cart.map((item) => (

                    <div
                        key={item._id}
                        style={{
                            border: "1px solid lightgray",
                            padding: "15px",
                            borderRadius: "10px",
                            textAlign: "center"
                        }}
                    >

                        <img
                            src={item.ImageURL}
                            alt={item.Name}
                            width="200"
                            height="200"
                            style={{
                                objectFit: "cover",
                                borderRadius: "10px"
                            }}
                        />

                        <h3>{item.Name}</h3>

                        <h3>₹{item.DiscountedPrice}</h3>

                        <p>Quantity: {item.quantity}</p>
                        <Button
                            style={{ background: "#000000", marginBottom: "0px" }}
                            variant="contained"
                            onClick={() => navigate(`/product/${item._id}`)} key={item}
                        >
                            🛒Buy Now
                        </Button>
                        <Button
                            variant="contained"
                            color="error"
                            onClick={() => removeCart(item._id)}
                        >
                            Remove
                        </Button>

                    </div>

                ))}

            </div>

            {cart.length === 0 && (

                <center>
                    <h2>Your Cart is Empty</h2>
                </center>

            )}

            <center>
                <h2>Total Price: ₹{totalPrice}</h2>
            </center>

        </div>

    )

}

export default ShoppingCart
