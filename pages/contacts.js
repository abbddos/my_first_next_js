import React from 'react';
import Navbar from './components/Navbar/Navbar';
import ContactsForm from './components/ContactsForm/ContactsForm';


class Contacts extends React.Component{
    render(){
        return (
            <div>
                <Navbar />
                <ContactsForm />
            </div>
        );
    }
}

export default Contacts;