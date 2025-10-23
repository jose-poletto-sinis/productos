import { useState, useEffect } from "react";
import { ComboBox } from "@progress/kendo-react-dropdowns";
import type { ComboBoxFilterChangeEvent } from "@progress/kendo-react-dropdowns";
import { Button } from "@progress/kendo-react-buttons";
import { useNavigate } from "react-router";
import { getTiposProducto, type TipoProducto } from "~/api/tipo-producto";

const TiposProductos = () => {
    const navigate = useNavigate();
    const [tipoSeleccionado, setTipoSeleccionado] = useState<TipoProducto | null>(null);
    const [tipos, setTipos] = useState<TipoProducto[]>([]);
    const [tiposOriginales, setTiposOriginales] = useState<TipoProducto[]>([]);
    const [loading, setLoading] = useState(false);

    // Cargar tipos de productos iniciales al montar el componente
    useEffect(() => {
        const loadTipos = async () => {
            setLoading(true);
            try {
                const data = await getTiposProducto();
                setTipos(data);
                setTiposOriginales(data);
            } catch (error) {
                console.error("Error cargando tipos de producto:", error);
                setTipos([]);
                setTiposOriginales([]);
            } finally {
                setLoading(false);
            }
        };
        loadTipos();
    }, []);

    // Manejar el filtrado dinámico
    const handleFilterChange = async (event: ComboBoxFilterChangeEvent) => {
        const filtro = event.filter.value;
        
        // Si el filtro está vacío, mostrar todos los tipos
        if (!filtro || filtro.trim() === "") {
            setTipos(tiposOriginales);
            return;
        }

        // Si el usuario escribe algo, filtrar localmente
        const tiposFiltrados = tiposOriginales.filter(tipo => 
            tipo.codigoNombre.toLowerCase().includes(filtro.toLowerCase())
        );
        setTipos(tiposFiltrados);
    };

    const handleBuscar = () => {
        if (tipoSeleccionado && tipoSeleccionado.idTipoProducto) {
            // Navegar a la página de detalles del tipo con nombre y código
            navigate(`/CMSDefinirTiposProductos/tipo/${tipoSeleccionado.idTipoProducto}?nombre=${encodeURIComponent(tipoSeleccionado.nombre)}&codigo=${encodeURIComponent(tipoSeleccionado.codigo)}`);
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Definir Tipos de Productos</h2>
            
            <div style={{ marginBottom: "20px", maxWidth: "600px" }}>
                <label style={{ 
                    display: "block", 
                    marginBottom: "8px", 
                    fontWeight: "bold" 
                }}>
                    Seleccionar Tipo de Producto:
                </label>
                <ComboBox
                    data={tipos}
                    textField="codigoNombre"
                    dataItemKey="idTipoProducto"
                    value={tipoSeleccionado}
                    onChange={(e) => setTipoSeleccionado(e.value)}
                    onFilterChange={handleFilterChange}
                    placeholder="Escribe para buscar tipo de producto..."
                    style={{ width: "100%" }}
                    filterable={true}
                    loading={loading}
                />
            </div>

            <div>
                <Button
                    themeColor="primary"
                    onClick={handleBuscar}
                    disabled={!tipoSeleccionado}
                >
                    Buscar
                </Button>
            </div>
        </div>
    );
};

export default TiposProductos;

