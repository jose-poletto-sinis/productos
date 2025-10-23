import React, { useState, useRef } from "react";
import { Button } from "@progress/kendo-react-buttons";
import { importarAtributosPorProducto } from "~/api/importar-productos";

const DefinirImportarProd = () => {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [isImporting, setIsImporting] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileSelect = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setSelectedFile(file);
        }
    };

    const handleImportar = async () => {
        if (!selectedFile) {
            alert('Por favor, selecciona un archivo antes de importar.');
            return;
        }

        setIsImporting(true);
        try {
            const response = await importarAtributosPorProducto(selectedFile);
            
            if (response.success) {
                alert('Importación exitosa!');
                setSelectedFile(null);
                if (fileInputRef.current) {
                    fileInputRef.current.value = '';
                }
            } else {
                alert(`Error en la importación: ${response.message}`);
            }
        } catch (error) {
            console.error('Error al importar productos:', error);
            alert('Error al importar productos. Por favor, inténtelo nuevamente.');
        } finally {
            setIsImporting(false);
        }
    };

    return (
        <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            minHeight: '100vh',
            backgroundColor: 'white',
            position: 'relative'
        }}>

            {/* Card principal */}
            <div style={{
                backgroundColor: 'white',
                padding: '40px',
                borderRadius: '8px',
                boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                textAlign: 'center',
                minWidth: '400px'
            }}>
                <h1 style={{ 
                    marginBottom: '30px', 
                    color: '#333',
                    fontSize: '24px',
                    fontWeight: 'bold'
                }}>
                    Importar Productos
                </h1>
                
                {/* Sección de selección de archivo */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '20px',
                    marginBottom: '30px'
                }}>
                    <Button 
                        onClick={handleFileSelect}
                        style={{
                            backgroundColor: '#f8f9fa',
                            border: '1px solid #dee2e6',
                            color: 'black',
                            fontSize: '14px',
                            padding: '8px 16px',
                            borderRadius: '4px'
                        }}
                    >
                        Seleccionar archivo
                    </Button>
                    
                    <span style={{
                        color: 'black',
                        fontSize: '14px'
                    }}>
                        {selectedFile ? selectedFile.name : 'Ningún archivo seleccionado'}
                    </span>
                </div>

                {/* Input de archivo oculto */}
                <input
                    ref={fileInputRef}
                    type="file"
                    onChange={handleFileChange}
                    style={{ display: 'none' }}
                    accept=".csv,.xlsx,.xls"
                />
                
                {/* Botón de importar */}
                <Button 
                    onClick={handleImportar}
                    disabled={isImporting || !selectedFile}
                    style={{
                        backgroundColor: '#28a745',
                        borderColor: '#28a745',
                        color: 'white',
                        fontSize: '16px',
                        padding: '12px 30px',
                        borderRadius: '4px',
                        opacity: (!selectedFile || isImporting) ? 0.6 : 1
                    }}
                >
                    {isImporting ? 'Importando...' : 'Importar'}
                </Button>
                
                {isImporting && (
                    <p style={{ 
                        marginTop: '20px', 
                        color: '#666',
                        fontSize: '14px'
                    }}>
                        Procesando archivo...
                    </p>
                )}
            </div>
        </div>
    );
};

export default DefinirImportarProd;