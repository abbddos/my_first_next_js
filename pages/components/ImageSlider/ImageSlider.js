import React from 'react';
import styles from './ImageSlider.module.css';

class ImageSlider extends React.Component {
    constructor(props){
        super(props);
        this.state = {
            currentIndex: 0,
            images : [
                "/images/lexi/slide01.jpg",
                "/images/lexi/slide02.jpg",
                "/images/lexi/slide03.jpg",
                "/images/lexi/slide04.jpg",
                "/images/lexi/slide05.jpg",
                "/images/lexi/slide06.jpg",
                "/images/lexi/slide07.jpg",
                "/images/lexi/slide08.jpg",
                "/images/lexi/slide09.jpg"
            ],
        };
    }

    nextSlide =  () =>{
        this.setState(prevState => ({
            currentIndex: (prevState.currentIndex +1) % this.state.images.length
        }));
    }

    prevSlide = () =>{
        this.setState(prevState => ({
            currentIndex: prevState.currentIndex === 0 ? this.state.images.length -1 : prevState.currentIndex -1
        }));
    }

    render(){
        const {currentIndex, images} = this.state;
        if(!images || images.length === 0) return <div>loading...</div>;

        return (
           <div className={styles.sliderContainer}>
                <button className={styles.navButton} onClick={this.prevSlide}>‹</button>
                <div className={styles.sliderImageContainer}>
                    <img 
                        key={currentIndex}
                        className={styles.sliderImage}
                        style={{ transition: 'opacity 3s ease-in-out' }}
                        src={images[currentIndex]} 
                        alt={`Slide ${currentIndex + 1}`} 
                    />
                </div>
                <button className={styles.navButton} onClick={this.nextSlide}>›</button>
            </div>
        );
    }

}

export default ImageSlider;
