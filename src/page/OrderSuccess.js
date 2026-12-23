
import React from 'react'
import Button from '@mui/material/Button'
import { useNavigate } from 'react-router-dom'

function OrderSuccess() {

    const navigate = useNavigate()

    return (
        <center>
            <div style={{
                width: "75px",
                height: "75px",
                background: "#28a745",
                color: "white",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "45px",
                margin: "auto"
            }}>✓</div>
            <h1>🎉 Order Successful!</h1>
            <h2>Thank You For Your Order</h2>
            <p>Your order has been placed successfully.</p>

            <Button
                variant="contained"
                onClick={() => navigate("/shop")}
            >
                Continue Shopping
            </Button>
        </center>
    )
}

export default OrderSuccess
