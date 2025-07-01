import React, { useState, useEffect } from 'react'

const Tables = () => {

    const [stats, setStats] = useState([{
        title: "Activos",
        total: 0,
    }, {
        title: "Contactos",
        total: 0,
    }, {
        title: "Documentos",
        total: 0,
    }, {
        title: "Transacciones",
        total: 0,
    }, {
        title: "newtable",
        total: 0,
    }]);

    useEffect(() => {
        const fetchStats = async () => {
            const response = await fetch(`${apiUrl}/stats`);
        }
    }, []);
    return (
        <div>
            {stats.map((stat, index) => (
                <div>
                    <div>
                        icon use
                    </div>
                    <p>
                        Activos
                    </p>

                    <div>
                        icon search
                        Search

                        Ordenar por 
                        Nombre A-Z

                        icon array

                        icon plus
                        Nuevo Activo

                        icon setting
                    </div>
                    <div key={index}>
                        <h3>{stat.title}</h3>
                        <p>{stat.total}</p>
                    </div>

                    tablaaaa


                    
                </div>
            ))}
        </div>
    )
}

export default Tables