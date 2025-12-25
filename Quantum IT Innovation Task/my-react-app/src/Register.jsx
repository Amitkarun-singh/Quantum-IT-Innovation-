import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
    const [formData, setFormData] = useState({ name: '', dob: '', email: '', password: '' });
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/register', formData);
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));
            navigate('/dashboard');
        } catch (err) {
            console.error(err);
            alert('Error registering');
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-header">
                    <h2>REGISTER</h2>
                </div>
                <div className="auth-body">
                    <form onSubmit={handleSubmit}>
                        <input type="text" placeholder="Name" className="auth-input" onChange={(e) => setFormData({...formData, name: e.target.value})} required/>
                        <input type="date" placeholder="Date of Birth" className="auth-input" onChange={(e) => setFormData({...formData, dob: e.target.value})} required/>
                        <input type="email" placeholder="Email" className="auth-input" onChange={(e) => setFormData({...formData, email: e.target.value})} required/>
                        <input type="password" placeholder="Password" className="auth-input" onChange={(e) => setFormData({...formData, password: e.target.value})} required/>
                        
                        <button type="submit" className="auth-btn">REGISTER</button>
                        <br/>
                        <Link to="/" className="link" style={{display:'block', textAlign:'center', marginTop:'10px'}}>Back to Login</Link>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Register;
