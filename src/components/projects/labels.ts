import type { Language } from '../../i18n/language'
import type { ProjectKind } from '../../types/types'

export const kindLabels: Record<Language, Record<ProjectKind, string>> = {
  fa: {
    'Team project': 'پروژهٔ تیمی',
    'Gang of Forty': 'Gang of Forty',
    'Personal project': 'پروژهٔ شخصی',
  },
  en: {
    'Team project': 'Team project',
    'Gang of Forty': 'Gang of Forty',
    'Personal project': 'Personal project',
  },
}
