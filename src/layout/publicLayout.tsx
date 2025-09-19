// layout/MainLayout.tsx (nuevo nombre)
import { Outlet, Link } from "react-router-dom";

export default function MainLayout() {
  return (
    <>
      <header>
        <nav>
          
          <Link to="/about">About</Link>
          
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}
