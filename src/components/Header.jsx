import React, { useState } from 'react';
import { Search, HelpCircle, Percent, Handshake, Lock, Menu, X } from 'lucide-react';

const HELP_URL = 'https://discordapp.com/channels/1076120122864967712/1120531145206014032';

export default function Header({ isAdmin, setCurrentView, searchTerm, setSearchTerm }) {
  const [menuOpen, setMenuOpen] = useState(false);

  // Navega, fecha o menu mobile e volta para o topo da página
  const go = (view) => {
    setCurrentView(view);
    setMenuOpen(false);
    window.scrollTo({ top: 0 });
  };

  return (
    <header className="bg-gradient-to-r from-[#0A3F74] to-[#080038] border-b border-[#1a2b44] py-3 overflow-hidden sticky top-0 z-50 shadow-xl">
      <div className="max-w-[1920px] mx-auto px-4 sm:px-6 flex items-center justify-between">
        <div className="flex items-center space-x-10">

          {/* LOGO DA EMPRESA (menor no celular, mesmo tamanho visual de antes a partir do sm) */}
          <div className="cursor-pointer flex items-center" onClick={() => go('home')}>
            <img
              src="/Logo.png"
              alt="IcedSkins Logo"
              className="h-10 sm:h-14 w-auto object-contain scale-[2.5] sm:scale-[2.57] origin-left drop-shadow-[0_0_8px_rgba(27,193,211,0.5)] transition-transform md:hover:scale-[2.29] mr-14 sm:mr-16 drop-shadow-[0_0_15px_rgba(0,0,0,0.5)]"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'block';
              }}
            />
            <span style={{display: 'none'}} className="text-3xl font-black italic tracking-tighter text-white drop-shadow-[0_0_5px_rgba(27,193,211,0.5)]">
              <span className="text-cyan-400">ICED</span><br/><span className="-mt-2 block">SKINS</span>
            </span>
          </div>

          {/* NAVEGAÇÃO (desktop) - no celular/tablet ela vai para o menu hambúrguer */}
          <nav className="hidden lg:flex items-center space-x-8 text-lg font-bold text-gray-200">
            <button onClick={() => go('promocoes')} className="flex items-center hover:text-white transition-colors group">
              <Percent className="w-6 h-6 mr-2 text-cyan-400 group-hover:text-white" /> Promoções
            </button>

            <button onClick={() => go('parceiros')} className="flex items-center hover:text-white transition-colors group">
              <Handshake className="w-6 h-6 mr-2 text-cyan-400 group-hover:text-white" /> Parceiros
            </button>

            <button onClick={() => window.open(HELP_URL, '_blank')} className="flex items-center hover:text-white transition-colors group">
              <HelpCircle className="w-6 h-6 mr-2 text-cyan-400 group-hover:text-white" /> Ajuda
            </button>
          </nav>
        </div>

        <div className="flex items-center space-x-3 sm:space-x-5 flex-shrink-0">
          <div className="relative hidden lg:block">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-cyan-400" />
            <input
              type="text"
              placeholder="Buscar skins..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-[#1a2b44] border border-[#2d4a70] rounded-full py-2 pl-10 pr-4 w-72 text-base outline-none focus:border-cyan-400 focus:bg-[#203655] transition-all shadow-lg text-white"
            />
          </div>

          {/* Discord: só o ícone no celular, ícone + texto a partir do sm */}
          <button
            onClick={() => window.open('https://discord.gg/WmGKnd7pe9', '_blank')}
            aria-label="Discord"
            className="bg-[#5865F2] hover:bg-[#4752C4] h-[42px] px-3 sm:px-5 gap-2 rounded-full font-bold text-base flex items-center justify-center flex-shrink-0 whitespace-nowrap shadow-lg text-white transition-colors"
          >
            <img
              src="https://assets-global.website-files.com/6257adef93867e50d84d30e2/636e0a6a49cf127bf92de1e2_icon_clyde_blurple_RGB.png"
              alt=""
              className="w-6 h-6 flex-shrink-0 object-contain brightness-0 invert" onError={(e) => { e.target.style.display = 'none'; }}
            />
            <span className="hidden sm:inline">Discord</span>
          </button>

          <button onClick={() => isAdmin ? go('admin') : go('login')} aria-label="Área restrita" className={`${isAdmin ? 'text-cyan-400' : 'text-gray-400'} hover:text-white p-2.5 lg:p-2 font-bold`}>
            {isAdmin ? 'PAINEL' : <Lock className="w-5 h-5" />}
          </button>

          {/* Menu hambúrguer (celular/tablet) */}
          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            className="lg:hidden p-1.5 text-gray-200 hover:text-white transition-colors"
          >
            {menuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* PAINEL DO MENU MOBILE (dentro da header, por causa do overflow-hidden) */}
      {menuOpen && (
        <div className="lg:hidden max-w-[1920px] mx-auto px-4 sm:px-6 mt-3 pt-3 border-t border-[#1a2b44] space-y-2">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-cyan-400" />
            <input
              type="text"
              placeholder="Buscar skins..."
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentView('home'); }}
              onKeyDown={(e) => { if (e.key === 'Enter') setMenuOpen(false); }}
              className="bg-[#1a2b44] border border-[#2d4a70] rounded-full py-2.5 pl-10 pr-4 w-full text-base outline-none focus:border-cyan-400 focus:bg-[#203655] text-white"
            />
          </div>

          <div className="divide-y divide-[#1a2b44] text-lg font-bold text-gray-200">
            <button onClick={() => go('promocoes')} className="w-full flex items-center py-3 hover:text-white transition-colors">
              <Percent className="w-6 h-6 mr-3 text-cyan-400" /> Promoções
            </button>
            <button onClick={() => go('parceiros')} className="w-full flex items-center py-3 hover:text-white transition-colors">
              <Handshake className="w-6 h-6 mr-3 text-cyan-400" /> Parceiros
            </button>
            <button onClick={() => { window.open(HELP_URL, '_blank'); setMenuOpen(false); }} className="w-full flex items-center py-3 hover:text-white transition-colors">
              <HelpCircle className="w-6 h-6 mr-3 text-cyan-400" /> Ajuda
            </button>
          </div>
        </div>
      )}
    </header>
  );
}