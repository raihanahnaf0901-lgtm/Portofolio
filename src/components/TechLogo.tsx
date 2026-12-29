import {
  siApache,
  siCss,
  siDart,
  siFirebase,
  siFlutter,
  siHtml5,
  siJavascript,
  siKotlin,
  siLaragon,
  siLaravel,
  siMariadb,
  siMysql,
  siOpenapiinitiative,
  siPhp,
  siRust,
  siTailscale,
  siWebrtc,
  type SimpleIcon,
} from 'simple-icons';
import { Circuitry, PlugsConnected } from '@phosphor-icons/react';

export type TechLogoId =
  | 'laravel'
  | 'php'
  | 'mariadb-mysql'
  | 'mysql'
  | 'rest-api'
  | 'openapi'
  | 'firebase'
  | 'rust'
  | 'flutter'
  | 'dart'
  | 'flame'
  | 'kotlin'
  | 'webrtc'
  | 'html'
  | 'css'
  | 'javascript'
  | 'tailscale'
  | 'apache'
  | 'phpunit'
  | 'flutter-test'
  | 'powershell'
  | 'laragon'
  | 'ai-dev';

interface TechLogoProps {
  id: TechLogoId;
  size?: number;
  /** Optional explicit theme override (used by OpeningPreloader). Omit to follow CSS `.dark` class automatically. */
  theme?: 'light' | 'dark';
}

function SimpleIconSvg({
  icon,
  size,
  className,
  style,
}: {
  icon: SimpleIcon;
  size: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      role="img"
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      style={style}
    >
      <path d={icon.path} />
    </svg>
  );
}

