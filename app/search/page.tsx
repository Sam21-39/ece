import type { Metadata } from 'next';
import { Suspense } from 'react';
import Search from '@/components/Search';

export const metadata: Metadata = { title: 'Search' };
export default function Page() {
  return <main className="page"><h1>Search</h1><Suspense><Search /></Suspense></main>;
}
