import {
  cloneElement,
  type ComponentPropsWithoutRef,
  type ReactElement,
  type ReactNode,
} from 'react';

import { companyMarketPath } from '@cavuno/board/paths';
import { Link } from '@tanstack/react-router';

import type { AdRailProps } from './ad-rail';
import { cn } from '@/lib/utils';
import { m } from '@/paraglide/messages';

export type SearchResultsLayoutCompanyProps = Omit<
  ComponentPropsWithoutRef<'div'>,
  'children'
> & {
  list: ReactNode;
  markets: Array<{ slug: string; name: string }>;
  startAd?: ReactElement<AdRailProps>;
  endAd?: ReactElement<AdRailProps>;
};

function frameClassName(hasStartAd: boolean, hasEndAd: boolean) {
  return cn(
    'mx-auto grid w-full max-w-[calc(var(--layout-width)+4rem)] min-w-0 grid-cols-1 md:px-8',
    hasStartAd &&
      !hasEndAd &&
      'min-[1600px]:max-w-[96rem] min-[1600px]:grid-cols-[10rem_minmax(0,80rem)] min-[1600px]:gap-8',
    !hasStartAd &&
      hasEndAd &&
      'min-[1440px]:max-w-[96rem] min-[1440px]:grid-cols-[minmax(0,80rem)_10rem] min-[1440px]:gap-8',
    // The start rail is hidden below 1600px, leaving the end-only grid.
    hasStartAd &&
      hasEndAd &&
      'min-[1440px]:max-w-[96rem] min-[1440px]:grid-cols-[minmax(0,80rem)_10rem] min-[1440px]:gap-8 min-[1600px]:max-w-[108rem] min-[1600px]:grid-cols-[10rem_minmax(0,80rem)_10rem]',
  );
}

/** Responsive single-pane company results with a dedicated Markets sidebar and optional outer advertising rails. */
export function SearchResultsLayoutCompany({
  list,
  markets,
  startAd,
  endAd,
  className,
  ...props
}: SearchResultsLayoutCompanyProps) {
  const hasStartAd = startAd !== undefined;
  const hasEndAd = endAd !== undefined;

  return (
    <div
      {...props}
      data-slot="search-results-layout-company"
      data-start-ad={hasStartAd}
      data-end-ad={hasEndAd}
      className={cn(
        frameClassName(hasStartAd, hasEndAd),
        'md:h-full md:min-h-0',
        className,
      )}
    >
      {startAd ? cloneElement(startAd, { side: 'start' }) : null}
      <div
        data-slot="search-results-company-core"
        className={cn(
          'grid w-full max-w-full min-w-0 grid-cols-1 md:h-full md:min-h-0 md:grid-cols-[minmax(0,1fr)_18rem] xl:grid-cols-[minmax(0,1fr)_20rem]',
          hasStartAd && 'min-[1600px]:col-start-2',
        )}
      >
        {list}
        <aside
          aria-label={m.companiesIndex_browseByMarketHeading()}
          data-slot="search-results-company-markets"
          className="hidden min-w-0 overflow-y-auto border-l md:block"
        >
          <div className="space-y-3 p-5">
            <h2 className="text-foreground text-sm font-semibold">
              {m.companiesIndex_browseByMarketHeading()}
            </h2>
            <nav aria-label={m.companiesIndex_browseByMarketHeading()}>
              <div className="flex flex-col gap-1">
                {markets.map((market) => (
                  <Link
                    key={market.slug}
                    to={companyMarketPath(market.slug)}
                    className="text-muted-foreground hover:bg-muted hover:text-foreground rounded-md px-2 py-1.5 text-sm transition-colors"
                  >
                    {market.name}
                  </Link>
                ))}
              </div>
            </nav>
          </div>
        </aside>
      </div>
      {endAd ? cloneElement(endAd, { side: 'end' }) : null}
    </div>
  );
}
