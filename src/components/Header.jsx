import { useState } from 'react';
import { Calendar } from 'lucide-react';
import Logo from './Logo';

function Header() {
  const [formattedDate] = useState(() =>
    new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    })
  );

  return (
    <header className="mb-7">
      <div className="mb-5 flex items-center justify-between lg:hidden">
        <Logo size="sm" />
      </div>

      <div className="flex items-center gap-2 text-xs font-medium text-[#777E78] sm:text-sm">
        <Calendar className="h-3.5 w-3.5 shrink-0" />
        <span>{formattedDate}</span>
      </div>

      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#25352D] sm:text-3xl">
        Today&apos;s Tasks
      </h1>
      <p className="mt-1 text-sm text-[#777E78]">
        A calm, focused space to organize what matters today.
      </p>
    </header>
  );
}

export default Header;
