import { Search, Menu } from 'lucide-react';

export function Header() {
  return (
    <header className="w-full bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="text-2xl font-bold">LOGO</div>

          {/* Search Bar */}
          <div className="hidden md:flex items-center flex-1 max-w-2xl">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar..."
                className="w-full pl-10 pr-4 py-2 border-2 border-gray-300 rounded-full focus:outline-none focus:border-gray-400"
              />
            </div>
          </div>

          {/* Right Side - Menu & Auth */}
          <div className="flex items-center gap-4">
            <button className="md:hidden p-2">
              <Menu className="w-6 h-6" />
            </button>
            <div className="hidden md:flex flex-col items-end text-sm">
              <button className="hover:underline">LOG</button>
              <button className="hover:underline">SIGN IN</button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
