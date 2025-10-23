import { useState, useEffect } from 'react';
import { Button } from '@progress/kendo-react-buttons';
import {
    Grid,
    GridColumn,
    GridToolbar,
    GridColumnMenuFilter,
} from '@progress/kendo-react-grid';
import { filterIcon } from '@progress/kendo-svg-icons';
import { useNavigate, useLocation, useParams } from 'react-router';
import { SpanishGridProvider } from '~/components/spanish-grid-provider';
import { getImagenesGrupoProducto, type ImagenGrupoProducto } from '~/api/imagenes-grupo-productos';
import LoadImageProductGroup from '~/components/load-image-product-group';

const CustomImageCell = (props: any) => {
    const dataItem: ImagenGrupoProducto = props.dataItem;
    
    // Construir la URL de la imagen desde base64
    const imageUrl = dataItem.rawMedia && dataItem.mimeType
        ? `data:${dataItem.mimeType};base64,${dataItem.rawMedia}`
        : '';
    
    return (
        <td>
            {imageUrl ? (
                <img 
                    src={imageUrl} 
                    alt="imagen"
                    style={{ height: 200, width: 200 }}
                />
            ) : (
                <span style={{ color: '#999' }}>Sin imagen</span>
            )}
        </td>
    );
};

const CustomCellAction = (props: any) => {
    const dataItem: ImagenGrupoProducto = props.dataItem;
    const navigate = useNavigate();
    
    const handleBorrar = () => {
        // Navegar al componente de eliminación
        navigate(`/CMSOtrosContenidos/eliminar/${dataItem.idMediaEntity}?nombre=${encodeURIComponent(dataItem.nombre || '')}`);
    };

    const handleDescargar = () => {
        // Crear un enlace de descarga para la imagen
        const imageUrl = dataItem.rawMedia && dataItem.mimeType
            ? `data:${dataItem.mimeType};base64,${dataItem.rawMedia}`
            : '';
        if (imageUrl) {
            const link = document.createElement('a');
            link.href = imageUrl;
            link.download = dataItem.nombre || 'imagen';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    };

    return (
        <td {...props.tdProps}>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <Button
                    onClick={handleBorrar}
                    style={{
                        backgroundColor: '#f5f5f5',
                        color: '#333',
                        border: '1px solid #ddd',
                        fontSize: '12px',
                        padding: '4px 8px'
                    }}>
                    Borrar
                </Button>
                <Button
                    onClick={handleDescargar}
                    style={{
                        backgroundColor: '#f5f5f5',
                        color: '#333',
                        border: '1px solid #ddd',
                        fontSize: '12px',
                        padding: '4px 8px'
                    }}>
                    Descargar imagen
                </Button>
            </div>
        </td>
    );
};

const DefinirGrupoProductoId = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { idGrupo } = useParams();
    const [data, setData] = useState<ImagenGrupoProducto[]>([]);
    const [loading, setLoading] = useState(false);
    const [showLoadImageDialog, setShowLoadImageDialog] = useState(false);

    // Obtener el nombre y código del grupo desde los query params
    const searchParams = new URLSearchParams(location.search);
    const nombreGrupo = searchParams.get('nombre') || 'Grupo';
    const codigoGrupo = searchParams.get('codigo') || '';

    // Cargar imágenes del grupo
    useEffect(() => {
        const loadData = async () => {
            if (!idGrupo) return;
           
            setLoading(true);
            try {
                const imagenes = await getImagenesGrupoProducto(Number(idGrupo));
           
                setData(imagenes);
            } catch (error) {
             
                setData([]);
            } finally {
                setLoading(false);
           
            }
        };

        loadData();
    }, [idGrupo]);

    const handleCambiarGrupo = () => {
        navigate('/CMSDefinirGruposProductos');
    };

    const handleExportExcel = () => {
        // Implementar exportación a Excel
    };

    const handleCargarImagen = () => {
        setShowLoadImageDialog(true);
    };

    const handleImageLoadSuccess = async () => {
        // Recargar las imágenes después de cargar una nueva
        if (idGrupo) {
            setLoading(true);
            try {
                const imagenes = await getImagenesGrupoProducto(Number(idGrupo));
                setData(imagenes);
            } catch (error) {
                console.error('Error recargando imágenes:', error);
            } finally {
                setLoading(false);
            }
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            {/* Títulos */}
            <div style={{ marginBottom: '20px' }}>
                <h1 style={{ 
                    margin: '0 0 8px 0', 
                    fontSize: '24px', 
                    fontWeight: 'normal',
                    color: '#333'
                }}>
                    Grupos de Productos
                </h1>
                <h2 style={{ 
                    margin: '0 0 20px 0', 
                    fontSize: '32px', 
                    fontWeight: 'bold',
                    color: '#333'
                }}>
                    {codigoGrupo ? `${codigoGrupo} ${nombreGrupo}` : nombreGrupo}
                </h2>
            </div>

            {/* Botones */}
            <div style={{ 
                display: 'flex', 
                gap: '12px', 
                marginBottom: '20px',
                flexWrap: 'wrap'
            }}>
                <Button
                    onClick={handleCambiarGrupo}
                    style={{
                        backgroundColor: '#f5f5f5',
                        color: '#333',
                        border: '1px solid #ddd'
                    }}
                >
                    Cambiar de Grupo
                </Button>
                <Button
                    onClick={handleExportExcel}
                    style={{
                        backgroundColor: '#f5f5f5',
                        color: '#333',
                        border: '1px solid #ddd'
                    }}
                >
                    Export to Excel
                </Button>
                <Button
                    onClick={handleCargarImagen}
                    themeColor="primary"
                >
                    Cargar imagen nueva
                </Button>
            </div>

            {/* Grilla */}
            <SpanishGridProvider>
                <Grid
                    style={{ height: '750px', marginTop: '20px' }}
                    data={data}
                    dataItemKey="idMediaEntity"
                    sortable={true}
                    columnMenu={GridColumnMenuFilter}
                    autoProcessData={true}
                    navigatable={true}
                    columnMenuIcon={filterIcon}
                >
                    <GridColumn 
                        title="Imagen" 
                        width={260} 
                        cells={{ data: CustomImageCell }}
                        filterable={false}
                    />
                    <GridColumn field="idMediaEntity" title="idMediaEntity" width={150} filter="numeric" />
                    <GridColumn field="nombre" title="nombre" />
                    <GridColumn field="tipoContenido" title="tipoContenido" />
                    <GridColumn field="mimeType" title="Mime Type" />
                    <GridColumn cells={{ data: CustomCellAction }} title="Acciones" width={180} filterable={false} />
                </Grid>
            </SpanishGridProvider>

            {/* Diálogo de carga de imagen */}
            <LoadImageProductGroup
                visible={showLoadImageDialog}
                onClose={() => setShowLoadImageDialog(false)}
                onSuccess={handleImageLoadSuccess}
                idEntidad={idGrupo || ''}
            />
        </div>
    );
};

export default DefinirGrupoProductoId;
