import React from 'react';
import Navbar from './components/Navbar/Navbar';
import Product from './components/Product/Product';
import styles from './More.module.css';

class More extends React.Component{
    constructor(props){
        super(props);
        this.state = {
            items: []
        }
    }

    addItem = () =>{
        const newItem = {
            id: Date.now(),
            name: "Keyley Gunner",
            price: "she's worthless"
        };

        this.setState(prevState =>({
            items:[...prevState.items, newItem]
        }));
    }

    deleteItem = (id) =>{
        this.setState(prevState =>({
            items: prevState.items.filter(item => item.id !== id)
        }));
    }

    render(){
        return (
            <div>
            <Navbar />
            <div className = {styles.container}>
                <h1 className = {styles.header}>More Page</h1>
                <button onClick={this.addItem} className = {styles.addButton}>Add Product</button>
                {this.state.items && this.state.items.map(item => (
                    <Product
                        key={item.id}
                        name={item.name}
                        price={item.price}
                        onDelete={() => this.deleteItem(item.id)}
                    />
                ))}
            </div>
            </div>
            
        );
    }
}

export default More