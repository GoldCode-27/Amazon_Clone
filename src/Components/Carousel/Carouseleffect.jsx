import React from 'react'
import "react-responsive-carousel/lib/styles/carousel.min.css";
import {Carousel} from 'react-responsive-carousel'
import {img} from './img/data'
import classes from "./Carousel.module.css"
function Carouseleffect() {
  return (
    <div>
      <Carousel
        autoPlay={true}
        showThumbs={false}
        infiniteLoop={true}
        showIndicators={false}
      >
        {img.map((imageItemLink)=>{
return <img src={imageItemLink}/>
        })}
      </Carousel>
      <div className={classes.hero_img}></div>
    </div>
  );
}

export default Carouseleffect;
