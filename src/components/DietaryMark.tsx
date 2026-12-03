import type { DietaryType } from '../data/menu';

interface DietaryMarkProps {
  dietary: DietaryType;
  showLabel?: boolean;
}

const DIETARY_LABELS: Record<DietaryType, string> = {
  veg: 'Vegetarian',
  eggless: 'Eggless',
  'contains-egg': 'Contains Egg',
  'vegan-option': 'Plant-Milk Option',
};

export function DietaryMark({ dietary, showLabel = true }: DietaryMarkProps) {
  const isVegFriendly = dietary !== 'contains-egg';
  const strokeColor = isVegFriendly ? 'border-secondary' : 'border-tertiary';
  const dotColor = isVegFriendly ? 'bg-secondary' : 'bg-tertiary';
  const label = DIETARY_LABELS[dietary];

  return (
    <span className="inline-flex items-center gap-1.5 font-label text-[11px] leading-[14px] tracking-[0.3px] text-on-surface-variant whitespace-nowrap">
      <span
        aria-hidden="true"
        className={`inline-flex items-center justify-center w-3 h-3 rounded-[2px] border ${strokeColor} shrink-0`}
      >
        <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
      </span>
      {showLabel ? <span>{label}</span> : <span className="sr-only">{label}</span>}
    </span>
  );
}
