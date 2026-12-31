import { GitHubCalendar } from 'react-github-calendar'
import { useTranslation } from 'react-i18next'
import Frame from './Frame'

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
      <h2 id="github-title" className="mb-8 section-title">{t("github.title")}</h2>
      <Frame name="github" className="p-6 md:p-8">
        <GitHubCalendar
          username="nicreasquemiguel"
          colorScheme="dark"
          theme={{ dark: ['#181314', '#54243c', '#a13f2b', '#f27a33', '#fce4b4'] }}
          transformData={isMobile ? lastMonths : undefined}
          {...getCalendarSize(isMobile)}
          labels={labels}
          fontSize={12}
          style={{ color: 'rgba(245,236,226,0.8)', width: '100%' }}
        />
      </Frame>
    </section>
  )
}

export default GitHubActivity
