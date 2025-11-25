import { useEffect, useState, type FormEvent } from "react";
import "./index.css";
import { useNavigate } from "react-router";
import { useAuth } from "../auth/useAuth";

export const Login = () => {
  const { login, isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
  if (isLoggedIn) {
    navigate("/", { replace: true });
  }
}, [isLoggedIn]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    const result = await login(form.email, form.password);

    if (!result.ok) {
      setErrorMessage(result.message || "Credenciales incorrectas");
      return;
    }

    navigate("/", { replace: true });
  };

  return (
    <>
      <div className="login-card">
        <div className="logo-block">
          <div className="logo-icon">
            <span className="logo-mark" />
          </div>
          <div className="logo-text">RENTMOTE</div>
        </div>

        <h1 className="title">Iniciar Sesión</h1>
        <p className="subtitle">
          Bienvenido Rentmote, por favor ingrese a su cuenta
        </p>

        <form onSubmit={handleSubmit} className="form">
          <label className="field">
            <span className="field-label">
              Email <span>*</span>
            </span>
            <input
              name="email"
              type="email"
              className="input"
              placeholder="Ingrese su correo electrónico"
              value={form.email}
              onChange={handleChange}
            />
          </label>

          <label className="field">
            <span className="field-label">
              Contraseña <span>*</span>
            </span>
            <input
              name="password"
              type="password"
              className="input"
              placeholder="Ingresa su contraseña"
              value={form.password}
              onChange={handleChange}
            />
          </label>

          {errorMessage && (
            <p className="form-error-message">{errorMessage}</p>
          )}

          <button type="submit" className="submit-btn">
            ENTRAR
          </button>
        </form>

        <a href="#" className="forgot-link">
          Olvidaste tu contraseña
        </a>
      </div>
    </>
  );
};
