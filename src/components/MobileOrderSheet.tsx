import { ShoppingBag } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { OrderPanel } from './OrderPanel';
import type { OrderItem } from '@/hooks/useOrder';

interface MobileOrderSheetProps {
  items: OrderItem[];
  subtotal: number;
  tax: number;
  total: number;
  itemCount: number;
  onUpdateQuantity: (itemId: string, qty: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearOrder: () => void;
  onPlaceOrder: () => void;
}

export function MobileOrderSheet(props: MobileOrderSheetProps) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <button className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 lg:hidden">
          <ShoppingBag className="h-5 w-5" />
          {props.itemCount > 0 && (
            <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-destructive px-1 text-[11px] font-bold text-white">
              {props.itemCount}
            </span>
          )}
        </button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[340px] p-0 bg-card border-border">
        <OrderPanel {...props} />
      </SheetContent>
    </Sheet>
  );
}
