// import { useGetCharacter } from "./hooks/useGetCharacter";
// import { useState } from "react";
// import { getRandomIntInclusive } from "./utils/generateRangeNumber";
import { Link } from "react-router-dom";
import AppRoutes from "./routes/router";

function App() {

  return (
    <div>
      <nav>
        <Link to={"/about"}>about</Link>
        <Link to={"/login"}>Nlogin</Link>
      </nav>
      <AppRoutes />
    </div>

  );
}

export default App
