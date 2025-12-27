import { Logo } from "@/components/ui/logo";

export function Footer() {
  const navItems = [
    { name: "Destinations", href: "#features" },
    { name: "AI Trip Planner", href: "#planner" },
    { name: "About Us", href: "#about" },
  ];

  return (
    <footer className="bg-card">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col items-center justify-between md:flex-row">
          <Logo />
          <div className="mt-4 flex items-center gap-6 md:mt-0">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.name}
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
