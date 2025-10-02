'use client';

import { useState, useContext, KeyboardEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Input } from '../ui/input';
import { CartContext } from '@/context/cart-context';
import type { ProductCategory } from '@/lib/types';

type Category = {
  name: string;
  slug: ProductCategory;
};

type HeaderProps = {
  categories: Category[];
};

export function Header({ categories }: HeaderProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { cart } = useContext(CartContext);
  const router = useRouter();

  const navCategories = categories;

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleSearch = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchQuery.trim() !== '') {
      router.push(`/tim-kiem?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Mở menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px]">
              <div className="p-6">
                <Logo />
                <nav className="mt-8 flex flex-col gap-4">
                  {navCategories.map((category) => (
                    <Link
                      key={category.slug}
                      href={`/san-pham/${category.slug}`}
                      className="text-lg font-medium text-foreground hover:text-primary/80"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {category.name}
                    </Link>
                  ))}
                  <Link
                      href={`/san-pham/bo-suu-tap`}
                      className="text-lg font-medium text-foreground hover:text-primary/80"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Bộ sưu tập
                    </Link>
                </nav>
              </div>
            </SheetContent>
          </Sheet>
          {!isSearchOpen && <Logo />}
        </div>

        <nav className="hidden lg:flex items-center gap-6">
          {navCategories.map((category) => (
            <Link
              key={category.slug}
              href={`/san-pham/${category.slug}`}
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              {category.name}
            </Link>
          ))}
          <Link
            href={`/san-pham/bo-suu-tap`}
            className="text-sm font-medium transition-colors hover:text-primary"
          >
            Bộ sưu tập
          </Link>
        </nav>

        {isSearchOpen && (
          <div className="absolute left-0 w-full px-4 sm:px-12 lg:px-24 bg-background h-16 flex items-center animate-in fade-in duration-300">
             <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Tìm kiếm sản phẩm..."
                className="w-full pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearch}
              />
            </div>
            <Button variant="ghost" size="icon" onClick={() => setIsSearchOpen(false)} className="ml-2">
              <X className="h-6 w-6" />
            </Button>
          </div>
        )}

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => setIsSearchOpen(!isSearchOpen)} className={isSearchOpen ? 'hidden' : 'flex'}>
            <Search className="h-6 w-6" />
            <span className="sr-only">Tìm kiếm</span>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <Link href="/dang-nhap">
              <User className="h-6 w-6" />
              <span className="sr-only">Tài khoản</span>
            </Link>
          </Button>
          <Button variant="ghost" size="icon" asChild className="relative">
            <Link href="/gio-hang">
              <ShoppingBag className="h-6 w-6" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
                  {totalItems}
                </span>
              )}
              <span className="sr-only">Giỏ hàng</span>
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
