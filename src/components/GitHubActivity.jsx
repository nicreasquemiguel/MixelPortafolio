import { GitHubCalendar } from 'react-github-calendar'
import { useTranslation } from 'react-i18next'

const MOBILE_MONTHS = 6

const lastMonths = (data) => {
  const cutoff = new Date()
  cutoff.setMonth(cutoff.getMonth() - MOBILE_MONTHS)
  return data.filter(d => new Date(d.date) >= cutoff)
}

// Size the squares so every week fits, instead of hiding the newest ones behind a scroll
const getCalendarSize = (isMobile) => {
  const weeks = isMobile ? 28 : 54
  const framePadding = isMobile ? 98 : 114
  const available = Math.min(window.innerWidth, 1280) - framePadding
  const cell = Math.min(isMobile ? 15 : 18, Math.floor(available / weeks))
  const blockMargin = cell >= 18 ? 4 : cell >= 12 ? 3 : 2
  return { blockSize: cell - blockMargin, blockMargin }
}

const GitHubActivity = () => {
  const { t, i18n } = useTranslation("global")
  const isMobile = window.innerWidth < 768

  const labels = {
    months: Array.from({ length: 12 }, (_, month) =>
      new Date(2024, month, 1).toLocaleDateString(i18n.language, { month: 'short' })),
    // The calendar fills in {{count}} itself, so pass the placeholder through i18next
    totalCount: t(isMobile ? "github.sixMonths" : "github.year", { count: '{{count}}' }),
    legend: { less: t("github.less"), more: t("github.more") },
  }

  return (
    <section aria-labelledby="github-title" className="px-6 py-16 mx-auto max-w-7xl">
      <p aria-hidden="true" className="mb-2 text-xs font-medium text-white/50 uppercase tracking-[0.2em]">github — frame</p>
      <div className="figma-frame p-6 md:p-8">
        <div className="flex items-center gap-2 mb-8">
          <h2 id="github-title" className="text-sm font-semibold text-white/70 uppercase tracking-[0.15em]">{t("github.title")}</h2>
          <div className="flex-1 h-px bg-white/[0.06]"></div>
        </div>

        <GitHubCalendar
          username="nicreasquemiguel"
          colorScheme="dark"
          theme={{ dark: ['#1e1e1e', '#3d0000', '#7a0000', '#b91c1c', '#ef4444'] }}
          transformData={isMobile ? lastMonths : undefined}
          {...getCalendarSize(isMobile)}
          labels={labels}
          fontSize={12}
          style={{ color: 'rgba(255,255,255,0.7)', width: '100%' }}
        />
      </div>
    </section>
  )
}

export default GitHubActivity
