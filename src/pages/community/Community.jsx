import { useState } from 'react'
import { Users, Radio, Plus, UsersRound, Hash } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import PostComposer from '../../components/cards/PostComposer'
import PostCard from '../../components/cards/PostCard'
import { Tabs } from '../../components/ui/Tabs'
import { VisualBanner } from '../../components/ui/Banner'
import Avatar from '../../components/ui/Avatar'
import Button from '../../components/ui/Button'
import { communityPosts, communityCategories, peopleNearby } from '../../mock/data'

const groups = [
  { name: 'Koregaon Park Runners', members: 342, type: 'Public' },
  { name: 'Pet Parents Club', members: 128, type: 'Public' },
  { name: 'Lane 5 Residents', members: 56, type: 'Private' },
]

export default function Community() {
  const { neighbourhood } = useApp()
  const [tab, setTab] = useState('All')
  const counts = communityCategories.map((c) => ({
    value: c, label: c, count: c === 'All' ? communityPosts.length : communityPosts.filter((p) => p.category === c).length,
  }))
  const posts = tab === 'All' ? communityPosts : communityPosts.filter((p) => p.category === tab)

  return (
    <div className="grid gap-5">
      <VisualBanner
        image="/images/post-community.jpg"
        gif="/media/radar-live.gif"
        eyebrow={`${neighbourhood.city} • ${neighbourhood.zone}`}
        title={neighbourhood.name}
        description={`${neighbourhood.members.toLocaleString('en-IN')} verified neighbours connected • ${neighbourhood.active} active right now`}
        tone="primary"
        rightSlot={
          <div className="hidden items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md sm:flex">
            <Radio className="h-3.5 w-3.5 text-[#86efac]" /> Live Feed
          </div>
        }
      />

      <div className="grid gap-5 lg:grid-cols-[1fr_280px]">
        <div className="grid gap-4">
          <PostComposer />
          <Tabs tabs={counts} value={tab} onChange={setTab} />
          <div className="grid gap-4">
            {posts.map((p) => <PostCard key={p.id} post={p} />)}
          </div>
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-[84px] grid gap-4">
            <section className="card p-4">
              <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-ink">
                <UsersRound className="h-4 w-4 text-primary" /> Interest groups
              </h3>
              <div className="grid gap-3">
                {groups.map((g) => (
                  <div key={g.name} className="flex items-center justify-between gap-2 rounded-xl bg-canvas/70 p-2.5">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-ink">{g.name}</p>
                      <p className="text-xs text-ink-soft">{g.members} members • {g.type}</p>
                    </div>
                    <Button size="sm" variant="soft">Join</Button>
                  </div>
                ))}
              </div>
            </section>
            <section className="card p-4">
              <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-ink">
                <Hash className="h-4 w-4 text-primary" /> People to connect
              </h3>
              <div className="grid gap-3">
                {peopleNearby.slice(0, 4).map((p) => (
                  <div key={p.id} className="flex items-center gap-2.5">
                    <Avatar name={p.name} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-ink">{p.name}</p>
                      <p className="text-xs text-ink-soft">{p.distance}</p>
                    </div>
                    <button className="rounded-lg bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary transition hover:bg-primary hover:text-white">
                      Follow
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </aside>
      </div>
    </div>
  )
}
