import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Tomme felt i filene (f.eks. "kontaktperson:") leses som null, derfor nullable overalt.
const tekst = z.string().nullable().optional();

const arbeidsgrupper = defineCollection({
  loader: glob({ pattern: '*.md', base: './innhold/arbeidsgrupper' }),
  schema: z.object({
    navn: z.string(),
    kort: tekst,
    status: tekst,
    kontaktperson: tekst,
    lenke: tekst,
    knapp_tekst: tekst,
    knapp_lenke: tekst,
    knapp_merknad: tekst,
    logoer: z
      .array(z.object({ fil: z.string(), navn: z.string() }))
      .nullable()
      .optional(),
    bilder: z
      .array(z.object({ fil: z.string(), tekst: tekst }))
      .nullable()
      .optional(),
    rekkefolge: z.number().nullable().optional(),
  }),
});

const sider = defineCollection({
  loader: glob({ pattern: '*.md', base: './innhold' }),
  schema: z.object({
    tittel: z.string(),
    ingress: tekst,
    // forside
    bilde: tekst,
    // moter
    neste_mote: z.date().nullable().optional(),
    avlyst: z.boolean().nullable().optional(),
    avlyst_tekst: tekst,
    klokkeslett: tekst,
    sted: tekst,
    deltakere: tekst,
    oppmote_skjema: tekst,
    oppmote_apner: tekst,
    andre_moter: z
      .array(
        z.object({
          tittel: z.string(),
          dato: z.date(),
          klokkeslett: tekst,
          sted: tekst,
          tekst: tekst,
        }),
      )
      .nullable()
      .optional(),
    // kontakt
    facebook: tekst,
    epost: tekst,
    telefon_leder: tekst,
    // alle sider
    under_arbeid: z.boolean().nullable().optional(),
    // innspill
    vis: z.boolean().nullable().optional(),
    // smarttelefonfri skole
    pdf: tekst,
    hoering: z.boolean().nullable().optional(),
    // styret
    roller: z
      .array(z.object({ rolle: z.string(), navn: tekst }))
      .nullable()
      .optional(),
  }),
});

const forsidesaker = defineCollection({
  loader: glob({ pattern: '*.md', base: './innhold/forsidesaker' }),
  schema: z.object({
    tittel: z.string(),
    dato: z.date(),
    kort: tekst,
    bilde: tekst,
    bilde_tekst: tekst,
    lenke: tekst,
    lenketekst: tekst,
    logoer: z
      .array(z.object({ fil: z.string(), navn: z.string() }))
      .nullable()
      .optional(),
    vis: z.boolean().nullable().optional(),
  }),
});

export const collections = { arbeidsgrupper, sider, forsidesaker };
