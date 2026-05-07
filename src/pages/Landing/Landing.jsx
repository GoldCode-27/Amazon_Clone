import React from 'react'
import LayOut from '../../Components/LayOut/LayOut';
import Carousel from "../../Components/Carousel/Carouseleffect";
import Category from "../../Components/Category/Category1";
import Product from "../../Components/product/Product";

function Landing() {
  return (
    <LayOut>
      <Carousel />
      <Category />
      <Product />
    </LayOut>
  );
}

export default Landing
