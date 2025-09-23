import React from 'react';
import Card from '../Card/Card';
import styles from './CardGrid.module.css'

class CardGrid extends React.Component{
    constructor(props){
        super(props);
        this.state = {
            cardsdata: [
                {id: 1, title: "Card 1", image: "images/remi/remi01.jpg"},
                {id: 2, title: "Card 2", image: "images/remi/remi02.jpg"},
                {id: 3, title: "Card 3", image: "images/remi/remi03.jpg"},
                {id: 4, title: "Card 4", image: "images/remi/remi04.jpg"},
                {id: 5, title: "Card 5", image: "images/remi/remi05.jpg"},
                {id: 6, title: "Card 6", image: "images/remi/remi06.jpg"},
            ]
        };
    }

    render(){
        return (
            <div className = {styles.cardGrid}>
                {this.state.cardsdata.map(card =>(
                    <Card key={card.id} title={card.title} image = {card.image} />
                ))}
            </div>
        );
    }
}

export default CardGrid;