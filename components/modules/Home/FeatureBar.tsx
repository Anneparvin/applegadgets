"use client";

import BestPriceIcon from '../Icon/BestPriceIcon';
import Calculator from '../Icon/Calculator';
import CustomerSupportIcon from '../Icon/CustomerSupportIcon';
import FastDeliveryIcon from '../Icon/FastDelivaryIcon';
import PackageReturnIcon from '../Icon/PackageReturnIcon';

import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import Container from "@/components/shared/Container";

type BenefitItem = {
  id: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  iconColor: string;
};

const defaultBenefits: BenefitItem[] = [
 {
    id: 'emi',
    title: '36 Months EMI',
    icon: Calculator,
    iconColor: 'text-[#9333EA]', // Purple tone
  },
  {
    id: 'delivery',
    title: 'Fastest Home Delivery',
    icon: FastDeliveryIcon,
    iconColor: 'text-[#EAB308]', // Yellow/Orange tone
  },
  {
    id: 'exchange',
    title: 'Exchange Facility',
    icon: PackageReturnIcon,
    iconColor: 'text-[#22C55E]', // Green tone
  },
  {
    id: 'deals',
    title: 'Best Price Deals',
    icon: BestPriceIcon,
    iconColor: 'text-[#EF4444]', // Red tone
  },
  {
    id: 'support',
    title: 'After-Sales Service',
    icon: CustomerSupportIcon,
    iconColor: 'text-[#F97316]', // Orange tone
  },
];

type FeatureBenefitsStripProps = {
  items?: BenefitItem[];
  className?: string;
};

export function FeatureBenefitsStrip({
  items = defaultBenefits,
  className,
}: FeatureBenefitsStripProps) {
  return (
    <section className={cn("w-full px-3 py-2 sm:px-4", className)}>
        <Container>
      <Card className="w-full rounded-2xl border border-zinc-200 bg-white px-5 py-5 shadow-[0_1px_7px_rgba(15,23,42,0.10)] sm:px-7 lg:px-10">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          {items.map((item) => (
            <BenefitStripItem key={item.title} item={item} />
          ))}
        </div>
      </Card>
      </Container>
    </section>
  );
}

function BenefitStripItem({ item }: { item: BenefitItem }) {
  const Icon = item.icon;

  return (
    <div className="flex min-h-14 items-center justify-start gap-4 lg:justify-center">
      <div className={cn("flex size-11 shrink-0 items-center justify-center", item.iconColor)}>
        <Icon aria-hidden="true" className="size-11 stroke-[1.65]" />
      </div>
      <p className="text-base font-semibold leading-snug text-zinc-900 sm:text-[17px]">
        {item.title}
      </p>
    </div>
  );
}

export const benefitsWithPackageCheck: BenefitItem[] = defaultBenefits.map((item) =>
  item.title === "Exchange Facility" ? { ...item} : item,
);
