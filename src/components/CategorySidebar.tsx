import { Salad, UtensilsCrossed, Cake, Wine } from 'lucide-react';
import type { MenuCategory } from '@/data/menu';
import { cn } from '@/lib/utils';

const iconMap: Record<string, React.ElementType> = {
  Salad,
  UtensilsCrossed,
  Cake,
  Wine,
};

interface CategorySidebarProps {
  categories: MenuCategory[];
  activeCategory: string;
  onSelect: (id: string) => void;
}

export function CategorySidebar({ categories, activeCategory, onSelect }: CategorySidebarProps) {
  return (
    <nav className="flex flex-col gap-1 p-3">
      <div className="mb-4 px-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/20">
            <span className="text-lg">🔥</span>
          </div>
          <div>
            <h1 className="text-lg font-bold text-foreground leading-tight">Ember Bistro</h1>
            <p className="text-[11px] text-muted-foreground tracking-wide uppercase">Est. 2019</p>
          </div>
        </div>
      </div>

      <div className="px-3 mb-2">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">Menu</p>
      </div>

      {categories.map((cat) => {
        const Icon = iconMap[cat.icon];
        const isActive = activeCategory === cat.id;
        return (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id)}
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200',
              isActive
                ? 'bg-primary/15 text-primary shadow-sm'
                : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
            )}
          >
            {Icon && <Icon className={cn('h-4.5 w-4.5', isActive ? 'text-primary' : '')} />}
            <span>{cat.name}</span>
            <span className={cn(
              'ml-auto text-xs rounded-full px-2 py-0.5',
              isActive ? 'bg-primary/20 text-primary' : 'bg-secondary text-muted-foreground'
            )}>
              {cat.items.length}
            </span>
          </button>
        );
      })}

      <div className="mt-auto pt-6 px-3">
        <div className="rounded-lg bg-secondary/50 p-3 text-center">
          <p className="text-xs text-muted-foreground">Open Daily</p>
          <p className="text-sm font-medium text-foreground">5:00 PM – 11:00 PM</p>
        </div>
      </div>
    </nav>
  );
}
