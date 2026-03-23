import { useState, useRef, useEffect } from 'react';
import { Search, Menu as MenuIcon } from 'lucide-react';
import { menuData } from '@/data/menu';
import type { MenuItem } from '@/data/menu';
import { useOrder } from '@/hooks/useOrder';
import { CategorySidebar } from '@/components/CategorySidebar';
import { MenuItemCard } from '@/components/MenuItemCard';
import { OrderPanel } from '@/components/OrderPanel';
import { OrderConfirmation } from '@/components/OrderConfirmation';
import { MobileOrderSheet } from '@/components/MobileOrderSheet';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
import { motion, AnimatePresence } from 'framer-motion';

export default function Index() {
  const [activeCategory, setActiveCategory] = useState(menuData[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const order = useOrder();

  const handleCategorySelect = (id: string) => {
    setActiveCategory(id);
    const el = sectionRefs.current[id];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAddItem = (item: MenuItem, qty: number) => {
    for (let i = 0; i < qty; i++) {
      order.addItem(item);
    }
  };

  const handlePlaceOrder = () => {
    order.placeOrder();
    setShowConfirmation(true);
  };

  const handleCloseConfirmation = () => {
    setShowConfirmation(false);
    order.clearOrder();
  };

  const filteredCategories = menuData.map((cat) => ({
    ...cat,
    items: cat.items.filter(
      (item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter((cat) => cat.items.length > 0);

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-60 flex-col border-r border-border bg-sidebar-background">
        <ScrollArea className="flex-1">
          <CategorySidebar
            categories={menuData}
            activeCategory={activeCategory}
            onSelect={handleCategorySelect}
          />
        </ScrollArea>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="flex items-center gap-3 border-b border-border px-4 py-3 lg:px-6">
          {/* Mobile menu trigger */}
          <Sheet>
            <SheetTrigger asChild>
              <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground hover:text-foreground lg:hidden">
                <MenuIcon className="h-4 w-4" />
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-60 p-0 bg-sidebar-background border-border">
              <CategorySidebar
                categories={menuData}
                activeCategory={activeCategory}
                onSelect={handleCategorySelect}
              />
            </SheetContent>
          </Sheet>

          {/* Mobile logo */}
          <div className="flex items-center gap-2 lg:hidden">
            <span className="text-lg">🔥</span>
            <span className="font-bold text-foreground">Ember Bistro</span>
          </div>

          {/* Search */}
          <div className="relative flex-1 max-w-md ml-auto lg:ml-0">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search menu items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-border bg-secondary/50 py-2 pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary/50 transition-colors"
            />
          </div>

          {/* Category pills - desktop */}
          <div className="hidden md:flex items-center gap-2 lg:hidden">
            {menuData.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategorySelect(cat.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                  activeCategory === cat.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-muted-foreground hover:text-foreground'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </header>

        {/* Menu Content */}
        <ScrollArea className="flex-1">
          <div className="p-4 lg:p-6 space-y-10 pb-24 lg:pb-6">
            {filteredCategories.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <p className="text-lg font-medium text-muted-foreground">No items found</p>
                <p className="mt-1 text-sm text-muted-foreground/70">
                  Try a different search term
                </p>
              </div>
            ) : (
              filteredCategories.map((category) => (
                <section
                  key={category.id}
                  ref={(el) => { sectionRefs.current[category.id] = el; }}
                >
                  <div className="mb-5">
                    <h2 className="text-2xl font-bold text-foreground">{category.name}</h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {category.items.length} item{category.items.length !== 1 ? 's' : ''} available
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                    {category.items.map((item) => (
                      <MenuItemCard
                        key={item.id}
                        item={item}
                        onAdd={handleAddItem}
                      />
                    ))}
                  </div>
                </section>
              ))
            )}
          </div>
        </ScrollArea>
      </main>

      {/* Desktop Order Panel */}
      <aside className="hidden lg:flex w-80 flex-col border-l border-border">
        <OrderPanel
          items={order.items}
          subtotal={order.subtotal}
          tax={order.tax}
          total={order.total}
          itemCount={order.itemCount}
          onUpdateQuantity={order.updateQuantity}
          onRemoveItem={order.removeItem}
          onClearOrder={order.clearOrder}
          onPlaceOrder={handlePlaceOrder}
        />
      </aside>

      {/* Mobile Order FAB + Sheet */}
      <MobileOrderSheet
        items={order.items}
        subtotal={order.subtotal}
        tax={order.tax}
        total={order.total}
        itemCount={order.itemCount}
        onUpdateQuantity={order.updateQuantity}
        onRemoveItem={order.removeItem}
        onClearOrder={order.clearOrder}
        onPlaceOrder={handlePlaceOrder}
      />

      {/* Order Confirmation Dialog */}
      <OrderConfirmation
        open={showConfirmation}
        onClose={handleCloseConfirmation}
        orderNumber={order.orderNumber}
        items={order.items}
        subtotal={order.subtotal}
        tax={order.tax}
        total={order.total}
      />
    </div>
  );
}
