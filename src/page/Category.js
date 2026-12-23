import React from 'react'
import { useNavigate } from 'react-router-dom'

function Category() {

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
    return (
        <>
            <center style={{
                fontFamily: "'Berkshire Swash', cursive",
                fontSize: "40px",
                fontWeight: "bold",
                color: "black",
                margin: "30px"
            }}>
                Shop by Category
            </center>

            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(4,1fr)",
                justifyContent: "space-between",
                padding: "0px 40px",
                gap: "20px"
            }}>

                {categories.map((item) =>{
                    return (
                        <div onClick={() => navigate(`/shop/${item.name}`)} key={item.name}>

                            <img
                                src={item.image}
                                alt={item.name}
                                
                                style={{
                                    width: "90%",
                                    height: "270px",
                                    borderRadius: "50px",
                                    objectFit: "cover",
                                    display: "block",
                                    cursor: "pointer",
                                    transition: "transform 1s ease"
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.1)"}
                                onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
                            />

                            <center style={{
                                fontFamily: "math",
                                fontSize: "25px",
                                paddingBottom: "30px"
                            }}>
                                {item.name}
                            </center>

                        </div>
                    )
                })}

            </div>
    </>
    )
}

export default Category
