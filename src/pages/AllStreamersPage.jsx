import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import { useAllStreamers } from '../hooks/useAllStreamers'
import StreamerCard from '../components/stream/StreamCard'

export default function AllStreamersPage() {
  const { streamers = [], isLoading, error, refresh, lastRefreshed } = useAllStreamers()
  const [query, setQuery] = useState('')
  const [platform, setPlatform] = useState('all')
  const [status, setStatus] = useState('all')
  const [language, setLanguage] = useState('all')

  const languages = useMemo(() => [...new Set(streamers.map(s => s.language).filter(Boolean))].sort(), [streamers])
  const visible = useMemo(() => streamers.filter(s => {
    const term = query.trim().toLowerCase()
    const matchesQuery = !term || [s.channelName, s.title, s.channelId].some(v => String(v || '').toLowerCase().includes(term))
    const matchesPlatform = platform === 'all' || s.platform === platform
    const matchesStatus = status === 'all' || (status === 'live' ? s.isLive : !s.isLive)
    const matchesLanguage = language === 'all' || s.language === language
    return matchesQuery && matchesPlatform && matchesStatus && matchesLanguage
  }), [streamers, query, platform, status, language])

  const liveCount = streamers.filter(s => s.isLive).length
  const youtubeCount = streamers.filter(s => s.platform === 'youtube').length
  const kickCount = streamers.filter(s => s.platform === 'kick').length
  const live = visible.filter(s => s.isLive)
  const offline = visible.filter(s => !s.isLive)

  return (
    <MainLayout>
      <div className="mx-auto max-w-[1440px] space-y-12 pb-10">
        <section className="relative isolate min-h-[430px] overflow-hidden rounded-[28px] bg-[#171719] sm:min-h-[500px]">
          <img src="https://cmsassets.rgpub.io/sanity/images/dsfx7636/news_live/7b60e8bb6c1828831931dad87633604c2264fa26-3440x1020.jpg" alt="" className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-60" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(7,25,20,.98)_0%,rgba(9,30,24,.90)_34%,rgba(16,16,18,.50)_75%,rgba(16,16,18,.28)_100%)]" />
          <div className="holiday-hero-wash absolute inset-0 -z-10" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#101012_0%,transparent_60%)]" />
          <div className="absolute -right-24 top-8 -z-10 h-80 w-80 rounded-full border border-[#ff4655]/25 sm:right-16 sm:top-16 sm:h-[420px] sm:w-[420px]">
            <div className="absolute inset-8 rounded-full border border-white/10" />
            <div className="absolute inset-20 rounded-full border border-[#ff4655]/20" />
            <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff4655] shadow-[0_0_35px_12px_rgba(255,70,85,.35)]" />
          </div>
          <div className="holiday-hero-decor absolute right-5 top-5 hidden sm:block" aria-hidden="true">
            <span className="holiday-ornament ornament-one" /><span className="holiday-ornament ornament-two" /><span className="holiday-ornament ornament-three" />
            <span className="holiday-star star-one">✦</span><span className="holiday-star star-two">✧</span>
          </div>
          <div className="relative flex min-h-[430px] flex-col justify-end p-6 sm:min-h-[500px] sm:p-10 lg:p-14">
            <div className="holiday-hero-tag mb-5 flex w-fit items-center gap-3">
              <span className="holiday-tag-icon">✦</span>
              <span>VALO COMMUNITY <i>·</i> CHRISTMAS SPECIAL</span>
              <span className="holiday-tag-icon">✦</span>
            </div>
            <div className="holiday-kicker mb-3">THE SEASON OF GREAT PLAYS</div>
            <h1 className="max-w-3xl text-4xl font-black uppercase leading-[.94] tracking-[-.055em] text-white sm:text-6xl lg:text-7xl">
              Find your<br /><span className="holiday-headline">next watch.</span>
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-6 text-white/65 sm:text-base">
              One place for the creators playing VALORANT. Discover who's live, explore channels and jump straight into the stream.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#discover" className="inline-flex min-h-11 items-center rounded-xl bg-[#ff4655] px-5 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-[#ed3548]">Explore streams <span className="ml-3">↘</span></a>
              <Link to="/leaderboard" className="inline-flex min-h-11 items-center rounded-xl border border-white/20 bg-white/[.06] px-5 text-xs font-bold uppercase tracking-wider text-white transition hover:border-white/40 hover:bg-white/10">View rankings</Link>
            </div>
            <div className="mt-10 grid max-w-lg grid-cols-3 gap-2 sm:gap-3">
              <HeroMetric value={liveCount} label="Live now" highlight />
              <HeroMetric value={streamers.length} label="Creators" />
              <HeroMetric value={youtubeCount + kickCount} label="Channels" />
            </div>
          </div>
          <div className="absolute right-5 top-5 hidden rounded-full border border-white/15 bg-black/25 px-3 py-2 text-[9px] font-bold uppercase tracking-[.18em] text-white/60 backdrop-blur sm:block">Live from YouTube + Kick</div>
        </section>

        <section id="discover" className="scroll-mt-24 space-y-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[.25em] text-[#ff4655]">The directory</p>
              <h2 className="text-3xl font-black uppercase tracking-[-.04em] text-white sm:text-4xl">Discover creators<span className="text-[#ff4655]">.</span></h2>
              <p className="mt-2 text-sm text-neutral-500">Browse the community and find a stream worth staying for.</p>
            </div>
            <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
              <span className="h-2 w-2 rounded-full bg-emerald-400" /> Auto-updates every minute
            </div>
          </div>

          <div className="rounded-2xl border border-white/[.08] bg-[#151517] p-3 sm:p-4">
            <div className="flex flex-col gap-3 lg:flex-row">
              <label className="relative min-w-0 flex-1">
                <span className="sr-only">Search creators</span>
                <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="7.5"/><path d="m16.5 16.5 4 4"/></svg>
                <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search creator, stream title or channel…" className="h-12 w-full rounded-xl border border-white/[.08] bg-[#0d0d0f] pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-neutral-600 focus:border-[#ff4655]/60" />
              </label>
              <button onClick={refresh} disabled={isLoading} className="h-12 rounded-xl border border-white/[.1] px-5 text-xs font-bold uppercase tracking-wider text-neutral-300 transition hover:border-[#ff4655]/50 hover:text-white disabled:opacity-50">{isLoading ? 'Refreshing…' : '↻ Refresh'}</button>
            </div>
            <div className="mt-3 flex flex-col gap-3 border-t border-white/[.06] pt-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-2">
                <FilterPill active={platform === 'all'} onClick={() => setPlatform('all')}>All platforms <small>{streamers.length}</small></FilterPill>
                <FilterPill active={platform === 'youtube'} onClick={() => setPlatform('youtube')}>YouTube <small>{youtubeCount}</small></FilterPill>
                <FilterPill active={platform === 'kick'} onClick={() => setPlatform('kick')}>Kick <small>{kickCount}</small></FilterPill>
              </div>
              <div className="flex flex-wrap gap-2">
                <select aria-label="Stream status" value={status} onChange={e => setStatus(e.target.value)} className="h-9 rounded-lg border border-white/[.09] bg-[#0d0d0f] px-3 text-xs text-neutral-300 outline-none focus:border-[#ff4655]/60"><option value="all">Any status</option><option value="live">Live only</option><option value="offline">Offline</option></select>
                {languages.length > 0 && <select aria-label="Language" value={language} onChange={e => setLanguage(e.target.value)} className="h-9 max-w-[160px] rounded-lg border border-white/[.09] bg-[#0d0d0f] px-3 text-xs text-neutral-300 outline-none focus:border-[#ff4655]/60"><option value="all">Any language</option>{languages.map(l => <option key={l} value={l}>{l}</option>)}</select>}
              </div>
            </div>
          </div>

          {error && <div className="rounded-xl border border-[#ff4655]/20 bg-[#ff4655]/[.06] p-4 text-sm text-[#ff9aa2]">Couldn't refresh the live directory: {error}</div>}

          {isLoading && streamers.length === 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">{Array.from({length:6},(_,i)=><div key={i} className="aspect-[1.18] animate-pulse rounded-2xl border border-white/[.06] bg-white/[.035]" />)}</div>
          ) : visible.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/10 bg-[#141416] px-5 py-20 text-center"><p className="text-xs font-bold uppercase tracking-[.2em] text-[#ff4655]">No matches</p><h3 className="mt-3 text-xl font-bold text-white">Try a different search</h3><p className="mt-2 text-sm text-neutral-500">Adjust the filters to see more creators.</p><button onClick={() => {setQuery('');setPlatform('all');setStatus('all');setLanguage('all')}} className="mt-5 text-xs font-bold uppercase tracking-wider text-white underline decoration-[#ff4655] underline-offset-4">Clear filters</button></div>
          ) : (
            <div className="space-y-10">
              {live.length > 0 && <StreamSection title="Live right now" count={live.length} live>{live.map((s,i)=><StreamerCard key={s.dbId || s.channelId || i} streamer={s}/>)}</StreamSection>}
              {offline.length > 0 && <StreamSection title="Explore channels" count={offline.length}>{offline.map((s,i)=><StreamerCard key={s.dbId || s.channelId || i} streamer={s}/>)}</StreamSection>}
            </div>
          )}
          {lastRefreshed && <p className="text-right text-[10px] text-neutral-600">Last synced {lastRefreshed.toLocaleTimeString()}</p>}
        </section>
      </div>
    </MainLayout>
  )
}

