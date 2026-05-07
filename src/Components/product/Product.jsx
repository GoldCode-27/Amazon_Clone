import React, { useEffect, useState } from "react";
import Classes from './product.module.css'
import axios from "axios";
import ProductCard from "./ProductCard";
function Product() {
const [Products, setProducts] = useState()

    useEffect(() => {
        axios.get('https://fakestoreapi.com/products')
        .then((res )=> {
            setProducts(res.data)             
        })
        .catch((err) =>{ console.log(err)

        })
       
    }, [])

  return (
    <section className={Classes.Product_container}>
        {
 Products?.map((singleproduct) => {
    return <ProductCard renderAdd={true} product={singleproduct} key={singleproduct.id}/>

        })
}
    </section>
  )
}

export default Product
