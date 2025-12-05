import React from 'react';

export const BackendURL = () => {
	return (
		<div style={{ padding: '20px', fontFamily: 'sans-serif', backgroundColor: '#f8d7da', color: '#721c24', border: '1px solid #f5c6cb', borderRadius: '4px' }}>
			<h1>Error de Configuración</h1>
			<p>
				La variable de entorno <code>VITE_BACKEND_URL</code> no está configurada.
			</p>
			<p>
				Por favor, crea un archivo <code>.env</code> en la raíz del proyecto y añade la URL de tu backend:
			</p>
			<pre style={{ backgroundColor: '#f1f1f1', padding: '10px', borderRadius: '4px' }}>
				<code>
					VITE_BACKEND_URL=http://localhost:3001
				</code>
			</pre>
			<p>
				Luego, reinicia el servidor de desarrollo.
			</p>
		</div>
	);
};