// API para imágenes de tipo producto - usar getImagenesGrupoProducto como base
import { getImagenesGrupoProducto } from 'cms-web-apis';

// Re-exportar la función desde cms-web-apis (usando getImagenesGrupoProducto como base)
export const getImagenesTipoProducto = getImagenesGrupoProducto;

// Exportar el tipo desde cms-web-apis
export type { ImagenTipoProducto } from 'cms-web-apis';
