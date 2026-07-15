"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { blog } from "@/content";
import { fadeUpBlur, fadeUp, staggerContainer, springSoft } from "@/lib/motion";

export function Blog() {
  return (
    <section id={blog.id} className="bg-white py-16 sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-5 md:px-8">
        <Reveal variants={fadeUpBlur} className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-neutral-500">
            {blog.eyebrow}
          </p>
          <h2 className="mt-4 text-[1.75rem] font-semibold tracking-tight text-black sm:text-3xl md:text-4xl lg:text-5xl">
            {blog.headline}
          </h2>
        </Reveal>

        <Stagger
          className="mt-10 grid gap-8 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
        >
          {blog.posts.map((post) => (
            <StaggerItem key={post.title} variants={fadeUp}>
              <motion.article
                whileHover={{ y: -10 }}
                transition={springSoft}
                className="group flex h-full flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-neutral-200">
                  <motion.div
                    className="absolute inset-0"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Image
                      src={post.image}
                      alt=""
                      fill
                      className="object-cover grayscale"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </motion.div>
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500 sm:mt-5">
                  {post.category}
                </p>
                <h3 className="mt-2 text-lg font-semibold tracking-tight text-black sm:text-xl">
                  {post.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600">
                  {post.excerpt}
                </p>
                <a
                  href={post.href}
                  className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-black underline-offset-4 transition group-hover:underline"
                >
                  {blog.readMore}
                </a>
              </motion.article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
