import React, { useState, useEffect } from "react";
import {
  LayoutDashboard,
  ShoppingCart,
  Users,
  Truck,
  BarChart3,
  Store,
  Search,
  Command,
  ChevronRight,
  LogOut,
  Box,
  Wallet,
  Globe,
  MessageSquare,
} from "lucide-react";
import { motion } from "framer-motion";

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [activeItem, setActiveItem] = useState("Dashboard");
  const [openSubmenu, setOpenSubmenu] = useState("Products");
  const [searchQuery, setSearchQuery] = useState("");

  // Auto collapse on small screens
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) setCollapsed(true);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const menuGroups = [
    {
      group: "CORE",
      items: [
        { icon: LayoutDashboard, label: "Dashboard" },
        {
          icon: Box,
          label: "Products",
          children: ["All Products", "Inventory", "Categories", "Collections"],
        },
        {
          icon: ShoppingCart,
          label: "Orders",
          children: ["Pending", "Completed", "Returns"],
        },
      ],
    },
    {
      group: "GROWTH",
      items: [
        { icon: Users, label: "Customers", children: ["Segments", "Reviews"] },
        {
          icon: MessageSquare,
          label: "Marketing",
          children: ["Campaigns", "Discounts"],
        },
        { icon: BarChart3, label: "Analytics" },
      ],
    },
    {
      group: "MANAGEMENT",
      items: [
        { icon: Truck, label: "Logistics" },
        { icon: Wallet, label: "Finances" },
        { icon: Globe, label: "Channels" },
      ],
    },
  ];

  // 🔍 Filter logic
  const filteredGroups = menuGroups
    .map((group) => {
      const filteredItems = group.items
        .map((item) => {
          const matchLabel = item.label
            .toLowerCase()
            .includes(searchQuery.toLowerCase());

          if (item.children) {
            const filteredChildren = item.children.filter((child) =>
              child.toLowerCase().includes(searchQuery.toLowerCase())
            );

            if (matchLabel || filteredChildren.length > 0) {
              return { ...item, children: filteredChildren };
            }
          }

          if (matchLabel) return item;
          return null;
        })
        .filter(Boolean);

      return filteredItems.length > 0
        ? { ...group, items: filteredItems }
        : null;
    })
    .filter(Boolean);

  return (
    <div className="flex h-screen bg-[#050505] p-5 font-sans text-slate-400 overflow-hidden">

      {/* Sidebar */}
      <aside
        className={`relative flex flex-col gap-4 transition-all duration-500 ease-in-out z-20
        ${collapsed ? "w-20" : "w-72"}`}
      >
        {/* Brand */}
        <div className="bg-[#111114] border border-white/5 rounded-[24px] p-3 flex items-center gap-3 shrink-0">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="relative shrink-0"
          >
            <div className="absolute inset-0 bg-indigo-500 blur-md opacity-40"></div>
            <div className="relative w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white border border-white/20">
              <Store size={26} />
            </div>
          </motion.div>

          {!collapsed && (
            <div>
              <h1 className="text-white font-black text-xl">LUMINA</h1>
              <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-[0.2em]">
                Systems V2
              </p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex-1 bg-[#111114] border border-white/5 rounded-[32px] p-3 overflow-y-auto no-scrollbar">

          {/* Search */}
          <div className="mb-6 px-1">
            <div
              className={`flex items-center bg-[#1a1a1e] border border-white/5 rounded-2xl p-2.5 ${
                collapsed ? "justify-center" : "px-4"
              }`}
            >
              <Search size={18} />
              {!collapsed && (
                <>
                  <input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Quick search..."
                    className="bg-transparent border-none outline-none text-sm ml-3 w-full text-slate-200"
                  />
                  <Command size={14} />
                </>
              )}
            </div>
          </div>

          {filteredGroups.map((group) => (
            <div key={group.group} className="mb-6">
              {!collapsed && (
                <p className="px-4 text-[10px] font-black text-slate-600 tracking-[0.25em] mb-3 uppercase">
                  {group.group}
                </p>
              )}

              {group.items.map((item) => (
                <div key={item.label}>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => {
                      setActiveItem(item.label);
                      if (item.children)
                        setOpenSubmenu(
                          openSubmenu === item.label ? "" : item.label
                        );
                    }}
                    className={`relative w-full flex items-center transition-all duration-300 rounded-[18px] p-3
                    ${
                      activeItem === item.label
                        ? "text-white"
                        : "hover:bg-white/5 text-slate-400"
                    }
                    ${collapsed ? "justify-center" : "justify-between"}`}
                  >
                    {activeItem === item.label && (
                      <>
                        <div className="absolute inset-0 bg-indigo-500/10 border border-indigo-500/20 rounded-[18px]" />
                        <div className="absolute -left-1 w-1.5 h-6 bg-indigo-500 rounded-full shadow-[0_0_15px_rgba(99,102,241,0.8)]" />
                      </>
                    )}

                    <div className="flex items-center gap-4 relative z-10">
                      <motion.div
                        animate={
                          activeItem === item.label
                            ? { scale: 1.2 }
                            : { scale: 1 }
                        }
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <item.icon size={22} />
                      </motion.div>

                      {!collapsed && (
                        <span className="text-[15px] font-semibold">
                          {item.label}
                        </span>
                      )}
                    </div>

                    {!collapsed && item.children && (
                      <ChevronRight
                        size={16}
                        className={
                          openSubmenu === item.label
                            ? "rotate-90 text-indigo-400"
                            : ""
                        }
                      />
                    )}
                  </motion.button>

                  {!collapsed &&
                    item.children &&
                    openSubmenu === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="ml-8 mt-2 border-l-2 border-white/5 pl-6 space-y-4 py-2"
                      >
                        {item.children.map((child) => (
                          <div
                            key={child}
                            className="text-[13px] hover:text-indigo-400 cursor-pointer"
                          >
                            {child}
                          </div>
                        ))}
                      </motion.div>
                    )}
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Collapse Button */}
        <motion.button
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setCollapsed(!collapsed)}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2
          w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center
          border-4 border-[#050505] text-white shadow-xl z-50"
        >
          <ChevronRight size={16} className={collapsed ? "" : "rotate-180"} />
        </motion.button>

        {/* Profile (no framer motion now) */}
        <div className="bg-[#111114] border border-white/5 rounded-[24px] p-3 flex items-center gap-3 shrink-0 overflow-hidden">
          <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-white/10 flex items-center justify-center shrink-0 ml-0.5">
            <img
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex"
              alt="avatar"
              className="w-10 h-10 object-cover rounded-xl"
            />
          </div>

          {!collapsed && (
            <>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-white truncate">
                  Alex Rivai
                </p>
                <p className="text-[10px] text-slate-500 font-bold uppercase">
                  System Admin
                </p>
              </div>
              <LogOut
                size={18}
                className="text-slate-500 hover:text-red-400 cursor-pointer"
              />
            </>
          )}
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6 md:p-10 text-white overflow-auto">
        <h1 className="text-3xl md:text-4xl font-black">{activeItem}</h1>
      </main>
    </div>
  );
};

export default Sidebar;
