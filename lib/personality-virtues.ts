import { TRAIT_VIRTUE, type Trait } from '@/lib/personality-questions'

const VIRTUES = ['Wisdom', 'Courage', 'Humanity', 'Justice', 'Temperance', 'Transcendence']
/** Clockwise from the top of the web. The longest names sit at the top and bottom, where they have room. */
const WEB_ORDER = ['Justice', 'Courage', 'Humanity', 'Transcendence', 'Wisdom', 'Temperance']

/** The assessed traits of each virtue in their fixed order. Virtues with no assessed trait are left out. */
export function traitsByVirtue(scores: Record<string, number>): { virtue: string; traits: Trait[] }[] {
  const all = Object.keys(TRAIT_VIRTUE) as Trait[]
  return VIRTUES.map((virtue) => ({
    virtue,
    traits: all.filter((trait) => TRAIT_VIRTUE[trait] === virtue && scores[trait] != null),
  })).filter((g) => g.traits.length > 0)
}

/** One point per virtue, in web order. */
export function virtueAverages(scores: Record<string, number>): { virtue: string; value: number }[] {
  return traitsByVirtue(scores).map(({ virtue, traits }) => ({
    virtue,
    value: traits.reduce((sum, trait) => sum + scores[trait], 0) / traits.length,
  })).sort((a, b) => WEB_ORDER.indexOf(a.virtue) - WEB_ORDER.indexOf(b.virtue))
}
