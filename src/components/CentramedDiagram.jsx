import { useTranslation } from 'react-i18next'
import { FaAws } from 'react-icons/fa'
import { MdPhoneInTalk, MdWeb } from 'react-icons/md'
import { SiDjango, SiFastapi } from 'react-icons/si'

const Node = ({ area, icon: Icon, title, detail, className = '' }) => (
  <div className={`flow-node ${className}`} style={{ gridArea: area }}>
    <Icon aria-hidden="true" className="flex-shrink-0 text-2xl text-ember md:text-3xl" />
    <div>
      <p className="m-0 text-base font-bold leading-tight text-cream md:text-lg">{title}</p>
      <p className="m-0 mt-1 text-sm leading-snug text-paper/75">{detail}</p>
    </div>
  </div>
)

const Line = ({ area, pulse }) => (
  <span aria-hidden="true" className="flow-line" style={{ gridArea: area }}>
    <span className={`flow-pulse ${pulse}`} />
  </span>
)

// How a request travels through Centramed. Vertical on phones, horizontal from `md` up
// (see .flow in index.css).
const CentramedDiagram = () => {
  const { t } = useTranslation('global')
  return (
    <figure className="m-0">
      <div className="flow">
        <div className="flow-cloud">
          <span className="flow-cloud-label">
            <FaAws aria-hidden="true" className="text-2xl" /> {t('centramed.cloud')}
          </span>
        </div>
        <Node area="web" icon={MdWeb} title={t('centramed.web')} detail={t('centramed.webDetail')} />
        <Node area="bot" icon={MdPhoneInTalk} title={t('centramed.bot')} detail={t('centramed.botDetail')} />
        <Line area="in1" pulse="flow-pulse-in" />
        <Line area="in2" pulse="flow-pulse-in flow-pulse-late" />
        <Node area="gate" icon={SiFastapi} title={t('centramed.gateway')} detail={t('centramed.gatewayDetail')} />
        <Line area="out" pulse="flow-pulse-out" />
        <Node area="svc" icon={SiDjango} title={t('centramed.services')} detail={t('centramed.servicesDetail')} className="flow-stack" />
      </div>
      <figcaption className="mt-8 font-mono text-sm text-paper/75">{t('centramed.caption')}</figcaption>
    </figure>
  )
}

export default CentramedDiagram
