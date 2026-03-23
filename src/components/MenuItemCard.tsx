import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { DietaryBadgeComponent } from './DietaryBadge';
import type { MenuItem } from '@/data/menu';
import { motion } from 'framer-motion';

interface MenuItemCardProps {
  item: MenuItem;
  onAdd: (item: MenuItem, qty: number) => void;
}

export function MenuItemCard({ item, onAdd }: MenuItemCardProps) {
  const [qty, setQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    onAdd(item, qty);
    setJustAdded(true);
    setTimeout(() => {
      setJustAdded(false);
      setQty(1);
    }, 800);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="group overflow-hidden border-border/50 bg-card hover:border-primary/30 transition-all duration-300">
        <div className="relative h-44 overflow-hidden">
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute bottom-3 left-3 flex gap-1.5">
            {item.badges.map((badge) => (
              <DietaryBadgeComponent key={badge} badge={badge} />
            ))}
          </div>
          <div className="absolute top-3 right-3 rounded-full bg-black/70 px-3 py-1 text-sm font-semibold text-primary">
            ${item.price.toFixed(2)}
          </div>
        </div>

        <div className="p-4 space-y-3">
          <h3 className="text-lg font-semibold text-foreground leading-tight">
            {item.name}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
            {item.description}
          </p>

          <div className="flex items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2 rounded-lg border border-border bg-secondary/50 p-0.5">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-primary/20 hover:text-primary transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-6 text-center text-sm font-medium text-foreground">
                {qty}
              </span>
              <button
                onClick={() => setQty(Math.min(10, qty + 1))}
                className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-primary/20 hover:text-primary transition-colors"
                aria-label="Increase quantity"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <Button
              onClick={handleAdd}
              size="sm"
              className={`flex-1 font-medium transition-all duration-300 ${
                justAdded
                  ? 'bg-emerald-600 hover:bg-emerald-600 text-white'
                  : 'bg-primary hover:bg-primary/90 text-primary-foreground'
              }`}
            >
              {justAdded ? '✓ Added!' : 'Add to Order'}
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
