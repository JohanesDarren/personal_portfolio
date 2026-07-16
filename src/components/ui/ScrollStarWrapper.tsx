'use client';

import dynamic from 'next/dynamic';

// Dynamic import with ssr:false must live inside a Client Component
const ScrollStar = dynamic(() => import('@/components/ui/ScrollStar'), {
  ssr: false,
});

export default function ScrollStarWrapper() {
  return <ScrollStar />;
}
