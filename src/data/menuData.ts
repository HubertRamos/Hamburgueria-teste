export type MenuCategory = 'all' | 'burgers' | 'chicken' | 'combos';

export interface AddOnOption {
  id: string;
  label: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'all'>;
  description: string;
  fullDescription: string;
  price: number;
  image: string;
  calories: string;
  prepTime: string;
  ingredients: string[];
  featured: boolean;
}

export interface ComboDeal {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  price: number;
  originalPrice: number;
  itemsIncluded: string[];
  image: string;
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  iconKey: 'fresh' | 'delivery' | 'taste' | 'price';
}

export const HERO_IMAGE = '/src/assets/images/hero_burgvoid_burger_1796254972165.jpg';
export const PROMO_COMBO_IMAGE = '/src/assets/images/promo_best_combos_1796254973957.jpg';

export const ADD_ON_OPTIONS: AddOnOption[] = [
  { id: 'extra-cheddar', label: 'Cheddar Maturado Duplo', price: 8 },
  { id: 'beef-bacon', label: 'Bacon Bovino Defumado', price: 12 },
  { id: 'sauteed-mushroom', label: 'Cogumelos na Manteiga', price: 9 },
  { id: 'upgrade-fries-cola', label: 'Adicionar Fritas e Refri', price: 15 },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'beef-cheese',
    name: 'CARNE & QUEIJO',
    category: 'burgers',
    description: 'Hambúrguer bovino suculento com queijo derretido e vegetais frescos.',
    fullDescription:
      'Hambúrguer 100% acém bovino selado na brasa com cheddar maturado derretido, alface americana crocante, tomate maduro, picles de endro e molho da casa no pão brioche tostado na manteiga.',
    price: 42,
    image: '/src/assets/images/menu_beef_cheese_1796254971521.jpg',
    calories: '640 kcal',
    prepTime: '10–12 min',
    ingredients: ['Burger Bovino 150g', 'Cheddar Maturado', 'Alface e Tomate Frescos', 'Pão Brioche Tostado'],
    featured: true,
  },
  {
    id: 'mushroom-swiss',
    name: 'COGUMELOS & SUÍÇO',
    category: 'burgers',
    description: 'Hambúrguer bovino, queijo suíço e cogumelos salteados.',
    fullDescription:
      'Hambúrguer bovino grelhado na chama, coberto com queijo suíço Emmental derretido, cogumelos Paris salteados na manteiga de tomilho, aioli de alho assado e folhas frescas no brioche com gergelim.',
    price: 45,
    image: '/src/assets/images/menu_mushroom_swiss_1796254972312.jpg',
    calories: '680 kcal',
    prepTime: '12–15 min',
    ingredients: ['Burger Bovino 150g', 'Queijo Suíço Derretido', 'Cogumelos ao Tomilho', 'Aioli de Alho'],
    featured: true,
  },
  {
    id: 'crispy-chicken',
    name: 'FRANGO CROCANTE',
    category: 'chicken',
    description: 'Frango crocante, alface, maionese e molho suave.',
    fullDescription:
      'Sobrecoxa de frango marinada por 24 horas no buttermilk e empanada até ficar dourada e supercrocante, servida com cheddar derretido, alface picada, tomate e maionese suave de ervas no pão brioche.',
    price: 40,
    image: '/src/assets/images/menu_crispy_chicken_1796254972288.jpg',
    calories: '610 kcal',
    prepTime: '10–12 min',
    ingredients: ['Frango no Buttermilk', 'Cheddar Derretido', 'Alface Crocante', 'Maionese de Ervas'],
    featured: true,
  },
  {
    id: 'combo-meal',
    name: 'COMBO COMPLETO',
    category: 'combos',
    description: 'Hambúrguer, batata frita e bebida. A combinação perfeita!',
    fullDescription:
      'Nosso clássico Carne & Queijo servido com batatas fritas douradas temperadas com flor de sal e salsinha, além de um copo bem gelado de refrigerante artesanal.',
    price: 55,
    image: '/src/assets/images/menu_combo_meal_1796254973105.jpg',
    calories: '940 kcal',
    prepTime: '12–15 min',
    ingredients: ['Burger Carne & Queijo', 'Fritas Douradas', 'Refrigerante Gelado', 'Molho Especial'],
    featured: true,
  },
];

export const COMBO_DEALS: ComboDeal[] = [
  {
    id: 'trio-feast-combo',
    name: 'FESTIVAL TRIO VOID',
    subtitle: 'Mais Pedido · Serve 2–3 pessoas',
    description: 'Carne & Queijo, Cogumelos & Suíço e Frango Crocante acompanhados de 2 fritas grandes e 3 bebidas geladas.',
    price: 135,
    originalPrice: 158,
    itemsIncluded: ['1x Carne & Queijo', '1x Cogumelos & Suíço', '1x Frango Crocante', '2x Fritas Grandes e 3x Bebidas'],
    image: PROMO_COMBO_IMAGE,
  },
  {
    id: 'double-smash-combo',
    name: 'DUPLA NA BRASA',
    subtitle: 'Melhor Custo-Benefício · Serve 2 pessoas',
    description: 'Dois hambúrgueres artesanais à sua escolha com duas porções de batata frita e duas bebidas geladas.',
    price: 98,
    originalPrice: 114,
    itemsIncluded: ['1x Carne & Queijo', '1x Cogumelos & Suíço', '2x Fritas Médias e 2x Bebidas'],
    image: '/src/assets/images/menu_combo_meal_1796254973105.jpg',
  },
];

export const BENEFITS: BenefitItem[] = [
  {
    id: 'fresh',
    title: 'INGREDIENTES FRESCOS',
    description: 'Usamos apenas os ingredientes mais frescos para o melhor sabor.',
    iconKey: 'fresh',
  },
  {
    id: 'delivery',
    title: 'ENTREGA RÁPIDA',
    description: 'Hambúrgueres quentes e frescos entregues direto na sua porta.',
    iconKey: 'delivery',
  },
  {
    id: 'taste',
    title: 'SABOR PREMIUM',
    description: 'Sabores marcantes, qualidade superior e uma experiência inesquecível.',
    iconKey: 'taste',
  },
  {
    id: 'price',
    title: 'PREÇO JUSTO',
    description: 'Sabor incrível por um preço que cabe no seu bolso.',
    iconKey: 'price',
  },
];

export function formatRp(amount: number): string {
  return amount.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}
