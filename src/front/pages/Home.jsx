import React from 'react';
import { Link } from 'react-router-dom';

export const Home = () => {
	return (
		<div style={{ maxWidth: "600px", margin: "auto", padding: "20px", textAlign: "center" }}>
			<h1>Bienvenido a la Aplicación</h1>
			<p>Esta es la página pública de bienvenida.</p>
			<p>Para continuar, por favor, inicia sesión o crea una nueva cuenta.</p>
			<div style={{ marginTop: "20px" }}>
				<Link to="/login" style={{ margin: "0 10px", textDecoration: "none", color: "#007BFF" }}>
					Iniciar Sesión
				</Link>
				<Link to="/signup" style={{ margin: "0 10px", textDecoration: "none", color: "#28a745" }}>
					Registrarse
				</Link>
			</div>
		</div>
	);
};