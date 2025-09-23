import React from 'react';
import Navbar from './components/Navbar/Navbar';
import ImageSlider from './components/ImageSlider/ImageSlider';
import CardGrid from './components/CardGrid/CardGrid';

class HomePage extends React.Component {

  constructor(props){
    super(props);
    this.state = {message: "Hello MotherFucker!"};
  }

  render() {
    return (
      <div>
        <Navbar />
        <h1>Lexi</h1>
        <ImageSlider />
        <h1>Our Top Model</h1>
        <h3>Remi Lacroix</h3>
        <CardGrid />
      </div>
    );
  }
}

export default HomePage;