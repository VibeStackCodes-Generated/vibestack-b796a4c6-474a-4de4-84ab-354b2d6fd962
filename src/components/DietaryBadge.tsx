import type { DietaryBadge as BadgeType } from '@/data/menu';

const badgeConfig: Record<BadgeType, { label: string; bg: string; text: string }> = {
  V: { label: 'V', bg: 'bg-emerald-900/60', text: 'text-emerald-300' },
  VG: { label: 'VG', bg: 'bg-green-900/60', text: 'text-green-300' },
  GF: { label: 'GF', bg: 'bg-amber-900/50', text: 'text-amber-300' },
};

const badgeTooltip: Record<BadgeType, string> = {
  V: 'Vegetarian',
  VG: 'Vegan',
  GF: 'Gluten Free',
};

export function DietaryBadgeComponent({ badge }: { badge: BadgeType }) {
  const config = badgeConfig[badge];
  return (
    <span
      title={badgeTooltip[badge]}
      className={`inline-flex items-center justify-center rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wider ${config.bg} ${config.text} cursor-default`}
    >
      {config.label}
    </span>
  );
}
