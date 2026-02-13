import React, { Suspense, lazy } from 'react';
import './App.css';

// @ts-ignore - Module Federation remote
const ClientesApp = lazy(() => import('Clientes/ClientesApp'));

const App: React.FC = () => {
  const [showClientes, setShowClientes] = React.useState(false);

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">
            🚀 Portal Microfrontends
          </h1>
          <p className="app-subtitle">
            Arquitectura de microfrontends con Module Federation
          </p>
        </div>
      </header>

      <main className="app-main">
        <section className="hero-section">
          <div className="hero-content">
            <h2>Bienvenido al Portal</h2>
            <p>
              Este es el microfrontend host que puede cargar dinámicamente otros microfrontends.
              Explora la arquitectura de microfrontends haciendo clic en el botón de abajo.
            </p>
            
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">⚡</div>
                <h3>Carga Dinámica</h3>
                <p>Los microfrontends se cargan bajo demanda</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🔧</div>
                <h3>Independientes</h3>
                <p>Cada micro se desarrolla por separado</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🎯</div>
                <h3>Escalable</h3>
                <p>Arquitectura preparada para crecer</p>
              </div>
            </div>

            <button 
              className="cta-button"
              onClick={() => setShowClientes(!showClientes)}
            >
              {showClientes ? '🔙 Ocultar Módulo Clientes' : '👥 Cargar Módulo Clientes'}
            </button>
          </div>
        </section>

        {showClientes && (
          <section className="microfrontend-section">
            <div className="section-header">
              <h3>Módulo de Clientes</h3>
              <p>Cargado dinámicamente desde el microfrontend remoto</p>
            </div>
            <div className="microfrontend-container">
              <Suspense fallback={
                <div className="loading-container">
                  <div className="loading-spinner"></div>
                  <p>Cargando módulo de clientes...</p>
                </div>
              }>
                <ClientesApp />
              </Suspense>
            </div>
          </section>
        )}
      </main>

      <footer className="app-footer">
        <p>Portal Microfrontends © 2026 - Demostración Module Federation</p>
      </footer>
    </div>
  );
};

export default App;
