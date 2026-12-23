import { useState, useRef } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import {
  ArrowRight, ArrowLeft, Check, Smartphone, MapPin, Navigation, Search, Building2,
  Camera, Bell, Shield, Globe, Home as HomeIcon, Users, Heart,
} from 'lucide-react'
import Button from '../../components/ui/Button'
import { Field, Input, ChipSelect, Toggle } from '../../components/ui/Form'
import { Badge } from '../../components/ui/Badge'
import Avatar from '../../components/ui/Avatar'
import BrandLogo from '../../components/ui/BrandLogo'
import { useToast } from '../../components/ui/Toast'
import { neighbourhoods } from '../../mock/data'
import { cn } from '../../lib/cn'

const steps = ['Welcome', 'Language', 'Mobile', 'Verify', 'Location', 'Profile', 'Interests', 'Preferences', 'Done']
const languages = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
  { code: 'mr', label: 'Marathi', native: 'मराठी' },
]
const interests = ['Food', 'Fitness', 'Community', 'Pets', 'Parenting', 'Tech', 'Travel', 'Music', 'Gardening', 'Books', 'Sports', 'Volunteering']

export default function Onboarding() {
  const nav = useNavigate()
  const toast = useToast()
  const [step, setStep] = useState(0)
  const [data, setData] = useState({
    language: 'en', phone: '', otp: ['', '', '', ''], locMethod: 'gps', pin: '',
    area: neighbourhoods[0].id, name: '', bio: '', interests: ['Food', 'Community'],
    radius: 3, business: false, referral: '', notif: { community: true, sos: true, offers: false },
  })
  const set = (k, v) => setData((d) => ({ ...d, [k]: v }))
  const otpRefs = [useRef(), useRef(), useRef(), useRef()]

  const next = () => setStep((s) => Math.min(steps.length - 1, s + 1))
  const back = () => setStep((s) => Math.max(0, s - 1))

  const canNext = () => {
    if (step === 2) return data.phone.length === 10
    if (step === 3) return data.otp.join('').length === 4
    if (step === 5) return data.name.trim().length > 1
    return true
  }

  const handleOtp = (i, v) => {
    if (!/^\d?$/.test(v)) return
    const otp = [...data.otp]
    otp[i] = v
    set('otp', otp)
    if (v && i < 3) otpRefs[i + 1].current?.focus()
  }

  return (
    <div className="min-h-screen bg-canvas">
      {/* progress */}
      <div className="sticky top-0 z-10 border-b border-line bg-surface/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-xl items-center gap-3 px-4 py-3">
          <Link to="/" className="flex items-center gap-2">
            <BrandLogo size="sm" showText={false} />
          </Link>
          <div className="flex-1">
            <div className="h-1.5 overflow-hidden rounded-full bg-line">
              <div className="h-full rounded-full bg-primary transition-all duration-300" style={{ width: `${((step + 1) / steps.length) * 100}%` }} />
            </div>
          </div>
          <span className="tabular text-xs font-bold text-ink-soft">{step + 1}/{steps.length}</span>
        </div>
      </div>

      <div className="mx-auto flex max-w-xl flex-col px-4 py-8 sm:py-12">
        {/* ---- Welcome ---- */}
        {step === 0 && (
          <div className="animate-slide-up text-center">
            <div className="relative mb-6 overflow-hidden rounded-2xl border border-line bg-dark shadow-card">
              <img src="/images/hero-neighbourhood.jpg" alt="Appzeto neighbourhood" className="h-44 w-full object-cover opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/30 to-transparent" />
              <img src="/media/celebration-motion.gif" alt="" className="absolute bottom-3 right-3 h-14 w-14 rounded-2xl border border-white/20 bg-white/10 p-1 backdrop-blur-md" />
            </div>
            <h1 className="text-3xl font-extrabold text-ink">Welcome to Appzeto</h1>
            <p className="mx-auto mt-3 max-w-sm text-ink-soft">Join the right neighbourhood in under 60 seconds and start connecting with people living near you.</p>
            <div className="mt-8 grid gap-3 text-left">
              {[[HomeIcon, 'Find your local community'], [Users, 'Help & get help from neighbours'], [Shield, 'Only your approximate area is shared']].map(([Icon, t]) => (
                <div key={t} className="card flex items-center gap-3 p-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="h-5 w-5" /></span>
                  <span className="font-semibold text-ink">{t}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ---- Language ---- */}
        {step === 1 && (
          <div className="animate-slide-up">
            <StepHead icon={Globe} title="Choose your language" sub="You can change this anytime in settings." />
            <div className="grid gap-3">
              {languages.map((l) => (
                <button key={l.code} onClick={() => set('language', l.code)}
                  className={cn('card flex items-center justify-between p-4 text-left transition', data.language === l.code && 'ring-2 ring-primary border-primary')}>
                  <div><p className="font-bold text-ink">{l.native}</p><p className="text-sm text-ink-soft">{l.label}</p></div>
                  {data.language === l.code && <Check className="h-5 w-5 text-primary" />}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ---- Mobile ---- */}
        {step === 2 && (
          <div className="animate-slide-up">
            <StepHead icon={Smartphone} title="Enter your mobile number" sub="We'll send a one-time password to verify it." />
            <Field label="Mobile number" required>
              <div className="flex gap-2">
                <span className="flex items-center rounded-xl border border-line bg-canvas px-3.5 text-sm font-semibold text-ink">+91</span>
                <Input inputMode="numeric" maxLength={10} placeholder="98765 43210" value={data.phone}
                  onChange={(e) => set('phone', e.target.value.replace(/\D/g, '').slice(0, 10))} />
              </div>
            </Field>
            <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-surface py-3 text-sm font-semibold text-ink transition hover:bg-canvas">
              <span className="font-extrabold text-primary">G</span> Continue with Google
            </button>
            <div className="mt-5">
              <Field label="Referral code (optional)">
                <Input placeholder="Enter code" value={data.referral} onChange={(e) => set('referral', e.target.value)} />
              </Field>
            </div>
          </div>
        )}

        {/* ---- OTP ---- */}
        {step === 3 && (
          <div className="animate-slide-up">
            <StepHead icon={Shield} title="Verify your number" sub={`Enter the 4-digit code sent to +91 ${data.phone || '98765 43210'}`} />
            <div className="flex justify-center gap-3">
              {data.otp.map((v, i) => (
                <input key={i} ref={otpRefs[i]} value={v} onChange={(e) => handleOtp(i, e.target.value)}
                  inputMode="numeric" maxLength={1}
                  className="tabular h-14 w-14 rounded-xl border border-line bg-surface text-center text-xl font-bold text-ink outline-none focus:border-primary focus:ring-4 focus:ring-primary/10" />
              ))}
            </div>
            <p className="mt-5 text-center text-sm text-ink-soft">Didn't get it? <button className="font-semibold text-primary">Resend in 0:28</button></p>
            <p className="mt-1 text-center text-xs text-ink-soft/70">Demo: enter any 4 digits</p>
          </div>
        )}

        {/* ---- Location ---- */}
        {step === 4 && (
          <div className="animate-slide-up">
            <StepHead icon={MapPin} title="Find your neighbourhood" sub="Choose how you'd like to set your location." />
            <div className="mb-4 grid grid-cols-3 gap-2">
              {[['gps', 'GPS', Navigation], ['pin', 'PIN code', Search], ['area', 'Area', Building2]].map(([k, l, Icon]) => (
                <button key={k} onClick={() => set('locMethod', k)}
                  className={cn('flex flex-col items-center gap-1.5 rounded-xl border p-3 text-sm font-semibold transition', data.locMethod === k ? 'border-primary bg-primary/5 text-primary' : 'border-line text-ink-soft')}>
                  <Icon className="h-5 w-5" /> {l}
                </button>
              ))}
            </div>
            {data.locMethod === 'gps' && (
              <div className="card p-4">
                <div className="map-grid mb-4 flex h-40 items-center justify-center rounded-xl">
                  <img src="/media/radar-live.gif" alt="" className="h-20 w-20" />
                </div>
                <Button full onClick={() => toast('Location detected: Koregaon Park, Pune', { type: 'success' })}><Navigation className="h-4 w-4" /> Use my current location</Button>
              </div>
            )}
            {data.locMethod === 'pin' && (
              <Field label="Enter PIN code">
                <Input inputMode="numeric" maxLength={6} placeholder="411001" value={data.pin} onChange={(e) => set('pin', e.target.value.replace(/\D/g, ''))} />
              </Field>
            )}
            {data.locMethod === 'area' && (
              <div className="grid gap-2">
                {neighbourhoods.map((n) => (
                  <button key={n.id} onClick={() => set('area', n.id)}
                    className={cn('card flex items-center justify-between p-3.5 text-left', data.area === n.id && 'ring-2 ring-primary border-primary')}>
                    <div><p className="font-semibold text-ink">{n.name}</p><p className="text-xs text-ink-soft">{n.city} • {n.zone} • {n.pin}</p></div>
                    {data.area === n.id && <Check className="h-5 w-5 text-primary" />}
                  </button>
                ))}
              </div>
            )}
            <div className="mt-4 flex items-start gap-2 rounded-xl bg-success/5 p-3 text-sm text-success">
              <Shield className="mt-0.5 h-4 w-4 shrink-0" />
              <p>Only your <b>approximate area</b> is shown to neighbours. Exact GPS coordinates stay private.</p>
            </div>
          </div>
        )}

        {/* ---- Profile ---- */}
        {step === 5 && (
          <div className="animate-slide-up">
            <StepHead icon={Camera} title="Set up your profile" sub="Let neighbours know who you are." />
            <div className="mb-5 flex flex-col items-center">
              <div className="relative">
                <Avatar name={data.name || 'You'} size="xl" />
                <button className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white shadow"><Camera className="h-4 w-4" /></button>
              </div>
            </div>
            <div className="grid gap-4">
              <Field label="Full name" required><Input placeholder="Your name" value={data.name} onChange={(e) => set('name', e.target.value)} /></Field>
              <Field label="Short bio" hint="A line about you — helps neighbours connect."><Input placeholder="Coffee lover • here to help" value={data.bio} onChange={(e) => set('bio', e.target.value)} /></Field>
            </div>
          </div>
        )}

        {/* ---- Interests ---- */}
        {step === 6 && (
          <div className="animate-slide-up">
            <StepHead icon={Heart} title="Pick your interests" sub="We'll surface relevant groups, events and people." />
            <ChipSelect options={interests} value={data.interests} onChange={(v) => set('interests', v)} multiple />
            <p className="mt-3 text-sm text-ink-soft">{data.interests.length} selected</p>
          </div>
        )}

        {/* ---- Preferences ---- */}
        {step === 7 && (
          <div className="animate-slide-up">
            <StepHead icon={Bell} title="Notification preferences" sub="Choose what you'd like to hear about." />
            <Field label="Preferred discovery radius">
              <input type="range" min="1" max="10" value={data.radius} onChange={(e) => set('radius', +e.target.value)} className="w-full accent-primary" />
              <div className="flex justify-between text-xs text-ink-soft"><span>1 km</span><span className="font-semibold text-primary">{data.radius} km</span><span>10 km</span></div>
            </Field>
            <div className="mt-5 grid gap-4">
              <div className="card p-4"><Toggle label="Community updates" description="Posts, events and discussions" checked={data.notif.community} onChange={(v) => set('notif', { ...data.notif, community: v })} /></div>
              <div className="card p-4"><Toggle label="SOS & emergency alerts" description="Urgent help needed nearby (recommended)" checked={data.notif.sos} onChange={(v) => set('notif', { ...data.notif, sos: v })} /></div>
              <div className="card p-4"><Toggle label="Offers & promotions" description="Deals from local businesses" checked={data.notif.offers} onChange={(v) => set('notif', { ...data.notif, offers: v })} /></div>
              <div className="card p-4"><Toggle label="Enable Business Mode" description="List your shop or services (upgrade later)" checked={data.business} onChange={(v) => set('business', v)} /></div>
            </div>
          </div>
        )}

        {/* ---- Done ---- */}
        {step === 8 && (
          <div className="animate-slide-up text-center">
            <div className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-3xl bg-success/10 p-2">
              <img src="/media/celebration-motion.gif" alt="" className="h-full w-full object-contain" />
            </div>
            <h1 className="text-3xl font-extrabold text-ink">You're all set!</h1>
            <p className="mx-auto mt-3 max-w-sm text-ink-soft">Welcome to {neighbourhoods.find((n) => n.id === data.area)?.name || 'your neighbourhood'}. 128 neighbours live near you.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {data.interests.map((i) => <Badge key={i} tone="primary">{i}</Badge>)}
            </div>
            <Button full size="lg" className="mt-8" onClick={() => nav('/app')}>Enter your community <ArrowRight className="h-5 w-5" /></Button>
          </div>
        )}

        {/* nav buttons */}
        {step < 8 && (
          <div className="mt-8 flex items-center gap-3">
            {step > 0 && <Button variant="outline" onClick={back}><ArrowLeft className="h-4 w-4" /> Back</Button>}
            <Button full onClick={next} disabled={!canNext()}>
              {step === 0 ? 'Get started' : 'Continue'} <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

function StepHead({ icon: Icon, title, sub }) {
  return (
    <div className="mb-6">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="h-6 w-6" /></div>
      <h1 className="text-2xl font-extrabold text-ink">{title}</h1>
      <p className="mt-1 text-ink-soft">{sub}</p>
    </div>
  )
}
