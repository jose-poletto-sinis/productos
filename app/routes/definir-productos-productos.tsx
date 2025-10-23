import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { Button } from "@progress/kendo-react-buttons";
import { TabStrip, TabStripTab } from "@progress/kendo-react-layout";
import type { TabStripSelectEventArguments } from "@progress/kendo-react-layout";
import { Grid, GridColumn, GridToolbar } from "@progress/kendo-react-grid";
import type { Route } from "./+types/definir-productos-productos";
import { getAtributosPorProducto, type AtributoProducto } from "~/api/atributos-por-productos";
import { getTextosPorProducto, type TextoProducto } from "~/api/texto-por-productos";
import { getImagenesProductos, getImageDataUrl, type ImagenProducto } from "~/api/getimagenes-productos";

interface MultimediaProducto {
  idProductoWeb: number;
  tipoContenido: string;
  accionUrl: string;
  url: string;
  texto: string;
}

export async function loader({ params }: Route.LoaderArgs) {
  const { idProducto } = params;
  if (!idProducto) {
    return { atributos: [], textos: [], imagenes: [] };
  }
  const [atributos, textos, imagenes] = await Promise.all([
    getAtributosPorProducto(idProducto),
    getTextosPorProducto(idProducto),
    getImagenesProductos(idProducto)
  ]);
  return { atributos, textos, imagenes };
}

