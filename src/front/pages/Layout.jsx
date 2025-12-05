import React, { useState, useEffect } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';

export const Layout = () => {
    const navigate = useNavigate();
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        const token = sessionStorage.getItem('token');
        setIsLoggedIn(!!token);
    }, []);

    const handleLogout = () => {
        sessionStorage.removeItem('token');
        setIsLoggedIn(false);
        navigate('/login');
    };

    return (
        <div>
            <nav style={{ padding: '10px 20px', backgroundColor: '#333', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <Link to="/" style={{ color: 'white', textDecoration: 'none', marginRight: '15px' }}>Home</Link>
                    {isLoggedIn && <Link to="/private" style={{ color: 'white', textDecoration: 'none', marginRight: '15px' }}>Privado</Link>}
                </div>
                <div>
                    {!isLoggedIn ? (
                        <>
                            <Link to="/login" style={{ color: 'white', textDecoration: 'none', marginRight: '15px' }}>Iniciar Sesión</Link>
                            <Link to="/signup" style={{ color: 'white', textDecoration: 'none' }}>Registrarse</Link>
                        </>
                    ) : (
                        <button onClick={handleLogout} style={{ padding: '5px 10px', cursor: 'pointer' }}>
                            Cerrar Sesión
                        </button>
                    )}
                </div>
            </nav>
            <hr />
            <main style={{ padding: '20px' }}>
                <Outlet />
            </main>
        </div>
    );
};