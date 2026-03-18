import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  MonitorSmartphone, 
  Zap, 
  BarChart, 
  ChevronRight, 
  Menu, 
  X,
  Star
} from 'lucide-react';

// ==========================================
// IMPORTAÇÃO DA LOGO E CLIENTES (PARA O SEU PROJETO VITE LOCAL)
// ==========================================
// INSTRUÇÃO: 
// 1. Crie uma pasta chamada 'assets' dentro da pasta 'src' do seu projeto.
// 2. Coloque os arquivos lá dentro com os nomes exatos apontados abaixo.
// 3. Remova as duas barras (//) do início das linhas abaixo para ativar os imports:

// import logoSite48h from './assets/4.png';
// import imgCliente1 from './assets/cliente1.jpeg';
// import imgCliente2 from './assets/cliente2.jpeg';
// import imgCliente3 from './assets/cliente3.jpeg';

// ==========================================
// 1. COMPONENTE DE LOGO
// ==========================================
// Recebe a prop 'theme' (light/dark) caso você precise usar logos diferentes 
// (ex: uma branca pro rodapé e uma colorida pro topo no futuro).
const BrandLogo = ({ theme = 'light' }) => (
  <div className="flex items-center select-none cursor-pointer">
    {/* ATENÇÃO PARA O SEU AMBIENTE LOCAL:
      Quando você ativar o import lá no topo do arquivo, você deve trocar
      src="./assets/4.png"   por   src={logoSite48h} 
    */}
    <img 
      src="./assets/4.png" 
      alt="Logotipo Oficial site48h" 
      className={`w-auto object-contain transition-transform duration-300 hover:scale-105 ${
        theme === 'dark' ? 'h-10' : 'h-12' 
      }`}
    />
  </div>
);

