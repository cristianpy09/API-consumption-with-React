

import { useNavigate } from 'react-router-dom';
import { Boton } from "../components/iButton";
import  { ButtonColor } from "../components/Button";
function Dashboard() {
    const navigate = useNavigate();
  
    const handleRedirect = () => {
      navigate('/RickAm'); // Redirige a la vista "About"
    };

    const handleRedirect2 = () => {
      navigate('/Dbz'); // Redirige a la vista "About"
    };
  
    return (
      <div className='flex-initial justify-center justify-items-center items-center'>
        <h1 >Presiona el api de tu preferencia</h1>
        <div className='flex space-x-3'>
          <Boton oneClick={handleRedirect2}buttonColor= {ButtonColor.blue}textoBoton="ir a api DBZ" />
          <Boton oneClick={handleRedirect}buttonColor= {ButtonColor.rojo}textoBoton="ir a api RICK" />
        </div>
      </div>
    );
  }
  
  export default Dashboard;