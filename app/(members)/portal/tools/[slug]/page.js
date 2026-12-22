import { notFound } from 'next/navigation'
import { requireApproved } from '../../../../../lib/auth'
import { getAgentTool } from '../../../../lib/toolsCatalog'
import Navbar from '../../../../components/Navbar'
import Footer from '../../../../components/Footer'
import AiPromptBuilder from '../components/AiPromptBuilder'
import ImageEnhancer from '../components/ImageEnhancer'
import TestimonialGenerator from '../components/TestimonialGenerator'
import ListingQrGenerator from '../components/ListingQrGenerator'
import ReviewRequestCreator from '../components/ReviewRequestCreator'
import PaidAdGenerator from '../components/PaidAdGenerator'
import SmartPlanCreator from '../components/SmartPlanCreator'
import FarmingCampaignCreator from '../components/FarmingCampaignCreator'
import CmaGenerator from '../components/CmaGenerator'
import BusinessPlanBuilder from '../components/BusinessPlanBuilder'
import LocalContentGenerator from '../components/LocalContentGenerator'
import RealEstateNewsContent from '../components/RealEstateNewsContent'
import MonthlySocialContent from '../components/MonthlySocialContent'
import MonthlyNewsletterEditor from '../components/MonthlyNewsletterEditor'

const TOOL_COMPONENTS = {
  'ai-prompts': AiPromptBuilder,
  'image-enhancer': ImageEnhancer,
  'testimonial-generator': TestimonialGenerator,
  'listing-qr-code': ListingQrGenerator,
  'review-request': ReviewRequestCreator,
  'paid-ad-generator': PaidAdGenerator,
  'smart-plan-creator': SmartPlanCreator,
  'farming-campaign': FarmingCampaignCreator,
  'cma-generator': CmaGenerator,
  'business-plan-builder': BusinessPlanBuilder,
  'local-content': LocalContentGenerator,
  'real-estate-news': RealEstateNewsContent,
  'monthly-social': MonthlySocialContent,
  'monthly-newsletter': MonthlyNewsletterEditor,
}

export default async function AgentToolPage({ params }) {
  await requireApproved()
  const { slug } = await params

  const tool = getAgentTool(slug)
  if (!tool) notFound()

  const ToolComponent = TOOL_COMPONENTS[tool.slug]

  return (
    <>
      <Navbar />
      <main>
        <div className="page-hero">
          <div className="container">
            <a href="/portal#agent-tools" className="section-label">
              ← Back to Agent Tools
            </a>
            <h1>{tool.name}</h1>
            <p className="section-subtitle">{tool.summary}</p>
          </div>
        </div>

        <section className="section">
          <div className="container">
            <ToolComponent />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
