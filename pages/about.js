import React from 'react';
import Navbar from './components/Navbar/Navbar';

class About extends React.Component{
render(){
    return (
        <div>
            <Navbar />
            <h1>About Page</h1>
            <p>This is our about page content.</p>
        </div>
    );
}
}

export default About;