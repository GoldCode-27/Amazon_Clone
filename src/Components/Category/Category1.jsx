import React from 'react'
import {categoryInfos} from './catagoryFullinfos'

import CategoryCard from './CategoryCard' 
import classes from "./catagory.module.css"  
function Category1() {
  return (
    <section className={classes.category_container}>
{
    categoryInfos.map((infos)=>{
        return <CategoryCard data={infos} key={infos.id}/>;
    })  
}
    </section>
  )
}

export default Category1
