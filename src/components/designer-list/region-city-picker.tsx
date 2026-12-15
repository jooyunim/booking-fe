'use client';

import { useState } from 'react';
import { createPortal } from 'react-dom';
import { Icon } from '@/components/icon';
import { Modal, ModalActions, ModalButton, ModalDescription, ModalTitle } from '@/components/modal';
import {
  REGION_CITIES,
  REGION_DISTRICTS,
  type RegionCity,
} from '@/components/designer-list/region-data';

export type { RegionCity };
export { REGION_CITIES };

export type RegionSelection = {
  city: RegionCity | null;
  district: string | null;
};

type RegionCityPickerProps = {
  selectedCity?: RegionCity | null;
  selectedDistrict?: string | null;
  onClose: () => void;
  onConfirm?: (selection: RegionSelection) => void;
};

type Step = 'city' | 'district';

function OptionRow({
  label,
  selected,
  showChevron,
  onClick,
}: {
  label: string;
  selected: boolean;
  showChevron?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className={
        selected
          ? 'flex w-full items-center justify-between rounded-xl bg-role-selected px-3.5 py-3 text-left text-[15px] font-medium text-foreground'
          : 'flex w-full items-center justify-between rounded-xl px-3.5 py-3 text-left text-[15px] text-foreground hover:bg-chip'
      }
      onClick={onClick}
    >
      {label}
      {showChevron ? (
        <Icon src="/icons/chevron-right.svg" width={16} height={16} />
      ) : selected ? (
        <Icon src="/icons/check-accent.svg" width={16} height={16} />
      ) : null}
    </button>
  );
}

export function RegionCityPicker({
  selectedCity = null,
  selectedDistrict = null,
  onClose,
  onConfirm,
}: RegionCityPickerProps) {
  const [step, setStep] = useState<Step>(selectedCity ? 'district' : 'city');
  const [draftCity, setDraftCity] = useState<RegionCity | null>(selectedCity);
  const [draftDistrict, setDraftDistrict] = useState<string | null>(selectedDistrict);

  const districts = draftCity ? REGION_DISTRICTS[draftCity] : [];

  const confirm = (city: RegionCity | null, district: string | null) => {
    onConfirm?.({ city, district });
    onClose();
  };

  const listClassName =
    '-mx-1 flex max-h-[min(50vh,420px)] w-[calc(100%+8px)] flex-col gap-0.5 overflow-y-auto overscroll-contain px-1';

  const modal = (
    <Modal
      variant="auto"
      aria-labelledby="region-picker-title"
      aria-describedby="region-picker-desc"
      className="gap-4 md:w-[400px] md:max-w-[400px]"
      onOverlayClick={onClose}
    >
      <div className="flex w-full shrink-0 flex-col gap-1">
        {step === 'district' ? (
          <button
            type="button"
            className="mb-1 flex items-center gap-1 self-start text-sm text-muted"
            onClick={() => {
              setStep('city');
              setDraftDistrict(null);
            }}
          >
            <Icon src="/icons/chevron-left.svg" width={16} height={16} />
            시/도 다시 선택
          </button>
        ) : null}
        <ModalTitle id="region-picker-title">
          {step === 'city' ? '시/도 선택' : '시/군/구 선택'}
        </ModalTitle>
        <ModalDescription id="region-picker-desc">
          {step === 'city'
            ? '찾으실 지역의 시/도를 선택해 주세요.'
            : `${draftCity ?? ''}에서 시/군/구를 선택해 주세요.`}
        </ModalDescription>
      </div>

      {step === 'city' ? (
        <ul role="listbox" aria-label="시/도" className={listClassName}>
          <li role="option" aria-selected={draftCity === null}>
            <OptionRow
              label="전체"
              selected={draftCity === null}
              onClick={() => confirm(null, null)}
            />
          </li>
          {REGION_CITIES.map((city) => (
            <li key={city} role="option" aria-selected={draftCity === city}>
              <OptionRow
                label={city}
                selected={draftCity === city}
                showChevron
                onClick={() => {
                  setDraftCity(city);
                  setDraftDistrict(null);
                  setStep('district');
                }}
              />
            </li>
          ))}
        </ul>
      ) : (
        <ul role="listbox" aria-label="시/군/구" className={listClassName}>
          <li role="option" aria-selected={draftDistrict === null}>
            <OptionRow
              label={`${draftCity} 전체`}
              selected={draftDistrict === null}
              onClick={() => setDraftDistrict(null)}
            />
          </li>
          {districts.map((district) => (
            <li key={district} role="option" aria-selected={draftDistrict === district}>
              <OptionRow
                label={district}
                selected={draftDistrict === district}
                onClick={() => setDraftDistrict(district)}
              />
            </li>
          ))}
          {districts.length === 0 ? (
            <li className="px-3.5 py-3 text-sm text-muted">하위 지역 구분이 없는 시/도입니다.</li>
          ) : null}
        </ul>
      )}

      <ModalActions>
        <ModalButton variant="secondary" onClick={onClose}>
          취소
        </ModalButton>
        {step === 'district' ? (
          <ModalButton variant="brand" onClick={() => confirm(draftCity, draftDistrict)}>
            확인
          </ModalButton>
        ) : null}
      </ModalActions>
    </Modal>
  );

  if (typeof document === 'undefined') {
    return null;
  }

  return createPortal(modal, document.body);
}
