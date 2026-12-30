// import React from "react";
// import { Link } from "react-router-dom";
// import {
//   NavigationMenu,
//   NavigationMenuContent,
//   NavigationMenuItem,
//   NavigationMenuLink,
//   NavigationMenuList,
//   NavigationMenuTrigger,
//   navigationMenuTriggerStyle,
// } from "@/components/ui/navigation-menu";

// const Navbar = () => {
//   return (
//     <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
//       <div className="container mx-auto flex h-16 items-center justify-between px-4">
//         {/* Brand Logo / Name */}
//         <Link to="/" className="text-xl font-bold tracking-tight">
//           EventSphere
//         </Link>

//         {/* Navigation Links */}
//         <NavigationMenu>
//           <NavigationMenuList>
//             {/* Home Link */}
//             <NavigationMenuItem>
//               <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
//                 <Link to="/">Home</Link>
//                 <Link >About</Link>
//                 <Link to="/contact">Contact</Link>
//               </NavigationMenuLink>
//             </NavigationMenuItem>

            
//             {/* <NavigationMenuItem>
//               <NavigationMenuTrigger>Portals</NavigationMenuTrigger>
//               <NavigationMenuContent>
//                 <ul className="grid w-[220px] gap-1 p-2">
//                   <li>
//                     <NavigationMenuLink asChild>
//                       <Link
//                         to="/portal"
//                         className="block select-none rounded-md p-2 text-sm leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground"
//                       >
//                         Admin Portal
//                       </Link>
//                     </NavigationMenuLink>
//                   </li>
//                   <li>
//                     <NavigationMenuLink asChild>
//                       <Link
//                         to="/portal/exhibitor"
//                         className="block select-none rounded-md p-2 text-sm leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground"
//                       >
//                         Exhibitor Portal
//                       </Link>
//                     </NavigationMenuLink>
//                   </li>
//                   <li>
//                     <NavigationMenuLink asChild>
//                       <Link
//                         to="/registerExhibitor"
//                         className="block select-none rounded-md p-2 text-sm leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground"
//                       >
//                         Register Exhibitor
//                       </Link>
//                     </NavigationMenuLink>
//                   </li>
//                   <li>
//                     <NavigationMenuLink asChild>
//                       <Link
//                         to="/registerAttendee"
//                         className="block select-none rounded-md p-2 text-sm leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground"
//                       >
//                         Register Attendee
//                       </Link>
//                     </NavigationMenuLink>
//                   </li>
//                 </ul>
//               </NavigationMenuContent>
//             </NavigationMenuItem> */}

//             {/* Dashboard Link */}
//             <NavigationMenuItem>
//               <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
//                 <Link to="/portal">Dashboard</Link>
//                 <Link to="/login">Login</Link>
//               </NavigationMenuLink>
//             </NavigationMenuItem>
//           </NavigationMenuList>
//         </NavigationMenu>
//       </div>
//     </header>
//   );
// };

// export default Navbar;
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import ThemeSwitcher from "../../components/ThemeSwitcher";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClass =
    "relative rounded-xl px-3 py-2 text-[16px] font-medium text-zinc-800 dark:text-[#ecebe4] transition-all duration-300 hover:bg-zinc-100 dark:hover:bg-[#262624] hover:text-[#6b1d2f] dark:hover:text-[#d97757] after:content-[''] after:absolute after:left-3 after:right-3 after:bottom-1 after:h-[2px] after:bg-[#6b1d2f] dark:after:bg-[#d97757] after:origin-left after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100";

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-black/15 dark:border-[#363532] bg-white/80 dark:bg-[#191918]/90 backdrop-blur-md py-3">
        <div className="container mx-auto flex items-center justify-between px-3 md:px-6">
          {/* Brand Logo / Name */}
          <Link
            to="/"
            className="text-xl font-bold tracking-tight text-zinc-900 dark:text-[#ecebe4]"
          >
            EventSphere
          </Link>

          {/* Desktop Navigation Links */}
          <NavigationMenu className="hidden md:flex">
            <NavigationMenuList className="gap-2">
              {/* Home Link */}
              <NavigationMenuItem>
                <NavigationMenuLink render={<Link to="/" />} className={linkClass}>
                  Home
                </NavigationMenuLink>
              </NavigationMenuItem>

              {/* About Link */}
              <NavigationMenuItem>
                <NavigationMenuLink render={<Link to="/about" />} className={linkClass}>
                  About
                </NavigationMenuLink>
              </NavigationMenuItem>

              {/* Contact Link */}
              <NavigationMenuItem>
                <NavigationMenuLink render={<Link to="/contact" />} className={linkClass}>
                  Contact
                </NavigationMenuLink>
              </NavigationMenuItem>

              {/* Dashboard Link */}
              <NavigationMenuItem>
                <NavigationMenuLink render={<Link to="/portal" />} className={linkClass}>
                  Dashboard
                </NavigationMenuLink>
              </NavigationMenuItem>

              {/* Login Link */}
              <NavigationMenuItem>
                <NavigationMenuLink render={<Link to="/login" />} className={linkClass}>
                  Login
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeSwitcher inline />
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="p-2 rounded-md hover:bg-accent dark:hover:bg-[#262624] dark:text-[#ecebe4]"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Backdrop */}
      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-50 bg-black/50 md:hidden"
        />
      )}

      {/* Mobile Side Menu */}
      <div
        className={`fixed top-0 right-0 z-50 h-screen w-64 bg-white dark:bg-[#191918] border-l border-black/20 dark:border-[#363532] p-5 flex flex-col space-y-2 transition-transform duration-300 md:hidden ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-black/15 dark:border-[#363532] pb-3">
          <span className="text-lg font-bold text-zinc-900 dark:text-[#ecebe4]">
            Menu
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="p-1.5 rounded-md hover:bg-accent dark:hover:bg-[#262624] dark:text-[#ecebe4]"
          >
            <X size={22} />
          </button>
        </div>

        <Link to="/" onClick={() => setMenuOpen(false)} className={`w-fit ${linkClass}`}>
          Home
        </Link>

        <Link to="/about" onClick={() => setMenuOpen(false)} className={`w-fit ${linkClass}`}>
          About
        </Link>

        <Link to="/contact" onClick={() => setMenuOpen(false)} className={`w-fit ${linkClass}`}>
          Contact
        </Link>

        <Link to="/portal" onClick={() => setMenuOpen(false)} className={`w-fit ${linkClass}`}>
          Dashboard
        </Link>

        <Link to="/login" onClick={() => setMenuOpen(false)} className={`w-fit ${linkClass}`}>
          Login
        </Link>
      </div>
    </>
  );
};

export default Navbar;
