import harvard from '../../assets/logos/harvard.webp'
import ibm from '../../assets/logos/ibm.webp'
import meta from '../../assets/logos/meta.webp'
import google from '../../assets/logos/google.webp'
import aws from '../../assets/logos/aws.svg'
import { useTranslation } from 'react-i18next'
import ListCard from './ListCard'

const Courses = () => {
  const { t } = useTranslation('global')
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <ListCard title="Harvard University" desc={t('courses.cs50x')} logo={harvard} link="https://certificates.cs50.io/37a2ee08-bbb2-4110-b440-e3ab7dd87f12.pdf" />
      <ListCard title="Harvard University" desc={t('courses.cs50p')} logo={harvard} link="https://certificates.cs50.io/9545123c-fdac-4a34-8a34-e3f58f6ebd86" />
      <ListCard title="Meta" desc={t('courses.meta')} logo={meta} mono link="https://coursera.org/verify/professional-cert/ZX632WQ4DVPS" />
      <ListCard title="IBM" desc={t('courses.ibmFullstack')} logo={ibm} mono link="https://coursera.org/share/55f9b1b030ba2c29fac969883f8a095c" />
      <ListCard title="Google" desc={t('courses.google')} logo={google} link="https://coursera.org/share/2fb0a5f1724accddacda08458b1041e9" />
      <ListCard title="Amazon Web Services" desc={t('courses.aws')} logo={aws} mono link="https://www.coursera.org/account/accomplishments/verify/IF72NSA9BW84" />
      <ListCard title="IBM" desc={t('courses.ibmData')} logo={ibm} mono link="https://www.coursera.org/account/accomplishments/verify/N9C1M1MTJOWY" />
    </div>
  )
}

export default Courses
