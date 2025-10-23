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
import { getImagenesMarca, type ImagenMarca } from '~/api/imagenes-marca';
import LoadImage from '~/components/load-image';

const CustomImageCell = (props: any) => {
    const dataItem: ImagenMarca = props.dataItem;
    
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
    const dataItem: ImagenMarca = props.dataItem;
    const navigate = useNavigate();
    
    const handleBorrar = () => {
        console.log('Borrar:', dataItem);
        // Navegar al componente de eliminación
        navigate(`/CMSOtrosContenidos/eliminar/${dataItem.idMediaEntity}?nombre=${encodeURIComponent(dataItem.nombre)}`);
    };

    const handleDescargar = () => {
        console.log('Descargar imagen:', dataItem);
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

const DefinirMarcaId = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { idMarca } = useParams();
    const [data, setData] = useState<ImagenMarca[]>([]);
    const [loading, setLoading] = useState(false);
    const [showLoadImageDialog, setShowLoadImageDialog] = useState(false);

    // Obtener el nombre y código de la marca desde los query params
    const searchParams = new URLSearchParams(location.search);
    const nombreMarca = searchParams.get('nombre') || 'Rokamat';
    const codigoMarca = searchParams.get('codigo') || '';

    // Cargar imágenes de la marca
    useEffect(() => {
        const loadData = async () => {
            if (!idMarca) return;
            
            console.log('=== useEffect INICIO - Cargando imágenes iniciales ===');
            console.log('idMarca:', idMarca);
            
            setLoading(true);
            try {
                const imagenes = await getImagenesMarca('MARPRO', idMarca);
                console.log('Imágenes cargadas inicialmente:', imagenes);
                setData(imagenes);
            } catch (error) {
                console.error('Error cargando imágenes de marca:', error);
                setData([]);
            } finally {
                setLoading(false);
                console.log('=== useEffect FIN - Carga inicial completada ===');
            }
        };

        loadData();
    }, [idMarca]);

    const handleCambiarMarca = () => {
        navigate('/CMSDefinirMarcasProductos');
    };

    const handleExportExcel = () => {
        console.log('Exportar a Excel');
        // Implementar exportación a Excel
    };

    const handleCargarImagen = () => {
        setShowLoadImageDialog(true);
    };

    const handleImageLoadSuccess = async () => {
        console.log('=== handleImageLoadSuccess INICIO ===');
        console.log('idMarca:', idMarca);
        
        // Recargar las imágenes después de cargar una nueva
        if (idMarca) {
            console.log('Recargando imágenes...');
            setLoading(true);
            try {
                const imagenes = await getImagenesMarca('MARPRO', idMarca);
                console.log('Imágenes recargadas:', imagenes);
                console.log('Cantidad de imágenes:', imagenes.length);
                setData(imagenes);
            } catch (error) {
                console.error('Error recargando imágenes:', error);
            } finally {
                setLoading(false);
                console.log('Recarga completada');
            }
        } else {
            console.log('No hay idMarca');
        }
        console.log('=== handleImageLoadSuccess FIN ===');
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
                    Marcas
                </h1>
                <h2 style={{ 
                    margin: '0 0 20px 0', 
                    fontSize: '32px', 
                    fontWeight: 'bold',
                    color: '#333'
                }}>
                    {codigoMarca ? `${codigoMarca} ${nombreMarca}` : nombreMarca}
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
                    onClick={handleCambiarMarca}
                    style={{
                        backgroundColor: '#f5f5f5',
                        color: '#333',
                        border: '1px solid #ddd'
                    }}
                >
                    Cambiar de Marca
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
            <LoadImage
                visible={showLoadImageDialog}
                onClose={() => setShowLoadImageDialog(false)}
                onSuccess={handleImageLoadSuccess}
                idEntidad={idMarca || ''}
            />
        </div>
    );
};

export default DefinirMarcaId;
