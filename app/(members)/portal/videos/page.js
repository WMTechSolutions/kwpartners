import { requireApproved } from '../../../../lib/auth'
import Navbar from '../../../components/Navbar'
import Footer from '../../../components/Footer'

export const metadata = { title: 'Video Library | Agent Portal | KW Partners' }

const techLinks = [
  { label: "Wesley's Weekly Tech Classes (Google Drive)", href: 'https://drive.google.com/drive/folders/1y8SuSD2ZILXB-FZQEv9HBP5tvH8UZ3mk?usp=sharing' },
  { label: 'KWRP Tech Tips & Playlists (YouTube)', href: 'https://youtube.com/playlist?list=PL9tfwXL3Aev6mHqld1s2aa6BXhPzLie3G' },
  { label: 'KW Command Official YouTube', href: 'https://www.youtube.com/c/KWCommand' },
  { label: 'Marty Miller 66-Day Command Challenge', href: 'https://www.youtube.com/watch?v=PO8bFURn9IM&list=PLK75KZDqV1zk83lDfFMQds1wr_w5Cvq7E&index=65' },
  { label: 'KWRP YouTube Channel', href: 'https://www.youtube.com/channel/UCn5Xs-PbFAmR7shmD6WW7tg' },
]

const libraryTracks = [
  {
    id: 'compliance',
    title: 'Compliance & GAR Contracts',
    desc: 'Step-by-step walkthroughs on filling out GAR Contracts, KWRP forms, and compliance guidelines with Anthony Matarazzo.',
    actionLabel: 'Email Compliance (getapproved@kwcherokee.com)',
    href: 'mailto:getapproved@kwcherokee.com',
  },
  {
    id: 'mca',
    title: 'Getting Paid at Closing (MCA)',
    desc: 'MCA department tutorials on Command Opportunities, Commissions, DA submissions, and smooth closing payouts.',
    actionLabel: 'Email MCA (klrw406@kw.com)',
    href: 'mailto:klrw406@kw.com',
  },
  {
    id: 'mc-classes',
    title: 'Market Center Classes & Team Meetings',
    desc: 'Recorded classes taught by top KWRP producers plus live schedule on the KWRP Training Calendar.',
    actionLabel: 'Open Training Calendar ↗',
    href: 'https://calendar.google.com/calendar/u/0/embed?src=training.kwrp@gmail.com&ctz=America/New_York',
    external: true,
  },
  {
    id: 'coaching-videos',
    title: 'Development Coaching Recordings',
    desc: 'Recorded coaching workshops, scripts, and business-building sessions in the KWRP Coaching Google Drive.',
    actionLabel: 'Open Coaching Drive Folder ↗',
    href: 'https://drive.google.com/drive/folders/177dWi59nJOrKiunw-1rFqL7GuyztJ0FN?usp=sharing',
    external: true,
  },
]

export default async function VideoLibraryPage() {
  await requireApproved()

  return (
    <>
      <Navbar />
      <main>
        <div className="page-hero">
          <div className="container">
            <a href="/portal" className="section-label">← Back to Agent Portal</a>
            <h1>Video Library</h1>
            <p className="section-subtitle">
              Team meetings, compliance walkthroughs, MCA closing tutorials, Development Coaching
              recordings, and KWRP technology playlists.
            </p>
          </div>
        </div>

        <section id="tech" className="section">
          <div className="container">
            <span className="section-label">KW Command &amp; Tech</span>
            <h2 className="section-title">KWRP Tech Video Library</h2>
            <p className="section-subtitle">
              Recorded tech classes from Market Center Tech Trainer Wesley Manning plus curated KW
              Command playlists.
            </p>
            <div className="resource-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
              {techLinks.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="resource-btn"
                >
                  <span>{l.label}</span>
                  <span style={{ color: 'var(--red-bright)' }}>↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-deep section-border">
          <div className="container">
            <span className="section-label">Department Libraries</span>
            <h2 className="section-title">Compliance, MCA, Classes &amp; Coaching</h2>
            <div className="alliance-grid">
              {libraryTracks.map((t) => (
                <div key={t.id} id={t.id} className="alliance-card">
                  <div className="alliance-name">{t.title}</div>
                  <p style={{ fontSize: '14px', color: 'var(--text-muted)', flex: 1 }}>{t.desc}</p>
                  <div>
                    <a
                      href={t.href}
                      target={t.external ? '_blank' : undefined}
                      rel={t.external ? 'noopener noreferrer' : undefined}
                      className="btn btn-outline-red btn-sm"
                    >
                      {t.actionLabel}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
