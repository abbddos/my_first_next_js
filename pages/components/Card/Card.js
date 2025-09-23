import React from 'react';
import styles from './Card.module.css'

class Card extends React.Component{

    render(){
        const {title, image} = this.props;
        return(
            <div className={styles.card}>
                <img src={image} alt={title} className={styles.cardImage} />
                <h3>{title}</h3>
                <p>This is a sample card content.</p>
            </div>
        );
    }
}

export default Card;