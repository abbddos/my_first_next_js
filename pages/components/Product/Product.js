import React from 'react';
import styles from './Product.module.css';

class Product extends React.Component{
    render(){
        const {name, price, onDelete} = this.props;
        return(
            <div className = {styles.ProductItem}>
                <div className = {styles.ProductInfo}>
                    <h3>{name}</h3>
                    <p>Price: {price}</p>
                    <img src = "/images/misc/kayley.jpg" className = {styles.ProductImage}/>
                </div>
                <button className = {styles.deleteBtn} onClick = {onDelete}>Delete</button>
            </div>

        );
    }
}

export default Product