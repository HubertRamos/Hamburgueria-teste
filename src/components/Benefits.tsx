import React from 'react';
import { BENEFITS } from '../data/menuData';
import { BenefitIcon } from './Icons';

export function Benefits() {
  return (
    <section
      id="about"
      aria-label="Por que escolher a BurgVoid"
      className="rounded-[18px] bg-[#FDF5E9] px-4 py-6 sm:px-6"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#E9DCCB]">
        {BENEFITS.map((benefit) => (
          <div
            key={benefit.id}
            className="flex items-start gap-3.5 py-4 sm:py-3 sm:px-4 first:pt-1 lg:first:pl-2 last:pb-1 lg:last:pr-2"
          >
            <div className="shrink-0 mt-0.5">
              <BenefitIcon type={benefit.iconKey} className="w-11 h-11" />
            </div>
            <div>
              <h3 className="text-[13px] font-extrabold uppercase tracking-[-0.1px] text-[#12212B] leading-[1.2]">
                {benefit.title}
              </h3>
              <p className="mt-1 text-[11.5px] font-medium leading-[1.4] text-[#66594F]">
                {benefit.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
