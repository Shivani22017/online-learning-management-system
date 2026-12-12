
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

import Navbar from './navbar';
import Home from './home';
import Course from './course';
import Login from './login';
import Footer from './footer';
import Payment from './payment';
import Dashboard from './dashboard';

import './App.css';

function AppContent() {

    const location = useLocation();
    const isDashboard = location.pathname === '/dashboard';

    return (
        <>
            {!isDashboard && <Navbar />}

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/courses" element={<Course />} />
                <Route path="/login" element={<Login />} />
                <Route path="/payment" element={<Payment />} />
                <Route path="/dashboard" element={<Dashboard />} />
            </Routes>

            {!isDashboard && <Footer />}
        </>
    );
}

function App() {
    return (
        <BrowserRouter>
            <AppContent />
        </BrowserRouter>
    );
}

export default App;
