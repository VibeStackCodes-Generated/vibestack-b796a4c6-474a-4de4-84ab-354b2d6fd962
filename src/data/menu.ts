export type DietaryBadge = 'V' | 'VG' | 'GF';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  badges: DietaryBadge[];
  image: string;
  category: string;
}

export interface MenuCategory {
  id: string;
  name: string;
  icon: string;
  items: MenuItem[];
}

export const menuData: MenuCategory[] = [
  {
    id: 'appetizers',
    name: 'Appetizers',
    icon: 'Salad',
    items: [
      {
        id: 'app-1',
        name: 'Truffle Burrata',
        description: 'Creamy burrata with black truffle honey, heirloom tomatoes, and basil oil on toasted sourdough.',
        price: 16.50,
        badges: ['V', 'GF'],
        image: 'https://img.vibestack.site/s/burrata%20truffle%20appetizer/600/400',
        category: 'appetizers',
      },
      {
        id: 'app-2',
        name: 'Crispy Calamari',
        description: 'Lightly battered squid rings with smoked paprika aioli and charred lemon wedges.',
        price: 14.00,
        badges: [],
        image: 'https://img.vibestack.site/s/crispy%20calamari%20plated/600/400',
        category: 'appetizers',
      },
      {
        id: 'app-3',
        name: 'Roasted Beet Tartare',
        description: 'Golden and ruby beets with avocado mousse, pickled shallots, and microgreens.',
        price: 13.00,
        badges: ['VG', 'GF'],
        image: 'https://img.vibestack.site/s/beet%20tartare%20fine%20dining/600/400',
        category: 'appetizers',
      },
      {
        id: 'app-4',
        name: 'Wagyu Beef Sliders',
        description: 'Three mini wagyu patties with aged cheddar, caramelized onions, and house-made pickles.',
        price: 19.00,
        badges: [],
        image: 'https://img.vibestack.site/s/wagyu%20beef%20sliders/600/400',
        category: 'appetizers',
      },
    ],
  },
  {
    id: 'mains',
    name: 'Mains',
    icon: 'UtensilsCrossed',
    items: [
      {
        id: 'main-1',
        name: 'Pan-Seared Salmon',
        description: 'Atlantic salmon with saffron risotto, broccolini, and a citrus beurre blanc sauce.',
        price: 32.00,
        badges: ['GF'],
        image: 'https://img.vibestack.site/s/pan%20seared%20salmon%20plated/600/400',
        category: 'mains',
      },
      {
        id: 'main-2',
        name: 'Filet Mignon',
        description: '8oz center-cut filet with truffle mashed potatoes, grilled asparagus, and red wine jus.',
        price: 48.00,
        badges: ['GF'],
        image: 'https://img.vibestack.site/s/filet%20mignon%20steak%20dinner/600/400',
        category: 'mains',
      },
      {
        id: 'main-3',
        name: 'Wild Mushroom Risotto',
        description: 'Arborio rice with porcini, chanterelle, and shiitake mushrooms finished with aged parmesan.',
        price: 26.00,
        badges: ['V', 'GF'],
        image: 'https://img.vibestack.site/s/mushroom%20risotto%20restaurant/600/400',
        category: 'mains',
      },
      {
        id: 'main-4',
        name: 'Herb-Crusted Lamb Rack',
        description: 'New Zealand lamb rack with rosemary potatoes, roasted root vegetables, and mint gremolata.',
        price: 44.00,
        badges: ['GF'],
        image: 'https://img.vibestack.site/s/herb%20crusted%20lamb%20rack/600/400',
        category: 'mains',
      },
    ],
  },
  {
    id: 'desserts',
    name: 'Desserts',
    icon: 'Cake',
    items: [
      {
        id: 'des-1',
        name: 'Crème Brûlée',
        description: 'Classic vanilla bean custard with a caramelized sugar crust and fresh berries.',
        price: 12.00,
        badges: ['V', 'GF'],
        image: 'https://img.vibestack.site/s/creme%20brulee%20dessert/600/400',
        category: 'desserts',
      },
      {
        id: 'des-2',
        name: 'Chocolate Lava Cake',
        description: 'Warm dark chocolate fondant with a molten center, served with vanilla bean gelato.',
        price: 14.00,
        badges: ['V'],
        image: 'https://img.vibestack.site/s/chocolate%20lava%20cake/600/400',
        category: 'desserts',
      },
      {
        id: 'des-3',
        name: 'Mango Panna Cotta',
        description: 'Silky coconut panna cotta with Alphonso mango coulis and toasted coconut flakes.',
        price: 11.00,
        badges: ['VG', 'GF'],
        image: 'https://img.vibestack.site/s/mango%20panna%20cotta/600/400',
        category: 'desserts',
      },
    ],
  },
  {
    id: 'drinks',
    name: 'Drinks',
    icon: 'Wine',
    items: [
      {
        id: 'drink-1',
        name: 'Ember Old Fashioned',
        description: 'Bourbon, smoked maple syrup, Angostura bitters, and a flamed orange peel.',
        price: 16.00,
        badges: ['VG', 'GF'],
        image: 'https://img.vibestack.site/s/old%20fashioned%20cocktail/600/400',
        category: 'drinks',
      },
      {
        id: 'drink-2',
        name: 'Lavender Spritz',
        description: 'Prosecco, elderflower liqueur, lavender syrup, and a splash of soda water.',
        price: 14.00,
        badges: ['VG', 'GF'],
        image: 'https://img.vibestack.site/s/lavender%20cocktail%20spritz/600/400',
        category: 'drinks',
      },
      {
        id: 'drink-3',
        name: 'Artisan Espresso Martini',
        description: 'Vodka, fresh espresso, coffee liqueur, and vanilla bean, shaken to a silky froth.',
        price: 15.00,
        badges: ['VG', 'GF'],
        image: 'https://img.vibestack.site/s/espresso%20martini%20cocktail/600/400',
        category: 'drinks',
      },
      {
        id: 'drink-4',
        name: 'Fresh Pressed Juices',
        description: 'Choose from: Citrus Sunrise, Green Vitality, or Berry Bliss. Made to order.',
        price: 8.00,
        badges: ['VG', 'GF'],
        image: 'https://img.vibestack.site/s/fresh%20pressed%20juice%20colorful/600/400',
        category: 'drinks',
      },
    ],
  },
];