export function TechLogo({ id, size = 26, theme }: TechLogoProps) {
  const adaptiveInk =
    theme === 'dark'
      ? 'text-white'
      : theme === 'light'
        ? 'text-[#0E1116]'
        : 'text-[#0E1116] dark:text-white';

  switch (id) {
    case 'laravel':
      return <SimpleIconSvg icon={siLaravel} size={size} style={{ color: '#FF2D20' }} />;

    case 'php':
      return (
        <SimpleIconSvg
          icon={siPhp}
          size={size}
          className={
            theme === 'dark'
              ? 'text-[#9DA2E0]'
              : theme === 'light'
                ? 'text-[#777BB4]'
                : 'text-[#777BB4] dark:text-[#9DA2E0]'
          }
        />
      );

    case 'mysql':
      return (
        <SimpleIconSvg
          icon={siMysql}
          size={size}
          className={
            theme === 'dark'
              ? 'text-[#66B8DB]'
              : theme === 'light'
                ? 'text-[#4479A1]'
                : 'text-[#4479A1] dark:text-[#66B8DB]'
          }
        />
      );

    case 'mariadb-mysql': {
      const pairSize = Math.round(size * 0.82);
      return (
        <span className="inline-flex items-center gap-1.5" aria-hidden="true">
          <SimpleIconSvg
            icon={siMariadb}
            size={pairSize}
            className="text-[#003545] dark:text-[#7DD3FC]"
          />
          <SimpleIconSvg
            icon={siMysql}
            size={pairSize}
            className="text-[#4479A1] dark:text-[#66B8DB]"
          />
        </span>
      );
    }

    case 'rest-api':
      return (
        <PlugsConnected
          size={size}
          weight="regular"
          aria-hidden="true"
          className="text-navy-ink"
        />
      );

    case 'openapi':
      return <SimpleIconSvg icon={siOpenapiinitiative} size={size} style={{ color: '#6BA539' }} />;

    case 'firebase':
      return <SimpleIconSvg icon={siFirebase} size={size} style={{ color: '#FF9100' }} />;

    case 'rust':
      return <SimpleIconSvg icon={siRust} size={size} className={adaptiveInk} />;

    case 'flutter':
      return (
        <SimpleIconSvg
          icon={siFlutter}
          size={size}
          className="text-[#02569B] dark:text-[#45D1FD]"
        />
      );

    case 'dart':
      return (
        <SimpleIconSvg
          icon={siDart}
          size={size}
          className="text-[#0175C2] dark:text-[#40C4FF]"
        />
      );

    case 'flame':
      // Official Flame Engine dual-tone flame mark
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true">
          <path
            d="M12.7 2.2c.4 3.4-1.7 5.6-3.4 7.4-1.5 1.6-2.8 3.2-2.8 5.6 0 3.3 2.5 6.1 5.8 6.4 3.6.3 6.7-2.4 6.7-6.1 0-2.9-1.5-5.3-3.1-7.2-.2 1.5-.9 2.5-1.9 3.1.9-3.1.4-6.4-1.3-9.2Z"
            fill="#F94F2A"
          />
          <path
            d="M12.2 11.4c-.7 1.3-2 2.4-2 4.2 0 1.8 1.3 3.2 3 3.2 1.8 0 3.1-1.4 3.1-3.3 0-1.5-.9-2.8-2-3.8-.1.9-.6 1.5-1.2 1.8.2-1-.2-1.7-.9-2.1Z"
            fill="#FFBF2E"
          />
        </svg>
      );

    case 'kotlin':
      return <SimpleIconSvg icon={siKotlin} size={size} style={{ color: '#7F52FF' }} />;

    case 'webrtc':
      return <SimpleIconSvg icon={siWebrtc} size={size} className={adaptiveInk} />;

    case 'html':
      return <SimpleIconSvg icon={siHtml5} size={size} style={{ color: '#E34F26' }} />;

    case 'css':
      return (
        <SimpleIconSvg
          icon={siCss}
          size={size}
          className={
            theme === 'dark'
              ? 'text-[#A78BFA]'
              : theme === 'light'
                ? 'text-[#663399]'
                : 'text-[#663399] dark:text-[#A78BFA]'
          }
        />
      );

    case 'javascript':
      return (
        <span
          aria-hidden="true"
          className="inline-flex items-center justify-center rounded-[4px] bg-[#0E1116]"
          style={{ width: size, height: size }}
        >
          <SimpleIconSvg
            icon={siJavascript}
            size={size}
            style={{ color: '#F7DF1E' }}
          />
        </span>
      );

    case 'tailscale':
      return <SimpleIconSvg icon={siTailscale} size={size} className={adaptiveInk} />;

    case 'apache':
      return (
        <SimpleIconSvg
          icon={siApache}
          size={size}
          className="text-[#D22128] dark:text-[#F47279]"
        />
      );

    case 'phpunit':
      // Official PHPUnit circular segmented mark
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true">
          <path
            d="M12 3a9 9 0 0 1 8.48 6"
            stroke="#3C9CD7"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M20.48 15A9 9 0 0 1 12 21"
            stroke="#4F5B93"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M9 20.48A9 9 0 0 1 3.52 9"
            stroke="#3C9CD7"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M8.5 12.2 11 14.7l4.8-5.2"
            stroke="#22C55E"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'flutter-test':
      return (
        <span className="relative inline-flex items-center justify-center" aria-hidden="true">
          <SimpleIconSvg
            icon={siFlutter}
            size={size}
            className="text-[#02569B] dark:text-[#45D1FD]"
          />
          <span className="absolute -right-1 -bottom-1 inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-navy text-white ring-1 ring-surface">
            <svg viewBox="0 0 12 12" width="8" height="8" fill="none">
              <path
                d="M2.5 6.2 4.9 8.5 9.5 3.6"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </span>
      );

    case 'powershell':
      // Official Microsoft PowerShell tilted blue shell prompt emblem
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true">
          <path
            d="M5.4 4.5h15.2a1.4 1.4 0 0 1 1.36 1.73l-2.55 11.7a1.8 1.8 0 0 1-1.76 1.42H2.45a1.4 1.4 0 0 1-1.36-1.73L3.64 5.92A1.8 1.8 0 0 1 5.4 4.5Z"
            fill="#5391FE"
          />
          <path
            d="m7.3 8.8 4.2 3.2-5 3.3"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12.2 15.4h4.2"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'laragon':
      return (
        <SimpleIconSvg
          icon={siLaragon}
          size={size}
          className="text-[#0E83CD] dark:text-[#38BDF8]"
        />
      );

    case 'ai-dev':
      return (
        <Circuitry
          size={size}
          weight="regular"
          aria-hidden="true"
          className="text-maroon-ink"
        />
      );
  }
}
