import React from 'react'
import axios from 'axios'
import { useEffect } from 'react'
import { useState } from 'react'
import Button from '@mui/material/Button';
import { useNavigate } from 'react-router-dom'

function Home() {
    const navigate = useNavigate()
    const categories = [
        { name: "Wallet", image: "https://cdn.cartpe.in/images/category_image_sm/6a2bd28384d08.png" },
        { name: "Shoes", image: "https://cdn.cartpe.in/images/category_image_sm/6a2bb5e1c16b3.png" },
        { name: "Sunglass", image: "https://cdn.cartpe.in/images/category_image_sm/6a2b9b38c03fd.png" },
        { name: "Shorts", image: "https://cdn.cartpe.in/images/category_image_sm/6a2c026c6a5ec.png" },
        { name: "Hoodies", image: "https://cdn.cartpe.in/images/category_image_sm/6a2bce20552eb.png" },
        { name: "Trousers", image: "https://cdn.cartpe.in/images/category_image_sm/6a2bd6648d04c.png" },
        { name: "Shirts", image: "https://cdn.cartpe.in/images/category_image_sm/6a2bc8f274a9d.png" },
        { name: "T-Shirts", image: "https://cdn.cartpe.in/images/category_image_sm/6a2bc796a71ed.png" },
        { name: "Track Pants", image: "https://cdn.cartpe.in/images/category_image_sm/6a2bcdaa8470b.png" },
        { name: "Jackets", image: "https://cdn.cartpe.in/images/category_image_sm/6a2bd05b9bd64.png" },
        { name: "Watches for Men", image: "https://cdn.cartpe.in/images/category_image_sm/6a2bd9f92b575.png" },
        { name: "Cap", image: "https://cdn.cartpe.in/images/category_image_sm/6a2bdaa43f991.png" },
        { name: "Women's Shoes", image: "https://cdn.cartpe.in/images/category_image_sm/6a2bdc34209e5.png" },
        { name: "Loafers/Formals", image: "https://cdn.cartpe.in/images/category_image_sm/6a2bd9f261f01.png" },
        { name: "Belts", image: "https://cdn.cartpe.in/images/category_image_sm/6a2bd5b782368.png" },
        { name: "Ladies Watche", image: "https://cdn.cartpe.in/images/category_image_sm/6ab3673ebd41d.jpg" }
    ]
    const [products, setProducts] = useState([])
    const [viewAll, setViewAll] = useState(false)
    const [viewAll2, setViewAll2] = useState(false)
    const visibleCategories = viewAll ? categories : categories.slice(0, 8)
    const visibleCategories2 = viewAll2 ? products : products.slice(0, 8)



    useEffect(() => {
        axios.get("https://shoppingzone-backend-wyy8.onrender.com/showproduct")
            .then((res) => {
                setProducts(res.data)
            })
            .catch((err) => console.log(err))
    }, [])


    return (
        <div>
            <center style={{
                fontFamily: "'Berkshire Swash', cursive",
                fontSize: "40px",
                fontWeight: "bold",
                color: "black",
                textAlign: "center",
                margin: "30px"
            }}>Trending Category</center>
            <div style={{
                display: "grid",
                gridTemplateColumns: " auto auto auto auto",
                justifyContent: "space-between",
                padding: "0px 40px 0px 40px",

            }}>

                {visibleCategories.map((item1, index) => {
                    return (
                        <div key={item1.id}>
                            <img
                                src={item1.image}
                                alt={item1.image}
                                 onClick={() => navigate(`/shop/${item1.name}`)}
                                style={{
                                    width: "100%",
                                    height: "270px",
                                    borderRadius: "50px",
                                    objectFit: "cover",
                                    display: "block",
                                    cursor: "pointer",
                                    transition: "transform 1s ease"
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.1)"}
                                onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
                            /><br />
                            <center style={{
                                fontFamily: "math", fontSize: "25px", paddingBottom: "50px"
                            }}>{item1.name}</center>
                        </div>
                    )
                })

                }
            </div>
            <center>
                <button
                    onClick={() => setViewAll(!viewAll)}
                    style={{
                        padding: "12px 35px",
                        margin: "30px",
                        borderRadius: "25px",
                        border: "none",
                        backgroundColor: "black",
                        color: "white",
                        fontSize: "16px",
                        cursor: "pointer",
                        paddingLeft:"70px"
                    }}
                >
                    {viewAll ? "Show Less" : "View All Categories"}
                </button>
            </center>
            <div style={{ paddingTop: "50px", display: "grid", gridTemplateColumns: "auto auto auto auto", justifyContent: "space-around" }} >
                {visibleCategories2.map((item,) => (
                    <div onClick={() => navigate(`/product/${item._id}`)} key={item}>
                        <img width={250}
                            height={300}
                            src={item.ImageURL}
                            alt={item.ImageURL}
                            onClick={() => navigate(`/product/${item._id}`)}
                            style={{

                                borderRadius: "50px",
                                objectFit: "cover",
                                display: "block",
                                cursor: "pointer",
                            }}
                        /><br />
                        <h3>{item.Name}</h3>
                        <span style={{ fontWeight: "bold", fontSize: "20px" }}>₹{item.DiscountedPrice}</span>
                        <span style={{ textDecoration: "line-through" }}>
                            ₹{item.Price}
                        </span><br />
                        <Button style={{ background: "#000000", marginBottom: "20px" }} variant="contained">🛒Buy Now</Button>
                    </div>
                ))}     
            </div>
            <center>
                    <button
                        onClick={() => setViewAll2(!viewAll2)}
                        style={{
                            padding: "12px 35px",
                            margin: "30px",
                            borderRadius: "25px",
                            border: "none",
                            backgroundColor: "black",
                            color: "white",
                            fontSize: "16px",
                            cursor: "pointer",
                        }}
                    >
                        {viewAll2 ? "Show Less" : "View All product"}
                    </button>
                </center>
        </div>



    )
}
export default Home
