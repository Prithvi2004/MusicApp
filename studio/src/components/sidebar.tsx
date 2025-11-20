'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, Library, Bot } from 'lucide-react';
import { motion } from 'framer-motion';

import { cn } from '@/lib/utils';
import { CosmicStreamLogo } from '@/components/icons';
import { Button } from '@/components/ui/button';

const navItems = [
  { href: '#', icon: Home, label: 'Home' },
  { href: '#', icon: Search, label: 'Search' },
  { href: '#', icon: Library, label: 'Your Library' },
  { href: '#', icon: Bot, label: 'AI Mix' },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-4 top-4 bottom-4 z-40 flex w-16 flex-col items-center space-y-6 rounded-2xl p-4 glassmorphism transition-all duration-300 hover:w-56 group">
      <Link href="/" className="shrink-0">
        <CosmicStreamLogo className="h-8 w-8 text-foreground" />
      </Link>
      
      <nav className="flex flex-1 flex-col items-start space-y-2 w-full">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link href={item.href} key={item.label} className="w-full">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="ghost"
                  className={cn(
                    "w-full justify-start gap-4 p-3",
                    isActive && "bg-primary/20 text-primary",
                    "group-hover:w-full"
                  )}
                >
                  <item.icon className="h-6 w-6 shrink-0" />
                  <span className="opacity-0 transition-opacity duration-200 group-hover:opacity-100">{item.label}</span>
                </Button>
              </motion.div>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
