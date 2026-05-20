import { UserProfile, WeeklyPlan, Recipe, WeightEntry } from '../types';

export const INITIAL_PROFILE: UserProfile = {
  name: "Gabi Silva",
  age: 28,
  weight: 68,
  height: 165,
  activityLevel: "moderado",
  goal: "perda",
  tdee: 1950,
  bmr: 1420
};

export const INITIAL_WEIGHT_HISTORY: WeightEntry[] = [
  { date: "2026-05-10", weight: 70.2 },
  { date: "2026-05-12", weight: 69.8 },
  { date: "2026-05-14", weight: 69.5 },
  { date: "2026-05-16", weight: 69.1 },
  { date: "2026-05-18", weight: 68.6 },
  { date: "2026-05-20", weight: 68.0 }
];

export const INITIAL_RECIPES: Recipe[] = [
  {
    id: "rec_1",
    name: "Panqueca de Aveia e Banana Fit",
    ingredients: [
      "1 banana média madura",
      "2 colheres de sopa de farelo de aveia",
      "1 ovo inteiro",
      "Canela em pó a gosto"
    ],
    instructions: "Amasse a banana em um prato, misture com a aveia, o ovo e a canela até homogeneizar. Aqueça uma frigideira antiaderente untada com gotas de óleo de coco e doure a massa dos dois lados.",
    dietType: "vegetariana",
    calories: 280,
    protein: 12,
    carbs: 45,
    fat: 6
  },
  {
    id: "rec_2",
    name: "Strogonoff de Frango Low Carb",
    ingredients: [
      "150g de peito de frango cortado em cubos",
      "2 colheres de creme de leite leve ou creme de aveia",
      "50g de cogumelos fatiados",
      "1 colher de sobremesa de azeite",
      "Metade de uma cebola picada"
    ],
    instructions: "Em uma panela, aqueça o azeite e doure a cebola. Adicione o frango e mexa até grelhar bem. Junte os cogumelos e o creme de leite, cozinhando em fogo baixo por 3 minutos. Tempere com sal e pimenta do reino.",
    dietType: "low_carb",
    calories: 320,
    protein: 36,
    carbs: 6,
    fat: 16
  },
  {
    id: "rec_3",
    name: "Salada de Grão de Bico Proteica",
    ingredients: [
      "1 xícara de grão de bico cozido",
      "1/2 tomate picado",
      "1/2 pepino japonês picado",
      "Coentro e salsa bem finos",
      "Suco de limão e 1 colher de chá de azeite"
    ],
    instructions: "Em uma tigela, junte o grão de bico cozido (temperatura ambiente), os tomates picados, pepino e ervas frescas. Tempere com limão, azeite, sal e misture bem.",
    dietType: "vegana",
    calories: 240,
    protein: 11,
    carbs: 38,
    fat: 5
  },
  {
    id: "rec_4",
    name: "Wrap de Alface com Patinho Moído",
    ingredients: [
      "3 folhas grandes de alface americana ou crespa",
      "120g de carne moída de patinho cozida",
      "1 colher de sopa de ricota cremosa sem lactose",
      "Temperos verdes a gosto"
    ],
    instructions: "Higienize bem as folhas de alface. Misture a carne moída temperada morna com a ricota ou creme vegetal. Recheie as folhas de alface fazendo rolinhos como wraps.",
    dietType: "sem_gluten",
    calories: 210,
    protein: 28,
    carbs: 4,
    fat: 9
  },
  {
    id: "rec_5",
    name: "Bolinho de Coco Whey Sem Lactose",
    ingredients: [
      "30g de Whey Protein Isolado (sabor coco ou baunilha)",
      "1 colher de sopa de farinha de coco",
      "1 ovo",
      "2 colheres de sopa de leite de amêndoas"
    ],
    instructions: "Misture tudo em uma caneca pequena com um garfo. Leve ao micro-ondas por 1 minuto e meio. Espere esfriar e desenforme se desejar.",
    dietType: "sem_lactose",
    calories: 195,
    protein: 26,
    carbs: 5,
    fat: 7
  }
];

