// API para imágenes de grupo de productos usando cms-web-apis
import { getImagenesGrupoProducto as getImagenesFromAPI } from 'cms-web-apis';

export interface ImagenGrupoProducto {
  id: number;
  idMediaEntity?: number;
  rawMedia?: string;
  mimeType?: string;
  nombre?: string;
  descripcion?: string;
}

export const getImagenesGrupoProducto = async (idGrupoProducto: number): Promise<ImagenGrupoProducto[]> => {
  try {
    return await getImagenesFromAPI(idGrupoProducto);
  } catch (error) {
    console.error('Error al obtener imágenes del grupo de producto:', error);
    throw error;
  }
};
