import React from 'react';
import styles from './Navbar.module.css'

class Navbar extends React.Component{
    render(){
        return (
            <nav className={styles.navbar}>
                <h2>My App</h2>
                <ul className={styles.navLinks}>
                    <li className = {styles.navItem}><a  href="#">Home</a></li>
                    <li className = {styles.navItem}><a  href="#">About</a></li>
                    <li className = {styles.navItem}><a  href="#">Contact</a></li>
                </ul>
            </nav>
        );
    }
}

export default Navbar;