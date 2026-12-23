import { useState } from 'react'
import {
  Search, Send, Paperclip, Mic, MapPin, Phone, MoreVertical, ArrowLeft, Check, CheckCheck,
  Shield, Image as ImageIcon, HandCoins,
} from 'lucide-react'
import Avatar from '../../components/ui/Avatar'
import { Badge } from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import { useToast } from '../../components/ui/Toast'
import { conversations, chatMessages } from '../../mock/data'
import { cn, timeAgo, inr } from '../../lib/cn'

function OfferCard({ offer, mine }) {
  const toast = useToast()
  return (
    <div className={cn('mt-1 rounded-xl border p-3', mine ? 'border-white/30 bg-white/10' : 'border-line bg-surface')}>
      <p className={cn('flex items-center gap-1 text-xs font-semibold', mine ? 'text-white/70' : 'text-ink-soft')}><HandCoins className="h-3.5 w-3.5" /> Offer</p>
      <div className={cn('mt-1 grid grid-cols-3 gap-2 text-sm', mine ? 'text-white' : 'text-ink')}>
        <div><p className={cn('text-xs', mine ? 'text-white/60' : 'text-ink-soft')}>Price</p><p className="font-bold">{inr(offer.price)}</p></div>
        <div><p className={cn('text-xs', mine ? 'text-white/60' : 'text-ink-soft')}>Qty</p><p className="font-bold">{offer.qty}</p></div>
        <div><p className={cn('text-xs', mine ? 'text-white/60' : 'text-ink-soft')}>Total</p><p className="font-bold">{inr(offer.total)}</p></div>
      </div>
      {!mine && offer.status === 'pending' && (
        <div className="mt-2 flex gap-2">
          <Button size="sm" className="flex-1" onClick={() => toast('Offer accepted — reflected in transaction', { type: 'success' })}>Accept</Button>
          <Button size="sm" variant="outline" className="flex-1">Counter</Button>
        </div>
      )}
    </div>
  )
}

export default function Chat() {
  const toast = useToast()
  const [activeId, setActiveId] = useState(conversations[0].id)
  const [text, setText] = useState('')
  const [msgs, setMsgs] = useState(chatMessages)
  const [showList, setShowList] = useState(true)
  const active = conversations.find((c) => c.id === activeId)

  const send = () => {
    if (!text.trim()) return
    setMsgs((m) => [...m, { id: Date.now(), from: 'me', text, time: 'now' }])
    setText('')
  }

  return (
    <div className="flex h-[calc(100vh-132px)] overflow-hidden lg:h-[calc(100vh-120px)] lg:rounded-2xl lg:border lg:border-line lg:bg-surface lg:shadow-card">
      {/* conversation list */}
      <aside className={cn('flex w-full flex-col border-r border-line bg-surface lg:w-80', !showList && 'hidden lg:flex')}>
        <div className="border-b border-line p-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
            <input placeholder="Search conversations…" className="input pl-9" />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto scrollbar-thin">
          {conversations.map((c) => (
            <button key={c.id} onClick={() => { setActiveId(c.id); setShowList(false) }}
              className={cn('flex w-full items-start gap-3 border-b border-line/60 p-3 text-left transition hover:bg-canvas', c.id === activeId && 'bg-primary/5')}>
              <div className="relative"><Avatar name={c.name} size="md" />{c.online && <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-surface bg-success" />}</div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2"><p className="truncate text-sm font-bold text-ink">{c.name}</p><span className="shrink-0 text-xs text-ink-soft">{timeAgo(c.time)}</span></div>
                <p className="truncate text-sm text-ink-soft">{c.last}</p>
                <p className="mt-0.5 truncate text-[11px] text-primary">{c.context}</p>
              </div>
              {c.unread > 0 && <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[11px] font-bold text-white">{c.unread}</span>}
            </button>
          ))}
        </div>
      </aside>

      {/* conversation view */}
      <section className={cn('flex flex-1 flex-col bg-canvas', showList && 'hidden lg:flex')}>
        {/* header */}
        <header className="flex items-center gap-3 border-b border-line bg-surface p-3">
          <button className="lg:hidden" onClick={() => setShowList(true)}><ArrowLeft className="h-5 w-5 text-ink-soft" /></button>
          <Avatar name={active.name} size="sm" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold text-ink">{active.name}</p>
            <p className="text-xs text-success">{active.online ? 'Online' : 'Last seen recently'}</p>
          </div>
          <Badge tone="primary" className="hidden sm:inline-flex">{active.context}</Badge>
          <button onClick={() => toast('Contact is masked for privacy', { type: 'info' })} className="rounded-lg p-2 text-ink-soft hover:bg-canvas"><Phone className="h-5 w-5" /></button>
          <button className="rounded-lg p-2 text-ink-soft hover:bg-canvas"><MoreVertical className="h-5 w-5" /></button>
        </header>

        {/* messages */}
        <div className="flex-1 space-y-3 overflow-y-auto scrollbar-thin p-4">
          <div className="flex justify-center"><span className="rounded-full bg-surface px-3 py-1 text-xs text-ink-soft shadow-sm">Today</span></div>
          {msgs.map((m) => {
            const mine = m.from === 'me'
            return (
              <div key={m.id} className={cn('flex', mine ? 'justify-end' : 'justify-start')}>
                <div className={cn('max-w-[78%] rounded-2xl px-3.5 py-2 text-sm shadow-sm', mine ? 'rounded-br-md bg-primary text-white' : 'rounded-bl-md bg-surface text-ink')}>
                  {m.text && <p>{m.text}</p>}
                  {m.type === 'offer' && <OfferCard offer={m.offer} mine={mine} />}
                  <p className={cn('mt-1 flex items-center justify-end gap-1 text-[10px]', mine ? 'text-white/70' : 'text-ink-soft')}>{m.time} {mine && <CheckCheck className="h-3 w-3" />}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* privacy note */}
        <div className="flex items-center justify-center gap-1.5 bg-surface py-1.5 text-[11px] text-ink-soft"><Shield className="h-3 w-3" /> Messages are private • contact details are masked</div>

        {/* composer */}
        <div className="flex items-center gap-2 border-t border-line bg-surface p-3">
          <button onClick={() => toast('Attach a photo', { type: 'info' })} className="rounded-lg p-2 text-ink-soft hover:bg-canvas"><Paperclip className="h-5 w-5" /></button>
          <button onClick={() => toast('Share approximate location', { type: 'info' })} className="rounded-lg p-2 text-ink-soft hover:bg-canvas"><MapPin className="h-5 w-5" /></button>
          <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send()} placeholder="Type a message…" className="input flex-1" />
          {text ? (
            <Button size="icon" onClick={send}><Send className="h-4 w-4" /></Button>
          ) : (
            <Button size="icon" variant="outline" onClick={() => toast('Hold to record a voice note', { type: 'info' })}><Mic className="h-4 w-4" /></Button>
          )}
        </div>
      </section>
    </div>
  )
}
