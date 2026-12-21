/**
 * The only place that applies the `todo` and `level` flags of profile.ts.
 * Pages import from here, so a pending item can never reach them.
 */
import * as profile from './profile';

const done = <T extends { todo?: string }>(items: T[]) => items.filter(({ todo }) => !todo);

export const core = <T extends { level: profile.Level }>(items: T[]) => items.filter(({ level }) => level === 'core');

export const experience = done(profile.experience);
export const projects = done(profile.projects);
export const publications = done(profile.publications);
export const awards = done(profile.awards);

/** Selected publications first, so the numbers match on the home page and the CV. */
export const numberedPublications = [
  ...publications.filter(({ selected }) => selected),
  ...publications.filter(({ selected }) => !selected),
].map((publication, index) => ({ ...publication, number: index + 1 }));
