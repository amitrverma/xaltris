import panoptic from '../content/case-studies/panoptic.json'
import catalyser from '../content/case-studies/catalyser.json'
import virtuoso from '../content/case-studies/virtuoso.json'
import veltrix from '../content/case-studies/veltrix.json'
import sarasai from '../content/case-studies/sarasai.json'
import stocai from '../content/case-studies/stocai.json'
import corporatelongitudinal from '../content/case-studies/corporate-longitudinal.json'

type Study = {
  title: string
  intro: string[]
  sections: {
    heading: string
    blocks: (string | string[] | { subheading: string })[]
  }[]
}

export const studies = {
  panoptic,
  catalyser,
  virtuoso,
  veltrix,
  sarasai,
  stocai,
  'corporate-longitudinal': corporatelongitudinal,
} satisfies Record<string, Study>

export type StudyId = keyof typeof studies
export type { Study }
