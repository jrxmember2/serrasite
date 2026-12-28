/* Os dois logotipos entram como arquivo, do jeito que foram entregues.
   serratech.svg        original, para fundo claro
   serratech-claro.svg  versão clara do próprio Junior, para fundo escuro */
type LogoProps = { tone?: 'color' | 'light'; className?: string; alt?: string };

export function Logo({ tone = 'color', className, alt = 'Serratech' }: LogoProps) {
  return (
    <img
      src={tone === 'color' ? '/brand/serratech.svg' : '/brand/serratech-claro.svg'}
      alt={alt}
      width={259}
      height={58}
      className={className}
      decoding="sync"
    />
  );
}
