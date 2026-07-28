import { useState } from 'react'
import RoleSelect from './screens/RoleSelect.jsx'
import PersonalInfo from './screens/PersonalInfo.jsx'
import PhotoVerify from './screens/PhotoVerify.jsx'
import Welcome from './screens/Welcome.jsx'
import SearchRoute from './screens/SearchRoute.jsx'
import SearchResults from './screens/SearchResults.jsx'
import PostRide from './screens/PostRide.jsx'
import Schedule from './screens/Schedule.jsx'
import ImpactCO2 from './screens/ImpactCO2.jsx'
import TopHeader from './components/TopHeader.jsx'
import BottomNav from './components/BottomNav.jsx'

const ONBOARDING_STEPS = ['role', 'info', 'photo', 'welcome']

export default function App() {
  const [step, setStep] = useState('role')
  const [role, setRole] = useState('passenger')
  const [form, setForm] = useState({})
  const [tab, setTab] = useState('search')
  const [route, setRoute] = useState(null)

  if (ONBOARDING_STEPS.includes(step)) {
    if (step === 'role') {
      return (
        <RoleSelect
          onNext={(r) => {
            setRole(r)
            setStep('info')
          }}
        />
      )
    }
    if (step === 'info') {
      return (
        <PersonalInfo
          role={role}
          onBack={() => setStep('role')}
          onNext={(f) => {
            setForm(f)
            setStep('photo')
          }}
        />
      )
    }
    if (step === 'photo') {
      return <PhotoVerify onBack={() => setStep('info')} onNext={() => setStep('welcome')} />
    }
    if (step === 'welcome') {
      return <Welcome role={role} form={form} onFinish={() => setStep('app')} />
    }
  }

  return (
    <div className="min-h-screen bg-cream pb-24">
      <TopHeader role={role} seatsLeft={form.age || 4} />

      {tab === 'search' &&
        (route ? (
          <SearchResults route={route} onBack={() => setRoute(null)} />
        ) : (
          <SearchRoute onSearch={(r) => setRoute(r)} />
        ))}
      {tab === 'post' && <PostRide />}
      {tab === 'schedule' && <Schedule />}
      {tab === 'impact' && <ImpactCO2 />}

      <BottomNav
        active={tab}
        onChange={(t) => {
          setTab(t)
          if (t !== 'search') setRoute(null)
        }}
      />
    </div>
  )
}
