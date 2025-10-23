import React, { useState } from "react";
import { Button } from "@progress/kendo-react-buttons";
import { getInformeActualizacionProductos } from "~/api/informe-actualizacion-productos";

const InformeActualizacionProductos = () => {
    const [isExporting, setIsExporting] = useState(false);

    const handleExportar = async () => {
        setIsExporting(true);
        try {
            // Llamar a la API de informe (la API maneja la descarga automáticamente)
            const response = await getInformeActualizacionProductos();
            
            if (response.success) {
                console.log('Informe descargado exitosamente');
            } else {
                alert(`Error en la descarga: ${response.message}`);
            }
        } catch (error) {
            console.error('Error al descargar informe:', error);
            alert('Error al descargar informe. Por favor, inténtelo nuevamente.');
        } finally {
            setIsExporting(false);
        }
    };

    return (
        <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            minHeight: '100vh',
            backgroundColor: '#f5f5f5'
        }}>
            <div style={{
                backgroundColor: 'white',
                padding: '40px',
                borderRadius: '8px',
                boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                textAlign: 'center',
                minWidth: '300px'
            }}>
                <h1 style={{ 
                    marginBottom: '30px', 
                    color: '#333',
                    fontSize: '24px',
                    fontWeight: 'bold'
                }}>
                    Exportar Productos
                </h1>
                
                <Button 
                    onClick={handleExportar}
                    disabled={isExporting}
                    style={{
                        backgroundColor: '#28a745',
                        borderColor: '#28a745',
                        color: 'white',
                        fontSize: '16px',
                        padding: '12px 30px',
                        borderRadius: '4px'
                    }}
                >
                    {isExporting ? 'Exportando...' : 'Exportar'}
                </Button>
                
                {isExporting && (
                    <p style={{ 
                        marginTop: '20px', 
                        color: '#666',
                        fontSize: '14px'
                    }}>
                        Descargando informe...
                    </p>
                )}
            </div>
        </div>
    );
};

export default InformeActualizacionProductos;