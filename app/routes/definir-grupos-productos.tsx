import { useState, useEffect } from "react";
import { ComboBox } from "@progress/kendo-react-dropdowns";
import type { ComboBoxFilterChangeEvent } from "@progress/kendo-react-dropdowns";
import { Button } from "@progress/kendo-react-buttons";
import { useNavigate } from "react-router";
import { getGruposProducto, type GrupoProducto } from "~/api/grupo-producto";

const DefinirGruposProductos = () => {
    const navigate = useNavigate();
    const [grupoSeleccionado, setGrupoSeleccionado] = useState<GrupoProducto | null>(null);
    const [grupos, setGrupos] = useState<GrupoProducto[]>([]);
    const [gruposOriginales, setGruposOriginales] = useState<GrupoProducto[]>([]);
    const [loading, setLoading] = useState(false);

    // Cargar grupos iniciales al montar el componente
    useEffect(() => {
        const loadGrupos = async () => {
            setLoading(true);
            try {
                const data = await getGruposProducto();
                setGrupos(data);
                setGruposOriginales(data);
            } catch (error) {
                console.error("Error cargando grupos de producto:", error);
                setGrupos([]);
                setGruposOriginales([]);
            } finally {
                setLoading(false);
            }
        };
        loadGrupos();
    }, []);

    // Manejar el filtrado dinámico
    const handleFilterChange = async (event: ComboBoxFilterChangeEvent) => {
        const filtro = event.filter.value;
        
        // Si el filtro está vacío, mostrar todos los grupos
        if (!filtro || filtro.trim() === "") {
            setGrupos(gruposOriginales);
            return;
        }

        // Si el usuario escribe algo, filtrar localmente
        const gruposFiltrados = gruposOriginales.filter(grupo => 
            grupo.codigoNombre.toLowerCase().includes(filtro.toLowerCase())
        );
        setGrupos(gruposFiltrados);
    };

    const handleBuscar = () => {
        if (grupoSeleccionado && grupoSeleccionado.idGrupoProducto) {
            // Navegar a la página de detalles del grupo con nombre y código
            navigate(`/CMSDefinirGruposProductos/grupo/${grupoSeleccionado.idGrupoProducto}?nombre=${encodeURIComponent(grupoSeleccionado.nombre)}&codigo=${encodeURIComponent(grupoSeleccionado.codigo)}`);
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Definir Grupos de Productos</h2>
            
            <div style={{ marginBottom: "20px", maxWidth: "600px" }}>
                <label style={{ 
                    display: "block", 
                    marginBottom: "8px", 
                    fontWeight: "bold" 
                }}>
                    Seleccionar Grupo de Producto:
                </label>
                <ComboBox
                    data={grupos}
                    textField="codigoNombre"
                    dataItemKey="idGrupoProducto"
                    value={grupoSeleccionado}
                    onChange={(e) => setGrupoSeleccionado(e.value)}
                    onFilterChange={handleFilterChange}
                    placeholder="Escribe para buscar grupo de producto..."
                    style={{ width: "100%" }}
                    filterable={true}
                    loading={loading}
                />
            </div>

            <div>
                <Button
                    themeColor="primary"
                    onClick={handleBuscar}
                    disabled={!grupoSeleccionado}
                >
                    Buscar
                </Button>
            </div>
        </div>
    );
};

export default DefinirGruposProductos;