function HeroMetric({ value, label, highlight }) {
  return <div className="rounded-xl border border-white/10 bg-black/25 px-3 py-3 backdrop-blur-md"><div className={`text-2xl font-black sm:text-3xl ${highlight ? 'text-[#ff4655]' : 'text-white'}`}>{value}</div><div className="mt-1 text-[9px] font-bold uppercase tracking-[.16em] text-white/45">{label}</div></div>
}

function FilterPill({ active, onClick, children }) {
  return <button onClick={onClick} aria-pressed={active} className={`inline-flex h-9 items-center gap-2 rounded-lg border px-3 text-[11px] font-bold transition ${active ? 'border-[#ff4655]/40 bg-[#ff4655]/10 text-white' : 'border-white/[.07] bg-white/[.025] text-neutral-500 hover:border-white/20 hover:text-white'}`}>{children}</button>
}

function StreamSection({ title, count, live = false, children }) {
  return <section className="space-y-4">
    <div className="flex items-end justify-between border-b border-white/[.07] pb-3">
      <div><p className={`mb-1 text-[9px] font-bold uppercase tracking-[.22em] ${live ? 'text-[#ff4655]' : 'text-neutral-500'}`}>{live ? 'Broadcasting now' : 'Community directory'}</p><h3 className="text-xl font-black uppercase tracking-tight text-white sm:text-2xl">{title}</h3></div>
      <span className="text-xs font-semibold text-neutral-500">{count} {count === 1 ? 'creator' : 'creators'}</span>
    </div>
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">{children}</div>
  </section>
}
