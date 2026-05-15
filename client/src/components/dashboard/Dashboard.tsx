import React from 'react';
import './dashboard.css';

const Dashboard: React.FC = () => {
    return (
        <div className="dashboard-wrapper">
            <nav className="sidebar">
                <div className="logo">Admin Panel</div>
                <ul>
                    <li className="active">Overview</li>
                    <li>Products</li>
                    <li>Orders</li>
                    <li>Customers</li>
                    <li className="logout">Logout</li>
                </ul>
            </nav>
            <main className="content">
                <header className="top-nav">
                    <h1>Welcome Back, Yasir!</h1>
                    <div className="profile-img">Y</div>
                </header>
                <div className="stats-container">
                    <div className="card"><h3>Total Sales</h3><p>₹45,000</p></div>
                    <div className="card"><h3>Orders</h3><p>120</p></div>
                    <div className="card"><h3>New Users</h3><p>15</p></div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;