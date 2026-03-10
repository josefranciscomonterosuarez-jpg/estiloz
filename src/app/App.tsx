import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { HeroCarousel } from './components/HeroCarousel';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <Navigation />
      <main className="flex-1">
        <HeroCarousel />
        
        {/* Secciones adicionales - Puedes agregar más contenido aquí */}
        <section id="quienes-somos" className="py-16 px-4 bg-gray-50">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold mb-4">Quiénes Somos</h2>
            <p className="text-gray-600">
              Contenido de ejemplo. Aquí puedes agregar información sobre tu organización educativa.
            </p>
          </div>
        </section>

        <section id="experiencias" className="py-16 px-4">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold mb-4">Experiencias</h2>
            <p className="text-gray-600">
              Sección de experiencias educativas. Personaliza este contenido según tus necesidades.
            </p>
          </div>
        </section>

        <section id="material-gratuito" className="py-16 px-4 bg-gray-50">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold mb-4">Material Gratuito</h2>
            <p className="text-gray-600">
              Recursos educativos gratuitos para tu comunidad de aprendizaje.
            </p>
          </div>
        </section>
      </main>

      <footer className="bg-gray-800 text-white py-8 px-4">
        <div className="container mx-auto text-center">
          <p>&copy; 2026 Tu Sitio Educativo. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
