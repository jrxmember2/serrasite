'use client';

import dynamic from 'next/dynamic';

// O Next manda a 404 raiz junto com todas as outras páginas. Sob demanda, ela só pesa para quem cai nela.
export const Missing = dynamic(() => import('./MissingPage').then((module) => module.MissingPage));
