"use client";

import { Check, X } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { compare } from "@/content";
import { fadeUp, fadeUpBlur, staggerContainer } from "@/lib/motion";

const cellPad = "px-5 py-4 md:px-6 md:py-5";

export function Compare() {
  return (
    <section id={compare.id} className="bg-[#FBFBFB] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-5 md:px-8">
        <Reveal
          variants={fadeUpBlur}
          className="grid gap-6 lg:grid-cols-2 lg:items-center lg:gap-16"
        >
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-black">
              {compare.eyebrow}
            </p>
            <h2 className="mt-4 text-[1.75rem] font-medium  tracking-tight text-ink sm:text-3xl md:text-4xl lg:text-5xl">
              {compare.headline} <br className="lg:block hidden"/> {compare.headline2}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-black sm:text-base md:text-lg">
            {compare.subcopy} <br className="lg:block hidden" /> {compare.subcopy2}
          </p>
        </Reveal>

        {/* Mobile cards */}
        <Stagger className="mt-10 space-y-3 md:hidden" variants={staggerContainer}>
          {compare.rows.map((row) => (
            <StaggerItem
              key={row.feature}
              variants={fadeUp}
              className="overflow-hidden border border-black/10 bg-white"
            >
              <div className="px-5 py-4">
                <p className="text-sm font-semibold tracking-tight text-black">
                  {row.feature}
                </p>
              </div>

              <div className="grid grid-cols-1 border-t border-black/10 sm:grid-cols-2">
                <div className="border-b border-black/10 px-5 py-4 sm:border-b-0 sm:border-r">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-400">
                      <X size={12} strokeWidth={2.5} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
                        {compare.labels.traditional}
                      </p>
                      <p className="mt-1.5 text-sm leading-snug text-neutral-500">
                        {row.traditional}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-black px-5 py-4">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/15 text-white">
                      <Check size={12} strokeWidth={2.5} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55">
                        {compare.labels.lawvix}
                      </p>
                      <p className="mt-1.5 text-sm font-medium leading-snug text-white">
                        {row.lawvix}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Desktop table — single table so headers and cells share one grid */}
        <Reveal className="mt-12 hidden overflow-hidden border border-black/10 bg-white md:block">
          <table className="w-full table-fixed border-collapse text-left">
            <colgroup>
              <col className="w-[28%]" />
              <col className="w-[36%]" />
              <col className="w-[36%]" />
            </colgroup>
            <thead>
              <tr className="bg-black text-white">
                <th
                  scope="col"
                  className={`${cellPad} align-middle text-sm font-semibold md:text-base`}
                >
                  {compare.labels.feature}
                </th>
                <th
                  scope="col"
                  className={`${cellPad} align-middle text-sm font-semibold md:text-base`}
                >
                  {compare.labels.traditionalFull}
                </th>
                <th
                  scope="col"
                  className={`${cellPad} align-middle text-sm font-semibold md:text-base`}
                >
                  {compare.labels.lawvixFull}
                </th>
              </tr>
            </thead>
            <tbody>
              {compare.rows.map((row, index) => (
                <tr
                  key={row.feature}
                  className={
                    index < compare.rows.length - 1
                      ? "border-b border-black/10"
                      : undefined
                  }
                >
                  <th
                    scope="row"
                    className={`${cellPad} align-top text-sm font-semibold text-black md:text-base bg-[#FBFBFB]`}
                  >
                    {row.feature}
                  </th>
                  <td
                    className={`${cellPad} align-top text-sm leading-relaxed text-neutral-500 md:text-base bg-[#FBFBFB]`}
                  >
                    {row.traditional}
                  </td>
                  <td
                    className={`${cellPad} align-top bg-white text-sm font-medium leading-relaxed text-black md:text-base`}
                  >
                    {row.lawvix}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  );
}
