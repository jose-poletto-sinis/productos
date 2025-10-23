// Tipos generados para definir-productos-productos

export interface LoaderArgs {
  params: {
    idProducto?: string;
  };
}

export interface ComponentProps {
  loaderData: {
    atributos: any[];
    textos: any[];
    imagenes: any[];
  };
}

export namespace Route {
  export type LoaderArgs = {
    params: {
      idProducto?: string;
    };
  };

  export type ComponentProps = {
    loaderData: {
      atributos: any[];
      textos: any[];
      imagenes: any[];
    };
  };
}
