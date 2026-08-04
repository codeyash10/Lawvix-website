"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { blog } from "@/content";
import { fadeUpBlur, fadeUp, staggerContainer } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function Blog() {
  return (
    <section id={blog.id} className="bg-paper-soft py-16 sm:py-20 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-5 md:px-8">
        <Reveal variants={fadeUpBlur} className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-black">
            {blog.eyebrow}
          </p>
          <h2 className="mt-4 text-[1.75rem] font-medium  tracking-tight text-ink sm:text-3xl md:text-4xl lg:text-5xl">
            {blog.headline}
          </h2>
        </Reveal>

        <Stagger
          className="mt-10 flex flex-col gap-6 sm:mt-12 lg:flex-row lg:items-start"
          variants={staggerContainer}
        >
          {blog.posts.map((post, index) => (
            <StaggerItem
              key={post.title}
              variants={fadeUp}
              className={cn(
                "w-full",
                index === 1
                  ? "lg:flex-[13] lg:hover:flex-[19]"
                  : "lg:flex-[13] lg:hover:flex-[19]",
                "lg:transition-[flex-grow] lg:duration-500 lg:ease-out",
              )}
            >
              <a
                href={post.href}
                className="group flex h-full flex-col gap-6 lg:h-[560px]"
              >
                <div className="relative h-[220px] w-full shrink-0 overflow-hidden rounded-[20px] bg-neutral-200 sm:h-[280px] lg:h-[300px]">
                  <Image
                    src={post.image}
                    alt=""
                    fill
                    className="object-cover transition-opacity duration-500 group-hover:opacity-0"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  <Image
                    src={post.imageColor}
                    alt=""
                    fill
                    className="absolute inset-0 object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  <div className="absolute bottom-4 right-4 flex h-14 w-14 items-center justify-center rounded-full border border-white/40 bg-black/30 backdrop-blur-md">
                    <ArrowRight className="text-white" size={22} />
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-4 overflow-hidden">
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-ink">
                    {post.category}
                  </p>
                  <h3 className="line-clamp-2 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                    {post.title}
                  </h3>
                  <p className="line-clamp-3 flex-1 text-base leading-relaxed text-ink-muted">
                    {post.excerpt}
                  </p>
                </div>
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
