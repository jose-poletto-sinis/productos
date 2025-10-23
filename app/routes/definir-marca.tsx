import { useState, useEffect } from "react";
import { ComboBox } from "@progress/kendo-react-dropdowns";
import type { ComboBoxFilterChangeEvent } from "@progress/kendo-react-dropdowns";
import { Button } from "@progress/kendo-react-buttons";
import { useNavigate } from "react-router";
import { getMarcasProducto, type MarcaProducto } from "~/api/marca-producto";

const DefinirMarca = () => {
    const navigate = useNavigate();
    const [marcaSeleccionada, setMarcaSeleccionada] = useState<MarcaProducto | null>(null);
    const [marcas, setMarcas] = useState<MarcaProducto[]>([]);
    const [marcasOriginales, setMarcasOriginales] = useState<MarcaProducto[]>([]);
    const [loading, setLoading] = useState(false);

    // Cargar marcas iniciales al montar el componente
    useEffect(() => {
        const loadMarcas = async () => {
            setLoading(true);
            try {
                const data = await getMarcasProducto();
                setMarcas(data);
                setMarcasOriginales(data);
            } catch (error) {
                console.error("Error cargando marcas:", error);
                setMarcas([]);
                setMarcasOriginales([]);
            } finally {
                setLoading(false);
            }
        };
        loadMarcas();
    }, []);

    // Manejar el filtrado dinámico
    const handleFilterChange = async (event: ComboBoxFilterChangeEvent) => {
        const filtro = event.filter.value;
        
        // Si el filtro está vacío, mostrar todas las marcas
        if (!filtro || filtro.trim() === "") {
            setMarcas(marcasOriginales);
            return;
        }

        // Si el usuario escribe algo, filtrar localmente
        const marcasFiltradas = marcasOriginales.filter(marca => 
            marca.codigoNombre.toLowerCase().includes(filtro.toLowerCase())
        );
        setMarcas(marcasFiltradas);
    };

    const handleBuscar = () => {
        if (marcaSeleccionada && marcaSeleccionada.idMarcaProducto) {
            // Navegar a la página de detalles de la marca con nombre y código
            navigate(`/CMSDefinirMarcasProductos/marca/${marcaSeleccionada.idMarcaProducto}?nombre=${encodeURIComponent(marcaSeleccionada.nombre)}&codigo=${encodeURIComponent(marcaSeleccionada.codigo)}`);
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Definir Marca</h2>
            
            <div style={{ marginBottom: "20px", maxWidth: "600px" }}>
                <label style={{ 
                    display: "block", 
                    marginBottom: "8px", 
                    fontWeight: "bold" 
                }}>
                    Seleccionar Marca:
                </label>
                <ComboBox
                    data={marcas}
                    textField="codigoNombre"
                    dataItemKey="idMarcaProducto"
                    value={marcaSeleccionada}
                    onChange={(e) => setMarcaSeleccionada(e.value)}
                    onFilterChange={handleFilterChange}
                    placeholder="Escribe para buscar marca..."
                    style={{ width: "100%" }}
                    filterable={true}
                    loading={loading}
                />
            </div>

            <div>
                <Button
                    themeColor="primary"
                    onClick={handleBuscar}
                    disabled={!marcaSeleccionada}
                >
                    Buscar
                </Button>
            </div>
        </div>
    );
};

export default DefinirMarca;
