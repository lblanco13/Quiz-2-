import { useState, useEffect, useRef } from "react";

const SUGGESTIONS = [
  "¿Qué actores están involucrados?",
  "¿Qué es un predio?",
  "¿Qué es un lote?",
  "¿Qué es un lugar de producción?",
  "¿Inspecciones fitosanitarias?",
];

export default function Chatbox() {
  const [mensajes, setMensajes] = useState([
    { rol: "bot", texto: "¡Hola! 👋 Soy el asistente virtual del sistema ICA. ¿En qué puedo ayudarte?" }
  ]);
  const [input, setInput] = useState("");
  const [cargando, setCargando] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [mensajes]);

  const enviar = async (texto = input) => {
    if (!texto.trim() || cargando) return;

    setMensajes(prev => [...prev, { rol: "usuario", texto }]);
    setInput("");
    setCargando(true);

    try {
      const res = await fetch("http://localhost:3001/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: texto }),
      });
      const data = await res.json();
      setMensajes(prev => [...prev, { rol: "bot", texto: data.reply }]);
    } catch {
      setMensajes(prev => [...prev, { rol: "bot", texto: "Error al conectar con el servidor. 😔" }]);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div style={styles.wrapper}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.avatar}>🤖</div>
        <div>
          <p style={styles.headerName}>Asistente ICA</p>
          <span style={styles.headerStatus}>
            <span style={styles.dot} />
            En línea
          </span>
        </div>
      </div>

      {/* Mensajes */}
      <div style={styles.messages}>
        {mensajes.map((m, i) => (
          <div key={i} style={{ ...styles.msg, flexDirection: m.rol === "usuario" ? "row-reverse" : "row" }}>
            <div style={{ ...styles.msgAvatar, background: m.rol === "bot" ? "#EEEDFE" : "#D3D1C7", color: m.rol === "bot" ? "#534AB7" : "#444441" }}>
              {m.rol === "bot" ? "IA" : "TÚ"}
            </div>
            <div style={{ ...styles.bubble, ...(m.rol === "usuario" ? styles.bubbleUser : styles.bubbleBot) }}>
              {m.texto}
            </div>
          </div>
        ))}
        {cargando && (
          <div style={{ ...styles.msg, flexDirection: "row" }}>
            <div style={{ ...styles.msgAvatar, background: "#EEEDFE", color: "#534AB7" }}>IA</div>
            <div style={styles.bubbleBot}>Escribiendo...</div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Chips de sugerencias */}
      <div style={styles.chips}>
        {SUGGESTIONS.map((s, i) => (
          <button key={i} style={styles.chip} onClick={() => enviar(s)}>{s}</button>
        ))}
      </div>

      {/* Input */}
      <div style={styles.inputRow}>
        <input
          style={styles.input}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && enviar()}
          placeholder="Escribe tu pregunta..."
        />
        <button style={styles.sendBtn} onClick={() => enviar()}>➤</button>
      </div>
    </div>
  );
}

const styles = {
  wrapper: { display: "flex", flexDirection: "column", height: "100vh", maxWidth: 480, margin: "0 auto", fontFamily: "sans-serif", padding: "1rem", gap: 8 },
  header: { display: "flex", alignItems: "center", gap: 10, paddingBottom: 12, borderBottom: "1px solid #e5e7eb" },
  avatar: { width: 38, height: 38, borderRadius: "50%", background: "#EEEDFE", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 },
  headerName: { fontWeight: 500, fontSize: 15, margin: 0 },
  headerStatus: { fontSize: 12, color: "#6b7280", display: "flex", alignItems: "center", gap: 4 },
  dot: { width: 7, height: 7, borderRadius: "50%", background: "#639922", display: "inline-block" },
  messages: { flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 10, paddingRight: 4 },
  msg: { display: "flex", gap: 8, alignItems: "flex-end" },
  msgAvatar: { width: 28, height: 28, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 500, flexShrink: 0 },
  bubble: { maxWidth: "75%", padding: "10px 14px", borderRadius: 16, fontSize: 14, lineHeight: 1.5, whiteSpace: "pre-line" },
  bubbleBot: { background: "#f9fafb", border: "1px solid #e5e7eb", borderBottomLeftRadius: 4 },
  bubbleUser: { background: "#534AB7", color: "#EEEDFE", borderBottomRightRadius: 4 },
  chips: { display: "flex", flexWrap: "wrap", gap: 6 },
  chip: { fontSize: 12, padding: "5px 10px", borderRadius: 20, border: "1px solid #e5e7eb", background: "white", color: "#6b7280", cursor: "pointer" },
  inputRow: { display: "flex", gap: 8, borderTop: "1px solid #e5e7eb", paddingTop: 12 },
  input: { flex: 1, height: 38, borderRadius: 8, border: "1px solid #d1d5db", padding: "0 12px", fontSize: 14 },
  sendBtn: { width: 38, height: 38, borderRadius: 8, border: "none", background: "#534AB7", color: "white", cursor: "pointer", fontSize: 16 },
};