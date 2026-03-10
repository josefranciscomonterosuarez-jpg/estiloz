const navItems = [
  { label: 'INICIO', href: '#inicio' },
  { label: 'QUIENES SOMOS', href: '#quienes-somos' },
  { label: 'EXPERIENCIAS', href: '#experiencias' },
  { label: 'MATERIAL GRATUITO', href: '#material-gratuito' },
  { label: 'CAMPUS VIRTUAL', href: '#campus-virtual' },
  { label: 'ACTIVIDADES', href: '#actividades' },
];

export function Navigation() {
  return (
    <nav className="w-full bg-white border-b border-gray-200">
      <div className="container mx-auto px-4">
        <ul className="flex items-center justify-center gap-6 overflow-x-auto py-4">
          {navItems.map((item) => (
            <li key={item.label} className="whitespace-nowrap">
              <a
                href={item.href}
                className="text-sm font-medium text-gray-700 hover:text-[#B8860B] transition-colors"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
