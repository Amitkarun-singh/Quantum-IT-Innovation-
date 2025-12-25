import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCog, FaTimesCircle } from 'react-icons/fa';

const Dashboard = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
    };

    const users = [
        { id: 1, name: 'Michael Holz', date: '04/10/2013', role: 'Admin', status: 'Active', img: 'https://i.pravatar.cc/150?img=12' },
        { id: 2, name: 'Paula Wilson', date: '05/08/2014', role: 'Publisher', status: 'Active', img: 'https://i.pravatar.cc/150?img=5' },
        { id: 3, name: 'Antonio Moreno', date: '11/05/2015', role: 'Publisher', status: 'Suspended', img: 'https://i.pravatar.cc/150?img=11' },
        { id: 4, name: 'Mary Saveley', date: '06/09/2016', role: 'Reviewer', status: 'Active', img: 'https://i.pravatar.cc/150?img=9' },
        { id: 5, name: 'Martin Sommer', date: '12/08/2017', role: 'Moderator', status: 'Inactive', img: 'https://i.pravatar.cc/150?img=8' },
    ];

    return (
        <div className="dashboard-container">
            <div className="dash-header">
                <h2>Welcome, {user?.name || "User"}</h2>
                <button onClick={handleLogout} className="logout-btn">Logout</button>
            </div>
            
            <table className="custom-table">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Name</th>
                        <th>Date Created</th>
                        <th>Role</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((u) => (
                        <tr key={u.id}>
                            <td>{u.id}</td>
                            <td>
                                <div className="user-cell">
                                    <img src={u.img} alt="avatar" className="avatar"/>
                                    <span>{u.name}</span>
                                </div>
                            </td>
                            <td>{u.date}</td>
                            <td>{u.role}</td>
                            <td>
                                <div className="status-cell">
                                    <span className={`status-dot ${u.status.toLowerCase()}`}>•</span>
                                    <span>{u.status}</span>
                                </div>
                            </td>
                            <td>
                                <div className="actions">
                                    <FaCog className="icon settings" title="Settings"/>
                                    <FaTimesCircle className="icon delete" title="Delete"/>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Dashboard;