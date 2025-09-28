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
                {id: 3, title: "Card 3", image: "images/remi/kayley01.jpg"},
                {id: 4, title: "Card 4", image: "images/remi/remi03.jpg"},
                {id: 5, title: "Card 5", image: "images/remi/kayley02.jpg"},
                {id: 6, title: "Card 6", image: "images/remi/remi04.jpg"},
                {id: 7, title: "Card 7", image: "images/remi/remi05.jpg"},
                {id: 8, title: "Card 8", image: "images/remi/kayley03.jpg"},
                {id: 9, title: "Card 9", image: "images/remi/remi06.jpg"},
                {id: 10, title: "Card 10", image: "images/remi/kayley04.jpg"},
            ],
            selectedCard: null
        };
    }

    openModal = (card) =>{
        this.setState({selectedCard: card});
    }

    closeModal = () =>{
        this.setState({selectedCard: null});
    }

    render(){
        return (
            <div className = {styles.cardGrid}>
                {this.state.cardsdata.map(card =>(
                    <Card key={card.id} title={card.title} image = {card.image} onCardClick={() => this.openModal(card)}/>
                ))}

                {this.state.selectedCard && (
                    <div className={styles.modal} onClick={this.closeModal}>
                        <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
                            <button className={styles.closeButton} onClick={this.closeModal}>×</button>
                            <img src={this.state.selectedCard.image} alt={this.state.selectedCard.title} className = {styles.modalImage}/>
                            <h2>{this.state.selectedCard.title}</h2>
                        </div>
                    </div>
                )}
            </div>
        );
    }
}

export default CardGrid;