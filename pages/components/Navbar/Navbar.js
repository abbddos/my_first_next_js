import React from 'react';
import styles from './Navbar.module.css';
import Link from 'next/link';

class Navbar extends React.Component{
    render(){
        return (
            <nav className={styles.navbar}>
                <h2>My App</h2>
                <ul className={styles.navLinks}>
                    <li className = {styles.navItem}><Link  href="/">Home</Link></li>
                    <li className = {styles.navItem}><Link  href="/about">About</Link></li>
                    <li className = {styles.navItem}><Link  href="/contacts">Contact</Link></li>
                    <li className = {styles.navItem}><Link href = "/more">More</Link></li>
                </ul>
            </nav>
        );
    }
}

export default Navbar;