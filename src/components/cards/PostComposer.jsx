import { useState } from 'react'
import { Image, BarChart3, CalendarDays, Megaphone, HelpCircle } from 'lucide-react'
import Avatar from '../ui/Avatar'
import Modal from '../ui/Modal'
import Button from '../ui/Button'
import { Field, Textarea, Select, ImageUpload } from '../ui/Form'
import { useToast } from '../ui/Toast'
import { useApp } from '../../context/AppContext'

export default function PostComposer() {
  const { user } = useApp()
  const toast = useToast()
  const [open, setOpen] = useState(false)
  const [type, setType] = useState('Text')
  const [text, setText] = useState('')
  const [imgs, setImgs] = useState([])

  const submit = () => {
    if (!text.trim()) return toast('Write something to post', { type: 'warning' })
    toast('Your post is live in the community feed', { type: 'success' })
    setOpen(false); setText(''); setImgs([])
  }

  const quick = [
    { icon: Image, label: 'Photo', type: 'Image' },
    { icon: BarChart3, label: 'Poll', type: 'Poll' },
    { icon: CalendarDays, label: 'Event', type: 'Event' },
    { icon: HelpCircle, label: 'Question', type: 'Question' },
  ]

  return (
    <>
      <div className="card p-4">
        <div className="flex items-center gap-3">
          <Avatar name={user.name} size="md" />
          <button onClick={() => setOpen(true)} className="flex-1 rounded-xl border border-line bg-canvas px-4 py-2.5 text-left text-sm text-ink-soft hover:border-primary/40">
            Share something with your neighbours…
          </button>
        </div>
        <div className="mt-3 flex items-center gap-1 border-t border-line pt-3">
          {quick.map((q) => (
            <button key={q.label} onClick={() => { setType(q.type); setOpen(true) }} className="flex flex-1 items-center justify-center gap-1.5 rounded-lg py-1.5 text-sm font-semibold text-ink-soft hover:bg-canvas hover:text-primary">
              <q.icon className="h-4 w-4" /> <span className="hidden sm:inline">{q.label}</span>
            </button>
          ))}
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Create a post" size="md"
        footer={<><Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button><Button onClick={submit}>Post</Button></>}>
        <div className="grid gap-4">
          <Field label="Post type">
            <Select value={type} onChange={(e) => setType(e.target.value)}>
              {['Text', 'Image', 'Poll', 'Announcement', 'Question', 'Event'].map((t) => <option key={t}>{t}</option>)}
            </Select>
          </Field>
          <Field label="What's on your mind?">
            <Textarea rows={4} placeholder="Share an update, ask a question, or start a discussion…" value={text} onChange={(e) => setText(e.target.value)} />
          </Field>
          {(type === 'Image' || type === 'Event') && <Field label="Photos"><ImageUpload max={4} value={imgs} onChange={setImgs} /></Field>}
          <Field label="Category">
            <Select>{['Discussions', 'Notices', 'Events', 'Lost & Found'].map((c) => <option key={c}>{c}</option>)}</Select>
          </Field>
        </div>
      </Modal>
    </>
  )
}
