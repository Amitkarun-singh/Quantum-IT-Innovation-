import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
    const [formData, setFormData] = useState({ username: '', password: '' });
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/login', formData);
            
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));
            
            navigate('/dashboard');
        } catch (err) {
            console.error(err);
            alert('Invalid Credentials');
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-header">
                    <h2>SIGN IN</h2>
                </div>
                <div className="auth-body">
                    <div className="user-icon">👤</div>
                    <form onSubmit={handleSubmit}>
                        <input 
                            type="text" 
                            placeholder="username" 
                            className="auth-input"
                            onChange={(e) => setFormData({...formData, username: e.target.value})}
                        />
                        <input 
                            type="password" 
                            placeholder="password" 
                            className="auth-input"
                            onChange={(e) => setFormData({...formData, password: e.target.value})}
                        />
                        <div className="form-footer">
                           <label><input type="checkbox"/> Remember me</label>
                           <Link to="/register" className="link">Register Now</Link>
                        </div>
                        <button type="submit" className="auth-btn">LOGIN</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;