import {useState} from "react";

function ModoEscuro() {
    const [modoEscuro, setModoEscuro] = useState(false);

    return (
        <div
         style={{ 
            background: modoEscuro ? '#333' : '#fff', color: modoEscuro ? '#fff' : '#000', 
            height: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center', 
            flexDirection: 'column',
            }}
        >
            <h2>{modoEscuro ? '🌙 Modo Escuro' : '☀️ Modo Claro'}</h2>
            <button onClick={() => setModoEscuro(!modoEscuro)}>
                {modoEscuro ? '🌙 Modo Escuro' : '☀️ Modo Claro'}
            </button>
        </div>
    );
}

export default ModoEscuro;