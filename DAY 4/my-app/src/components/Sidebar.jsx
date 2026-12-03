const links = [
  { label: "Dashboard", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Team", href: "/team" },
  { label: "Settings", href: "/settings" },
];

export default function Sidebar({ open, onNavigate }) {
  return (
    <aside
      className={`${
        open ? "block" : "hidden"
      } absolute inset-y-0 left-0 z-20 w-64 border-r bg-white p-4 md:static md:block`}
    >
      <nav className="space-y-1">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={onNavigate}
            className="block rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </aside>
  );
}