import { useState } from "react";
import { ComboBox } from "@progress/kendo-react-dropdowns";
import type { ComboBoxFilterChangeEvent } from "@progress/kendo-react-dropdowns";
import { Button } from "@progress/kendo-react-buttons";
import { useNavigate } from "react-router";
import type { Route } from "./+types/definir-productos";
import { getProductosPorBusqueda, type ProductoBase } from "~/api/productos";

export async function loader({ params }: Route.LoaderArgs) {
  // Cargar productos iniciales con patrón vacío
  const data = await getProductosPorBusqueda("*");
  return data;
}

export default function CMSDefinirProductos({ loaderData }: Route.ComponentProps) {
  const productosIniciales = loaderData as ProductoBase[];
  const navigate = useNavigate();
  const [productoSeleccionado, setProductoSeleccionado] = useState<ProductoBase | null>(null);
  const [productos, setProductos] = useState<ProductoBase[]>(productosIniciales);
  const [loading, setLoading] = useState(false);

  // Debug: Ver qué productos tenemos


  // Manejar el filtrado dinámico
  const handleFilterChange = async (event: ComboBoxFilterChangeEvent) => {
    const filtro = event.filter.value;
    
    // Si el filtro está vacío, mostrar productos iniciales
    if (!filtro || filtro.trim() === "") {
      setProductos(productosIniciales);
      return;
    }

    // Si el usuario escribe algo, buscar en el servidor
    setLoading(true);
    try {
      const resultados = await getProductosPorBusqueda(filtro);
      setProductos(resultados);
    } catch (error) {
      console.error("Error buscando productos:", error);
      setProductos([]);
    } finally {
      setLoading(false);
    }
  };

  const handleEditar = () => {
    if (productoSeleccionado && productoSeleccionado.idProductoBase) {
      navigate(`/CMSDefinirProductos/productos/${productoSeleccionado.idProductoBase}`);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Definir Productos</h2>
      
      <div style={{ marginBottom: "20px", maxWidth: "600px" }}>
        <label style={{ 
          display: "block", 
          marginBottom: "8px", 
          fontWeight: "bold" 
        }}>
          Seleccionar Producto:
        </label>
        <ComboBox
          data={productos}
          textField="codigoNombre"
          dataItemKey="idProductoBase"
          value={productoSeleccionado}
          onChange={(e) => setProductoSeleccionado(e.value)}
          onFilterChange={handleFilterChange}
          placeholder="Escribe para buscar producto..."
          style={{ width: "100%" }}
          filterable={true}
          loading={loading}
        />
      </div>

      <div>
        <Button
          themeColor="primary"
          onClick={handleEditar}
          disabled={!productoSeleccionado}
        >
          Editar
        </Button>
      </div>
    </div>
  );
}
