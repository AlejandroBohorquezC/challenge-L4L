import { useAuth } from "../auth/useAuth";
import "./index.css";

export function Home() {
  const { user, logout } = useAuth();

  return (
    <div className="home-container">
      <div className="user-card">
        <div className="user-avatar">
          {user?.name?.charAt(0)}
        </div>

        <div className="user-info">
          <h2 className="user-name">{user?.name} {user?.lastname}</h2>
          <p className="user-email">{user?.email}</p>
          <p className="user-age">Edad: {user?.age}</p>
        </div>

        <button className="logout-btn" onClick={logout}>
          Cerrar sesión
        </button>
      </div>
    </div>
  );
}
