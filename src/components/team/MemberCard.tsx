import { Link } from '@tanstack/react-router'
import { arrows, useLanguage, type Language } from '../../i18n/language'
import { getFirstName } from '../../lib/members'
import type { Member } from '../../types/types'
import Chip from '../ui/Chip'
import MemberAvailability from './MemberAvailability'
import './MemberCard.css'

const fa = {
  skills: 'مهارت‌ها',
  viewResume: 'مشاهدهٔ رزومه',
  viewResumeOf: (name: string) => `مشاهدهٔ رزومهٔ ${name}`,
}

const en: typeof fa = {
  skills: 'Skills',
  viewResume: 'View résumé',
  viewResumeOf: (name: string) => `View ${name}'s résumé`,
}

const translations: Record<Language, typeof fa> = { fa, en }

export default function MemberCard({ member }: { member: Member }) {
  const { language } = useLanguage()
  const labels = translations[language]
  const arrow = arrows[language]
  const firstName = getFirstName(member.name)

  return (
    <article className="member-card" data-member={member.slug}>
      <div className="member-card__frame">
        <div className="member-card__portrait">
          <img
            className="member-card__photo"
            src={member.photo}
            alt={member.name}
          />
        </div>
      </div>
      <div className="member-card__identity">
        <p className="member-card__duty">{member.duty}</p>
        <h2>{firstName}</h2>
        <p className="member-card__position">{member.position}</p>
      </div>
      {member.available && (
        <div>
          <MemberAvailability available={member.available} />
        </div>
      )}
      <ul className="member-card__skills" aria-label={labels.skills}>
        {member.skills.slice(0, 4).map((skill) => (
          <li key={skill}>
            <Chip>
              <bdi>{skill}</bdi>
            </Chip>
          </li>
        ))}
      </ul>
      <Link
        className="member-card__resume"
        to="/team/$slug"
        params={{ slug: member.slug }}
        aria-label={labels.viewResumeOf(member.name)}
      >
        {labels.viewResume} <span aria-hidden="true">{arrow.forward}</span>
      </Link>
    </article>
  )
}
