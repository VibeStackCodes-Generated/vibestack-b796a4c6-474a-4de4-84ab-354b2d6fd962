import { ShoppingBag, Trash2, Plus, Minus, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import type { OrderItem } from '@/hooks/useOrder';
import { motion, AnimatePresence } from 'framer-motion';

interface OrderPanelProps {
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

export function OrderPanel({
  items,
  subtotal,
  tax,
  total,
  itemCount,
  onUpdateQuantity,
  onRemoveItem,
  onClearOrder,
  onPlaceOrder,
}: OrderPanelProps) {
  return (
    <div className="flex h-full flex-col bg-card">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border p-4">
        <div className="flex items-center gap-2">
          <ShoppingBag className="h-5 w-5 text-primary" />
          <h2 className="text-base font-semibold text-foreground">Your Order</h2>
          {itemCount > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[11px] font-bold text-primary-foreground">
              {itemCount}
            </span>
          )}
        </div>
        {items.length > 0 && (
          <button
            onClick={onClearOrder}
            className="text-xs text-muted-foreground hover:text-destructive transition-colors"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Items */}
      <ScrollArea className="flex-1 px-4">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-secondary">
              <ShoppingBag className="h-6 w-6 text-muted-foreground" />
            </div>
            <p className="text-sm font-medium text-muted-foreground">Your order is empty</p>
            <p className="mt-1 text-xs text-muted-foreground/70">Add items from the menu to get started</p>
          </div>
        ) : (
          <div className="py-3 space-y-1">
            <AnimatePresence mode="popLayout">
              {items.map((orderItem) => (
                <motion.div
                  key={orderItem.menuItem.id}
                  layout
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="group rounded-lg p-2.5 hover:bg-secondary/50 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        {orderItem.menuItem.name}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        ${orderItem.menuItem.price.toFixed(2)} each
                      </p>
                    </div>
                    <p className="text-sm font-semibold text-primary whitespace-nowrap">
                      ${(orderItem.menuItem.price * orderItem.quantity).toFixed(2)}
                    </p>
                  </div>

                  <div className="mt-2 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => onUpdateQuantity(orderItem.menuItem.id, orderItem.quantity - 1)}
                        className="flex h-6 w-6 items-center justify-center rounded-md border border-border text-muted-foreground hover:border-primary hover:text-primary transition-colors"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-6 text-center text-xs font-medium text-foreground">
                        {orderItem.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(orderItem.menuItem.id, orderItem.quantity + 1)}
                        className="flex h-6 w-6 items-center justify-center rounded-md border border-border text-muted-foreground hover:border-primary hover:text-primary transition-colors"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <button
                      onClick={() => onRemoveItem(orderItem.menuItem.id)}
                      className="flex h-6 w-6 items-center justify-center rounded-md text-muted-foreground opacity-0 group-hover:opacity-100 hover:text-destructive transition-all"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </ScrollArea>

      {/* Totals */}
      {items.length > 0 && (
        <div className="border-t border-border p-4 space-y-3">
          <div className="space-y-1.5">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="text-foreground">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Tax (8.75%)</span>
              <span className="text-foreground">${tax.toFixed(2)}</span>
            </div>
            <Separator className="my-2" />
            <div className="flex justify-between">
              <span className="text-base font-semibold text-foreground">Total</span>
              <span className="text-lg font-bold text-primary">${total.toFixed(2)}</span>
            </div>
          </div>

          <Button
            onClick={onPlaceOrder}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold h-11 text-sm"
          >
            Place Order — ${total.toFixed(2)}
          </Button>
        </div>
      )}
    </div>
  );
}
