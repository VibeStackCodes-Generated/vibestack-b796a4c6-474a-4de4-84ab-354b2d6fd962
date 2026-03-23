import { useState, useCallback, useMemo } from 'react';
import type { MenuItem } from '@/data/menu';

export interface OrderItem {
  menuItem: MenuItem;
  quantity: number;
}

const TAX_RATE = 0.0875;

export function useOrder() {
  const [items, setItems] = useState<OrderItem[]>([]);
  const [isPlaced, setIsPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  const addItem = useCallback((menuItem: MenuItem) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.menuItem.id === menuItem.id);
      if (existing) {
        return prev.map((i) =>
          i.menuItem.id === menuItem.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { menuItem, quantity: 1 }];
    });
  }, []);

  const removeItem = useCallback((itemId: string) => {
    setItems((prev) => prev.filter((i) => i.menuItem.id !== itemId));
  }, []);

  const updateQuantity = useCallback((itemId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.menuItem.id !== itemId));
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.menuItem.id === itemId ? { ...i, quantity } : i
      )
    );
  }, []);

  const clearOrder = useCallback(() => {
    setItems([]);
    setIsPlaced(false);
    setOrderNumber('');
  }, []);

  const placeOrder = useCallback(() => {
    const num = `EB-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    setOrderNumber(num);
    setIsPlaced(true);
    return num;
  }, []);

  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.menuItem.price * i.quantity, 0),
    [items]
  );

  const tax = useMemo(() => subtotal * TAX_RATE, [subtotal]);
  const total = useMemo(() => subtotal + tax, [subtotal, tax]);
  const itemCount = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items]
  );

  return {
    items,
    addItem,
    removeItem,
    updateQuantity,
    clearOrder,
    placeOrder,
    subtotal,
    tax,
    total,
    itemCount,
    isPlaced,
    orderNumber,
  };
}
