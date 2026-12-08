import { useLanguage, type Language } from '../../i18n/language'
import './MemberAvailability.css'

const labels: Record<Language, { available: string; unavailable: string }> = {
  fa: { available: 'آمادهٔ همکاری', unavailable: 'فعلاً آمادهٔ همکاری نیست' },
  en: {
    available: 'Available for collaboration',
    unavailable: 'Currently unavailable for collaboration',
  },
}

export default function MemberAvailability({
  available,
}: {
  available: boolean
}) {
  const { language } = useLanguage()

  return (
    <span className="member-availability" data-available={available}>
      {available ? labels[language].available : labels[language].unavailable}
    </span>
  )
}
