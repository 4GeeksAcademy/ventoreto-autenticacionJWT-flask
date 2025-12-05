import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const Private = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const token = sessionStorage.getItem('token');

        if (!token) {
            navigate('/login');
        }
    }, [navigate]);

    const handleLogout = () => {
        sessionStorage.removeItem('token');
        navigate('/login');
    };

    return (
        <div style={{ maxWidth: "600px", margin: "auto", padding: "20px", textAlign: "center" }}>
            <h1>¡Bienvenido a la Página Privada!</h1>
            <p>
                Si estás viendo este contenido, es porque has iniciado sesión correctamente.
                Este mensaje y la información de esta página solo están disponibles para usuarios autenticados.
            </p>
            <p>
                El token de autenticación se está guardando en el <code>sessionStorage</code> de tu navegador.
            </p>
            <button
                onClick={handleLogout}
                style={{ padding: "10px 20px", backgroundColor: "#dc3545", color: "white", border: "none", cursor: "pointer", borderRadius: "5px" }}
            >
                Cerrar Sesión
            </button>
        </div>
    );
};