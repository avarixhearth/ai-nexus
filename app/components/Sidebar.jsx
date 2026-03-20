'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_GROUPS = [
  {
    label: 'Overview',
    items: [{ href: '/', label: 'Dashboard', icon: '◆' }],
  },
  {
    label: 'Modules',
    items: [
      { href: '/meth', label: 'mETH Navigator', icon: '⟐' },
      { href: '/launchpad', label: 'Launchpad', icon: '◈' },
      { href: '/agents', label: 'AI Agents', icon: '⬡' },
    ],
  },
  {
    label: 'Tools',
    items: [{ href: '/chat', label: 'AI Chat', icon: '◎' }],
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-60 bg-surface/80 backdrop-blur-xl border-r border-surface-border z-30 flex flex-col">
      {/* Logo */}
      <div className="p-5 pb-3">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-nexus/30 to-accent/20 border border-nexus/20 flex items-center justify-center">
            <span className="text-nexus font-bold text-sm">N</span>
          </div>
          <div>
            <h1 className="text-sm font-bold text-white leading-tight">AI Nexus</h1>
            <p className="text-[9px] text-gray-600 font-mono tracking-widest uppercase">Mantle</p>
          </div>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-2 overflow-y-auto">
        {NAV_GROUPS.map((group) => (
          <div key={group.label} className="mb-4">
            <p className="px-4 mb-1.5 text-[10px] font-semibold text-gray-600 uppercase tracking-widest">{group.label}</p>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const active = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
                return (
                  <Link key={item.href} href={item.href} className={`sidebar-link ${active ? 'active' : ''}`}>
                    <span className="text-sm opacity-60">{item.icon}</span>
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-surface-border">
        <div className="flex items-center gap-2 text-[10px] text-gray-600">
          <div className="w-1.5 h-1.5 rounded-full bg-nexus pulse-ring" />
          <span>Mantle Network</span>
        </div>
      </div>
    </aside>
  );
}
