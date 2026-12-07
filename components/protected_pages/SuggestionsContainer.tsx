'use client'
import { ReactNode } from 'react';
import { usePathname } from 'next/navigation';

const SuggestionsContainer =({ children }: { children:ReactNode }) => {
  const pathname = usePathname()
  const isMessageRoute = pathname?.startsWith('/messages')
  if(isMessageRoute) return null
  return (
    <>{children}</>
  );
};

export default SuggestionsContainer;
