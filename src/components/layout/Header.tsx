import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { Store, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'หน้าแรก' },
    { path: '/restaurants', label: 'เลือกร้าน' },
  ];

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100 }}
    >
      <div className="glass-card mx-4 mt-4 rounded-2xl">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <motion.div
                className="p-1 rounded-xl bg-gradient-to-br from-primary to-accent"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                <img
                  src="/logo-white.svg"
                  alt="Data Judge Logo"
                  className="w-12 h-12"
                />
              </motion.div>
              <div>
                <span className="font-bold text-lg text-foreground">Data Judge</span>
                <span className="block font-bold text-base text-muted-foreground">เสียงสะท้อน</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-2">
              {navItems.map(item => (
                <Link key={item.path} to={item.path}>
                  <Button
                    variant={location.pathname === item.path ? "default" : "ghost"}
                    className={cn(
                      location.pathname === item.path
                        ? "bg-primary/80 hover:bg-primary"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {item.label}
                  </Button>
                </Link>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden md:flex items-center gap-4">
              <Link to="/restaurants">
                <Button className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
                  <Store className="w-4 h-4 mr-2" />
                  เริ่มวิเคราะห์
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>

          {/* Mobile Menu */}
          <motion.div
            className={cn(
              "md:hidden overflow-hidden",
              mobileMenuOpen ? "block" : "hidden"
            )}
            initial={{ height: 0, opacity: 0 }}
            animate={mobileMenuOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
          >
            <nav className="flex flex-col gap-2 pt-4 border-t border-border/50 mt-4">
              {navItems.map(item => (
                <Link key={item.path} to={item.path} onClick={() => setMobileMenuOpen(false)}>
                  <Button
                    variant={location.pathname === item.path ? "default" : "ghost"}
                    className="w-full justify-start"
                  >
                    {item.label}
                  </Button>
                </Link>
              ))}
              <Link to="/restaurants" onClick={() => setMobileMenuOpen(false)}>
                <Button className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 mt-2">
                  <Store className="w-4 h-4 mr-2" />
                  เริ่มวิเคราะห์
                </Button>
              </Link>
            </nav>
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
}
