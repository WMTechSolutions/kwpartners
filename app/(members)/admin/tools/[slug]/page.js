import { notFound } from 'next/navigation'
import { requireStaff } from '../../../../../lib/auth'
import { getLeadershipTool } from '../../../../lib/toolsCatalog'
import RetentionGraphics from '../components/RetentionGraphics'
import SponsorCongratulations from '../components/SponsorCongratulations'
import RecruitingCalculator from '../components/RecruitingCalculator'
import ProfitShareBuilder from '../components/ProfitShareBuilder'
import OpenHouseHub from '../components/OpenHouseHub'
import CareerNightKit from '../components/CareerNightKit'

const ADMIN_TOOL_COMPONENTS = {
  'retention-graphics': RetentionGraphics,
  'sponsor-congratulations': SponsorCongratulations,
  'recruiting-calculator': RecruitingCalculator,
  'profit-share': ProfitShareBuilder,
  'open-house-hub': OpenHouseHub,
  'career-night-kit': CareerNightKit,
}

export default async function AdminToolPage({ params }) {
  await requireStaff()
  const { slug } = await params

  const tool = getLeadershipTool(slug)
  if (!tool) notFound()

  const ToolComponent = ADMIN_TOOL_COMPONENTS[tool.slug]

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <a href="/admin/tools" className="section-label">
          ← Back to Leadership Tools
        </a>
        <h2 style={{ marginTop: '6px', marginBottom: '8px', fontSize: '28px' }}>{tool.name}</h2>
        <p className="section-subtitle">{tool.summary}</p>
      </div>
      <ToolComponent />
    </div>
  )
}
