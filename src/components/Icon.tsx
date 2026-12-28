const paths = {
  arrow: 'M4 12h15M13 6l6 6-6 6',
  out: 'M7 17 17 7M8.5 7H17v8.5',
  down: 'M12 4v15M6 13l6 6 6-6',
  chevron: 'm6 9 6 6 6-6',
  menu: 'M4 8h16M4 16h16',
  close: 'M6 6l12 12M18 6 6 18',
  mail: 'M4 6h16v12H4zM4.5 6.5 12 13l7.5-6.5',
  message: 'M5 5h14v11H10l-5 4z',
  expand: 'M14 5h5v5M19 5l-6 6M10 19H5v-5M5 19l6-6',
} as const;

export type IconName = keyof typeof paths;

/** Ícones desenhados numa grade de 24 com o mesmo traço. Sempre decorativos: o texto ao lado dá o nome. */
export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} data-icon={name} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}
