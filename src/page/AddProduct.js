import React from 'react'
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './AddProduct.css'
import { useState } from 'react';
import axios from 'axios'
function AddProduct() {
    const [product, setProduct] = useState({
        Name: sessionStorage.getItem("name") || "",
        Category: sessionStorage.getItem("Category") || "",
        Price: sessionStorage.getItem("Price") || "",
        DiscountedPrice: sessionStorage.getItem("Discounted Price") || "",
        Offerpercentage: sessionStorage.getItem("Offer percentage") || "",
        Ratings: sessionStorage.getItem(" Ratings") || "",
        UserRatings: sessionStorage.getItem("User Ratings") || "",
        ImageURL: sessionStorage.getItem("ImageURL") || "",
        Description: sessionStorage.getItem("  Description") || "",
        Stock: sessionStorage.getItem("Stock") || ""

    });
    const handleproduct = (e) => {
        setProduct({ ...product, [e.target.name]: e.target.value })
        sessionStorage.setItem(e.target.name, e.target.value)
    }
    console.log(product);
    const handlesubmit=()=>{
        axios.post('https://shoppingzone-backend-wyy8.onrender.com/add',product)
         .then((res)=>{
        console.log(res.data)
        alert("Product Added Successfully")
    })
        
    }
    return (
        <div>
            <div className='addproduct'>
                <TextField id="standard-basic" onChange={handleproduct} name='Name' value={product.Name} label="Name" variant="standard" />
                <TextField id="standard-basic" onChange={handleproduct} name='Category' value={product.Category} label="Category" variant="standard" />
                <TextField id="standard-basic" onChange={handleproduct} name='Price' value={product.Price} label="Price" variant="standard" />
                <TextField id="standard-basic" onChange={handleproduct} name='DiscountedPrice' value={product.DiscountedPrice} label="Discounted Price" variant="standard" />
                <TextField id="standard-basic" onChange={handleproduct} name='Offerpercentage' value={product.Offerpercentage} label="Offer percentage" variant="standard" />
                <TextField id="standard-basic" onChange={handleproduct} name='Ratings' value={product.Ratings} label="Ratings" variant="standard" />
                <TextField id="standard-basic" onChange={handleproduct} name='UserRatings' value={product.UserRatings} label="user Ratings" variant="standard" />
                <TextField id="standard-basic" onChange={handleproduct} name='ImageURL' value={product.ImageURL} label="image URL" variant="standard" />
                <TextField id="standard-basic" onChange={handleproduct} name='Description' value={product.Description} label="Description" variant="standard" />
                <TextField id="standard-basic" onChange={handleproduct} name='Stock' value={product.Stock} label="stock" variant="standard" />
            </div>
            <center>
                <Button onClick={handlesubmit} variant="contained" color="success">
                    ADD PRODUCT
                </Button>
            </center>
        </div>
    )
}

export default AddProduct
