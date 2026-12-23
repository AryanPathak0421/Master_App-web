import { useState } from 'react'
import {
  Map as MapIcon, UtensilsCrossed, Tag, Store, Siren, ShoppingCart, Luggage, PartyPopper,
  Users, Navigation, SlidersHorizontal, List, MapPin, Ghost, X, Wrench,
} from 'lucide-react'
import Button from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import { Segmented } from '../../components/ui/Tabs'
import Drawer from '../../components/ui/Drawer'
import { Field, Select, Toggle, ChipSelect } from '../../components/ui/Form'
import { mapLayers, mapPins } from '../../mock/data'
import { cn } from '../../lib/cn'

const layerIcon = {
  Food: UtensilsCrossed, Products: Tag, Businesses: Store, Services: Wrench, 'Active SOS': Siren,
  'Market Runs': ShoppingCart, 'Luggage trips': Luggage, Parties: PartyPopper, Neighbours: Users,
}
const pinTone = {
  Food: 'bg-secondary text-white', Products: 'bg-primary text-white', Businesses: 'bg-primary text-white',
  'Active SOS': 'bg-danger text-white', 'Market Runs': 'bg-success text-white', Parties: 'bg-secondary text-white',
  Neighbours: 'bg-dark text-white', 'Luggage trips': 'bg-primary text-white',
}

function Controls({ active, toggle, radius, setRadius, ghost, setGhost }) {
  return (
    <div className="grid gap-5">
      <Field label={`Radius: ${radius < 1000 ? radius + ' m' : radius / 1000 + ' km'}`}>
        <input type="range" min="500" max="10000" step="500" value={radius} onChange={(e) => setRadius(+e.target.value)} className="w-full accent-primary" />
        <div className="flex justify-between text-xs text-ink-soft"><span>500 m</span><span>10 km</span></div>
      </Field>
      <div>
        <p className="label">Map layers</p>
        <div className="flex flex-wrap gap-2">
          {mapLayers.map((l) => (
            <button key={l} onClick={() => toggle(l)} className={cn('chip', active.includes(l) && 'chip-active')}>
              {layerIcon[l] && (() => { const I = layerIcon[l]; return <I className="h-3.5 w-3.5" /> })()} {l}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-3">
        <Field label="Sort / filter"><Select><option>Nearest first</option><option>Top rated</option><option>Open now</option><option>Free only</option><option>Verified only</option></Select></Field>
        <div className="card p-3"><Toggle label="Ghost mode" description="Hide your location from the map" checked={ghost} onChange={setGhost} /></div>
      </div>
    </div>
  )
}

export default function NearbyMap() {
  const [active, setActive] = useState(['Food', 'Active SOS', 'Businesses', 'Parties'])
  const [radius, setRadius] = useState(3000)
  const [ghost, setGhost] = useState(false)
  const [view, setView] = useState('map')
  const [filterOpen, setFilterOpen] = useState(false)
  const [sel, setSel] = useState(null)

  const toggle = (l) => setActive((a) => (a.includes(l) ? a.filter((x) => x !== l) : [...a, l]))
  const pins = mapPins.filter((p) => active.includes(p.type))

  const MapArea = (
    <div className="map-grid relative h-full min-h-[320px] w-full overflow-hidden rounded-2xl border border-line">
      {/* radius ring */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-primary/30 bg-primary/5" style={{ width: `${radius / 55}%`, height: `${radius / 55}%`, aspectRatio: '1' }} />
      {!ghost && (
        <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
          <img src="/media/radar-live.gif" alt="Your approximate area" className="h-14 w-14 pointer-events-none" />
        </div>
      )}
      {pins.map((p) => {
        const Icon = layerIcon[p.type] || MapPin
        return (
          <button key={p.id} onClick={() => setSel(p)} style={{ left: `${p.x}%`, top: `${p.y}%` }}
            className={cn('absolute -translate-x-1/2 -translate-y-1/2 rounded-full p-2 shadow-pop transition hover:scale-110', pinTone[p.type] || 'bg-primary text-white')}>
            <Icon className="h-4 w-4" />
          </button>
        )
      })}
      {sel && (
        <div className="absolute inset-x-3 bottom-3 z-20 flex items-center gap-3 rounded-xl border border-line bg-surface p-3 shadow-pop animate-slide-up">
          <span className={cn('flex h-10 w-10 items-center justify-center rounded-lg', pinTone[sel.type])}>{(() => { const I = layerIcon[sel.type] || MapPin; return <I className="h-5 w-5" /> })()}</span>
          <div className="flex-1"><p className="text-sm font-bold text-ink">{sel.label}</p><p className="text-xs text-ink-soft">{sel.type} • {sel.meta}</p></div>
          <Button size="sm">View</Button>
          <button onClick={() => setSel(null)} className="text-ink-soft"><X className="h-4 w-4" /></button>
        </div>
      )}
    </div>
  )

  const ResultsList = (
    <div className="grid gap-2.5 overflow-y-auto scrollbar-thin">
      {pins.map((p) => {
        const Icon = layerIcon[p.type] || MapPin
        return (
          <button key={p.id} onClick={() => setSel(p)} className="card flex items-center gap-3 p-3 text-left transition hover:shadow-pop">
            <span className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-lg', pinTone[p.type])}><Icon className="h-5 w-5" /></span>
            <div className="min-w-0 flex-1"><p className="truncate text-sm font-bold text-ink">{p.label}</p><p className="text-xs text-ink-soft">{p.type} • {p.meta}</p></div>
            <Navigation className="h-4 w-4 text-primary" />
          </button>
        )
      })}
    </div>
  )

  return (
    <div className="flex h-[calc(100vh-132px)] flex-col lg:h-[calc(100vh-64px)]">
      {/* toolbar */}
      <div className="flex items-center gap-2 border-b border-line bg-surface px-3 py-2.5 sm:px-5">
        <h1 className="flex items-center gap-2 text-base font-extrabold text-ink"><MapIcon className="h-5 w-5 text-primary" /> Nearby Map</h1>
        <div className="ml-auto flex items-center gap-2">
          <Segmented className="lg:hidden" options={[{ value: 'map', label: 'Map' }, { value: 'list', label: 'List' }]} value={view} onChange={setView} />
          <Button variant="outline" size="sm" className="lg:hidden" onClick={() => setFilterOpen(true)}><SlidersHorizontal className="h-4 w-4" /></Button>
        </div>
      </div>

      {/* desktop: map 65% + panel 35% */}
      <div className="hidden min-h-0 flex-1 gap-4 p-4 lg:flex">
        <div className="w-[65%]">{MapArea}</div>
        <div className="flex w-[35%] flex-col gap-4">
          <div className="card p-4"><Controls active={active} toggle={toggle} radius={radius} setRadius={setRadius} ghost={ghost} setGhost={setGhost} /></div>
          <div className="min-h-0 flex-1"><p className="mb-2 text-sm font-bold text-ink">{pins.length} results nearby</p>{ResultsList}</div>
        </div>
      </div>

      {/* mobile */}
      <div className="min-h-0 flex-1 p-3 lg:hidden">
        {view === 'map' ? MapArea : ResultsList}
      </div>

      <Drawer open={filterOpen} onClose={() => setFilterOpen(false)} title="Map filters">
        <Controls active={active} toggle={toggle} radius={radius} setRadius={setRadius} ghost={ghost} setGhost={setGhost} />
      </Drawer>
    </div>
  )
}
