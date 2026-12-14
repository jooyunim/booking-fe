import { Fragment } from 'react';
import Link from 'next/link';
import { Icon } from '@/components/icon';
import { ServiceForm } from '@/components/studio/service-form';
import { ServicesEmptyState } from '@/components/studio/services-empty-state';
import { SERVICES } from '@/components/studio/services-data';

type ServicesPanelProps = {
  empty?: boolean;
};

const PANEL_SERVICE = SERVICES.find((service) => service.id === 'layered-cut');

export function ServicesPanel({ empty = false }: ServicesPanelProps) {
  const services = empty ? [] : SERVICES;
  const totalCount = services.length;
  const exposedCount = services.filter((service) => service.exposed).length;
  const summaryLabel = totalCount === 0 ? '0개' : `${totalCount}개 · 노출 중 ${exposedCount}개`;

  return (
    <div className="flex w-full min-w-0 flex-1 flex-col gap-3.5 md:flex-row md:items-start md:gap-5">
      <section
        aria-labelledby="studio-services-heading-mobile"
        className="flex w-full flex-col gap-3.5 md:hidden"
      >
        {totalCount === 0 ? (
          <div className="w-full overflow-hidden rounded-2xl border border-border bg-surface">
            <ServicesEmptyState />
          </div>
        ) : (
          <>
            <div className="flex w-full items-center justify-between overflow-hidden">
              <p className="text-[13px] font-medium leading-normal text-muted">{summaryLabel}</p>
              <Link
                href="/studio/services/new"
                className="flex shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-[10px] bg-accent px-3.5 py-2.5 text-[13px] font-medium leading-normal text-white"
              >
                <Icon src="/icons/plus-white.svg" width={16} height={16} />
                시술 추가
              </Link>
            </div>

            <ul className="flex w-full flex-col gap-3.5">
              {services.map((service) => {
                const muted = !service.exposed;
                const textClass = muted ? 'text-neutral-badge-fg' : 'text-foreground';
                const metaClass = muted ? 'text-neutral-badge-fg' : 'text-muted';

                return (
                  <li
                    key={service.id}
                    className="flex w-full flex-col gap-3 overflow-hidden rounded-[14px] border border-border bg-surface p-4"
                  >
                    <div className="flex w-full items-center justify-between overflow-hidden">
                      <p className={`text-base font-bold leading-normal ${textClass}`}>
                        {service.name}
                      </p>
                      <div className="flex shrink-0 items-center gap-2 overflow-hidden">
                        <span className="text-xs font-normal leading-normal text-muted">
                          고객에게 노출
                        </span>
                        <Icon
                          src={service.exposed ? '/icons/toggle-on.svg' : '/icons/toggle.svg'}
                          width={44}
                          height={24}
                          alt={service.exposed ? '노출 중' : '미노출'}
                        />
                      </div>
                    </div>
                    <p className={`text-sm font-normal leading-normal ${metaClass}`}>
                      {service.durationLabel}
                      {'  ·  '}
                      {service.priceLabel}
                    </p>
                    <Link
                      href={`/studio/services/${service.id}/edit`}
                      className="flex w-full items-center justify-center overflow-hidden rounded-[10px] border border-border-soft bg-surface px-[18px] py-2.5 text-sm font-medium leading-normal text-foreground"
                    >
                      수정
                    </Link>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </section>

      <section
        aria-labelledby="studio-services-heading"
        className="hidden w-full min-w-0 flex-1 flex-col gap-4 overflow-hidden rounded-2xl border border-border bg-surface p-6 md:flex"
      >
        <div className="flex w-full items-center justify-between overflow-hidden">
          <div className="flex flex-col gap-[3px] overflow-hidden">
            <h1
              id="studio-services-heading"
              className="text-lg font-bold leading-normal text-foreground"
            >
              시술 관리
            </h1>
            <p className="text-[13px] font-normal leading-normal text-muted">{summaryLabel}</p>
          </div>
          {totalCount === 0 ? (
            <Link
              href="/studio/services/new"
              className="flex shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-[10px] bg-accent px-[18px] py-[11px] text-sm font-medium leading-normal text-white"
            >
              <Icon src="/icons/plus-white.svg" width={16} height={16} />
              시술 추가
            </Link>
          ) : (
            <button
              type="button"
              className="flex shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-[10px] bg-accent px-[18px] py-[11px] text-sm font-medium leading-normal text-white"
            >
              <Icon src="/icons/plus-white.svg" width={16} height={16} />
              시술 추가
            </button>
          )}
        </div>

        {totalCount === 0 ? (
          <ServicesEmptyState />
        ) : (
          <div className="w-full overflow-x-auto">
            <div className="flex min-w-[520px] flex-col gap-4">
              <div className="flex gap-2 overflow-hidden px-2 text-xs font-medium leading-normal text-muted">
                <span className="min-w-0 flex-1">시술명</span>
                <span className="w-[70px] shrink-0">소요 시간</span>
                <span className="w-[100px] shrink-0">가격</span>
                <span className="w-[110px] shrink-0">고객에게 노출</span>
                <span className="w-[90px] shrink-0" aria-hidden />
              </div>

              {services.map((service) => {
                const muted = !service.exposed;
                const textClass = muted ? 'text-neutral-badge-fg' : 'text-foreground';

                return (
                  <Fragment key={service.id}>
                    <div className="h-px w-full bg-border" aria-hidden />
                    <div className="flex items-center gap-2 overflow-hidden px-2">
                      <p
                        className={`min-w-0 flex-1 text-[15px] font-bold leading-normal ${textClass}`}
                      >
                        {service.name}
                      </p>
                      <p
                        className={`w-[70px] shrink-0 text-sm font-normal leading-normal ${textClass}`}
                      >
                        {service.durationLabel}
                      </p>
                      <p
                        className={`w-[100px] shrink-0 text-sm font-medium leading-normal ${textClass}`}
                      >
                        {service.priceLabel}
                      </p>
                      <div className="flex h-[26px] w-[110px] shrink-0 items-center overflow-hidden">
                        <Icon
                          src={service.exposed ? '/icons/toggle-on.svg' : '/icons/toggle.svg'}
                          width={44}
                          height={24}
                          alt={service.exposed ? '노출 중' : '미노출'}
                        />
                      </div>
                      <div className="flex w-[90px] shrink-0 items-start justify-end overflow-hidden">
                        <button
                          type="button"
                          className="overflow-hidden rounded-[10px] border border-border-soft bg-surface px-4 py-2 text-[13px] font-medium leading-normal text-foreground"
                        >
                          수정
                        </button>
                      </div>
                    </div>
                  </Fragment>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {!empty ? (
        <div className="hidden md:block">
          <ServiceForm mode="edit" layout="panel" service={PANEL_SERVICE} />
        </div>
      ) : null}
    </div>
  );
}
