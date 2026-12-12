/**
 * Logo registry for the files in /public/logos.
 *   aspect – width ÷ height, so <Logo/> reserves the right space (no layout shift)
 *   scale  – optical size correction: some files have more built-in padding
 *            than others, so they're drawn larger to look the same size.
 *
 * Sources (Wikipedia / Wikimedia Commons):
 *   ion.svg     https://commons.wikimedia.org/wiki/File:ION_Group.svg
 *   ciena.svg   https://en.wikipedia.org/wiki/File:Ciena_logo.svg
 *   iitm.svg    https://en.wikipedia.org/wiki/File:IIT_Madras_Logo.svg
 *   ggsipu.svg  https://en.wikipedia.org/wiki/File:GGSIU_logo.svg
 *
 * When adding a logo: drop the file in /public/logos and add an entry here.
 */
export const LOGOS: Record<string, { aspect: number; scale?: number }> = {
  "/logos/ion.svg": { aspect: 500 / 294.32, scale: 1.5 },
  "/logos/ciena.svg": { aspect: 48.35 / 15.34 },
  "/logos/iitm.svg": { aspect: 1 },
  "/logos/ggsipu.svg": { aspect: 150 / 132.32 },
};
