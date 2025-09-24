import React from 'react';
import Navbar from './components/Navbar/Navbar';
import styles from './about.module.css';

class About extends React.Component{
render(){
    return (
        <div>
            <Navbar />
            <h1>About Page</h1>
            <div className={styles.BackgroundDev}>
                <img className = {styles.AboutImage} src = "/images/misc/athena03.jpg" />
                <p className = {styles.Paragraph}>
                    We believe in the power of a strong image and the passion of true talent.We are a full-service modeling agency dedicated to discovering, nurturing, and representing the most dynamic faces and personalities in the industry. Our approach goes beyond bookings; we focus on long-term career development, crafting unique pathways for each model to ensure success in high fashion, editorial work, commercial advertising, and digital media. We pride ourselves on fostering a supportive and professional environment, built on transparency, integrity, and a genuine commitment to matching our exceptional talent with the world's most innovative brands and designers. Partner with us, and experience the dedication that defines the future of modeling.
                </p>
            </div>
        </div>
    );
}
}

export default About;