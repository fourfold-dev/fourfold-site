import { Link } from '@tanstack/react-router'
import type { Member } from '../../types/types'
import Chip from '../ui/Chip'
import './MemberCard.css'

export default function MemberCard({ member }: { member: Member }) {
  return (
    <article className="member-card" data-member={member.slug}>
      <div className="member-card__frame">
        <div className="member-card__portrait">
          <img className="member-card__photo" src={member.photo} alt="" />
        </div>
      </div>
      <div className="member-card__identity">
        <p className="member-card__duty">{member.duty}</p>
        <h2>{member.name}</h2>
        <p className="member-card__position">{member.position}</p>
      </div>
      <ul className="member-card__skills" aria-label="مهارت‌ها">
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
        aria-label={`مشاهدهٔ رزومهٔ ${member.name}`}
      >
        مشاهدهٔ رزومه <span aria-hidden="true">←</span>
      </Link>
    </article>
  )
}
