import { Logo } from "@/components/ui/logo";
import { Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
  const navItems = [
    { name: "Destinations", href: "#features" },
    { name: "AI Trip Planner", href: "#planner" },
    { name: "About Us", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  const socialLinks = [
    { name: "Facebook", icon: <Facebook className="h-5 w-5" />, href: "#" },
    { name: "Twitter", icon: <Twitter className="h-5 w-5" />, href: "#" },
    { name: "Instagram", icon: <Instagram className="h-5 w-5" />, href: "#" },
  ];

  return (
    <footer className="bg-card">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col items-center justify-between md:flex-row">
          <Logo />
          <nav className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 md:mt-0">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.name}
              </a>
            ))}
          </nav>
          <div className="mt-6 flex items-center gap-4 md:mt-0">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                className="text-muted-foreground transition-colors hover:text-foreground"
                aria-label={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
        <hr className="my-6 border-border" />
        <p className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Yaloo. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