export const INITIAL_WEEKLY_PLAN: WeeklyPlan = {
  Segunda: {
    cafe: {
      id: "meg_1",
      name: "Mingau de aveia funcional com morangos",
      calories: 320,
      protein: 14,
      carbs: 48,
      fat: 6,
      ingredients: ["40g de aveia", "150ml leite desnatado", "5 morangos fatiados", "1 colher de sementes de chia"]
    },
    almoco: {
      id: "meg_2",
      name: "Peito de Grelhado com Arroz Integral e Brócolis",
      calories: 450,
      protein: 35,
      carbs: 42,
      fat: 8,
      ingredients: ["150g de peito de frango grelhado", "100g de arroz integral cozido", "80g de brócolis no vapor", "1 colher de chá de azeite"]
    },
    lanche: {
      id: "meg_3",
      name: "Iogurte natural funcional com amêndoas",
      calories: 180,
      protein: 10,
      carbs: 12,
      fat: 7,
      ingredients: ["1 copo de iogurte desnatado", "10g de amêndoas laminadas", "Gotas de adoçante de stévia"]
    },
    jantar: {
      id: "meg_4",
      name: "Omelete de claras e espinafre com salada",
      calories: 250,
      protein: 18,
      carbs: 8,
      fat: 14,
      ingredients: ["2 ovos inteiros", "Punhado de espinafre fresco", "100g de tomate cereja picado", "Mix de folhas verdes"]
    }
  },
  Terça: {
    cafe: {
      id: "meg_5",
      name: "Pão integral tostado com ovos mexidos",
      calories: 310,
      protein: 16,
      carbs: 28,
      fat: 10,
      ingredients: ["1 fatia de pão integral de grãos", "2 ovos inteiros", "Sal marinho", "Orégano"]
    },
    almoco: {
      id: "meg_6",
      name: "Iscas de Patinho Aceboladas com Purê de Mandioquinha",
      calories: 490,
      protein: 38,
      carbs: 40,
      fat: 13,
      ingredients: ["130g de patinho moído grelhado", "100g de mandioquinha cozida amassada", "Mix de abobrinha com cenoura refogada"]
    },
    lanche: {
      id: "meg_7",
      name: "Banana amassada com aveia e canela",
      calories: 190,
      protein: 4,
      carbs: 38,
      fat: 2,
      ingredients: ["1 banana madura grande", "1 colher de sopa de farelo de aveia", "Pitada espessa de canela"]
    },
    jantar: {
      id: "meg_8",
      name: "Filé de Tilápia Grelhado com Aspargos",
      calories: 290,
      protein: 26,
      carbs: 10,
      fat: 12,
      ingredients: ["150g de tilápia assada no limão", "100g de aspargos salteados", "1 colher de chá de manteiga de ghee"]
    }
  },
  Quarta: {
    cafe: {
      id: "meg_9",
      name: "Vitamina Proteica de Whey com Frutas Vermelhas",
      calories: 270,
      protein: 25,
      carbs: 18,
      fat: 4,
      ingredients: ["30g de whey protein de baunilha", "100g de amora/morango congelados", "200ml de leite de amêndoas sem açúcar"]
    },
    almoco: {
      id: "meg_10",
      name: "Salmão Grelhado com Quinoa e Vagem",
      calories: 520,
      protein: 34,
      carbs: 32,
      fat: 18,
      ingredients: ["120g de salmão grelhado", "80g de quinoa cozida", "100g de vagem salteada no azeite"]
    },
    lanche: {
      id: "meg_11",
      name: "Mix de castanhas e damasco seco",
      calories: 160,
      protein: 4,
      carbs: 14,
      fat: 11,
      ingredients: ["5 castanhas do pará", "3 damascos desidratados"]
    },
    jantar: {
      id: "meg_12",
      name: "Salada de frango desfiado com guacamole",
      calories: 340,
      protein: 28,
      carbs: 12,
      fat: 16,
      ingredients: ["100g de peito de frango desfiado", "60g de abacate amassado no limão", "Acelga picadinha e coentro"]
    }
  },
  Quinta: {
    cafe: {
      id: "meg_13",
      name: "Panqueca doce fit de banana",
      calories: 280,
      protein: 12,
      carbs: 38,
      fat: 7,
      ingredients: ["1 banana madura", "1 ovo", "2 colheres de sopa de farinha de aveia"]
    },
    almoco: {
      id: "meg_14",
      name: "Sobrecoxa de frango assada com batata doce rústica",
      calories: 480,
      protein: 30,
      carbs: 32,
      fat: 15,
      ingredients: ["130g de sobrecoxa sem pele assada", "120g de batata doce assada com alecrim", "Espinafre refogado"]
    },
    lanche: {
      id: "meg_15",
      name: "Iogurte grego natural com chia",
      calories: 150,
      protein: 12,
      carbs: 8,
      fat: 5,
      ingredients: ["1 pote de iogurte grego zero", "1 colher de chá de sementes de chia"]
    },
    jantar: {
      id: "meg_16",
      name: "Creme de abóbora cabotiá com frango desfiado",
      calories: 270,
      protein: 24,
      carbs: 18,
      fat: 6,
      ingredients: ["180ml de creme de abóbora leve", "80g de frango desfiado temperado", "Cebolinha picada para decorar"]
    }
  },
  Sexta: {
    cafe: {
      id: "meg_17",
      name: "Crepioca proteica de queijo cottage",
      calories: 290,
      protein: 18,
      carbs: 22,
      fat: 9,
      ingredients: ["2 colheres de sopa de goma de tapioca", "1 ovo", "2 colheres de sopa de queijo cottage", "Folhas de manjericão"]
    },
    almoco: {
      id: "meg_18",
      name: "Macarrão integral com almôndegas de patinho",
      calories: 510,
      protein: 34,
      carbs: 48,
      fat: 12,
      ingredients: ["80g de espaguete integral cozido", "3 almôndegas de patinho moído na chapa", "Molho de tomate caseiro natural"]
    },
    lanche: {
      id: "meg_19",
      name: "Maçã fatiada com pasta de amendoim integral",
      calories: 210,
      protein: 6,
      carbs: 22,
      fat: 12,
      ingredients: ["1 maçã gala média", "1 colher de sopa de pasta de amendoim pura"]
    },
    jantar: {
      id: "meg_20",
      name: "Atum ralado com salada de folhas e grão de bico",
      calories: 310,
      protein: 26,
      carbs: 18,
      fat: 10,
      ingredients: ["1 lata de atum sólido em água", "80g de grão de bico cozido drenado", "Tomate picado e azeite extra virgem"]
    }
  },
  Sábado: {
    cafe: {
      id: "meg_21",
      name: "Ovos mexidos com tomate e queijo minas",
      calories: 280,
      protein: 16,
      carbs: 4,
      fat: 18,
      ingredients: ["2 ovos inteiros mexidos", "1 fatia fina de queijo minas frescal picado", "1 colher de sopa de tomate cereja"]
    },
    almoco: {
      id: "meg_22",
      name: "Feijoada light especial FitLife com couve",
      calories: 550,
      protein: 42,
      carbs: 52,
      fat: 12,
      ingredients: ["1 concha de feijão preto com lombo magro", "80g de farofa de aveia caseira", "1 prato de couve manteiga refogada na cebola"]
    },
    lanche: {
      id: "meg_213",
      name: "Salada de frutas com chia",
      calories: 140,
      protein: 2,
      carbs: 32,
      fat: 1,
      ingredients: ["Mamao, banana e maçã picados", "1 colher de chá de sementes de chia"]
    },
    jantar: {
      id: "meg_24",
      name: "Espetinho de frango grelhado com legumes grelhados",
      calories: 290,
      protein: 28,
      carbs: 10,
      fat: 14,
      ingredients: ["2 espetinhos de frango com cebola e pimentão na chapa", "Legumes assados aromáticos"]
    }
  },
  Domingo: {
    cafe: {
      id: "meg_25",
      name: "Tapioca com omelete simples dentro",
      calories: 320,
      protein: 12,
      carbs: 38,
      fat: 8,
      ingredients: ["3 colheres de tapioca na frigideira", "1 ovo mexido leve recheado", "Orégano seco"]
    },
    almoco: {
      id: "meg_26",
      name: "Espaguete de Abobrinha com Filé de Frango Grelhado",
      calories: 390,
      protein: 36,
      carbs: 18,
      fat: 10,
      ingredients: ["200g de espaguete de abobrinha fresca", "150g de peito de frango", "Tomates confit no azeite"]
    },
    lanche: {
      id: "meg_27",
      name: "Shake de banana, cacau e aveia",
      calories: 220,
      protein: 8,
      carbs: 40,
      fat: 3,
      ingredients: ["200ml de leite desnatado", "1 banana", "1 colher de sobremesa de cacau em pó 100%"]
    },
    jantar: {
      id: "meg_28",
      name: "Sopa creme de legumes proteica",
      calories: 260,
      protein: 18,
      carbs: 28,
      fat: 6,
      ingredients: ["1 prato fundo de creme de cenoura, vagem e abóbora", "60g de tiras de patinho moído cozido"]
    }
  }
};
