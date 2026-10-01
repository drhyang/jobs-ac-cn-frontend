import type { LocaleOption } from '@/types/locale';
import { cn } from '@/lib/utils';

export interface LanguageSwitcherMenuProps {
  options: LocaleOption[];
  label: string;
  className?: string;
}

function shortLabel(locale: string) {
  const normalized = locale.toLowerCase();

  if (normalized === 'en' || normalized.startsWith('en-')) {
    return 'EN';
  }

  if (
    normalized === 'zh' ||
    normalized === 'zh-cn' ||
    normalized === 'zh-sg' ||
    normalized === 'zh-hans' ||
    normalized.startsWith('zh-hans-')
  ) {
    return '简';
  }

  if (
    normalized === 'zh-tw' ||
    normalized === 'zh-hk' ||
    normalized === 'zh-mo' ||
    normalized === 'zh-hant' ||
    normalized.startsWith('zh-hant-')
  ) {
    return '繁';
  }

  return locale.toUpperCase();
}

export function LanguageSwitcherMenu({
  options,
  label,
  className,
}: LanguageSwitcherMenuProps) {
  return (
    <nav
      aria-label={label || 'Language'}
      className={cn('flex items-center gap-2', className)}
    >
      {options.map((option, index) => (
        <span key={option.locale} className="flex items-center gap-2">
          {index > 0 && (
            <span
              aria-hidden="true"
              className="text-muted-foreground"
            >
              |
            </span>
          )}

          <a
            href={option.href}
            hrefLang={option.locale}
            rel="alternate"
            aria-current={option.active ? 'page' : undefined}
            aria-label={option.label}
            title={option.label}
            className={cn(
              'text-sm transition-colors',
              option.active
                ? 'font-medium text-foreground'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {shortLabel(option.locale)}
          </a>
        </span>
      ))}
    </nav>
  );
}
