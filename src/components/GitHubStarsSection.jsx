import GitHubStarsAnimation from './GitHubStarsAnimation'
import './GitHubStarsAnimation.css'

export default function GitHubStarsSection() {
  return (
    <section className="github-stars-section" aria-label="Community ratings">
      <div className="github-stars-section-inner">
        <h3>Trusted by Renters</h3>
        <p>Join thousands who rate their Nuevo Rental experience</p>
        <GitHubStarsAnimation
          stargazers={undefined}
          starCount={undefined}
          owner="educlopez"
          repo="smoothui"
        />
      </div>
    </section>
  )
}
