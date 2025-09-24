import React from 'react';
import styles from './ContactsForm.module.css';

class ContactsForm extends React.Component{
    constructor(props){
        super(props);
        this.state = {
            name: '',
            email: '',
            message: '',
            errors: {}
        }
    }

    validateForm() {
        const errors = {};
  
       if (!this.state.name.trim()) errors.name = "Name is required";
  
        if (!this.state.email.trim()) {
            errors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(this.state.email)) {
            errors.email = "Email is invalid";
        }
  
        if (!this.state.message.trim()) errors.message = "Message is required";

        return errors;
    }

    handleSubmit = (event) =>{
        event.preventDefault();
        const errors = this.validateForm();

        if(Object.keys(errors).length === 0){
            console.log("Form data: ", this.state);
        }

        else{
            this.setState({errors});
        }
        
    }

    handleChange = (event) =>{
        this.setState({
            [event.target.name]: event.target.value,
            errors: { ...this.state.errors, [event.target.name]: '' }
        });
    }

    render (){
        return (
            <div className = {styles.BackgroundDiv}>
                <form className={styles.form} onSubmit={this.handleSubmit} noValidate>
                    <h2>Contact Us</h2>
                    <div className={styles.formGroup}>
                        <label>Name: <span className={styles.required}>*</span></label>
                        <input
                        type="text"
                        name="name"
                        value={this.state.name}
                        onChange={this.handleChange}
                        required
                        />
                        {
                            this.state.errors.name && 
                            <span className = {styles.error}>{this.state.errors.name}</span>
                        }
                    </div>

                    <div className={styles.formGroup}>
                        <label>Email: <span className={styles.required}>*</span></label>
                        <input
                        type="email"
                        name="email"
                        value={this.state.email}
                        onChange={this.handleChange}
                        required
                        />
                        {
                            this.state.errors.email && 
                            <span className = {styles.error}>{this.state.errors.email}</span>
                        }
                    </div>

                    <div className={styles.formGroup}>
                        <label>Message: <span className={styles.required}>*</span></label>
                        <textarea
                        name="message"
                        value={this.state.message}
                        onChange={this.handleChange}
                        rows="4"
                        required
                        />
                        {
                            this.state.errors.message && 
                            <span className = {styles.error}>{this.state.errors.message}</span>
                        }
                    </div>

                    <button type="submit" className={styles.submitBtn}>Send Message<span className={styles.heart}> ❤️ </span></button>
                </form>
            </div>
        );
    }
}

export default ContactsForm;