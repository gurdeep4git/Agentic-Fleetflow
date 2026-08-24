import { NavLink } from "react-router";

const Navbar = () => {
  const navLinks = [
    { label: "Dashboard", path: "/" },
    { label: "Vehicles", path: "/vehicles" },
    { label: "Drivers", path: "/drivers" },
    { label: "Clients", path: "/clients" },
    { label: "Trips", path: "/trips" },
    { label: "AI Chat", path: "/chat" },
  ];

  return (
    <nav className="bg-[#034f84] text-white shadow-md">
      <div className="flex h-16 items-center px-6">
        {/* Logo */}
        <div className="mr-10 text-xl font-bold tracking-wide">FleetFlow</div>

        {/* Navigation */}
        <div className="flex h-full items-center gap-2">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `flex h-full items-center px-4 text-sm font-medium transition-colors ${
                  isActive
                    ? "border-b-4 border-[#00c39b] bg-[#0077a5] text-white"
                    : "text-white/90 hover:bg-[#0077a5]"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