export default function ProductoDetalle({ loaderData }: Route.ComponentProps) {
  const { idProducto } = useParams();
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState<number>(0);
  const { atributos, textos, imagenes } = loaderData as { 
    atributos: AtributoProducto[]; 
    textos: TextoProducto[];
    imagenes: ImagenProducto[];
  };
  const [multimedia, setMultimedia] = useState<MultimediaProducto[]>([]);

  const handleVolver = () => {
    navigate("/CMSDefinirProductos");
  };

  const handleTabSelect = (e: TabStripSelectEventArguments) => {
    setSelectedTab(e.selected);
  };

  const AccionesCell = (props: any) => {
    return (
      <td {...props.tdProps}>
        <Button size="small" onClick={() => console.log('Editar', props.dataItem)}>
          Editar
        </Button>
      </td>
    );
  };

  const ImagenCell = (props: any) => {
    const imagen: ImagenProducto = props.dataItem;
    const imageUrl = getImageDataUrl(imagen);
    
    return (
      <td>
        {imageUrl ? (
          <img 
            src={imageUrl} 
            alt={imagen.nombre}
            style={{ height: 200, width: 200, objectFit: 'cover' }}
          />
        ) : (
          <span style={{ color: '#999' }}>Sin imagen</span>
        )}
      </td>
    );
  };

  const AccionesImagenCell = (props: any) => {
    return (
      <td {...props.tdProps}>
        <Button size="small" onClick={() => {
          console.log('Borrar imagen', props.dataItem);
        }}>
          Borrar
        </Button>
      </td>
    );
  };

  const handleAgregarImagen = () => {
    console.log('Agregar imagen para producto:', idProducto);
  };

  const AccionesMultimediaCell = (props: any) => {
    return (
      <td {...props.tdProps}>
        <Button size="small" onClick={() => {
          console.log('Editar multimedia', props.dataItem);
        }}>
          Editar
        </Button>
      </td>
    );
  };

  const handleAgregarMultimedia = () => {
    console.log('Agregar multimedia para producto:', idProducto);
  };

  return (
    <div style={{ padding: "20px" }}>
      <div style={{ marginBottom: "20px" }}>
        <Button onClick={handleVolver}>
          ← Volver
        </Button>
      </div>

      {/* Títulos */}
      <div style={{ marginBottom: '20px' }}>
        <h1 style={{ 
          margin: '0 0 8px 0', 
          fontSize: '24px', 
          fontWeight: 'normal',
          color: '#333'
        }}>
          Productos
        </h1>
        <h2 style={{ 
          margin: '0 0 20px 0', 
          fontSize: '32px', 
          fontWeight: 'bold',
          color: '#333'
        }}>
          {idProducto ? `Producto ${idProducto}` : 'Detalles del Producto'}
        </h2>
      </div>
      
      <div style={{ 
        padding: "20px", 
        border: "1px solid #ddd", 
        borderRadius: "4px",
        backgroundColor: "#f9f9f9"
      }}>
      
        {/* TabStrip para diferentes secciones del producto */}
        <div style={{ marginTop: "30px" }}>
          <TabStrip selected={selectedTab} onSelect={handleTabSelect}>
            <TabStripTab title="Atributos">
              <div style={{ padding: "20px 0" }}>
                <Grid
                  data={atributos}
                  style={{ height: "660px", width: "100%" }}
                  rowHeight={50}
                >
                  <GridColumn field="idAtributo" title="ID" width="114px" />
                  <GridColumn field="nombre" title="Nombre Atributo" width="274px" />
                  <GridColumn field="tipoValor" title="Tipo de Valor" width="191px" />
                  <GridColumn field="valor" title="Valor de Texto" width="274px" />
                  <GridColumn field="unidadMedida" title="Unidades de Medida" width="239px" />
                  <GridColumn title="Acciones" width="170px" cells={{ data: AccionesCell }} />
                </Grid>
              </div>
            </TabStripTab>
            <TabStripTab title="Imágenes">
              <div style={{ padding: "20px 0" }}>
                <Grid
                  data={imagenes}
                  style={{ height: "770px", width: "100%" }}
                  dataItemKey="idMediaEntity"
                  rowHeight={220}
                >
                  <GridToolbar>
                    <Button type="button" onClick={handleAgregarImagen}>
                      Agregar Imagen
                    </Button>
                  </GridToolbar>
                  <GridColumn 
                    title="Imagen" 
                    width={228} 
                    cells={{ data: ImagenCell }}
                    filterable={false}
                  />
                  <GridColumn field="idMediaEntity" title="idMediaEntity" width={150} />
                  <GridColumn field="nombre" title="nombre" width={274} />
                  <GridColumn field="tipoContenido" title="tipoContenido" width={219} />
                  <GridColumn field="mimeType" title="Mime Type" width={219} />
                  <GridColumn title="Acciones" width={150} cells={{ data: AccionesImagenCell }} />
                </Grid>
              </div>
            </TabStripTab>
            <TabStripTab title="Textos">
              <div style={{ padding: "20px 0" }}>
                <Grid
                  data={textos}
                  style={{ height: "660px", width: "100%" }}
                  rowHeight={50}
                >
                  <GridColumn field="idTexto" title="idProductoTexto" width="167px" />
                  <GridColumn field="tipoContenido" title="tipoTexto" width="260px" />
                  <GridColumn field="contenido" title="texto" width="410px" />
                  <GridColumn title="Acciones" width="170px" cells={{ data: AccionesCell }} />
                </Grid>
              </div>
            </TabStripTab>
            <TabStripTab title="Multimedia">
              <div style={{ padding: "20px 0" }}>
                <Grid
                  data={multimedia}
                  style={{ height: "770px", width: "100%" }}
                  dataItemKey="idProductoWeb"
                  rowHeight={50}
                >
                  <GridToolbar>
                    <Button type="button" onClick={handleAgregarMultimedia}>
                      Agregar Multimedia
                    </Button>
                  </GridToolbar>
                  <GridColumn field="idProductoWeb" title="idProductoWeb" width={167} />
                  <GridColumn field="tipoContenido" title="tipoContenido" width={219} />
                  <GridColumn field="accionUrl" title="accionUrl" width={219} />
                  <GridColumn field="url" title="url" width={260} />
                  <GridColumn field="texto" title="texto" width={260} />
                  <GridColumn title="Acciones" width={150} cells={{ data: AccionesMultimediaCell }} />
                </Grid>
              </div>
            </TabStripTab>
          </TabStrip>
        </div>
      </div>
    </div>
  );
}

