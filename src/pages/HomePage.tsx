import { team } from '../data/team.ts'
import './HomePage.css'

export default function HomePage() {
  return (
    <main>
      <section className="theme-hero home-hero" aria-labelledby="home-title">
        <div className="home-hero__intro">
          <p>{team.name}</p>
          <h1 id="home-title">{team.headline}</h1>
          <p>{team.description}</p>
        </div>
      </section>
    </main>
  )
}
