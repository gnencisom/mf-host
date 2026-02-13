import React, { Suspense, lazy } from 'react';

// @ts-ignore - Module Federation remote
const ClientesApp = lazy(() => import('Clientes/ClientesApp'));

const App: React.FC = () => {
  const [showClientes, setShowClientes] = React.useState(false);

  return (
    <div>
      <h1>Portal Host</h1>
      <p>Este es el microfrontend host</p>
      
      <button onClick={() => setShowClientes(!showClientes)}>
        {showClientes ? 'Ocultar Clientes' : 'Mostrar Clientes'}
      </button>

      {showClientes && (
        <Suspense fallback={<div>Cargando módulo de clientes...</div>}>
          <div style={{ marginTop: '20px', padding: '20px', border: '1px solid #ccc' }}>
            <ClientesApp />
          </div>
        </Suspense>
      )}
    </div>
  );
};

export default App;
