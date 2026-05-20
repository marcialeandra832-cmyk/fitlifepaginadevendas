import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  UserProfile, 
  WeeklyPlan, 
  Recipe, 
  WeightEntry, 
  MealType, 
  DayOfWeek, 
  DietType,
  Meal,
  ActivityLevel,
  Goal
} from '../types';
import { 
  INITIAL_PROFILE, 
  INITIAL_WEIGHT_HISTORY, 
  INITIAL_RECIPES, 
  INITIAL_WEEKLY_PLAN 
} from '../data/defaultData';
import { 
  Sparkles, 
  User, 
  Calendar, 
  BookOpen, 
  ShoppingCart, 
  Flame, 
  Droplet, 
  TrendingUp, 
  Activity, 
  ShieldCheck, 
  Plus, 
  Trash2, 
  Send, 
  Edit, 
  Check, 
  ChevronRight, 
  ChevronDown, 
  Undo,
  Info,
  Loader2,
  CheckCircle,
  Clock,
  Heart
} from 'lucide-react';

interface FitLifeAppProps {
  onBackToLanding: () => void;
}

export default function FitLifeApp({ onBackToLanding }: FitLifeAppProps) {
  // --- STATE PERSISTENCE IN LOCAL STORAGE ---
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('fitlife_profile');
    return saved ? JSON.parse(saved) : INITIAL_PROFILE;
  });

  const [weightHistory, setWeightHistory] = useState<WeightEntry[]>(() => {
    const saved = localStorage.getItem('fitlife_weight_history');
    return saved ? JSON.parse(saved) : INITIAL_WEIGHT_HISTORY;
  });

  const [recipes, setRecipes] = useState<Recipe[]>(() => {
    const saved = localStorage.getItem('fitlife_recipes');
    return saved ? JSON.parse(saved) : INITIAL_RECIPES;
  });

  const [weeklyPlan, setWeeklyPlan] = useState<WeeklyPlan>(() => {
    const saved = localStorage.getItem('fitlife_weekly_plan');
    return saved ? JSON.parse(saved) : INITIAL_WEEKLY_PLAN;
  });

  const [waterIntake, setWaterIntake] = useState<number>(() => {
    const saved = localStorage.getItem('fitlife_water_intake');
    return saved ? Number(saved) : 1250; // default 1250 ml for today
  });

  const [checkedIngredients, setCheckedIngredients] = useState<string[]>(() => {
    const saved = localStorage.getItem('fitlife_checked_ingredients');
    return saved ? JSON.parse(saved) : [];
  });

  // Saving states to localStorage when edited
  useEffect(() => {
    localStorage.setItem('fitlife_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('fitlife_weight_history', JSON.stringify(weightHistory));
  }, [weightHistory]);

  useEffect(() => {
    localStorage.setItem('fitlife_recipes', JSON.stringify(recipes));
  }, [recipes]);

  useEffect(() => {
    localStorage.setItem('fitlife_weekly_plan', JSON.stringify(weeklyPlan));
  }, [weeklyPlan]);

  useEffect(() => {
    localStorage.setItem('fitlife_water_intake', String(waterIntake));
  }, [waterIntake]);

  useEffect(() => {
    localStorage.setItem('fitlife_checked_ingredients', JSON.stringify(checkedIngredients));
  }, [checkedIngredients]);

  // --- NAVIGATION STATES ---
  // Tabs: 'dashboard' (Hoje), 'perfil' (Personalização), 'planejador' (Calendário), 'receitas' (Biblioteca), 'compras' (Lista)
  const [activeTab, setActiveTab] = useState<'dashboard' | 'perfil' | 'planejador' | 'receitas' | 'compras'>('dashboard');

  // --- INTERACTION MODALS / FORMS ---
  const [userGender, setUserGender] = useState<'masculino' | 'feminino'>('feminino');
  
  // Weights inputs states
  const [newWeightInput, setNewWeightInput] = useState<string>('');
  
  // Weekly meal structure edit states
  const [editingCell, setEditingCell] = useState<{ day: DayOfWeek, type: MealType } | null>(null);
  const [editingMealName, setEditingMealName] = useState<string>('');
  const [editingCalories, setEditingCalories] = useState<number>(0);
  const [editingProtein, setEditingProtein] = useState<number>(0);
  const [editingCarbs, setEditingCarbs] = useState<number>(0);
  const [editingFat, setEditingFat] = useState<number>(0);
  const [editingIngredientsText, setEditingIngredientsText] = useState<string>('');

  // AI loading status representation
  const [isAiPlanLoading, setIsAiPlanLoading] = useState<boolean>(false);
  const [isAiRecipeLoading, setIsAiRecipeLoading] = useState<boolean>(false);
  const [aiRecipePrompt, setAiRecipePrompt] = useState<string>('');
  const [aiRecipeDietFilter, setAiRecipeDietFilter] = useState<DietType>('todos');
  const [globalMessage, setGlobalMessage] = useState<{ type: 'success' | 'error' | 'info'; text: string } | null>(null);

  // Manual Recipe Add Modal/Form
  const [showAddRecipeForm, setShowAddRecipeForm] = useState<boolean>(false);
  const [manualRecipeName, setManualRecipeName] = useState<string>('');
  const [manualRecipeDiet, setManualRecipeDiet] = useState<DietType>('todos');
  const [manualRecipeCalories, setManualRecipeCalories] = useState<number>(300);
  const [manualRecipeProtein, setManualRecipeProtein] = useState<number>(20);
  const [manualRecipeCarbs, setManualRecipeCarbs] = useState<number>(30);
  const [manualRecipeFat, setManualRecipeFat] = useState<number>(8);
  const [manualRecipeIngredients, setManualRecipeIngredients] = useState<string>('');
  const [manualRecipeInstructions, setManualRecipeInstructions] = useState<string>('');

  // Active Recipes Search/Filter Type
  const [activeRecipeFilter, setActiveRecipeFilter] = useState<DietType>('todos');

  // Active Day in Dashboard to show calorie details
  const [selectedDashboardDay, setSelectedDashboardDay] = useState<DayOfWeek>('Segunda');

  // Clear server messages automatically
  useEffect(() => {
    if (globalMessage) {
      const timer = setTimeout(() => {
        setGlobalMessage(null);
      }, 6000);
      return () => clearTimeout(timer);
    }
  }, [globalMessage]);

  // --- AUTOMATIC METABOLIC FORMULA CALCULATORS ---
  const calculateMetabolism = (
    age: number, 
    weight: number, 
    height: number, 
    gender: 'masculino' | 'feminino', 
    activity: ActivityLevel, 
    goal: Goal
  ) => {
    // Harris-Benedict / Mifflin-St Jeor scientifically validated calculations
    const bmrValue = 10 * weight + 6.25 * height - 5 * age + (gender === 'masculino' ? 5 : -161);
    
    // activity multiplier
    const multipliers = {
      sedentario: 1.25, // minimal movement
      moderado: 1.45,   // 3 days/week gym
      ativo: 1.65,      // daily exercise
      muito_ativo: 1.85 // intense work + exercise
    };
    
    const baseTdee = bmrValue * multipliers[activity];

    // goal adjustment
    let finalTdee = baseTdee;
    if (goal === 'perda') {
      finalTdee = baseTdee - 450; // calorie deficit
    } else if (goal === 'hipertrofia') {
      finalTdee = baseTdee + 350; // calorie surplus
    }

    return {
      bmr: Math.round(bmrValue),
      tdee: Math.round(finalTdee)
    };
  };

  // Re-calculate profile TDEE/BMR when base dimensions change
  const handleBioChange = (key: keyof UserProfile, value: any) => {
    const updatedProfile = { ...profile, [key]: value };
    const { bmr, tdee } = calculateMetabolism(
      updatedProfile.age,
      updatedProfile.weight,
      updatedProfile.height,
      userGender,
      updatedProfile.activityLevel,
      updatedProfile.goal
    );
    setProfile({
      ...updatedProfile,
      bmr,
      tdee
    });
  };

  const handleGenderToggle = (newGender: 'masculino' | 'feminino') => {
    setUserGender(newGender);
    const { bmr, tdee } = calculateMetabolism(
      profile.age,
      profile.weight,
      profile.height,
      newGender,
      profile.activityLevel,
      profile.goal
    );
    setProfile(prev => ({
      ...prev,
      bmr,
      tdee
    }));
  };

  // --- REGISTER WEIGHTS ---
  const handleAddWeight = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseFloat(newWeightInput);
    if (isNaN(parsed) || parsed <= 15) {
      setGlobalMessage({ type: 'error', text: 'Por favor, insira um peso válido superior a 15kg.' });
      return;
    }

    const todayStr = new Date().toISOString().split('T')[0];
    
    // Check if we already registered today
    const exists = weightHistory.some(w => w.date === todayStr);
    let updatedHistory: WeightEntry[] = [];
    if (exists) {
      updatedHistory = weightHistory.map(w => w.date === todayStr ? { ...w, weight: parsed } : w);
    } else {
      updatedHistory = [...weightHistory, { date: todayStr, weight: parsed }].sort((a,b) => a.date.localeCompare(b.date));
    }

    setWeightHistory(updatedHistory);
    setProfile(prev => ({
      ...prev,
      weight: parsed
    }));
    
    // trigger metabolic update automatically on weights registration
    const { bmr, tdee } = calculateMetabolism(
      profile.age,
      parsed,
      profile.height,
      userGender,
      profile.activityLevel,
      profile.goal
    );
    setProfile(prev => ({
      ...prev,
      weight: parsed,
      bmr,
      tdee
    }));

    setNewWeightInput('');
    setGlobalMessage({ type: 'success', text: `Peso de ${parsed}kg registrado com sucesso! Suas metas metabólicas diárias foram balanceadas.` });
  };

  // Delete weight registers
  const handleDeleteWeight = (dateStr: string) => {
    if (weightHistory.length <= 1) {
      setGlobalMessage({ type: 'error', text: 'Mantenha pelo menos um registro clássico de peso de histórico.' });
      return;
    }
    setWeightHistory(prev => prev.filter(w => w.date !== dateStr));
    setGlobalMessage({ type: 'info', text: 'Histórico de pesagem excluído.' });
  };

  // --- EDIT INDIVIDUAL MEAL CELL ---
  const handleOpenEditCell = (day: DayOfWeek, type: MealType) => {
    const meal = weeklyPlan[day][type];
    setEditingCell({ day, type });
    setEditingMealName(meal.name);
    setEditingCalories(meal.calories);
    setEditingProtein(meal.protein);
    setEditingCarbs(meal.carbs);
    setEditingFat(meal.fat);
    setEditingIngredientsText(meal.ingredients.join(', '));
  };

  const handleSaveCellChanges = () => {
    if (!editingCell) return;
    const { day, type } = editingCell;

    const updatedMeal: Meal = {
      id: weeklyPlan[day][type].id || `meal_${Date.now()}`,
      name: editingMealName.trim() || 'Menu Refeição',
      calories: Math.max(0, editingCalories),
      protein: Math.max(0, editingProtein),
      carbs: Math.max(0, editingCarbs),
      fat: Math.max(0, editingFat),
      ingredients: editingIngredientsText.split(',').map(i => i.trim()).filter(i => i !== '')
    };

    setWeeklyPlan(prev => ({
      ...prev,
      [day]: {
        ...prev[day],
        [type]: updatedMeal
      }
    }));

    setEditingCell(null);
    setGlobalMessage({ type: 'success', text: `Refeição '${updatedMeal.name}' de ${day} alterada com sucesso!` });
  };

  // --- SERVER SIDE GEMINI AI API: GENERATE WEEKLY PLAN ---
  const handleGenerateAiWeeklyPlan = async () => {
    setIsAiPlanLoading(true);
    setGlobalMessage({ type: 'info', text: 'Estabelecendo conexão segura com a IA do Gemini. Montando seu planejamento personalizado...' });
    
    try {
      const response = await fetch('/api/generate-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Falha na requisição para o servidor.');
      }

      const generatedPlan = await response.json();
      
      // Perform simple validation on generated schema format
      const requiredDays: DayOfWeek[] = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];
      let isValidSchema = true;
      for (const d of requiredDays) {
        if (!generatedPlan[d] || !generatedPlan[d].cafe || !generatedPlan[d].almoco || !generatedPlan[d].lanche || !generatedPlan[d].jantar) {
          isValidSchema = false;
          break;
        }
      }

      if (isValidSchema) {
        setWeeklyPlan(generatedPlan);
        setCheckedIngredients([]); // reset checked list as ingredients refreshed
        setGlobalMessage({ 
          type: 'success', 
          text: `Parabéns! O Gemini AI sincronizou seu plano de Segunda a Domingo perfeitamente com sua meta de ${profile.goal === 'perda' ? 'perda de gordura de ' : profile.goal === 'hipertrofia' ? 'hipertrofia de ' : 'manutenção de '} ${profile.tdee}kcal diárias.`
        });
      } else {
        throw new Error('A resposta da inteligência artificial retornou em um formato inesperado. Tente novamente.');
      }

    } catch (err: any) {
      console.error(err);
      setGlobalMessage({ 
        type: 'error', 
        text: err.message || 'Erro de comunicação. Por favor verifique sua chave de acesso em Secrets.' 
      });
    } finally {
      setIsAiPlanLoading(false);
    }
  };

  // --- SERVER SIDE GEMINI AI API: SUGGEST A NEW RECIPE ---
  const handleGenerateAiRecipe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiRecipePrompt.trim()) {
      setGlobalMessage({ type: 'error', text: 'Por favor, escreva o que você deseja na receita (ex: almôndegas rápidas de forno).' });
      return;
    }

    setIsAiRecipeLoading(true);
    setGlobalMessage({ type: 'info', text: 'O Chef Gemini IA está criando sua receita fit exclusiva...' });

    try {
      // Calculate target based on profile goals or general defaults
      const caloriesTarget = profile.goal === 'perda' ? 320 : profile.goal === 'hipertrofia' ? 550 : 420;
      const response = await fetch('/api/generate-recipe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          diet: aiRecipeDietFilter,
          prompt: aiRecipePrompt,
          caloriesGoal: caloriesTarget
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Não foi possível gerar a receita.');
      }

      const generatedRecipe = await response.json();
      
      const newRecipeObj: Recipe = {
        id: `rec_ai_${Date.now()}`,
        name: generatedRecipe.name || 'Receita IA Personalizada',
        ingredients: generatedRecipe.ingredients || ['Ingredientes sugeridos'],
        instructions: generatedRecipe.instructions || 'Modo de preparo gerado pela inteligência artificial.',
        dietType: generatedRecipe.dietType || aiRecipeDietFilter,
        calories: Number(generatedRecipe.calories) || caloriesTarget,
        protein: Number(generatedRecipe.protein) || 20,
        carbs: Number(generatedRecipe.carbs) || 30,
        fat: Number(generatedRecipe.fat) || 10,
        isAiGenerated: true
      };

      setRecipes(prev => [newRecipeObj, ...prev]);
      setActiveRecipeFilter(aiRecipeDietFilter); // switch to the diet of generated recipe
      setAiRecipePrompt('');
      setGlobalMessage({
        type: 'success',
        text: `Receita "${newRecipeObj.name}" criada com sucesso! Adicionada à biblioteca.`
      });

    } catch (err: any) {
      console.error(err);
      setGlobalMessage({ type: 'error', text: err.message || 'Erro ao gerar receita via IA.' });
    } finally {
      setIsAiRecipeLoading(false);
    }
  };

  // --- MANUAL RECIPE ADDITION ---
  const handleCreateManualRecipe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualRecipeName.trim()) {
      setGlobalMessage({ type: 'error', text: 'Digite o nome da sua receita.' });
      return;
    }

    const newRecipeObj: Recipe = {
      id: `manual_${Date.now()}`,
      name: manualRecipeName.trim(),
      ingredients: manualRecipeIngredients.split(',').map(i => i.trim()).filter(i => i !== ''),
      instructions: manualRecipeInstructions.trim() || 'Preparo rápido a gosto.',
      dietType: manualRecipeDiet,
      calories: Math.max(0, manualRecipeCalories),
      protein: Math.max(0, manualRecipeProtein),
      carbs: Math.max(0, manualRecipeCarbs),
      fat: Math.max(0, manualRecipeFat)
    };

    setRecipes(prev => [newRecipeObj, ...prev]);
    setShowAddRecipeForm(false);
    
    // Reset manual adding form fields
    setManualRecipeName('');
    setManualRecipeIngredients('');
    setManualRecipeInstructions('');
    
    setGlobalMessage({ type: 'success', text: `Receita caseira "${newRecipeObj.name}" salva com sucesso na sua biblioteca!` });
  };

  const handleDeleteRecipe = (id: string, name: string) => {
    setRecipes(prev => prev.filter(r => r.id !== id));
    setGlobalMessage({ type: 'info', text: `Receita "${name}" removida da biblioteca.` });
  };

  // --- AUTOMATIC SHOPPING LIST COMPILER ---
  const compileShoppingList = () => {
    const list: { name: string; checked: boolean; category: 'Açougue' | 'Hortifruti' | 'Laticínios' | 'Outros' }[] = [];
    const addedItemsSet = new Set<string>();

    const requiredCategory = (ingredientText: string): 'Açougue' | 'Hortifruti' | 'Laticínios' | 'Outros' => {
      const text = ingredientText.toLowerCase();
      // Simple smart parsing logic
      if (
        text.includes('ovo') || 
        text.includes('clara') || 
        text.includes('carne') || 
        text.includes('frango') || 
        text.includes('patinho') || 
        text.includes('file') || 
        text.includes('tilápia') || 
        text.includes('atum') || 
        text.includes('peixe') || 
        text.includes('salmão') || 
        text.includes('lombo') || 
        text.includes('bife') ||
        text.includes('whey') ||
        text.includes('proteína')
      ) {
        return 'Açougue';
      }
      if (
        text.includes('banana') || 
        text.includes('morango') || 
        text.includes('maçã') || 
        text.includes('tomate') || 
        text.includes('abóbora') || 
        text.includes('cebola') || 
        text.includes('folhas') || 
        text.includes('vagem') || 
        text.includes('abobrinha') || 
        text.includes('aspargos') || 
        text.includes('brócolis') || 
        text.includes('cenoura') || 
        text.includes('espinafre') || 
        text.includes('batata') || 
        text.includes('abacate') || 
        text.includes('limão') || 
        text.includes('pepino') ||
        text.includes('coentro') ||
        text.includes('salsa') ||
        text.includes('fruta') ||
        text.includes('damasco') ||
        text.includes('azeitona')
      ) {
        return 'Hortifruti';
      }
      if (
        text.includes('queijo') || 
        text.includes('cottage') || 
        text.includes('ricota') || 
        text.includes('iogurte') || 
        text.includes('leite') || 
        text.includes('manteiga') || 
        text.includes('creme de leite') || 
        text.includes('requeijão')
      ) {
        return 'Laticínios';
      }
      return 'Outros';
    };

    // Iterate day by day, meal by meal
    Object.keys(weeklyPlan).forEach((day) => {
      const dayMeals = weeklyPlan[day as DayOfWeek];
      Object.keys(dayMeals).forEach((mealType) => {
        const meal = dayMeals[mealType as MealType];
        if (meal && meal.ingredients) {
          meal.ingredients.forEach(i => {
            const cleanIng = i.trim();
            if (cleanIng && !addedItemsSet.has(cleanIng.toLowerCase())) {
              addedItemsSet.add(cleanIng.toLowerCase());
              const cat = requiredCategory(cleanIng);
              list.push({
                name: cleanIng,
                checked: checkedIngredients.includes(cleanIng.toLowerCase()),
                category: cat
              });
            }
          });
        }
      });
    });

    return list;
  };

  const compiledShoppingList = compileShoppingList();

  const handleToggleIngredientCheck = (ingredientName: string) => {
    const key = ingredientName.toLowerCase();
    if (checkedIngredients.includes(key)) {
      setCheckedIngredients(prev => prev.filter(c => c !== key));
    } else {
      setCheckedIngredients(prev => [...prev, key]);
    }
  };

  // --- WHATSAPP EXPORTER DIRECT ---
  const handleExportToWhatsApp = () => {
    const uncheckedList = compiledShoppingList.filter(item => !item.checked);
    if (uncheckedList.length === 0) {
      setGlobalMessage({ type: 'info', text: 'Sua lista de compras está 100% concluída! Nada para exportar.' });
      return;
    }

    let messageText = `🛒 *Lista de Mercado Otimizada - FitLife Planner* \n`;
    messageText += `Foco Atual: *${profile.goal === 'perda' ? 'Perda de Peso' : profile.goal === 'hipertrofia' ? 'Hipertrofia' : 'Manutenção'}* (${profile.tdee} kcal diárias)\n\n`;

    const categories: ('Açougue' | 'Hortifruti' | 'Laticínios' | 'Outros')[] = ['Açougue', 'Hortifruti', 'Laticínios', 'Outros'];
    
    categories.forEach(cat => {
      const cItems = uncheckedList.filter(item => item.category === cat);
      if (cItems.length > 0) {
        messageText += `*📍 ${cat.toUpperCase()}*\n`;
        cItems.forEach(item => {
          messageText += ` □ ${item.name}\n`;
        });
        messageText += `\n`;
      }
    });

    messageText += `_Gerado automaticamente pelo meu assistente FitLife Planner_ ⚡`;

    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(messageText)}`, '_blank');
    setGlobalMessage({ type: 'success', text: 'Lista formatada pronta! Redirecionando para o WhatsApp...' });
  };

  // --- REAL DIAGNOSTIC COMPUTATIONS ON STATE FOR MEAL TARGETS ---
  // To update dashboard calorie counters
  const dailyMealsForSelectedDay = weeklyPlan[selectedDashboardDay];
  const totalDayCalories = (Object.values(dailyMealsForSelectedDay) as Meal[]).reduce((acc, m) => acc + (m.calories || 0), 0);
  const totalDayProtein = (Object.values(dailyMealsForSelectedDay) as Meal[]).reduce((acc, m) => acc + (m.protein || 0), 0);
  const totalDayCarbs = (Object.values(dailyMealsForSelectedDay) as Meal[]).reduce((acc, m) => acc + (m.carbs || 0), 0);
  const totalDayFat = (Object.values(dailyMealsForSelectedDay) as Meal[]).reduce((acc, m) => acc + (m.fat || 0), 0);

  // Targets grams based on TDEE (approximate distribution: 40% carbs, 30% protein, 30% fat)
  const targetProteinGrams = Math.round((profile.tdee * 0.3) / 4);
  const targetCarbsGrams = Math.round((profile.tdee * 0.4) / 4);
  const targetFatGrams = Math.round((profile.tdee * 0.3) / 9);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans relative" id="fitlife-client-application">
      
      {/* 1. APP BAR HEADER */}
      <header className="bg-slate-950 border-b border-slate-800 py-3 px-4 sm:px-6 sticky top-0 z-40 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
          
          <div className="flex items-center gap-2.5">
            <div className="w-9.5 h-9.5 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-black text-base shadow-md shadow-indigo-600/20">
              FP
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-bold font-sans tracking-tight text-white leading-none">FitLife Planner</h1>
                <span className="bg-indigo-900/60 border border-indigo-700/50 text-indigo-300 text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded uppercase">
                  v2.0 Demo
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-sans mt-0.5">Sua central unificada de saúde integrada</p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <button
              onClick={onBackToLanding}
              className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
            >
              <Undo className="w-3.5 h-3.5" />
              <span>Voltar para Vendas</span>
            </button>

            <button
              onClick={handleGenerateAiWeeklyPlan}
              disabled={isAiPlanLoading}
              className="px-4 py-2 bg-gradient-to-r from-orange-500 to-indigo-600 hover:tracking-wide text-white font-bold text-xs uppercase rounded-lg flex items-center gap-1.5 shadow-lg shadow-indigo-600/10 disabled:opacity-50 disabled:pointer-events-none transition-all cursor-pointer"
            >
              {isAiPlanLoading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Gerando Menu IA...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>IA Redistribuir Menu</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* GLOBAL DISMISSABLE STATUS BANNER */}
      <AnimatePresence>
        {globalMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 right-4 left-4 sm:left-auto sm:w-96 z-50 shadow-2xl"
          >
            <div className={`p-4 rounded-xl border flex items-start gap-3 backdrop-blur-md ${
              globalMessage.type === 'success' 
                ? 'bg-emerald-950/90 border-emerald-500/50 text-emerald-100' 
                : globalMessage.type === 'error'
                ? 'bg-rose-950/90 border-rose-500/50 text-rose-100'
                : 'bg-indigo-950/90 border-indigo-500/50 text-indigo-100'
            }`}>
              <Info className="w-5 h-5 flex-shrink-0" />
              <div className="flex-1">
                <h4 className="text-xs font-black uppercase tracking-wider">Aviso do Sistema</h4>
                <p className="text-xs mt-1 leading-relaxed">{globalMessage.text}</p>
              </div>
              <button onClick={() => setGlobalMessage(null)} className="text-lg leading-none hover:opacity-75 font-semibold">×</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* 2. SIDEBAR NAVIGATION CONTROLS */}
        <aside className="lg:col-span-3 space-y-6">
          <div className="bg-slate-950 rounded-2xl p-4 border border-slate-800 space-y-3.5">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-2 block">
              Menu de Módulos
            </span>

            <nav className="space-y-1.5">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`w-full text-left px-4 py-3 rounded-xl flex items-center justify-between text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'dashboard' 
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10' 
                    : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                }`}
                id="tab-btn-dashboard"
              >
                <div className="flex items-center gap-2.5">
                  <Activity className="w-4 h-4" />
                  <span>Central de Hoje</span>
                </div>
                {activeTab !== 'dashboard' && <ChevronRight className="w-3.5 h-3.5 opacity-40" />}
              </button>

              <button
                onClick={() => setActiveTab('perfil')}
                className={`w-full text-left px-4 py-3 rounded-xl flex items-center justify-between text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'perfil' 
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10' 
                    : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                }`}
                id="tab-btn-perfil"
              >
                <div className="flex items-center gap-2.5">
                  <User className="w-4 h-4" />
                  <span>Meu Perfil (Metabolismo)</span>
                </div>
                {activeTab !== 'perfil' && <ChevronRight className="w-3.5 h-3.5 opacity-40" />}
              </button>

              <button
                onClick={() => setActiveTab('planejador')}
                className={`w-full text-left px-4 py-3 rounded-xl flex items-center justify-between text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'planejador' 
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10' 
                    : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                }`}
                id="tab-btn-planejador"
              >
                <div className="flex items-center gap-2.5">
                  <Calendar className="w-4 h-4" />
                  <span>Planilha Alimentar</span>
                </div>
                {activeTab !== 'planejador' && <ChevronRight className="w-3.5 h-3.5 opacity-40" />}
              </button>

              <button
                onClick={() => setActiveTab('receitas')}
                className={`w-full text-left px-4 py-3 rounded-xl flex items-center justify-between text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'receitas' 
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10' 
                    : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                }`}
                id="tab-btn-receitas"
              >
                <div className="flex items-center gap-2.5">
                  <BookOpen className="w-4 h-4" />
                  <span>Receitas Otimizadas</span>
                </div>
                {activeTab !== 'receitas' && <ChevronRight className="w-3.5 h-3.5 opacity-40" />}
              </button>

              <button
                onClick={() => setActiveTab('compras')}
                className={`w-full text-left px-4 py-3 rounded-xl flex items-center justify-between text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'compras' 
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10' 
                    : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                }`}
                id="tab-btn-compras"
              >
                <div className="flex items-center gap-2.5">
                  <ShoppingCart className="w-4 h-4" />
                  <span>Lista de Compras</span>
                </div>
                <span className="bg-emerald-950 text-emerald-400 border border-emerald-500/30 text-[10px] font-mono px-2 py-0.5 rounded-full font-bold">
                  {compiledShoppingList.filter(i => !i.checked).length} itens
                </span>
              </button>
            </nav>
          </div>

          {/* Quick Profile Summary Card in Side */}
          <div className="bg-slate-950 rounded-2xl p-5 border border-slate-800 space-y-4">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">Status Corporal</span>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold">
                {profile.name ? profile.name.charAt(0).toUpperCase() : 'U'}
              </div>
              <div>
                <h4 className="text-sm font-bold text-white leading-tight">{profile.name || 'Usuário'}</h4>
                <p className="text-[11px] text-slate-400">{profile.age} anos • {profile.height} cm</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2 text-center text-xs border-t border-slate-900">
              <div className="bg-slate-900/50 p-2 rounded-lg border border-slate-850">
                <span className="text-[9px] text-slate-500 uppercase font-black block">PESO ATUAL</span>
                <span className="text-sm font-extrabold text-indigo-400 mt-0.5 block">{profile.weight} kg</span>
              </div>
              <div className="bg-slate-900/50 p-2 rounded-lg border border-slate-850">
                <span className="text-[9px] text-slate-500 uppercase font-black block">META TDEE</span>
                <span className="text-sm font-extrabold text-emerald-400 mt-0.5 block">{profile.tdee} kcal</span>
              </div>
            </div>
          </div>
        </aside>

        {/* 3. CORE VIEW CONTENT TABS */}
        <main className="lg:col-span-9 space-y-8">
          
          {/* TAB A: CENTRAL DE HOJE (DASHBOARD) */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              
              {/* Dynamic Header */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-950 p-5 rounded-2xl border border-slate-850">
                <div>
                  <h2 className="text-xl font-bold font-sans text-white tracking-tight flex items-center gap-2">
                    <Activity className="w-5 h-5 text-indigo-500" /> Central do Dia
                  </h2>
                  <p className="text-slate-400 text-xs mt-1">
                    Visualize os macronutrientes, controle hidratação e acompanhe pesagens acumulados para a <span className="font-bold text-indigo-400">{selectedDashboardDay}</span>.
                  </p>
                </div>

                {/* Day selector on dashboard */}
                <div className="flex flex-wrap gap-1.5">
                  {(['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'] as DayOfWeek[]).map(day => (
                    <button
                      key={day}
                      onClick={() => setSelectedDashboardDay(day)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                        selectedDashboardDay === day 
                          ? 'bg-indigo-600 text-white' 
                          : 'bg-slate-900 hover:bg-slate-850 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {day.substring(0,3)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid 1: Calorie Ring & Macro Cards */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                
                {/* Total Day Calorie Progress (Md-7) */}
                <div className="md:col-span-7 bg-slate-950 p-6 rounded-2xl border border-slate-800 flex flex-col justify-between space-y-6">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">RESUMO METABÓLICO DO DIA</span>
                    <span className="text-xs text-slate-400">Total calculado do plano</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                    {/* Circle Gauge on Left */}
                    <div className="sm:col-span-4 flex items-center justify-center relative">
                      <svg className="w-28 h-28 transform -rotate-90">
                        <circle cx="56" cy="56" r="48" stroke="#1e293b" strokeWidth="9" fill="transparent" />
                        <circle 
                          cx="56" 
                          cy="56" 
                          r="48" 
                          stroke="#4f46e5" 
                          strokeWidth="9" 
                          fill="transparent" 
                          strokeDasharray={301.6}
                          strokeDashoffset={301.6 - (301.6 * Math.min(1.2, (totalDayCalories as number) / ((profile.tdee as number) || 1)))}
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="absolute flex flex-col items-center justify-center">
                        <span className="text-lg font-black font-sans text-white">{Math.round(((totalDayCalories as number) / ((profile.tdee as number) || 1)) * 100)}%</span>
                        <span className="text-[9px] text-slate-500 uppercase font-black">DA META</span>
                      </div>
                    </div>

                    {/* Numeric stats on Right */}
                    <div className="sm:col-span-8 space-y-3.5">
                      <div className="flex justify-between items-baseline">
                        <span className="text-xs text-slate-400 text-left">Planejado:</span>
                        <div className="text-right">
                          <span className="text-2xl font-black font-sans text-white">{totalDayCalories}</span>
                          <span className="text-xs text-slate-500"> / {profile.tdee} kcal</span>
                        </div>
                      </div>

                      {/* deficit / surplus indicator in badge */}
                      <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-850 flex items-center gap-2">
                        <Flame className={`w-4 h-4 ${(totalDayCalories as number) > (profile.tdee as number) ? 'text-amber-500 animate-bounce' : 'text-emerald-400'}`} />
                        <span className="text-[11px] text-zinc-300">
                          {(totalDayCalories as number) > (profile.tdee as number) 
                            ? `Excesso de +${(totalDayCalories as number) - (profile.tdee as number)}kcal sobre a meta ideal.` 
                            : `Margem de déficit saudável restante: ${(profile.tdee as number) - (totalDayCalories as number)}kcal.`}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Macros grams split progress lines */}
                  <div className="grid grid-cols-3 gap-3.5 pt-4 border-t border-slate-900">
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[11px] font-semibold text-slate-400">
                        <span>Proteína</span>
                        <span className="text-indigo-400 font-mono">{totalDayProtein}g / {targetProteinGrams}g</span>
                      </div>
                      <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                        <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${Math.min(100, ((totalDayProtein as number) / ((targetProteinGrams as number) || 1)) * 100)}%` }} />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[11px] font-semibold text-slate-400">
                        <span>Carbo</span>
                        <span className="text-emerald-400 font-mono">{totalDayCarbs}g / {targetCarbsGrams}g</span>
                      </div>
                      <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                        <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${Math.min(100, ((totalDayCarbs as number) / ((targetCarbsGrams as number) || 1)) * 100)}%` }} />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[11px] font-semibold text-slate-400">
                        <span>Gordura</span>
                        <span className="text-amber-400 font-mono">{totalDayFat}g / {targetFatGrams}g</span>
                      </div>
                      <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                        <div className="bg-amber-500 h-full rounded-full" style={{ width: `${Math.min(100, ((totalDayFat as number) / ((targetFatGrams as number) || 1)) * 100)}%` }} />
                      </div>
                    </div>
                  </div>

                </div>

                {/* Hydration 2.0 (Md-5) */}
                <div className="md:col-span-5 bg-slate-950 p-6 rounded-2xl border border-slate-800 flex flex-col justify-between space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">RESERVATÓRIO HIDRATAÇÃO 2.0</span>
                    <span className="bg-teal-950 text-teal-400 border border-teal-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full">
                      META: 3L / {waterIntake} ml
                    </span>
                  </div>

                  {/* Water Reservoir visualizer */}
                  <div className="relative w-full h-24 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-inner flex items-end">
                    <motion.div 
                      className="w-full bg-gradient-to-t from-teal-600 via-teal-500 to-teal-400 flex items-center justify-center text-white"
                      animate={{ height: `${Math.min(100, (waterIntake / 3000) * 100)}%` }}
                      transition={{ type: 'spring', stiffness: 45 }}
                    >
                      {waterIntake >= 3000 ? (
                        <div className="text-[10px] uppercase font-black tracking-widest text-white flex items-center gap-1 drop-shadow animate-bounce">
                          <CheckCircle className="w-3.5 h-3.5" /> Meta Batida!
                        </div>
                      ) : (
                        <span className="text-[10px] font-bold tracking-tight drop-shadow-md">
                          {Math.round((waterIntake / 3000) * 100)}% da hidratação diária
                        </span>
                      )}
                    </motion.div>
                  </div>

                  {/* Interactive glasses buttons */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      onClick={() => setWaterIntake(prev => prev + 250)}
                      className="py-2.5 bg-slate-900 hover:bg-teal-950/20 border border-slate-800 hover:border-teal-500/30 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5 text-teal-400" /> +Copo (250ml)
                    </button>
                    <button
                      onClick={() => setWaterIntake(prev => prev + 500)}
                      className="py-2.5 bg-slate-900 hover:bg-teal-950/20 border border-slate-800 hover:border-teal-500/30 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5 text-teal-400" /> +Garrafa (500ml)
                    </button>
                  </div>

                  {waterIntake > 0 && (
                    <button
                      onClick={() => setWaterIntake(0)}
                      className="w-full text-center text-[10px] text-slate-500 hover:text-slate-300 transition-colors uppercase tracking-wider"
                    >
                      Zerar água de hoje
                    </button>
                  )}
                </div>

              </div>

              {/* Grid 2: Historical Weight Tracking & Register */}
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h3 className="text-base font-bold font-sans text-white tracking-tight flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-indigo-500" /> Registro de Progresso de Peso
                    </h3>
                    <p className="text-slate-400 text-xs mt-1">
                      Acompanhe as oscilações calóricas registradas. Seu peso atual é <span className="font-bold text-indigo-400">{profile.weight} kg</span>.
                    </p>
                  </div>

                  {/* Add weight formulation mini */}
                  <form onSubmit={handleAddWeight} className="flex gap-2 w-full sm:w-auto">
                    <input 
                      type="number" 
                      step="0.1"
                      placeholder="Novo kg, ex: 68.2"
                      value={newWeightInput}
                      onChange={(e) => setNewWeightInput(e.target.value)}
                      className="px-3.5 py-2 bg-slate-900 text-white border border-slate-800 rounded-lg text-xs font-mono font-medium focus:outline-none focus:ring-1 focus:ring-indigo-500 w-full sm:w-36"
                    />
                    <button
                      type="submit"
                      className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-lg uppercase tracking-wide flex items-center gap-1 cursor-pointer flex-shrink-0"
                    >
                      <Plus className="w-3.5 h-3.5" /> Registrar
                    </button>
                  </form>
                </div>

                {/* Weight SVG responsive Line Chart */}
                <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-850">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-4">Gráfico Recente (kg)</span>
                  
                  {weightHistory.length === 0 ? (
                    <div className="py-8 text-center text-xs text-slate-500">Sem registros para gerar gráficos. Cadastre um peso acima.</div>
                  ) : (
                    <div className="w-full overflow-x-auto">
                      <div className="min-w-[600px] h-48 relative">
                        {/* Custom Pure reactive SVG Line Chart */}
                        <svg className="w-full h-full" viewBox="0 0 600 180" preserveAspectRatio="none">
                          <defs>
                            <linearGradient id="chart-area-grad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.3"/>
                              <stop offset="100%" stopColor="#4f46e5" stopOpacity="0"/>
                            </linearGradient>
                          </defs>

                          {/* Grid horizontal lines */}
                          <line x1="40" y1="20" x2="580" y2="20" stroke="#1e293b" strokeDasharray="3 3"/>
                          <line x1="40" y1="65" x2="580" y2="65" stroke="#1e293b" strokeDasharray="3 3"/>
                          <line x1="40" y1="110" x2="580" y2="110" stroke="#1e293b" strokeDasharray="3 3"/>
                          <line x1="40" y1="150" x2="580" y2="150" stroke="#1e293b" stroke-width="1.5"/>

                          {/* Render line path */}
                          {(() => {
                            const weights = weightHistory.map(w => w.weight);
                            const minVal = Math.min(...weights) - 0.5;
                            const maxVal = Math.max(...weights) + 0.5;
                            const range = maxVal - minVal || 1;

                            const points = weightHistory.map((item, idx) => {
                              const x = 40 + (idx / (weightHistory.length - 1 || 1)) * 540;
                              // Inverted Y because 0,0 is top-left
                              const y = 140 - ((item.weight - minVal) / range) * 110;
                              return { x, y, item };
                            });

                            const linePathStr = points.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
                            const fillPathStr = points.length > 0 
                              ? `${linePathStr} L ${points[points.length - 1].x} 150 L ${points[0].x} 150 Z` 
                              : '';

                            return (
                              <>
                                {/* Gradient Fill Area */}
                                {fillPathStr && <path d={fillPathStr} fill="url(#chart-area-grad)" />}
                                
                                {/* Bold Stroke Line */}
                                {linePathStr && <path d={linePathStr} fill="none" stroke="#6366f1" strokeWidth="2.5" />}

                                {/* Interactive Node Dots */}
                                {points.map((p, idx) => (
                                  <g key={idx} className="group/dot cursor-pointer">
                                    <circle cx={p.x} cy={p.y} r="4.5" fill="#4f46e5" stroke="#ffffff" strokeWidth="1.5" />
                                    
                                    {/* Tooltip detail always visible or on hover */}
                                    <text x={p.x} y={p.y - 12} fill="#cbd5e1" fontSize="9" fontWeight="bold" textAnchor="middle" className="font-mono">
                                      {p.item.weight} kg
                                    </text>
                                    <text x={p.x} y="165" fill="#64748b" fontSize="8" textAnchor="middle">
                                      {p.item.date.substring(5)}
                                    </text>
                                  </g>
                                ))}
                              </>
                            );
                          })()}
                        </svg>
                      </div>
                    </div>
                  )}
                </div>

                {/* Weights Log History Listing */}
                <div className="space-y-2.5">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Registros Históricos</span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
                    {weightHistory.slice().reverse().map((w, idx) => (
                      <div key={idx} className="p-3 bg-slate-900 rounded-xl border border-slate-850 flex justify-between items-center group relative overflow-hidden">
                        <div>
                          <span className="text-[10px] text-slate-500 block font-mono">{w.date}</span>
                          <span className="text-sm font-extrabold text-white font-sans">{w.weight} kg</span>
                        </div>
                        <button
                          onClick={() => handleDeleteWeight(w.date)}
                          className="text-slate-600 hover:text-rose-500 p-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity absolute right-2 hover:bg-rose-950/20"
                          title="Excluir"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* TAB B: PERSONALIZAÇÃO DO PERFIL */}
          {activeTab === 'perfil' && (
            <div className="bg-slate-950 p-6 sm:p-8 rounded-2xl border border-slate-800 space-y-8">
              
              <div>
                <h2 className="text-xl font-bold font-sans text-white tracking-tight flex items-center gap-2">
                  <User className="w-5 h-5 text-indigo-500" /> Configuração Biológica e Metabólica
                </h2>
                <p className="text-slate-400 text-xs mt-1">
                  Atualize suas dimensões corporais físicas e nível de esforço. Os cálculos metabólicos de BMR e TDEE serão reajustados instantaneamente.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-slate-900">
                
                {/* Form fields */}
                <div className="space-y-5">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-l-2 border-indigo-500 pl-2">
                    Dimensões Básicas
                  </h3>

                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-400">Nome Completo</label>
                    <input 
                      type="text" 
                      value={profile.name}
                      onChange={(e) => handleBioChange('name', e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-lg text-xs font-medium text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>

                  {/* Weight change & height change */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-400">Peso Atual (kg)</label>
                      <input 
                        type="number" 
                        step="0.1"
                        value={profile.weight}
                        onChange={(e) => handleBioChange('weight', parseFloat(e.target.value) || 0)}
                        className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-400">Altura (cm)</label>
                      <input 
                        type="number" 
                        value={profile.height}
                        onChange={(e) => handleBioChange('height', parseInt(e.target.value) || 0)}
                        className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>

                  {/* Gender Selector and Age */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-400">Gênero Biológico</label>
                      <div className="grid grid-cols-2 gap-2 bg-slate-900 p-1 rounded-lg border border-slate-800">
                        <button
                          type="button"
                          onClick={() => handleGenderToggle('masculino')}
                          className={`py-1.5 text-[11px] font-bold rounded-md transition cursor-pointer ${
                            userGender === 'masculino' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          Masc
                        </button>
                        <button
                          type="button"
                          onClick={() => handleGenderToggle('feminino')}
                          className={`py-1.5 text-[11px] font-bold rounded-md transition cursor-pointer ${
                            userGender === 'feminino' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          Fem
                        </button>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-400">Idade (anos)</label>
                      <input 
                        type="number" 
                        value={profile.age}
                        onChange={(e) => handleBioChange('age', parseInt(e.target.value) || 0)}
                        className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>

                  {/* Activity Level Selector */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-400">Nível de Esforço Físico</label>
                    <select
                      value={profile.activityLevel}
                      onChange={(e) => handleBioChange('activityLevel', e.target.value as ActivityLevel)}
                      className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-lg text-xs font-medium text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    >
                      <option value="sedentario">Sedentário (Trabalho sentado, sem exercício)</option>
                      <option value="moderado">Moderado (Treina de 2 a 3 vezes/semana)</option>
                      <option value="ativo">Ativo (Treino quase diário de boa intensidade)</option>
                      <option value="muito_ativo">Muito Ativo (Atleta ou esforço muscular diário intenso)</option>
                    </select>
                  </div>

                  {/* Goal Selections */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-400">Seu Foco Saudável Atual</label>
                    <div className="grid grid-cols-3 gap-2 bg-slate-900 p-1.5 rounded-lg border border-slate-800">
                      {(['perda', 'manutencao', 'hipertrofia'] as Goal[]).map(g => (
                        <button
                          key={g}
                          type="button"
                          onClick={() => handleBioChange('goal', g)}
                          className={`py-2 px-2 rounded-md font-bold text-[10px] uppercase tracking-wider text-center transition cursor-pointer ${
                            profile.goal === g 
                              ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white' 
                              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                          }`}
                        >
                          {g === 'perda' ? 'Perder Peso' : g === 'hipertrofia' ? 'Hipertrofia' : 'Manutenção'}
                        </button>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Dashboard summary calculations metrics on right */}
                <div className="space-y-6">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-l-2 border-indigo-500 pl-2">
                    Resultados Metabólicos Calculados
                  </h3>

                  <div className="p-5 rounded-2xl bg-slate-900 border border-slate-850 space-y-5">
                    
                    {/* BMR card */}
                    <div className="flex justify-between items-center pb-4 border-b border-slate-800">
                      <div>
                        <h4 className="text-xs font-black uppercase text-indigo-400">BMR (Taxa Metabólica Basal)</h4>
                        <p className="text-[10px] text-slate-500 mt-1 leading-normal max-w-[200px]">
                          Energia básica que seu corpo queima descansando em repouso absoluto de 24 horas.
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-2xl font-black font-mono text-white">{profile.bmr}</span>
                        <span className="text-xs text-slate-500 block font-semibold">kcal/dia</span>
                      </div>
                    </div>

                    {/* TDEE card */}
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="text-xs font-black uppercase text-emerald-400">TDEE Ajustado p/ Objetivo</h4>
                        <p className="text-[10px] text-slate-500 mt-1 leading-normal max-w-[200px]">
                          Gasto calórico final sugerido para atingir sua meta de <strong className="text-slate-400">{profile.goal === 'perda' ? 'perda de gordura' : profile.goal === 'hipertrofia' ? 'ganho de músculo' : 'manutenção estrutural'}</strong>.
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-3xl font-black font-mono text-emerald-400 underline decoration-indigo-700 decoration-wavy">{profile.tdee}</span>
                        <span className="text-xs text-slate-500 block font-semibold">kcal de meta</span>
                      </div>
                    </div>

                  </div>

                  {/* Suggestion alert for client */}
                  <div className="p-4 rounded-xl bg-indigo-950/40 border border-indigo-800/40 space-y-2.5">
                    <div className="flex items-center gap-2 text-xs font-bold text-indigo-300">
                      <Sparkles className="w-4 h-4 flex-shrink-0 animate-pulse text-orange-400" />
                      <span>Dica Nutricional FitLife Planner</span>
                    </div>
                    <p className="text-[11px] text-zinc-300 leading-relaxed font-sans">
                      Dica: Para reorganizar automaticamente todo o cardápio da sua planilha de Segunda a Domingo de acordo com estas novas metas corporais, clique no botão principal <strong className="text-indigo-400 uppercase">“IA Redistribuir Menu”</strong> no canto superior direito!
                    </p>
                  </div>

                </div>

              </div>
            </div>
          )}

          {/* TAB C: PLANILHA ALIMENTAR */}
          {activeTab === 'planejador' && (
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-6">
              
              {/* Header inside planning */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-xl font-bold font-sans text-white tracking-tight flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-indigo-500" /> Grade Semanal Alimentar
                  </h2>
                  <p className="text-slate-400 text-xs mt-1">
                    Cardápio detalhado de Segunda a Domingo. Você pode reestruturar tudo via IA Gemini ou clicar em qualquer slot para substituir/editar as refeições manualmente.
                  </p>
                </div>
                
                <button
                  onClick={handleGenerateAiWeeklyPlan}
                  disabled={isAiPlanLoading}
                  className="w-full sm:w-auto px-4 py-2.5 bg-gradient-to-r from-orange-500 to-indigo-600 text-white font-bold text-xs uppercase tracking-wide rounded-xl flex items-center justify-center gap-2 shadow hover:opacity-90 active:scale-98 transition disabled:opacity-50 cursor-pointer"
                >
                  {isAiPlanLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Consultando IA...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Reestruturar Calendário por IA</span>
                    </>
                  )}
                </button>
              </div>

              {/* Weekly calendar matrix */}
              <div className="space-y-4 pt-4 border-t border-slate-900 overflow-x-auto">
                <div className="min-w-[800px] space-y-4">
                  {(['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'] as DayOfWeek[]).map((day) => {
                    const dayMeals = weeklyPlan[day];
                    const dayCaloriesTotal = (Object.values(dayMeals) as Meal[]).reduce((acc, m) => acc + (m.calories || 0), 0);

                    return (
                      <div key={day} className="bg-slate-900 border border-slate-850 rounded-xl p-4 grid grid-cols-12 gap-4 items-center">
                        
                        {/* Day name column */}
                        <div className="col-span-2 border-r border-slate-800/80 pr-2">
                          <h4 className="text-sm font-bold text-white font-sans">{day}</h4>
                          <span className="text-[10px] text-slate-500 font-mono mt-0.5 block">Total Planejado:</span>
                          <span className={`text-xs font-black mt-0.5 block ${dayCaloriesTotal > profile.tdee + 150 ? 'text-amber-500' : 'text-emerald-400'}`}>
                            {dayCaloriesTotal} kcal
                          </span>
                        </div>

                        {/* Meal slots columns */}
                        <div className="col-span-10 grid grid-cols-4 gap-3.5">
                          
                          {/* Slot: Café da manhã */}
                          <div 
                            onClick={() => handleOpenEditCell(day, 'cafe')}
                            className="p-3 rounded-lg bg-slate-950 hover:bg-zinc-900 border border-slate-800/85 hover:border-indigo-500/40 transition cursor-pointer group relative text-left"
                          >
                            <span className="text-[9px] font-bold text-indigo-400 uppercase tracking-widest block mb-1">Café</span>
                            <h5 className="text-xs font-bold text-white line-clamp-1 group-hover:text-indigo-300 transition-colors">
                              {dayMeals.cafe?.name || 'Vazio'}
                            </h5>
                            <span className="text-[9px] text-slate-400 font-mono mt-1 block">
                              {dayMeals.cafe?.calories || 0} kcal • P: {dayMeals.cafe?.protein || 0}g
                            </span>
                          </div>

                          {/* Slot: Almoço */}
                          <div 
                            onClick={() => handleOpenEditCell(day, 'almoco')}
                            className="p-3 rounded-lg bg-slate-950 hover:bg-zinc-900 border border-slate-800/85 hover:border-indigo-500/40 transition cursor-pointer group relative text-left"
                          >
                            <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-widest block mb-1">Almoço</span>
                            <h5 className="text-xs font-bold text-white line-clamp-1 group-hover:text-emerald-300 transition-colors">
                              {dayMeals.almoco?.name || 'Vazio'}
                            </h5>
                            <span className="text-[9px] text-slate-400 font-mono mt-1 block">
                              {dayMeals.almoco?.calories || 0} kcal • P: {dayMeals.almoco?.protein || 0}g
                            </span>
                          </div>

                          {/* Slot: Lanche */}
                          <div 
                            onClick={() => handleOpenEditCell(day, 'lanche')}
                            className="p-3 rounded-lg bg-slate-950 hover:bg-zinc-900 border border-slate-800/85 hover:border-indigo-500/40 transition cursor-pointer group relative text-left"
                          >
                            <span className="text-[9px] font-bold text-teal-400 uppercase tracking-widest block mb-1">Lanche</span>
                            <h5 className="text-xs font-bold text-white line-clamp-1 group-hover:text-teal-300 transition-colors">
                              {dayMeals.lanche?.name || 'Vazio'}
                            </h5>
                            <span className="text-[9px] text-slate-400 font-mono mt-1 block">
                              {dayMeals.lanche?.calories || 0} kcal • P: {dayMeals.lanche?.protein || 0}g
                            </span>
                          </div>

                          {/* Slot: Jantar */}
                          <div 
                            onClick={() => handleOpenEditCell(day, 'jantar')}
                            className="p-3 rounded-lg bg-slate-950 hover:bg-zinc-900 border border-slate-800/85 hover:border-indigo-500/40 transition cursor-pointer group relative text-left"
                          >
                            <span className="text-[9px] font-bold text-amber-500 uppercase tracking-widest block mb-1">Jantar</span>
                            <h5 className="text-xs font-bold text-white line-clamp-1 group-hover:text-amber-300 transition-colors">
                              {dayMeals.jantar?.name || 'Vazio'}
                            </h5>
                            <span className="text-[9px] text-slate-400 font-mono mt-1 block">
                              {dayMeals.jantar?.calories || 0} kcal • P: {dayMeals.jantar?.protein || 0}g
                            </span>
                          </div>

                        </div>

                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Cell Edit Modal Panel overlay */}
              <AnimatePresence>
                {editingCell && (
                  <motion.div 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    exit={{ opacity: 0 }} 
                    className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
                  >
                    <motion.div 
                      initial={{ scale: 0.95, y: 15 }} 
                      animate={{ scale: 1, y: 0 }} 
                      exit={{ scale: 0.95, y: 15 }} 
                      className="bg-slate-950 border border-slate-800 max-w-lg w-full rounded-2xl p-6 sm:p-7 space-y-5 text-slate-100"
                    >
                      <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                        <div>
                          <h3 className="text-base font-bold text-white font-sans">
                            Substituir Refeição Manualmente 📝
                          </h3>
                          <p className="text-[11px] text-indigo-400 font-sans mt-0.5">
                            {editingCell.day} • {editingCell.type === 'cafe' ? 'Café da Manhã' : editingCell.type === 'almoco' ? 'Almoço' : editingCell.type === 'lanche' ? 'Lanche da Tarde' : 'Jantar'}
                          </p>
                        </div>
                        <button 
                          onClick={() => setEditingCell(null)} 
                          className="text-slate-400 hover:text-white text-lg font-bold"
                        >
                          ×
                        </button>
                      </div>

                      <div className="space-y-4">
                        {/* Name Input */}
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-400">Nome do prato</label>
                          <input 
                            type="text" 
                            value={editingMealName}
                            onChange={(e) => setEditingMealName(e.target.value)}
                            placeholder="ex: Crepioca de ricota"
                            className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs font-medium text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                          />
                        </div>

                        {/* Macros in row */}
                        <div className="grid grid-cols-4 gap-3">
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-bold text-slate-400 block">Kcal</label>
                            <input 
                              type="number" 
                              value={editingCalories}
                              onChange={(e) => setEditingCalories(parseInt(e.target.value) || 0)}
                              className="w-full px-2 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 text-center"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-bold text-indigo-400 block">Prot. (g)</label>
                            <input 
                              type="number" 
                              value={editingProtein}
                              onChange={(e) => setEditingProtein(parseInt(e.target.value) || 0)}
                              className="w-full px-2 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 text-center"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-bold text-emerald-400 block">Carb. (g)</label>
                            <input 
                              type="number" 
                              value={editingCarbs}
                              onChange={(e) => setEditingCarbs(parseInt(e.target.value) || 0)}
                              className="w-full px-2 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 text-center"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-bold text-amber-400 block">Gord. (g)</label>
                            <input 
                              type="number" 
                              value={editingFat}
                              onChange={(e) => setEditingFat(parseInt(e.target.value) || 0)}
                              className="w-full px-2 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 text-center"
                            />
                          </div>
                        </div>

                        {/* Ingredients array */}
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-400">Ingredientes de Mercado (separados por vírgula)</label>
                          <textarea 
                            value={editingIngredientsText}
                            onChange={(e) => setEditingIngredientsText(e.target.value)}
                            placeholder="Frango grelhado, arroz integral, alface picada, azeite"
                            rows={3}
                            className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs font-medium text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                          />
                          <span className="text-[10px] text-slate-500">
                            *Esses ingredientes do planejador se somam automaticamente na sua checklist de compras!
                          </span>
                        </div>
                      </div>

                      {/* Modal buttons */}
                      <div className="flex gap-3 justify-end pt-3 border-t border-slate-900">
                        <button
                          type="button"
                          onClick={() => setEditingCell(null)}
                          className="px-4 py-2 bg-slate-900 hover:bg-slate-850 rounded-lg text-xs font-bold text-slate-400"
                        >
                          Cancelar
                        </button>
                        <button
                          type="button"
                          onClick={handleSaveCellChanges}
                          className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-xs font-bold text-white shadow"
                        >
                          Salvar Alterações
                        </button>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          )}

          {/* TAB D: BIBLIOTECA DE RECEITAS */}
          {activeTab === 'receitas' && (
            <div className="space-y-6">
              
              {/* Sugerador de Receitas por IA (Selo Gemini) */}
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-orange-500/10 text-orange-400 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold font-sans text-white tracking-tight">Sugeridor de Receitas por IA Gemini</h3>
                    <p className="text-slate-400 text-xs">A IA desenha pratos saudáveis de acordo com sua restrição alimentar e ingredientes disponíveis.</p>
                  </div>
                </div>

                <form onSubmit={handleGenerateAiRecipe} className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-end">
                  
                  {/* prompt text query */}
                  <div className="md:col-span-6 space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-400">Caso tenha, digite ingredientes específicos ou desejos:</label>
                    <input 
                      type="text"
                      placeholder="ex: Quero usar peito de frango, chuchu e requeijão rápido"
                      value={aiRecipePrompt}
                      onChange={(e) => setAiRecipePrompt(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-lg text-xs font-medium text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>

                  {/* Restrição format selecionável */}
                  <div className="md:col-span-3 space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-400">Dietas Avançadas</label>
                    <select
                      value={aiRecipeDietFilter}
                      onChange={(e) => setAiRecipeDietFilter(e.target.value as DietType)}
                      className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-lg text-xs font-medium text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    >
                      <option value="todos">Todos os filtros</option>
                      <option value="low_carb">Low Carb (Pouco Carbo)</option>
                      <option value="vegetariana">Vegetariana</option>
                      <option value="vegana">Vegana (Sem Derivados)</option>
                      <option value="sem_gluten">Sem Glúten</option>
                      <option value="sem_lactose">Sem Lactose</option>
                    </select>
                  </div>

                  {/* Submit CTA */}
                  <div className="md:col-span-3">
                    <button
                      type="submit"
                      disabled={isAiRecipeLoading}
                      className="w-full px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs uppercase rounded-lg flex items-center justify-center gap-1.5 border border-indigo-500/30 font-sans select-none disabled:opacity-50 cursor-pointer"
                    >
                      {isAiRecipeLoading ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Cozinhando...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Pedir Sugestão IA</span>
                        </>
                      )}
                    </button>
                  </div>

                </form>
              </div>

              {/* Main List library */}
              <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-6">
                
                {/* list header filter */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h3 className="text-base font-bold font-sans text-white tracking-tight">Biblioteca de Receitas Customizadas</h3>
                    <p className="text-slate-400 text-xs mt-1">Veja e salve novas receitas. Use os filtros rápidos para restringir pratos de dietas.</p>
                  </div>

                  {/* Manual add button toggle */}
                  <button
                    onClick={() => setShowAddRecipeForm(!showAddRecipeForm)}
                    className="w-full sm:w-auto px-4 py-2 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-xs font-bold text-white rounded-lg flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5 text-indigo-500" />
                    <span>Nova Receita Formulário</span>
                  </button>
                </div>

                {/* Filters Row */}
                <div className="flex flex-wrap gap-1.5 py-1 border-y border-slate-900">
                  {(['todos', 'low_carb', 'vegetariana', 'vegana', 'sem_gluten', 'sem_lactose'] as DietType[]).map(filter => (
                    <button
                      key={filter}
                      onClick={() => setActiveRecipeFilter(filter)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition uppercase tracking-wider text-[10px] cursor-pointer ${
                        activeRecipeFilter === filter 
                          ? 'bg-indigo-600 text-white' 
                          : 'bg-slate-900 hover:bg-slate-850 text-slate-400'
                      }`}
                    >
                      {filter === 'todos' ? 'Todos' : filter === 'low_carb' ? 'Low Carb' : filter === 'vegetariana' ? 'Vegetariana' : filter === 'vegana' ? 'Vegana' : filter === 'sem_gluten' ? 'Sem Glúten' : 'Sem Lactose'}
                    </button>
                  ))}
                </div>

                {/* Add Manual Form collapse block */}
                <AnimatePresence>
                  {showAddRecipeForm && (
                    <motion.form 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      onSubmit={handleCreateManualRecipe}
                      className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-4 text-slate-100 overflow-hidden"
                    >
                      <h4 className="text-xs font-black uppercase text-indigo-400">Nova Receita no Registro</h4>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-400">Nome da Receita</label>
                          <input 
                            type="text" 
                            required
                            value={manualRecipeName}
                            onChange={(e) => setManualRecipeName(e.target.value)}
                            placeholder="ex: Crepioca Funcional de Queijo"
                            className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-400">Filtro de Dieta</label>
                          <select
                            value={manualRecipeDiet}
                            onChange={(e) => setManualRecipeDiet(e.target.value as DietType)}
                            className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                          >
                            <option value="todos">Nenhuma específica</option>
                            <option value="low_carb">Low Carb (baixo carboidrato)</option>
                            <option value="vegetariana">Vegetariana</option>
                            <option value="vegana">Vegana</option>
                            <option value="sem_gluten">Sem Glúten</option>
                            <option value="sem_lactose">Sem Lactose</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-4 gap-3">
                        <div className="space-y-1">
                          <label className="text-[10px] text-slate-400">Calorias (kcal)</label>
                          <input type="number" value={manualRecipeCalories} onChange={e=>setManualRecipeCalories(parseInt(e.target.value)||0)} className="w-full px-2 py-1 bg-slate-955 border border-slate-800 rounded text-center text-xs text-white" />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] text-slate-400">Prot (g)</label>
                          <input type="number" value={manualRecipeProtein} onChange={e=>setManualRecipeProtein(parseInt(e.target.value)||0)} className="w-full px-2 py-1 bg-slate-955 border border-slate-800 rounded text-center text-xs text-white" />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] text-slate-400">Carbs (g)</label>
                          <input type="number" value={manualRecipeCarbs} onChange={e=>setManualRecipeCarbs(parseInt(e.target.value)||0)} className="w-full px-2 py-1 bg-slate-955 border border-slate-800 rounded text-center text-xs text-white" />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] text-slate-400">Fat (g)</label>
                          <input type="number" value={manualRecipeFat} onChange={e=>setManualRecipeFat(parseInt(e.target.value)||0)} className="w-full px-2 py-1 bg-slate-955 border border-slate-800 rounded text-center text-xs text-white" />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-400">Ingredientes (separe por vírgula)</label>
                        <textarea 
                          value={manualRecipeIngredients}
                          onChange={(e) => setManualRecipeIngredients(e.target.value)}
                          placeholder="2 ovos, 1 colher de farinha de aveia, 1 colher de cottage"
                          rows={2}
                          className="w-full px-3 py-2 bg-slate-955 border border-slate-800 rounded-lg text-xs text-white focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-400">Instruções de Preparo rápido</label>
                        <textarea 
                          value={manualRecipeInstructions}
                          onChange={(e) => setManualRecipeInstructions(e.target.value)}
                          placeholder="Mexa bem tudo numa tigela e asse na frigideira untada por 3 minutos."
                          rows={2.5}
                          className="w-full px-3 py-2 bg-slate-955 border border-slate-800 rounded-lg text-xs text-white focus:outline-none"
                        />
                      </div>

                      <div className="flex gap-2.5 justify-end">
                        <button type="button" onClick={() => setShowAddRecipeForm(false)} className="px-3 py-1.5 bg-slate-800 text-slate-400 rounded text-xs font-bold">Cancelar</button>
                        <button type="submit" className="px-5 py-1.5 bg-indigo-600 text-white font-bold rounded text-xs">Salvar Receita</button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>

                {/* Recipes Listing Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {recipes
                    .filter(rec => activeRecipeFilter === 'todos' ? true : rec.dietType === activeRecipeFilter)
                    .map((rec) => (
                      <div key={rec.id} className="p-5 rounded-xl bg-slate-900 border border-slate-850 flex flex-col justify-between space-y-4 relative group hover:border-slate-700 transition">
                        
                        {/* Delete recipe absolute */}
                        <button
                          onClick={() => handleDeleteRecipe(rec.id, rec.name)}
                          className="text-slate-600 hover:text-rose-400 p-1.5 rounded-lg hover:bg-rose-950/20 absolute top-4 right-4"
                          title="Remover receita"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>

                        <div className="space-y-3">
                          <div className="flex items-start gap-2.5 max-w-[85%]">
                            {rec.isAiGenerated ? (
                              <span className="bg-orange-950 text-orange-400 border border-orange-500/30 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded flex items-center gap-0.5 flex-shrink-0">
                                <Sparkles className="w-2.5 h-2.5" /> IA
                              </span>
                            ) : (
                              <span className="bg-slate-800 text-slate-400 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded flex-shrink-0">
                                Manual
                              </span>
                            )}
                            <h4 className="text-sm font-bold text-white font-sans leading-tight">{rec.name}</h4>
                          </div>

                          {/* Diet Badge list */}
                          <span className="inline-block text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-tight bg-indigo-950/40 border border-indigo-700/20 px-2 py-0.5 rounded">
                            {rec.dietType === 'todos' ? 'Receita Geral' : rec.dietType === 'low_carb' ? 'Diet: Low Carb' : rec.dietType === 'vegetariana' ? 'Diet: Vegetariana' : rec.dietType === 'vegana' ? 'Diet: Vegana' : rec.dietType === 'sem_gluten' ? 'Diet: Sem Glúten' : 'Diet: Sem Lactose'}
                          </span>

                          <div className="text-xs text-zinc-300">
                            <strong className="block text-slate-400 text-[10px] uppercase font-bold tracking-wider mb-1">Ingredientes:</strong>
                            <p className="line-clamp-2 md:line-clamp-3 leading-relaxed">
                              {rec.ingredients.join(', ')}
                            </p>
                          </div>

                          <div className="text-xs text-zinc-400 bg-slate-950 p-2.5 rounded-lg">
                            <strong className="block text-slate-500 text-[10px] uppercase font-bold tracking-wider mb-1">Preparo:</strong>
                            <p className="line-clamp-2 md:line-clamp-3 leading-relaxed scrollbar-thin">
                              {rec.instructions}
                            </p>
                          </div>
                        </div>

                        {/* Nutritional counts in footer card */}
                        <div className="grid grid-cols-4 gap-2 pt-3 border-t border-slate-800 text-center text-[10px]">
                          <div>
                            <span className="text-slate-500 block">KCAL</span>
                            <span className="font-bold text-white font-mono">{rec.calories}</span>
                          </div>
                          <div>
                            <span className="text-indigo-400 block">PROT</span>
                            <span className="font-bold text-white font-mono">{rec.protein}g</span>
                          </div>
                          <div>
                            <span className="text-emerald-400 block">CARB</span>
                            <span className="font-bold text-white font-mono">{rec.carbs}g</span>
                          </div>
                          <div>
                            <span className="text-amber-500 block">LIP</span>
                            <span className="font-bold text-white font-mono">{rec.fat}g</span>
                          </div>
                        </div>

                      </div>
                    ))}
                </div>

              </div>

            </div>
          )}

          {/* TAB E: LISTA DE COMPRAS INTELIGENTE */}
          {activeTab === 'compras' && (
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-6">
              
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-xl font-bold font-sans text-white tracking-tight flex items-center gap-2">
                    <ShoppingCart className="w-5 h-5 text-indigo-500" /> Lista de Mercado Unificada
                  </h2>
                  <p className="text-slate-400 text-xs mt-1">
                    Ingredientes de todos os pratos planejados para a semana compilados de forma inteligente em seções de mercado.
                  </p>
                </div>

                <div className="flex gap-2 w-full sm:w-auto">
                  {checkedIngredients.length > 0 && (
                    <button
                      onClick={() => setCheckedIngredients([])}
                      className="px-3.5 py-2.5 bg-slate-900 hover:bg-slate-850 rounded-xl text-xs font-bold text-slate-400 hover:text-white cursor-pointer transition flex-shrink-0"
                    >
                      Zerar Seleção
                    </button>
                  )}

                  <button
                    onClick={handleExportToWhatsApp}
                    className="w-full px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/10 transition cursor-pointer font-sans"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>WhatsApp Exportar</span>
                  </button>
                </div>
              </div>

              {/* Shopping List Categories Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-slate-900">
                
                {/* Section AÇOUGUE */}
                <div className="bg-slate-900/40 rounded-xl p-4 border border-slate-850/80 space-y-3.5">
                  <h4 className="text-xs font-black uppercase text-indigo-400 border-b border-slate-800 pb-2 flex justify-between items-center">
                    <span>🍖 Proteínas e Ovos</span>
                    <span className="text-[10px] bg-slate-850 text-slate-400 font-mono font-normal px-2 py-0.5 rounded-full">
                      {compiledShoppingList.filter(i => i.category === 'Açougue').length} itens
                    </span>
                  </h4>
                  
                  <div className="space-y-2">
                    {compiledShoppingList.filter(i => i.category === 'Açougue').map((item, idx) => (
                      <label 
                        key={idx} 
                        className={`flex items-start gap-2.5 p-2 rounded-lg hover:bg-slate-900 transition-colors cursor-pointer text-xs select-none ${
                          item.checked ? 'opacity-40 line-through text-slate-500' : 'text-slate-200'
                        }`}
                      >
                        <input 
                          type="checkbox" 
                          checked={item.checked}
                          onChange={() => handleToggleIngredientCheck(item.name)}
                          className="mt-0.5 w-4 h-4 rounded text-indigo-600 accent-indigo-600 focus:ring-0 cursor-pointer"
                        />
                        <span>{item.name}</span>
                      </label>
                    ))}
                    {compiledShoppingList.filter(i => i.category === 'Açougue').length === 0 && (
                      <span className="text-[11px] text-slate-600 block text-center py-4">Nenhum item agendado nesta categoria.</span>
                    )}
                  </div>
                </div>

                {/* Section HORTIFRUTI */}
                <div className="bg-slate-900/40 rounded-xl p-4 border border-slate-850/80 space-y-3.5">
                  <h4 className="text-xs font-black uppercase text-emerald-400 border-b border-slate-800 pb-2 flex justify-between items-center">
                    <span>🥦 Hortifruti e Frutas</span>
                    <span className="text-[10px] bg-slate-850 text-slate-400 font-mono font-normal px-2 py-0.5 rounded-full">
                      {compiledShoppingList.filter(i => i.category === 'Hortifruti').length} itens
                    </span>
                  </h4>
                  
                  <div className="space-y-2">
                    {compiledShoppingList.filter(i => i.category === 'Hortifruti').map((item, idx) => (
                      <label 
                        key={idx} 
                        className={`flex items-start gap-2.5 p-2 rounded-lg hover:bg-slate-900 transition-colors cursor-pointer text-xs select-none ${
                          item.checked ? 'opacity-40 line-through text-slate-500' : 'text-slate-200'
                        }`}
                      >
                        <input 
                          type="checkbox" 
                          checked={item.checked}
                          onChange={() => handleToggleIngredientCheck(item.name)}
                          className="mt-0.5 w-4 h-4 rounded text-emerald-600 accent-emerald-600 focus:ring-0 cursor-pointer"
                        />
                        <span>{item.name}</span>
                      </label>
                    ))}
                    {compiledShoppingList.filter(i => i.category === 'Hortifruti').length === 0 && (
                      <span className="text-[11px] text-slate-600 block text-center py-4">Nenhum item agendado nesta categoria.</span>
                    )}
                  </div>
                </div>

                {/* Section LATICÍNIOS & OUTROS */}
                <div className="bg-slate-900/40 rounded-xl p-4 border border-slate-850/80 space-y-3.5">
                  <h4 className="text-xs font-black uppercase text-amber-500 border-b border-slate-800 pb-2 flex justify-between items-center">
                    <span>🧀 Laticínios e Outros</span>
                    <span className="text-[10px] bg-slate-850 text-slate-400 font-mono font-normal px-2 py-0.5 rounded-full">
                      {compiledShoppingList.filter(i => i.category === 'Laticínios' || i.category === 'Outros').length} itens
                    </span>
                  </h4>
                  
                  <div className="space-y-2">
                    {compiledShoppingList.filter(i => i.category === 'Laticínios' || i.category === 'Outros').map((item, idx) => (
                      <label 
                        key={idx} 
                        className={`flex items-start gap-2.5 p-2 rounded-lg hover:bg-slate-900 transition-colors cursor-pointer text-xs select-none ${
                          item.checked ? 'opacity-40 line-through text-slate-500' : 'text-slate-200'
                        }`}
                      >
                        <input 
                          type="checkbox" 
                          checked={item.checked}
                          onChange={() => handleToggleIngredientCheck(item.name)}
                          className="mt-0.5 w-4 h-4 rounded text-amber-500 accent-amber-500 focus:ring-0 cursor-pointer"
                        />
                        <span>{item.name}</span>
                      </label>
                    ))}
                    {compiledShoppingList.filter(i => i.category === 'Laticínios' || i.category === 'Outros').length === 0 && (
                      <span className="text-[11px] text-slate-600 block text-center py-4">Nenhum item agendado nesta categoria.</span>
                    )}
                  </div>
                </div>

              </div>

            </div>
          )}

        </main>

      </div>
    </div>
  );
}
