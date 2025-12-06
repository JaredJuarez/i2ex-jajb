import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [mensaje, setMensaje] = useState("");
  const [valor, setValor] = useState("");
  const [porcentaje, setPorcentaje] = useState("");

  const calcularDescuento = async () => {
    try {
      console.log("Enviando:", { valor, porcentaje });
      const resp = await fetch("http://localhost:8081/api/descuento", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ valor, porcentaje }),
      });

      console.log("Respuesta:", resp.status);
      const data = await resp.text();
      console.log("Datos:", data);
      setMensaje(data);
    } catch (error) {
      console.error("Error:", error);
      setMensaje("Error al calcular el descuento: " + error.message);
    }
  };

  return (
    <>
      <nav className="navbar navbar-dark bg-dark px-4">
        <span className="navbar-brand">Jared Adrián Juárez Bernal - 10°B</span>
      </nav>

      <div className="container mt-5">
        <h3>Ingresa tus datos</h3>

        <div className="mt-4">
          <label>Valor</label>
          <input
            className="form-control"
            value={valor}
            onChange={(e) => setValor(e.target.value)}
          />

          <label className="mt-3">Porcentaje</label>
          <input
            className="form-control"
            value={porcentaje}
            onChange={(e) => setPorcentaje(e.target.value)}
          />

          <button className="btn btn-primary mt-4" onClick={calcularDescuento}>
            Calcular Descuento
          </button>

          {mensaje && <div className="alert alert-success mt-4">{mensaje}</div>}
        </div>
      </div>
    </>
  );
}

export default App;
