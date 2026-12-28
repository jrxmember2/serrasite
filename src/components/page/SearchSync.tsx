'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect } from 'react';

function Listener({ onChange }: { onChange: (params: URLSearchParams) => void }) {
  const params = useSearchParams();
  useEffect(() => onChange(new URLSearchParams(params)), [params, onChange]);
  return null;
}

/** Lê a query sem tirar o conteúdo da página do HTML estático: só este ouvinte espera o navegador. */
export function SearchSync(props: { onChange: (params: URLSearchParams) => void }) {
  return (
    <Suspense fallback={null}>
      <Listener {...props} />
    </Suspense>
  );
}
