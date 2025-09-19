import type { ButtonProps } from "./Button";

// Componente Boton
export function Boton({ buttonColor, textoBoton, oneClick, className }: ButtonProps) {
  return (
    <button
      onClick={oneClick}
      className={`cursor-pointer rounded-md px-2 ${buttonColor} ${className || ""}`}
    >
      {textoBoton}
    </button>
  );
}


