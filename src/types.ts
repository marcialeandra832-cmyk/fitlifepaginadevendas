export type Goal = 'perda' | 'hipertrofia' | 'manutencao';

export type ActivityLevel = 'sedentario' | 'moderado' | 'ativo' | 'muito_ativo';

export interface UserProfile {
  name: string;
  age: number;
  weight: number; // in kg
  height: number; // in cm
  activityLevel: ActivityLevel;
  goal: Goal;
  tdee: number; // Total Daily Energy Expenditure (kcal)
  bmr: number;  // Basal Metabolic Rate (kcal)
}

export type MealType = 'cafe' | 'almoco' | 'lanche' | 'jantar';

export interface Meal {
  id: string;
  name: string;
  calories: number;
  protein: number; // in grams
  carbs: number;   // in grams
  fat: number;     // in grams
  ingredients: string[];
}

export type DayOfWeek = 'Segunda' | 'Terça' | 'Quarta' | 'Quinta' | 'Sexta' | 'Sábado' | 'Domingo';

export type WeeklyPlan = Record<DayOfWeek, Record<MealType, Meal>>;

export interface WeightEntry {
  date: string; // YYYY-MM-DD
  weight: number;
}

export type DietType = 'todos' | 'low_carb' | 'vegetariana' | 'vegana' | 'sem_gluten' | 'sem_lactose';

export interface Recipe {
  id: string;
  name: string;
  ingredients: string[];
  instructions: string;
  dietType: DietType;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  isAiGenerated?: boolean;
}
