// Описує, які поля має кожен кейс у src/content/work/*.md
// Якщо забудеш обов'язкове поле — Astro підкаже, що саме не так.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),              // назва проєкту (на картці)
    tagline: z.string(),            // короткий опис (на картці)
    tags: z.array(z.string()),      // теги на картці
    cover: z.string(),              // обкладинка: шлях до картинки в public/
    coverVideo: z.string().optional(), // відео-обкладинка (необов'язково); cover тоді — кадр до старту відео
    order: z.number(),              // порядок на головній (1 — перший)
    draft: z.boolean().default(false), // true — кейс прихований з сайту

    // Шапка сторінки кейсу
    eyebrow: z.string().optional(), // зараз на сторінці не показується
    heading: z.string(),
    intro: z.string(),
    meta: z.array(z.object({ label: z.string(), value: z.string() })),
    website: z.object({ label: z.string(), url: z.string() }).optional(),
  }),
});

export const collections = { work };
