import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    id: 1,
    title: 'CLAVES PARA QUE OCURRA EL APRENDIZAJE',
    subtitle: 'INVOLUCRARNOS COGNITIVA Y AFECTIVAMENTE CON LOS ALUMNOS',
    buttonText: 'IR AL CAMPUS',
  },
  {
    id: 2,
    title: 'SEGUNDA SLIDE DE EJEMPLO',
    subtitle: 'CONTENIDO PERSONALIZABLE PARA TU SITIO',
    buttonText: 'IR AL CAMPUS',
  },
  {
    id: 3,
    title: 'TERCERA SLIDE DE EJEMPLO',
    subtitle: 'CREA TU PROPIA EXPERIENCIA EDUCATIVA',
    buttonText: 'IR AL CAMPUS',
  },
];

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <div className="hero-carousel relative w-full h-[600px] overflow-hidden">
      {/* Background Image - Controlled by CSS variable */}
      <div className="hero-background absolute inset-0 bg-cover bg-center">
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-white px-4">
        {/* Red vertical line - design element */}
        <div className="absolute left-1/2 top-0 h-full w-1 bg-red-600 -translate-x-1/2 hidden md:block"></div>

        {/* Slide Indicators */}
        <div className="flex gap-2 mb-8">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-sm transition-colors ${
                index === currentSlide ? 'bg-red-600' : 'bg-white'
              }`}
              aria-label={`Ir a slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Main Content */}
        <div className="text-center max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-wide">
            {slides[currentSlide].title}
          </h1>
          <div className="mb-8">
            <p className="text-sm md:text-base font-semibold text-white">
              {slides[currentSlide].subtitle}
            </p>
          </div>
          <div>
            <button className="bg-[#FDB913] hover:bg-[#e5a711] text-black font-bold px-8 py-3 rounded transition-colors">
              {slides[currentSlide].buttonText}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 text-white hover:bg-white/20 p-2 rounded-full transition-colors"
        aria-label="Slide anterior"
      >
        <ChevronLeft className="w-8 h-8" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 text-white hover:bg-white/20 p-2 rounded-full transition-colors"
        aria-label="Siguiente slide"
      >
        <ChevronRight className="w-8 h-8" />
      </button>

      {/* Facebook Icon */}
      <a
        href="#"
        className="absolute bottom-8 right-8 z-20 bg-[#1877F2] text-white p-3 rounded-full hover:bg-[#145dbf] transition-colors"
        aria-label="Facebook"
      >
        <svg
          className="w-6 h-6"
          fill="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      </a>
    </div>
  );
}