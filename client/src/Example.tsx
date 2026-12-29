import { useState, useEffect } from "react";
import {
  musicServiceClient,
} from "@craude/gen-client";
import { 
  FilaAtualizada 
} from "@craude/gen-shared";

export function App() {
  // inicializando os react hooks de useState da url da música e da fila de músicas
  const [url, setUrl] = useState("");
  const [fila, setFila] = useState<string[]>([]);

  // 1. escuta o evento que o server dispara sempre que a fila é atualizada
  useEffect(() => {
    const onFilaAtualizada = (evento: FilaAtualizada) => {
      setFila(evento.urls);
    };
  
    musicServiceClient.on("broadcastFilaAtualizada",onFilaAtualizada);

    return () => {
      musicServiceClient.off("broadcastFilaAtualizada", onFilaAtualizada);
    };
  
  },[]);

  // 2. envia o comando pro servidor
  async function handleAdicionar() {
    if (!url.trim()) return;
    await musicServiceClient.addMusica({ url });
    setUrl("");
  }

  return (
    <div style={{ padding: 20}}>
      <h2>Craude - Teste de Fila</h2>

      <input
        type="text"
        placeholder="Cole o link da música"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />
      <button onClick={handleAdicionar}>Adicionar música</button>
      
      <ul>
        {fila.map((item,index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default App;
