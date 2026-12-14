export type ServiceItem = {
  id: string;
  name: string;
  durationLabel: string;
  priceValue: string;
  priceLabel: string;
  exposed: boolean;
};

export const SERVICES: readonly ServiceItem[] = [
  {
    id: 'cut',
    name: '커트',
    durationLabel: '60분',
    priceValue: '50,000',
    priceLabel: '50,000원',
    exposed: true,
  },
  {
    id: 'layered-cut',
    name: '레이어드컷',
    durationLabel: '60분',
    priceValue: '60,000',
    priceLabel: '60,000원',
    exposed: true,
  },
  {
    id: 'perm',
    name: '펌',
    durationLabel: '120분',
    priceValue: '120,000',
    priceLabel: '120,000원',
    exposed: true,
  },
  {
    id: 'color',
    name: '염색',
    durationLabel: '90분',
    priceValue: '100,000',
    priceLabel: '100,000원',
    exposed: true,
  },
  {
    id: 'clinic',
    name: '클리닉',
    durationLabel: '40분',
    priceValue: '40,000',
    priceLabel: '40,000원',
    exposed: false,
  },
] as const;

export function findService(serviceId: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.id === serviceId);
}
