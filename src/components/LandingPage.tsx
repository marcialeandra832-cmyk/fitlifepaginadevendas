import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Droplet, 
  TrendingUp, 
  Send, 
  ShieldCheck, 
  Lock, 
  Check, 
  X, 
  HelpCircle, 
  Play, 
  Utensils, 
  Calculator, 
  Plus, 
  Minus, 
  Award,
  ChevronRight,
  ArrowRight,
  Clock,
  Heart,
  CheckCircle2,
  Users
} from 'lucide-react';

interface LandingPageProps {
  onEnterApp: () => void;
}

export default function LandingPage({ onEnterApp }: LandingPageProps) {
  // Financial Calculator States
  const [mealsPerWeek, setMealsPerWeek] = useState(6);
  const [avgDeliveryCost, setAvgDeliveryCost] = useState(45); // average delivery cost in Brazilian Reais

  // Mockup Interaction States
  const [mockWater, setMockWater] = useState(750);
  const [mockWeight, setMockWeight] = useState(68.4);
  const [mockCalories, setMockCalories] = useState(1350);

  // FAQ Accordion States
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Financial calculations
  const monthlyDeliveryCost = mealsPerWeek * avgDeliveryCost * 4.33; // average weeks in month
  const monthlyHomeCookedCost = mealsPerWeek * 16 * 4.33; // around R$ 16 per home-cooked meal
  const moneySavedMonthly = Math.round(monthlyDeliveryCost - monthlyHomeCookedCost);
  const timeSavedHours = Math.round(mealsPerWeek * 1.2); // around 1.2 hrs saved per meal with automatic planning

  const faqs = [
    {
      q: "Preciso baixar alguma coisa na Google Play ou App Store?",
      a: "Não! O FitLife Planner é um Web App Progressivo de última geração. Isso significa que você acessa diretamente pelo navegador em qualquer celular ou computador e pode adicioná-lo à sua tela inicial sem gastar espaço de armazenamento no seu dispositivo!"
    },
    {
      q: "Como funciona a reorganização e planejamento de refeições por Inteligência Artificial?",
      a: "Nossa IA exclusiva (utilizando tecnologia Gemini de última geração) lê o seu perfil metabólico calculado (TDEE e BMR), seu objetivo (perda de gordura, manutenção ou ganho de massa) e seus gostos declarados. Com base nisso, ela gera uma distribuição matemática ideal de macronutrientes divididos nas refeições de cada dia da semana."
    },
    {
      q: "Consigo compartilhar o plano ou lista de compras com a minha família?",
      a: "Com certeza! Em apenas um clique, o aplicativo gera uma formatação de texto limpa da sua lista semanal e envia diretamente para o WhatsApp de quem desejar, facilitando as compras conjuntas."
    },
    {
      q: "Como funciona a garantia incondicional?",
      a: "Se por qualquer motivo você achar que o FitLife Planner não mudou sua rotina saudável nos primeiros 7 dias após o faturamento, basta enviar um e-mail para o suporte e devolvemos 100% do seu dinheiro investido. Sem burocracia ou letras miúdas."
    }
  ];

  const handleFAQToggle = (idx: number) => {
    setActiveFaq(activeFaq === idx ? null : idx);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-indigo-500 selection:text-white" id="landing-sales-page">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden py-16 lg:py-24 bg-gradient-to-b from-slate-100 via-white to-slate-50">
        <div className="absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-indigo-50/55 to-transparent pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Hero Left Content */}
            <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
              {/* Product Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold uppercase tracking-wider mb-2 mx-auto lg:mx-0">
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                Nutrição Otimizada com Inteligência Artificial
              </div>

              {/* Title */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-sans font-bold tracking-tight text-slate-900 leading-[1.1] max-w-2xl mx-auto lg:mx-0">
                A forma mais <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-indigo-700 to-emerald-600">inteligente</span> de planejar sua alimentação.
              </h1>

              {/* Subtitle */}
              <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-sans">
                Esqueça dietas genéricas impressas no papel. Planeje sua semana com sugestões automáticas de nutrição por <strong className="text-indigo-600 font-semibold">Inteligência Artificial</strong>, gerencie a hidratação, acompanhe sua pesagem e gere sua lista de compras integrada no WhatsApp!
              </p>

              {/* CTA and Perks */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onEnterApp}
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white font-semibold shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-3 group relative cursor-pointer"
                  id="cta-hero-main"
                >
                  <span className="absolute inline-flex h-full w-full rounded-xl bg-indigo-400 opacity-0 group-hover:animate-ping -z-10 transition duration-300" />
                  <span>Quero o FitLife agora</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>

                <button
                  onClick={onEnterApp}
                  className="w-full sm:w-auto px-6 py-4 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold flex items-center justify-center gap-2 cursor-pointer"
                  id="cta-hero-demo"
                >
                  <Play className="w-4 h-4 text-indigo-600 fill-indigo-600" />
                  <span>Testar Modo Demo Grátis</span>
                </button>
              </div>

              {/* Trust Badge */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200 max-w-md mx-auto lg:mx-0">
                <div className="text-center lg:text-left">
                  <div className="text-2xl font-bold font-sans text-indigo-600">7 Dias</div>
                  <div className="text-xs text-slate-500 font-medium">Garantia Absoluta</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-2xl font-bold font-sans text-emerald-600">100%</div>
                  <div className="text-xs text-slate-500 font-medium">Personalizado</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-2xl font-bold font-sans text-indigo-600">1 Click</div>
                  <div className="text-xs text-slate-500 font-medium">WhatsApp Export</div>
                </div>
              </div>
            </div>

            {/* Hero Right: Interactive App Mockup */}
            <div className="lg:col-span-5 relative mt-6 lg:mt-0">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-indigo-500 to-emerald-500 opacity-20 blur-xl pointer-events-none" />
              
              <div className="relative bg-white border border-slate-200 rounded-2xl shadow-2xl p-6 sm:p-8 max-w-sm mx-auto overflow-hidden">
                {/* Header of mock app */}
                <div className="flex justify-between items-center pb-4 mb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-sm">FP</div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 font-sans tracking-tight">FitLife Mockup App</h4>
                      <p className="text-[10px] text-emerald-600 font-semibold uppercase flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                        Acesso Ativo
                      </p>
                    </div>
                  </div>
                  <TrendingUp className="w-5 h-5 text-indigo-600" />
                </div>

                {/* Calorie Card with Radial Meter */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-150 mb-4 text-center">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block mb-1">METAS DO DIA</span>
                  <div className="text-2xl font-bold font-sans text-slate-900">{mockCalories} / 1950 kcal</div>
                  
                  {/* Calorie Bar Animation */}
                  <div className="w-full bg-slate-200 rounded-full h-2.5 mt-2.5 overflow-hidden">
                    <motion.div 
                      className="bg-gradient-to-r from-indigo-500 to-indigo-600 h-full rounded-full"
                      animate={{ width: `${(mockCalories / 1950) * 100}%` }}
                      transition={{ type: 'spring', stiffness: 60 }}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] font-medium text-slate-500 mt-1.5">
                    <span>Restam: {1950 - mockCalories} kcal</span>
                    <span className="text-indigo-600">Meta Diária</span>
                  </div>

                  {/* Micro Actions to edit calories */}
                  <div className="flex gap-2.5 justify-center mt-3">
                    <button 
                      onClick={() => setMockCalories(prev => Math.max(800, prev - 150))}
                      className="px-2.5 py-1 text-[11px] font-bold bg-white border border-slate-200 text-slate-600 rounded-md hover:bg-slate-100 active:scale-95 transition-all"
                    >
                      -150 Kcal
                    </button>
                    <button 
                      onClick={() => setMockCalories(prev => Math.min(2500, prev + 250))}
                      className="px-2.5 py-1 text-[11px] font-bold bg-indigo-50 border border-indigo-100 text-indigo-600 rounded-md hover:bg-indigo-100 active:scale-95 transition-all"
                    >
                      +250 Kcal
                    </button>
                  </div>
                </div>

                {/* Simulated Animated Water reservoir */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-150 mb-4">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">HIDRATAÇÃO 2.0</span>
                    <span className="text-xs font-bold text-teal-600 flex items-center gap-0.5">
                      <Droplet className="w-3.5 h-3.5 fill-teal-500 stroke-teal-500 animate-bounce" />
                      {mockWater} ml
                    </span>
                  </div>

                  {/* Water Tank */}
                  <div className="relative w-full h-14 bg-slate-200 rounded-lg overflow-hidden border border-slate-300">
                    <motion.div 
                      className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-teal-500 to-teal-400 flex items-center justify-center text-white"
                      animate={{ height: `${Math.min(100, (mockWater / 3000) * 100)}%` }}
                      transition={{ type: 'spring', stiffness: 50 }}
                    >
                      <span className="text-[10px] font-bold drop-shadow-sm font-mono">
                        {Math.round((mockWater / 3000) * 100)}% da meta
                      </span>
                    </motion.div>
                  </div>

                  {/* Action Water Buttons */}
                  <div className="grid grid-cols-2 gap-2 mt-3.5">
                    <button 
                      onClick={() => setMockWater(prev => prev + 250)}
                      className="p-1.5 bg-white hover:bg-teal-5/50 border border-teal-200 hover:border-teal-400 text-slate-700 hover:text-teal-700 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3 h-3 text-teal-500" /> +Copo (250ml)
                    </button>
                    <button 
                      onClick={() => setMockWater(prev => prev + 500)}
                      className="p-1.5 bg-white hover:bg-teal-5/50 border border-teal-200 hover:border-teal-400 text-slate-700 hover:text-teal-700 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3 h-3 text-teal-500" /> +Garrafa (500ml)
                    </button>
                  </div>
                  {mockWater > 0 && (
                    <button 
                      onClick={() => setMockWater(0)}
                      className="w-full text-center text-[10px] text-slate-400 hover:text-slate-600 mt-2 block transition-colors"
                    >
                      Zerar reservatório
                    </button>
                  )}
                </div>

                {/* Weight Monitor */}
                <div className="flex justify-between items-center p-3 rounded-xl bg-slate-50 border border-slate-150">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald-500" />
                    <span className="text-xs font-bold text-slate-600">PESO ATALHO</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-sans font-extrabold text-slate-900">{mockWeight.toFixed(1)} kg</span>
                    <div className="flex flex-col">
                      <button 
                        onClick={() => setMockWeight(prev => prev + 0.2)}
                        className="p-0.5 hover:bg-slate-200 text-slate-600 rounded transition"
                      >
                        <Plus className="w-2.5 h-2.5" />
                      </button>
                      <button 
                        onClick={() => setMockWeight(prev => Math.max(30, prev - 0.2))}
                        className="p-0.5 hover:bg-slate-200 text-slate-600 rounded transition"
                      >
                        <Minus className="w-2.5 h-2.5" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-1">
                  <button
                    onClick={onEnterApp}
                    className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider rounded-lg transition-all text-center flex items-center justify-center gap-2 shadow-md shadow-emerald-600/10 cursor-pointer"
                  >
                    <span>Abrir Dashboard Completo</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. A GRANDE DOR VS A SOLUÇÃO */}
      <section className="py-20 bg-white border-y border-slate-200" id="pain-vs-solution">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-sans font-bold text-slate-900 tracking-tight">
              Por que a maioria das pessoas desiste da dieta na segunda semana?
            </h2>
            <p className="text-slate-600 mt-4 text-lg">
              Comer saudável não deveria parecer um segundo trabalho. Veja a diferença entre tentar sozinho versus o ecossistema FitLife:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
            {/* The Old Painful Way */}
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-rose-50 rounded-full -translate-y-8 translate-x-8 -z-10 opacity-60" />
              <div className="inline-flex items-center gap-2 text-rose-600 bg-rose-50 border border-rose-100 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                <X className="w-3.5 h-3.5" /> O Método Tradicional (Passado)
              </div>
              
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center text-xs font-bold">1</div>
                  <p className="text-sm text-slate-600">
                    <strong className="text-slate-900 block font-semibold">Tabelas e calculadoras chatas de papel</strong>
                    Você passa 40 minutos somando gramas, misturas e pesos manualmente antes de conseguir almoçar.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center text-xs font-bold">2</div>
                  <p className="text-sm text-slate-600">
                    <strong className="text-slate-900 block font-semibold">Desperdício e compras aleatórias</strong>
                    Vai no supermercado sem foco, compra ingredientes que estragam na geladeira ou gasta R$ 120 extras em besteiras de impulso.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center text-xs font-bold">3</div>
                  <p className="text-sm text-slate-600">
                    <strong className="text-slate-900 block font-semibold">Cansaço Mental de decidir os pratos</strong>
                    Chega às 19h exausto, não tem nada planejado e acaba cedendo ao delivery caro e gorduroso de hambúrguer por pura conveniência.
                  </p>
                </li>
              </ul>
            </div>

            {/* The FitLife Way */}
            <div className="p-8 rounded-2xl bg-indigo-900 text-white space-y-6 relative overflow-hidden shadow-xl shadow-indigo-900/10">
              <div className="absolute bottom-0 right-0 w-44 h-44 bg-indigo-800/40 rounded-full translate-y-12 translate-x-12 -z-10" />
              <div className="inline-flex items-center gap-2 text-emerald-300 bg-indigo-950 border border-indigo-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                <Check className="w-3.5 h-3.5" /> O Método Inteligente FitLife
              </div>

              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center text-xs font-bold">✓</div>
                  <p className="text-sm text-indigo-100">
                    <strong className="text-white block font-semibold">IA Que Pensa por Você</strong>
                    Diga apenas suas metas físicas e a IA do Gemini distribui um cardápio equilibrado, saboroso e realista de Segunda a Domingo instantaneamente.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center text-xs font-bold">✓</div>
                  <p className="text-sm text-indigo-100">
                    <strong className="text-white block font-semibold">Lista de Compras Pronta e Categorizada</strong>
                    O sistema soma todos os alimentos do calendário alimentar e gera uma listagem consolidada (Açougue, Hortifruti, etc) pronta para exportar pro celular.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center text-xs font-bold">✓</div>
                  <p className="text-sm text-indigo-100">
                    <strong className="text-white block font-semibold">Controle Lúdico de Hábitos</strong>
                    Maneje ingestão de água por simulações hidráulicas estimulantes e mantenha o registro semanal do peso em gráficos fluidos sem fricção.
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. BENTO GRID FEATURES KEY */}
      <section className="py-20 bg-slate-50" id="features">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-sans font-bold text-slate-900 tracking-tight">
              Recursos de altíssima conversão que simplificam sua rotina
            </h2>
            <p className="text-slate-600 mt-4 text-lg">
              Tecnologia de ponta pensada para fornecer feedback rápido e facilitar a tomada de escolhas no dia a dia.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-6 max-w-5xl mx-auto">
            
            {/* Box 1: IA Nutricionista (ColSpan 4) */}
            <div className="md:col-span-4 p-8 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between hover:shadow-lg transition-transform relative group">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold font-sans text-slate-900">IA Inteligente Integrada (Gemini)</h3>
                <p className="text-sm text-slate-600 leading-relaxed font-sans">
                  Gere combinações alimentares exclusivas para a sua semana com apenas um toque. A IA do Gemini analisa o seu gasto calórico metabólico (TDEE) sugerindo pratos realistas, nutritivos e fáceis de achar nos supermercados.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded-md uppercase">Zero Glúten</span>
                <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded-md uppercase">Calculadora Macros</span>
                <span className="px-3 py-1 bg-orange-50 text-orange-700 text-xs font-bold rounded-md uppercase">Exclusivo Gemini AI</span>
              </div>
            </div>

            {/* Box 2: Hidratação 2.0 (ColSpan 2) */}
            <div className="md:col-span-2 p-8 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between hover:shadow-lg transition-transform">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-600 flex items-center justify-center">
                  <Droplet className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold font-sans text-slate-900">Hidratação 2.0</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  Monitore seu consumo de líquidos por meio de copos e garrafas em um reservatório simulador com animação dinâmica e acompanhamento de meta!
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between text-xs font-bold text-teal-600">
                <span>Engaging UI</span>
                <Check className="w-4 h-4" />
              </div>
            </div>

            {/* Box 3: WhatsApp List (ColSpan 2) */}
            <div className="md:col-span-2 p-8 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between hover:shadow-lg transition-transform">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <Send className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold font-sans text-slate-900">Lista p/ WhatsApp</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  Exporte todo o seu cardápio de compras semanal estruturado por departamentos (Açougue, Hortifruti, Laticínios) direto para o seu WhatsApp pessoal em segundos.
                </p>
              </div>
              <div className="mt-6 text-xs text-emerald-600 font-bold uppercase flex items-center gap-1">
                <span>Prático e Integrado</span>
              </div>
            </div>

            {/* Box 4: Monitoramento Científico (ColSpan 4) */}
            <div className="md:col-span-4 p-8 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between hover:shadow-lg transition-transform">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold font-sans text-slate-900">Gráficos de Linha e Metas Metabólicas</h3>
                <p className="text-sm text-slate-600 leading-relaxed font-sans">
                  Controle matemático de BMR e TDEE atualizados na medida em que ajusta a idade ou nível de esforço do seu corpo. Registre a evolução da balança e veja as variações do peso nos gráficos dinâmicas da barra de hoje.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs text-slate-500 font-mono font-bold">Fórmulas Médicas: Mifflin-St Jeor</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. CALCULADORA DE RECOMPENSA FINANCEIRA INTERATIVA */}
      <section className="py-20 bg-indigo-950 text-white relative overflow-hidden" id="reward-calculator">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-900/40 rounded-full blur-3xl pointer-events-none -z-10" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Calc Left Text */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 text-emerald-400 bg-indigo-900/60 border border-indigo-800 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                <Calculator className="w-3.5 h-3.5" /> Simulador de Retorno de Investimento
              </div>
              <h2 className="text-3xl sm:text-4xl font-sans font-bold text-white tracking-tight leading-tight">
                Simule em tempo real quanto você pouparia esta semana
              </h2>
              <p className="text-indigo-200 text-lg leading-relaxed font-sans">
                A união inteligente de planejamento e receitas sob medida substitui os pedidos impulsivos de aplicativos de delivery e evita as compras compulsivas que estragam no fundo da despensa.
              </p>
              
              <div className="space-y-4 pt-4">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-400 text-indigo-950 flex items-center justify-center text-xs font-bold">✓</div>
                  <span className="text-indigo-100 text-sm">Gaste apenas R$ 16 por refeição feita em casa contra R$ 45+ de combos prontos.</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-400 text-indigo-950 flex items-center justify-center text-xs font-bold">✓</div>
                  <span className="text-indigo-100 text-sm">Economize até 8 horas por semana pensando em receitas e organizando listas.</span>
                </div>
              </div>
            </div>

            {/* Calc Right Box */}
            <div className="lg:col-span-6">
              <div className="bg-white text-slate-800 rounded-2xl shadow-xl p-8 border border-indigo-900 max-w-lg mx-auto">
                <h3 className="text-xl font-bold font-sans text-slate-900 mb-6 text-center border-b border-slate-100 pb-4">
                  Calculadora NutriFinanças 🪙
                </h3>

                <div className="space-y-6">
                  {/* Slider 1: Meals per week */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-sm font-semibold text-slate-700">
                      <span>Refeições planejadas ao invés de Delivery/Restaurante</span>
                      <span className="text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md font-mono text-xs">{mealsPerWeek} refeições</span>
                    </div>
                    <input 
                      type="range" 
                      min="2" 
                      max="21" 
                      step="1"
                      value={mealsPerWeek}
                      onChange={(e) => setMealsPerWeek(Number(e.target.value))}
                      className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                    />
                    <div className="flex justify-between text-[11px] text-slate-400">
                      <span>Mín: 2/semana</span>
                      <span>Máx: 21/semana</span>
                    </div>
                  </div>

                  {/* Slider 2: Average spend per meal when buying */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-sm font-semibold text-slate-700">
                      <span>Gasto médio por refeição comprada fora</span>
                      <span className="text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md font-mono text-xs font-bold">R$ {avgDeliveryCost}</span>
                    </div>
                    <input 
                      type="range" 
                      min="25" 
                      max="120" 
                      step="5"
                      value={avgDeliveryCost}
                      onChange={(e) => setAvgDeliveryCost(Number(e.target.value))}
                      className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                    />
                    <div className="flex justify-between text-[11px] text-slate-400">
                      <span>Mín: R$ 25</span>
                      <span>Máx: R$ 120</span>
                    </div>
                  </div>

                  {/* Math Savings Summary */}
                  <div className="mt-8 p-5 bg-gradient-to-r from-indigo-50 to-emerald-50 rounded-xl border border-indigo-100 space-y-4">
                    <div className="flex justify-between items-center">
                      <div className="text-xs font-bold text-slate-500 uppercase">Economia Mensal estimada:</div>
                      <div className="text-2xl font-extrabold font-sans text-emerald-600 underline decoration-indigo-200 decoration-wavy">
                        R$ {moneySavedMonthly}
                      </div>
                    </div>
                    <div className="flex justify-between items-center pt-2.5 border-t border-slate-200/50">
                      <div className="text-xs font-bold text-slate-500 uppercase">Tempo livre poupado:</div>
                      <div className="text-sm font-bold font-mono text-indigo-700 flex items-center gap-1">
                        <Clock className="w-4 h-4" /> ~{timeSavedHours} horas de estresse poupadas/mês
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <button
                      onClick={onEnterApp}
                      className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg transition-transform font-sans text-center text-sm uppercase tracking-wide cursor-pointer flex items-center justify-center gap-2"
                    >
                      <span>Economizar Dinheiro Agora</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <span className="text-[11px] text-slate-400 mt-2 block text-center">
                      *Cálculo assume R$ 16 médios de custo de ingredientes de hortifruti/açougue por refeição caseira.
                    </span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. TABELA DE PREÇOS (PLANOS DE ACESSO) */}
      <section className="py-20 bg-slate-50 border-t border-slate-200" id="pricing">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-sans font-bold text-slate-900 tracking-tight">
              Um valor irrisório comparado ao que você vai economizar
            </h2>
            <p className="text-slate-600 mt-4 text-lg">
              Escolha o plano que melhor se encaixa no seu orçamento e tenha acesso imediato aos conselhos de IA do Gemini.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto items-stretch">
            
            {/* Plane 1: Mensal */}
            <div className="bg-white rounded-2xl p-8 border border-slate-200 flex flex-col justify-between relative hover:shadow-md transition">
              <div>
                <h4 className="text-lg font-bold text-slate-800 font-sans">Acesso Mensal</h4>
                <p className="text-xs text-slate-400 mt-1">Ideal para testar as rotinas rápidas</p>
                
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold font-sans text-slate-900">R$ 29,90</span>
                  <span className="text-slate-400 text-sm">/mês</span>
                </div>

                <ul className="mt-8 space-y-4 text-xs font-semibold text-slate-600">
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-emerald-500" /> Calculador Científico TDEE/BMR
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-emerald-500" /> Reservatório Hidratação 2.0
                  </li>
                  <li className="flex items-center gap-2.5 text-slate-400 line-through">
                    <X className="w-4 h-4 text-slate-300" /> Reorganização inteligente ilimitada
                  </li>
                  <li className="flex items-center gap-2.5 text-slate-400 line-through">
                    <X className="w-4 h-4 text-slate-300" /> Consultor nutricional de IA dedicado
                  </li>
                </ul>
              </div>

              <div className="mt-8">
                <button 
                  onClick={onEnterApp}
                  className="w-full py-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider text-center cursor-pointer transition font-sans"
                >
                  Selecionar Plano Mensal
                </button>
              </div>
            </div>

            {/* Plane 2: Anual (Mais Vendido / Destaque) */}
            <div className="bg-indigo-900 text-white rounded-3xl p-8 border-2 border-indigo-500 flex flex-col justify-between relative shadow-xl shadow-indigo-950/20 transform scale-[1.03] lg:scale-[1.05] z-10 overflow-hidden">
              <div className="absolute top-0 right-0 bg-gradient-to-l from-emerald-500 to-teal-400 text-indigo-950 text-[10px] font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-bl-xl font-mono flex items-center gap-1">
                <Award className="w-3.5 h-3.5 fill-indigo-950" /> Mais Vendido - Economia 40%
              </div>

              <div>
                <h4 className="text-lg font-bold text-white font-sans mt-2">Acesso Anual Premium</h4>
                <p className="text-xs text-indigo-200 mt-1">Acesso irrestrito a todas as recomendações de IA</p>
                
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-5xl font-extrabold font-sans text-white underline decoration-emerald-400 decoration-2">R$ 12,90</span>
                  <span className="text-indigo-200 text-sm">/mês equivalentes</span>
                </div>
                <div className="text-[10px] text-emerald-300 font-bold mt-1 uppercase tracking-tight">
                  Cobrado em uma parcela anual de R$ 154,80
                </div>

                <ul className="mt-8 space-y-4 text-xs font-semibold text-indigo-100">
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400" /> Calculador Avançado TDEE/BMR
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400" /> Hidratação Simulada 2.0 Integrada
                  </li>
                  <li className="flex items-center gap-2.5 text-emerald-300 font-bold">
                    <Check className="w-4 h-4 text-emerald-400" /> Consultor IA do Gemini Otimizado
                  </li>
                  <li className="flex items-center gap-2.5 text-emerald-300 font-bold">
                    <Check className="w-4 h-4 text-emerald-400" /> Redistribuição Exclusiva em 1 clique
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400" /> Exportação Automática pro WhatsApp
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400" /> Liberação vitalícia de novas atualizações
                  </li>
                </ul>
              </div>

              <div className="mt-8">
                <button 
                  onClick={onEnterApp}
                  className="w-full py-3.5 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-400 text-indigo-950 font-black text-xs uppercase tracking-widest text-center shadow-lg shadow-emerald-400/20 hover:scale-105 active:scale-95 transition cursor-pointer font-sans"
                >
                  Garantir Oferta e Acessar IA
                </button>
              </div>
            </div>

            {/* Plane 3: Semestral */}
            <div className="bg-white rounded-2xl p-8 border border-slate-200 flex flex-col justify-between relative hover:shadow-md transition">
              <div>
                <h4 className="text-lg font-bold text-slate-800 font-sans">Acesso Semestral</h4>
                <p className="text-xs text-slate-400 mt-1">Intermediário para foco de curto prazo</p>
                
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold font-sans text-slate-900">R$ 19,90</span>
                  <span className="text-slate-400 text-sm">/mês</span>
                </div>
                <div className="text-[10px] text-slate-400 mt-1">
                  Cobrado R$ 119,40 a cada 6 meses
                </div>

                <ul className="mt-8 space-y-4 text-xs font-semibold text-slate-600">
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-emerald-500" /> Calculador Científico TDEE/BMR
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-emerald-500" /> Reservatório Hidratação 2.0
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-emerald-500" /> Exportação Automática WhatsApp
                  </li>
                  <li className="flex items-center gap-2.5 text-slate-400 line-through">
                    <X className="w-4 h-4 text-slate-300" /> Novas atualizações de código grátis
                  </li>
                </ul>
              </div>

              <div className="mt-8">
                <button 
                  onClick={onEnterApp}
                  className="w-full py-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider text-center cursor-pointer transition font-sans"
                >
                  Selecionar Plano Semestral
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. PERGUNTAS FREQUENTES (FAQ ACCORDION) */}
      <section className="py-20 bg-white border-t border-slate-200" id="faq">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-sans font-bold text-slate-900 tracking-tight flex items-center justify-center gap-2">
              <HelpCircle className="w-8 h-8 text-indigo-600" /> Dúvidas Frequentes Respondidas
            </h2>
            <p className="text-slate-500 mt-3 text-sm">
              Tudo o que você precisa saber para começar com confiança.
            </p>
          </div>

          <div className="space-y-4 max-w-2xl mx-auto">
            {faqs.map((faq, idx) => (
              <div 
                key={idx} 
                className="rounded-xl border border-slate-200 overflow-hidden bg-slate-50/50 transition-colors"
                id={`faq-item-${idx}`}
              >
                <button
                  onClick={() => handleFAQToggle(idx)}
                  className="w-full p-5 text-left font-bold text-slate-800 text-sm hover:bg-slate-100/50 transition-colors flex items-center justify-between cursor-pointer font-sans"
                >
                  <span>{faq.q}</span>
                  <motion.span
                    animate={{ rotate: activeFaq === idx ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-indigo-600 block flex-shrink-0 ml-4 font-extrabold text-base"
                  >
                    ↓
                  </motion.span>
                </button>

                <AnimatePresence>
                  {activeFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="border-t border-slate-200 bg-white"
                    >
                      <div className="p-5 text-slate-600 text-xs leading-relaxed font-sans">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. RODAPÉ INSTITUCIONAL PARCEIRO */}
      <footer className="bg-slate-900 text-slate-400 py-16 border-t border-slate-850" id="landing-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Trust indicators */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 border-b border-slate-800 text-center md:text-left">
            <div className="flex flex-col md:flex-row items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-emerald-400">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white text-sm font-bold font-sans">Garantia Nutricional Incondicional</h4>
                <p className="text-xs mt-1 text-slate-500">Teste as receitas por 7 dias, se não gostar devolvemos tudo.</p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-teal-400">
                <Lock className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white text-sm font-bold font-sans">Segurança SSL Avançada</h4>
                <p className="text-xs mt-1 text-slate-500">Pagamento criptografado protegido pelas melhores parcerias.</p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-indigo-400">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white text-sm font-bold font-sans">Privacidade de Dados Assegurada</h4>
                <p className="text-xs mt-1 text-slate-500 font-sans">Seus números corporais de peso e bio-metas não são compartilhados.</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-extrabold text-sm">FP</div>
                <span className="text-white font-bold font-sans tracking-tight">FitLife Planner</span>
              </div>
              <p className="text-xs text-slate-500">
                © 2026 FitLife Planner Inteligência Artificial Ltda. Todos os direitos reservados.
              </p>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-slate-500 justify-center">
              <button onClick={onEnterApp} className="hover:text-white transition">Acessar App Demo</button>
              <span className="text-slate-800">|</span>
              <a href="#reward-calculator" className="hover:text-white transition">Calculadora</a>
              <span className="text-slate-800">|</span>
              <a href="#pricing" className="hover:text-white transition">Planos</a>
              <span className="text-slate-800">|</span>
              <a href="#faq" className="hover:text-white transition">FAQ</a>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
}
