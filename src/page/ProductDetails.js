import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
function ProductDetails() {
    const navigate = useNavigate()
    const { id } = useParams()
    const [product, setProduct] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        axios.get("https://shoppingzone-backend-wyy8.onrender.com/showproduct")
            .then((res) => {
                const selected = res.data.find(
                    (item) => item._id === id
                )
                setProduct(selected)
            })
            .catch((err) => console.log(err))
            .finally(() => setLoading(false))
    }, [id])

    if (loading) {
        return (
            <div style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "100vh",
                fontSize: "25px",
                fontWeight: "bold"
            }}>
                Loading...
            </div>
        )
    }

    if (!product) {
        return <h2>Product not found</h2>
    }

    return (
        <div style={{ display: "flex", padding: "50px", gap: "100px" }}>

            <img
                src={product.ImageURL}
                alt={product.Name}
                width="350px"
                height="400px"
                style={{ objectFit: "cover", borderRadius: "20px" }}
            />

            <div>
                <h1>{product.Name}</h1>

                <h2>₹{product.DiscountedPrice}</h2>

                <h3 style={{ textDecoration: "line-through" }}>
                    ₹{product.Price}
                </h3>

                <p>{product.Description}</p>

                <p>Ratings: ⭐ {product.Ratings}</p>

                <p>Stock: {product.Stock}</p>

                <button onClick={() => navigate("/ordersuccess")}  style={{
                    background: "black",
                    color: "white",
                    padding: "15px 40px",
                    border: "none",
                    borderRadius: "10px",
                    cursor: "pointer"
                }}>
                    Order Now
                </button>

            </div>

        </div>
    )
}

export default ProductDetails