// ==========================================
// 2. COMPONENTE PRINCIPAL (APP)
// ==========================================
export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Efeito para detectar o scroll da página e mudar o estilo do Header (Glassmorphism)
  // Isso traz a sensação de "Design Premium" estilo Wix.
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Injeção da fonte Montserrat diretamente no documento para garantir a renderização
  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;700;900&display=swap');
      html { scroll-behavior: smooth; }
      body { font-family: 'Montserrat', sans-serif; background-color: #FAFAFB; color: #12264D; }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <div className="min-h-screen font-['Montserrat']">
      
      {/* ================= HEADER ================= */}
      <header 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/80 backdrop-blur-md shadow-sm py-3' 
            : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-6 max-w-7xl flex justify-between items-center">
          <BrandLogo />
          
          {/* Navegação Desktop */}
          <nav className="hidden md:flex items-center gap-8 font-medium text-sm text-[#12264D]">
            <a href="#solucoes" className="hover:text-[#F04438] transition-colors">Soluções</a>
            <a href="#como-funciona" className="hover:text-[#F04438] transition-colors">Método 48h</a>
            <a href="#planos" className="hover:text-[#F04438] transition-colors">Planos</a>
            <button className="bg-[#0A1A58] text-white px-6 py-2.5 rounded-full hover:bg-[#12264D] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 font-bold tracking-wide">
              Iniciar Projeto
            </button>
          </nav>

          {/* Botão Menu Mobile */}
          <button 
            className="md:hidden text-[#0A1A58]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Menu Mobile Renderizado Condicionalmente */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 flex flex-col p-6 gap-4">
            <a href="#solucoes" className="text-lg font-medium text-[#12264D]" onClick={() => setMobileMenuOpen(false)}>Soluções</a>
            <a href="#como-funciona" className="text-lg font-medium text-[#12264D]" onClick={() => setMobileMenuOpen(false)}>Método 48h</a>
            <a href="#planos" className="text-lg font-medium text-[#12264D]" onClick={() => setMobileMenuOpen(false)}>Planos</a>
            <button className="bg-gradient-to-r from-[#F57C20] to-[#D61F72] text-white px-6 py-3 rounded-xl font-bold mt-2">
              Iniciar Projeto
            </button>
          </div>
        )}
      </header>

      {/* ================= HERO SECTION ================= */}
      {/* Design focado em conversão e tipografia gigante */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Elementos decorativos de fundo (Blobs) */}
        <div className="absolute top-1/4 left-[-10%] w-[500px] h-[500px] bg-[#F57C20]/10 rounded-full blur-[100px] -z-10"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-[#D61F72]/10 rounded-full blur-[120px] -z-10"></div>

        <div className="container mx-auto px-6 max-w-7xl text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm mb-8 text-sm font-semibold text-[#0A1A58]">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            Vagas abertas para novos projetos esta semana
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-black text-[#0A1A58] tracking-tight leading-[1.1] mb-6 max-w-4xl mx-auto">
            Sua presença digital premium no ar em{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F57C20] via-[#F04438] to-[#D61F72]">
              tempo recorde.
            </span>
          </h1>
          
          <p className="text-lg lg:text-xl text-gray-600 mb-10 max-w-2xl mx-auto font-medium leading-relaxed">
            Desenvolvemos Landing Pages, Sites Institucionais e E-commerces com design de alto nível, otimização extrema e foco absoluto em converter seus visitantes em clientes reais.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#F57C20] via-[#F04438] to-[#D61F72] text-white font-bold text-lg hover:shadow-[0_0_30px_rgba(240,68,56,0.4)] hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2">
              Quero meu site em 48h
              <ChevronRight className="w-5 h-5" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-[#0A1A58] border-2 border-gray-200 font-bold text-lg hover:border-[#0A1A58] transition-colors duration-300">
              Ver Portfólio
            </button>
          </div>

          {/* ================= AVALIAÇÕES / SOCIAL PROOF ================= */}
          <div className="mt-16 w-full max-w-4xl mx-auto">
            <div className="flex flex-col items-center justify-center mb-6">
              
              {/* Grupo de Avatares Circulares */}
              <div className="flex items-center gap-4 bg-white/60 backdrop-blur-md px-6 py-3 rounded-full shadow-sm border border-gray-200">
                <div className="flex -space-x-3">
                  {/* INSTRUÇÃO: APAGUE as URLs do Unsplash depois e troque por src={imgCliente1}, etc. quando ativar os imports no topo do arquivo */}
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80" alt="Cliente 1" className="w-10 h-10 rounded-full border-2 border-white object-cover" />
                  <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&h=100&q=80" alt="Cliente 2" className="w-10 h-10 rounded-full border-2 border-white object-cover" />
                  <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80" alt="Cliente 3" className="w-10 h-10 rounded-full border-2 border-white object-cover" />
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-[#12264D] flex items-center justify-center text-xs font-bold text-white z-10 shadow-inner">
                    +50
                  </div>
                </div>
                <div className="text-sm font-semibold text-[#12264D] text-left leading-tight">
                  <div className="flex text-[#F57C20] mb-0.5">
                    <Star fill="currentColor" className="w-3.5 h-3.5" /><Star fill="currentColor" className="w-3.5 h-3.5" /><Star fill="currentColor" className="w-3.5 h-3.5" /><Star fill="currentColor" className="w-3.5 h-3.5" /><Star fill="currentColor" className="w-3.5 h-3.5" />
                  </div>
                  Nota máxima em <br/> entregas de projetos.
                </div>
              </div>

            </div>

            {/* Sessão de Comentários / Avaliações Recentes */}
            <div className="grid md:grid-cols-2 gap-6 text-left">
              {/* Card de Avaliação 1 */}
              <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex gap-1 text-[#F57C20] mb-3">
                  <Star fill="currentColor" className="w-4 h-4" /><Star fill="currentColor" className="w-4 h-4" /><Star fill="currentColor" className="w-4 h-4" /><Star fill="currentColor" className="w-4 h-4" /><Star fill="currentColor" className="w-4 h-4" />
                </div>
                <p className="text-[#12264D] text-sm font-medium mb-4 leading-relaxed">
                  "O projeto da minha Landing Page foi entregue em exatas 48h! O visual premium impressionou muito, nossa conversão aumentou drasticamente na mesma semana."
                </p>
                <div className="flex items-center gap-3">
                  {/* INSTRUÇÃO: APAGUE o URL do Unsplash e troque por src={imgCliente1} */}
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=50&h=50&q=80" alt="Mariana" className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <p className="text-[#0A1A58] font-black text-xs">Mariana Silva</p>
                    <p className="text-gray-500 text-xs font-medium">CEO, TechStore Ltda</p>
                  </div>
                </div>
              </div>

              {/* Card de Avaliação 2 */}
              <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex gap-1 text-[#F57C20] mb-3">
                  <Star fill="currentColor" className="w-4 h-4" /><Star fill="currentColor" className="w-4 h-4" /><Star fill="currentColor" className="w-4 h-4" /><Star fill="currentColor" className="w-4 h-4" /><Star fill="currentColor" className="w-4 h-4" />
                </div>
                <p className="text-[#12264D] text-sm font-medium mb-4 leading-relaxed">
                  "Equipe extremamente profissional. O site ficou super responsivo e veloz. A metodologia que eles usam cortou toda a burocracia que eu tinha com outras agências."
                </p>
                <div className="flex items-center gap-3">
                  {/* INSTRUÇÃO: APAGUE o URL do Unsplash e troque por src={imgCliente2} */}
                  <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=50&h=50&q=80" alt="Carlos" className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <p className="text-[#0A1A58] font-black text-xs">Carlos Mendes</p>
                    <p className="text-gray-500 text-xs font-medium">Diretor Comercial</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SOLUÇÕES / FEATURES ================= */}
      <section id="solucoes" className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-[#0A1A58] mb-4">Padrão de Qualidade Internacional</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">Não entregamos apenas código. Entregamos plataformas prontas para escalar o seu negócio, utilizando as melhores tecnologias do mercado.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="group p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-500">
              <div className="w-14 h-14 rounded-2xl bg-[#0A1A58]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <MonitorSmartphone className="w-7 h-7 text-[#0A1A58]" />
              </div>
              <h3 className="text-xl font-bold text-[#0A1A58] mb-3">Design Responsivo & Premium</h3>
              <p className="text-gray-600 leading-relaxed">Layouts exclusivos que se adaptam perfeitamente a qualquer dispositivo. Estética alinhada com as maiores marcas globais.</p>
            </div>

            {/* Card 2 */}
            <div className="group p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-2xl hover:shadow-[#F57C20]/20 transition-all duration-500 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#F57C20] to-[#F04438] opacity-5 rounded-bl-full"></div>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-[#F57C20] to-[#F04438] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Zap className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#0A1A58] mb-3">Performance Extrema</h3>
              <p className="text-gray-600 leading-relaxed">Sites ultrarrápidos, otimizados para carregar em milissegundos. Menos tempo de espera significa mais conversão para você.</p>
            </div>

            {/* Card 3 */}
            <div className="group p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-2xl hover:shadow-[#D61F72]/20 transition-all duration-500">
              <div className="w-14 h-14 rounded-2xl bg-[#D61F72]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <BarChart className="w-7 h-7 text-[#D61F72]" />
              </div>
              <h3 className="text-xl font-bold text-[#0A1A58] mb-3">SEO & Analytics Base</h3>
              <p className="text-gray-600 leading-relaxed">Estrutura de código amigável para o Google e integração nativa com ferramentas de análise para você acompanhar seus resultados.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= METODOLOGIA (O Processo 48h) ================= */}
      <section id="como-funciona" className="py-24 bg-[#0A1A58] text-white overflow-hidden relative">
        {/* Gráfico de fundo */}
        <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
            <path d="M0 100 C 20 0 50 0 100 100 Z" fill="currentColor" />
          </svg>
        </div>

        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-black mb-6 leading-tight">
                Como entregamos a excelência em apenas <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F57C20] to-[#F04438]">48 horas?</span>
              </h2>
              <p className="text-lg text-blue-200 mb-8 leading-relaxed">
                Nossa metodologia ágil elimina a burocracia das agências tradicionais. Focamos 100% no que gera resultado, combinando frameworks modernos e uma biblioteca de componentes premium proprietária.
              </p>
              
              <div className="space-y-6">
                {[
                  { step: '01', title: 'Imersão & Briefing Ágil', desc: 'Entendemos seu negócio e definimos a estrutura estratégica.' },
                  { step: '02', title: 'Design & Desenvolvimento UI', desc: 'Criação visual de alto impacto focada em conversão.' },
                  { step: '03', title: 'Revisão & Lançamento', desc: 'Ajustes finos, otimização de velocidade e publicação no domínio.' }
                ].map((item, index) => (
                  <div key={index} className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center font-black text-[#F57C20]">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-1">{item.title}</h4>
                      <p className="text-blue-200">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Elemento visual do lado direito (Mockup abstrato) */}
            <div className="relative">
              <div className="aspect-square rounded-full bg-gradient-to-tr from-[#D61F72] to-[#F57C20] absolute -top-10 -right-10 blur-3xl opacity-30 animate-pulse"></div>
              <div className="bg-[#12264D] border border-white/10 rounded-2xl p-6 shadow-2xl relative z-10 backdrop-blur-sm">
                <div className="flex gap-2 mb-4 border-b border-white/10 pb-4">
                  <div className="w-3 h-3 rounded-full bg-[#F04438]"></div>
                  <div className="w-3 h-3 rounded-full bg-[#F57C20]"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="space-y-4">
                  <div className="h-4 bg-white/5 rounded w-1/3"></div>
                  <div className="h-8 bg-white/10 rounded w-3/4"></div>
                  <div className="h-32 bg-gradient-to-r from-white/5 to-white/0 rounded border border-white/5"></div>
                  <div className="flex gap-4">
                    <div className="h-20 bg-white/5 rounded w-1/2"></div>
                    <div className="h-20 bg-white/5 rounded w-1/2"></div>
                  </div>
                </div>
                {/* Etiqueta flutuante */}
                <div className="absolute -bottom-6 -left-6 bg-white text-[#0A1A58] px-6 py-4 rounded-xl shadow-xl font-bold flex items-center gap-3">
                  <CheckCircle2 className="text-[#D61F72] w-6 h-6" />
                  Pronto para escalar
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PLANOS ================= */}
      <section id="planos" className="py-24 bg-gray-50">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-[#0A1A58] mb-4">Investimento Transparente</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">Soluções completas sem taxas ocultas. Escolha o plano ideal para o momento do seu negócio.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto items-center">
            {/* Plano Essencial */}
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-bold text-[#0A1A58] mb-2">Essencial</h3>
              <p className="text-gray-500 mb-6 h-12">Ideal para profissionais autônomos e pequenos negócios.</p>
              <div className="mb-6">
                <span className="text-3xl font-black text-[#12264D]">Sob Consulta</span>
              </div>
              <ul className="space-y-4 mb-8">
                {['Landing Page Single Page', 'Design Responsivo', 'Formulário de Contato', 'Integração WhatsApp'].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700">
                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 rounded-xl border-2 border-[#12264D] text-[#12264D] font-bold hover:bg-[#12264D] hover:text-white transition-colors">
                Solicitar Orçamento
              </button>
            </div>

            {/* Plano Premium (Destaque) */}
            <div className="bg-[#12264D] rounded-3xl p-1 relative transform md:-translate-y-4 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-b from-[#F57C20] via-[#F04438] to-[#D61F72] rounded-3xl opacity-50 blur-sm"></div>
              <div className="bg-[#0A1A58] relative h-full rounded-[23px] p-8 text-white">
                <div className="absolute top-0 right-8 transform -translate-y-1/2 bg-gradient-to-r from-[#F57C20] to-[#D61F72] px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  Mais Popular
                </div>
                <h3 className="text-xl font-bold mb-2">Premium 48h</h3>
                <p className="text-blue-200 mb-6 h-12">Para empresas que precisam de conversão rápida e design elite.</p>
                <div className="mb-6">
                  <span className="text-4xl font-black text-white">Sob Consulta</span>
                </div>
                <ul className="space-y-4 mb-8">
                  {['Site Multi-páginas (até 5)', 'Design Exclusivo UX/UI', 'Otimização SEO Avançada', 'Painel Administrativo', 'Suporte Prioritário'].map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-white">
                      <CheckCircle2 className="w-5 h-5 text-[#F57C20] flex-shrink-0" />
                      <span className="font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className="w-full py-4 rounded-xl bg-gradient-to-r from-[#F57C20] to-[#D61F72] text-white font-bold hover:shadow-lg hover:shadow-[#F04438]/30 transition-all transform hover:-translate-y-1 text-lg">
                  Iniciar Agora
                </button>
              </div>
            </div>

            {/* Plano E-commerce */}
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-bold text-[#0A1A58] mb-2">E-commerce</h3>
              <p className="text-gray-500 mb-6 h-12">Loja virtual completa pronta para vender seus produtos.</p>
              <div className="mb-6">
                 <span className="text-3xl font-black text-[#12264D]">Sob Consulta</span>
              </div>
              <ul className="space-y-4 mb-8">
                {['Loja Virtual Completa', 'Integração de Pagamentos', 'Gestão de Estoque', 'Otimização para Mobile'].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700">
                    <CheckCircle2 className="w-5 h-5 text-[#0A1A58] flex-shrink-0" />
                    <span className="font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 rounded-xl border-2 border-[#12264D] text-[#12264D] font-bold hover:bg-[#12264D] hover:text-white transition-colors">
                Falar com Especialista
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CTA FINAL ================= */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#12264D] to-[#0A1A58] z-0"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 z-0"></div>
        
        <div className="container mx-auto px-6 max-w-4xl text-center relative z-10">
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-6">Pronto para elevar o nível da sua marca?</h2>
          <p className="text-xl text-blue-100 mb-10">Não perca mais tempo (e vendas) com um site amador. A equipe da site48h está pronta para iniciar seu projeto hoje.</p>
          <button className="px-10 py-5 rounded-full bg-white text-[#0A1A58] font-black text-xl shadow-[0_10px_40px_rgba(0,0,0,0.3)] hover:scale-105 transition-transform duration-300">
            Fale Conosco no WhatsApp
          </button>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-[#050D2E] text-white pt-16 pb-8 border-t border-white/10">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
               {/* Usando o componente da logo padronizado com tema dark para o rodapé escuro */}
               <div className="mb-6 opacity-90 inline-block">
                <BrandLogo theme="dark" />
              </div>
              <p className="text-blue-200/60 max-w-sm leading-relaxed">
                Agência digital especializada em soluções premium de alta performance. Seu projeto no ar antes do que você imagina.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4 text-white">Navegação</h4>
              <ul className="space-y-2 text-blue-200/60">
                <li><a href="#" className="hover:text-white transition-colors">Início</a></li>
                <li><a href="#solucoes" className="hover:text-white transition-colors">Nossas Soluções</a></li>
                <li><a href="#como-funciona" className="hover:text-white transition-colors">Metodologia</a></li>
                <li><a href="#planos" className="hover:text-white transition-colors">Preços</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4 text-white">Contato</h4>
              <ul className="space-y-2 text-blue-200/60">
                <li>contato@site48h.com</li>
                <li>(00) 00000-0000</li>
                <li className="pt-2">
                  <div className="flex gap-4">
                    {/* Placeholder para ícones sociais */}
                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#F57C20] transition-colors cursor-pointer">In</div>
                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D61F72] transition-colors cursor-pointer">Ig</div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 text-center text-sm text-blue-200/40 font-medium">
            &copy; {new Date().getFullYear()} site48h. Todos os direitos reservados. Feito com rigor técnico e design premium.
          </div>
        </div>
      </footer>

    </div>
  );
}