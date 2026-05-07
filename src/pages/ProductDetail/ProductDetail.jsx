import React, { useEffect, useState } from "react";
// import classes from "./ProductDetail.module.module.css";
import LayOut from "../../Components/LayOut/LayOut";
import { useParams } from "react-router-dom";
import axios from "axios";
import { productUrl } from "../../utils/endPoints";
import ProductCard from "../../Components/product/ProductCard";
import Loader from "../../Components/Loader/Loader";

function ProductDetail() {
  const [IsLoading, setIsLoading] = useState(false);
  const [product, setProduct] = useState({});
  const { productId } = useParams();

  useEffect(() => {
    setIsLoading(true); 
    axios
      .get(`${productUrl}/products/${productId}`)
      .then((res) => {
        setProduct(res.data);
        setIsLoading(false); 
      })
      .catch((err) => {
        console.log(err);
        setIsLoading(false); 
      });

  }, [productId]);

  return (
    <LayOut>
      {IsLoading ? (
        <Loader />
      ) : (
        product?.id && (
          <ProductCard
            product={product}
            flex={true}
            renderDesc={true}
            renderAdd={true}
          />
        )
      )}
    </LayOut>
  );
}

export default ProductDetail;
