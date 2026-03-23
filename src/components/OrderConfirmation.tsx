import { CheckCircle2, PartyPopper } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import type { OrderItem } from '@/hooks/useOrder';
import { motion } from 'framer-motion';

interface OrderConfirmationProps {
  open: boolean;
  onClose: () => void;
  orderNumber: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  total: number;
}

export function OrderConfirmation({
  open,
  onClose,
  orderNumber,
  items,
  subtotal,
  tax,
  total,
}: OrderConfirmationProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-card border-border">
        <DialogHeader className="text-center items-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
            className="mb-2 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-900/40"
          >
            <CheckCircle2 className="h-8 w-8 text-emerald-400" />
          </motion.div>
          <DialogTitle className="text-xl font-bold text-foreground">
            Order Confirmed!
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Your order has been placed successfully
          </DialogDescription>
        </DialogHeader>

        <div className="mt-2 space-y-4">
          <div className="rounded-lg bg-secondary/50 p-4 text-center">
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Order Number</p>
            <p className="mt-1 text-2xl font-bold text-primary tracking-wider">{orderNumber}</p>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Order Summary</p>
            {items.map((orderItem) => (
              <div key={orderItem.menuItem.id} className="flex justify-between text-sm">
                <span className="text-foreground">
                  {orderItem.quantity}× {orderItem.menuItem.name}
                </span>
                <span className="text-muted-foreground">
                  ${(orderItem.menuItem.price * orderItem.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <Separator />

          <div className="space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="text-foreground">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Tax</span>
              <span className="text-foreground">${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-base font-semibold pt-1">
              <span className="text-foreground">Total</span>
              <span className="text-primary">${total.toFixed(2)}</span>
            </div>
          </div>

          <div className="rounded-lg bg-primary/10 p-3 text-center">
            <p className="text-sm text-primary flex items-center justify-center gap-2">
              <PartyPopper className="h-4 w-4" />
              Estimated preparation: 25–35 minutes
            </p>
          </div>

          <Button
            onClick={onClose}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
          >
            Start New Order
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
