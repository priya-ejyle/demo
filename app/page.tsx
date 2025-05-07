import React from "react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  {
    label: "Products",
    groups: [
      {
        title: "Product Suite",
        icon: "box",
        links: ["Platform", "Modules", "Integrations"],
      },
    ],
  },
  {
   
    label: "Services",
    groups: [
      {
        title: "Data & AI",
        icon: "database",
        links: ["LLM Solutions", "Data Strategy"],
      },
      {
        title: "Cybersecurity",
        icon: "shield",
        links: ["Advisory", "Design & Enablement", "Lifecycle"],
      },
      {
        title: "Customer Experience",
        icon: "user",
        links: [
          "Customer Journeys",
          "Digital & AI Transformation",
          "Industry Solutions",
          "Customer-First Culture",
        ],
      },
      {
        title: "AI Infrastructure",
        icon: "cpu",
        links: ["AI Workforce"],
      },
      {
        title: "Network Automation",
        icon: "activity",
        links: [],
      },
      {
        title: "Workload Migration",
        icon: "settings",
        links: [],
      },
    ],
  },
  { label: "Partners" },
  { label: "About Us" },
  { label: "Resources" },
  { label: "Contact Us" },
];

const Navbar = () => {
  return (
    <header className="w-full border-b border-gray-800 bg-black text-white">
      <div className="container mx-auto flex flex-col lg:flex-row items-center justify-between p-4">
        <div className="text-2xl font-bold mb-2 lg:mb-0">gruve</div>
        <nav className="flex flex-col lg:flex-row items-center gap-6">
          {navItems.map((item) => (
            <div key={item.label} className="relative group">
              <a
                href="#"
                className="hover:text-green-400 font-medium text-lg flex items-center gap-1"
              >
                {item.label}
                {item.groups && <ChevronDown className="w-4 h-4" />}
              </a>
              {item.groups && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full z-20 hidden w-[800px] group-hover:flex bg-white text-black shadow-xl p-6 gap-6 rounded-lg">
                  {item.groups.map((group) => (
                    <div key={group.title} className="flex-1">
                      <div className="flex items-center gap-2 font-semibold mb-2">
                        <span className="capitalize text-base">{group.title}</span>
                      </div>
                      <ul className="space-y-1">
                        {group.links.map((link) => (
                          <li key={link}>
                            <a
                              href="#"
                              className="text-sm hover:text-green-600"
                            >
                              {link}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Button className="ml-0 lg:ml-4 bg-green-600 hover:bg-green-700 text-white">
            Let’s Talk
          </Button>
        </nav>

        {/* Mobile nav */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="absolute top-4 right-4 lg:hidden">
              <Menu className="text-white" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="bg-black text-white w-72">
            <div className="flex flex-col space-y-4 p-4">
              {navItems.map((item) => (
                <div key={item.label}>
                  <a href="#" className="block font-medium mb-2 text-lg">
                    {item.label}
                  </a>
                  {item.groups && (
                    <div className="ml-2 space-y-1">
                      {item.groups.map((group) => (
                        <div key={group.title}>
                          <div className="text-sm font-semibold">
                            {group.title}
                          </div>
                          {group.links.map((link) => (
                            <a
                              key={link}
                              href="#"
                              className="block text-sm ml-2 hover:text-green-500"
                            >
                              {link}
                            </a>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Button className="bg-green-600 hover:bg-green-700 text-white">
                Let’s Talk
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};

export default Navbar;