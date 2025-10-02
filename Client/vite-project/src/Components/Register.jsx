// import React from 'react'
import {useRef } from 'react';
import { useNavigate } from 'react-router-dom';

import axios from '../axiosConfig'

function Register() {
    const navigate = useNavigate();
    const usernameDom = useRef();
    const firstnameDom = useRef();
    const lastnameDom = useRef();
    const emailDom = useRef();
    const passwordDom = useRef();



    async function handleSubmit(e){
        e.preventDefault();

        const usernamevalue = usernameDom.current.value;
        const firstvalue = firstnameDom.current.value;
        const lastvalue = lastnameDom.current.value;
        const emailvalue = emailDom.current.value;
        const passwordvalue = passwordDom.current.value;

        if(
            !usernamevalue ||
            !firstvalue ||
            !lastvalue ||
            !emailvalue ||
            !passwordvalue
        ){
        alert('please provide all required information');
        return;
    }
        try {
        await axios.post('/users/register',{
            username: usernamevalue,
            firstname: firstvalue,
            lastname: lastvalue,
            email: emailvalue,
            password: passwordvalue,

        });
        alert('Registration successful. Please log in');
        navigate('/login');

        } catch (error) {
            console.log(error.response);
            alert(`something went wrong`)
            
            
        }
    }
        
        // console.log(usernameDom.current.value);
        // console.log(firstnameDom.current.value);
        // console.log(lastnameDom.current.value);
        // console.log(emailDom.current.value);
        // console.log(passwordDom.current.value);
        
    
    return (
    <section>
    <form onSubmit={handleSubmit} >
        <div>
            <span>username:---</span>
            <input 
            ref={usernameDom}
            type="text" 
            placeholder='username' />
        </div>
        <br />
        <div>
            <span>first name:---</span>
            <input
            ref ={firstnameDom}
            type="text"
            placeholder='first name' />
        </div>
        <br />
        <div>
            <span>last name:---</span>
            <input 
            ref={lastnameDom}
            type="text"
            placeholder='last name' />
        </div>
        <br />
        <div>
            <span>email:---</span>
            <input 
            ref={emailDom}
            type="email"
            placeholder='email' />
        </div>
        <br />
        <div>
            <span>password:---</span>
            <input
            ref={passwordDom} 
            type="password"
            placeholder='password' />
        </div>
        
            <button type='submit'>Register</button>
        
    </form>
    </section>
    );

}

export default Register