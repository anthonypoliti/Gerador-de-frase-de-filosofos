import React, {useState} from "react";

export default function StatusIndicator() {
    const [status, setStatus] = useState ('Disponível');

    const statusColors = {
        'Disponível': 'green',
        'Ocupado': 'red',
        'Ausente': 'yellow'
    };

    const handeleButtonCliclk = () => {
        const nextStatus = status === 'Disponível' ? 'Ocupado' : status === 'ocupado' ? 'Ausente' :
        'Disponível';
        setStatus(nextStatus);
    };

    return(
        <div>
            <div 
                style={{
                    width: '200px',
                    height: '200px',
                    background: statusColors[status],
                    margin: '20px auto',
                    border: '1px solid #000',
                }}
            ></div>
            <p>Status atual: {status}</p>
            <button onClick={handeleButtonCliclk}>Mudar Status</button>-
        </div>
    );
};
