// Configuración para cms-web-apis
import { 
  getGruposProducto as getGruposFromAPI,
  getTiposProducto as getTiposFromAPI,
  getMarcasProducto as getMarcasFromAPI,
  getProductosPorBusqueda as getProductosFromAPI,
  getAtributosPorProducto as getAtributosFromAPI,
  getTextosPorProducto as getTextosFromAPI,
  getImagenesProductos as getImagenesFromAPI,
  getImageDataUrl as getImageDataFromAPI,
  getImagenesGrupoProducto as getImagenesGrupoFromAPI,
  getImagenesMarca as getImagenesMarcaFromAPI,
  importarAtributosPorProducto as importarFromAPI,
  exportarAtributosPorProducto as exportarFromAPI,
  getInformeActualizacionProductos as getInformeFromAPI
} from 'cms-web-apis';

// Interfaces
export interface GrupoProducto {
  id: number;
  nombre?: string;
  descripcion?: string;
}

export interface TipoProducto {
  id: number;
  nombre?: string;
  descripcion?: string;
}

export interface MarcaProducto {
  id: number;
  nombre?: string;
  descripcion?: string;
}

export interface ProductoBase {
  id: number;
  nombre?: string;
  descripcion?: string;
}

export interface AtributoProducto {
  id: number;
  nombre?: string;
  valor?: string;
}

export interface TextoProducto {
  id: number;
  titulo?: string;
  contenido?: string;
}

export interface ImagenProducto {
  id: number;
  rawMedia?: string;
  mimeType?: string;
  nombre?: string;
}

// Funciones de API
export const getGruposProducto = async () => {
  try {
    return await getGruposFromAPI();
  } catch (error) {
    console.error('Error al obtener grupos de producto:', error);
    throw error;
  }
};

export const getTiposProducto = async () => {
  try {
    return await getTiposFromAPI();
  } catch (error) {
    console.error('Error al obtener tipos de producto:', error);
    throw error;
  }
};

export const getMarcasProducto = async () => {
  try {
    return await getMarcasFromAPI();
  } catch (error) {
    console.error('Error al obtener marcas de producto:', error);
    throw error;
  }
};

export const getProductosPorBusqueda = async (busqueda: string) => {
  try {
    return await getProductosFromAPI(busqueda);
  } catch (error) {
    console.error('Error al buscar productos:', error);
    throw error;
  }
};

export const getAtributosPorProducto = async (idProducto: number) => {
  try {
    return await getAtributosFromAPI(idProducto);
  } catch (error) {
    console.error('Error al obtener atributos del producto:', error);
    throw error;
  }
};

export const getTextosPorProducto = async (idProducto: number) => {
  try {
    return await getTextosFromAPI(idProducto);
  } catch (error) {
    console.error('Error al obtener textos del producto:', error);
    throw error;
  }
};

export const getImagenesProductos = async (idProducto: number) => {
  try {
    return await getImagenesFromAPI(idProducto);
  } catch (error) {
    console.error('Error al obtener imágenes del producto:', error);
    throw error;
  }
};

export const getImageDataUrl = async (idImagen: number) => {
  try {
    return await getImageDataFromAPI(idImagen);
  } catch (error) {
    console.error('Error al obtener URL de imagen:', error);
    throw error;
  }
};

export const getImagenesGrupoProducto = async (idGrupo: number) => {
  try {
    return await getImagenesGrupoFromAPI(idGrupo);
  } catch (error) {
    console.error('Error al obtener imágenes del grupo:', error);
    throw error;
  }
};

export const getImagenesMarca = async (idMarca: number) => {
  try {
    return await getImagenesMarcaFromAPI(idMarca);
  } catch (error) {
    console.error('Error al obtener imágenes de la marca:', error);
    throw error;
  }
};

export const getImagenesTipoProducto = async (idTipo: number) => {
  try {
    return await getImagenesGrupoFromAPI(idTipo);
  } catch (error) {
    console.error('Error al obtener imágenes del tipo:', error);
    throw error;
  }
};

export const importarAtributosPorProducto = async (archivo: File) => {
  try {
    return await importarFromAPI(archivo);
  } catch (error) {
    console.error('Error al importar atributos:', error);
    throw error;
  }
};

export const exportarAtributosPorProducto = async (idProducto: number) => {
  try {
    return await exportarFromAPI(idProducto);
  } catch (error) {
    console.error('Error al exportar atributos:', error);
    throw error;
  }
};

export const getInformeActualizacionProductos = async () => {
  try {
    return await getInformeFromAPI();
  } catch (error) {
    console.error('Error al obtener informe:', error);
    throw error;
  }
};
