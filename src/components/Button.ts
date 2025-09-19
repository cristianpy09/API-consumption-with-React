export type ButtonProps = {
  buttonColor: ButtonColor;
  textoBoton: string;
  oneClick: () => void;
  className?:string
};

export enum ButtonColor {
    rojo="bg-red-700",
    blue="bg-blue-500"
}

