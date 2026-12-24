import { useSearchParams } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import BottomBar from '../components/layout/BottomBar'
import AnnouncementModal from '../components/ui/AnnouncementModal'

export default function MainLayout({ children }) {
  const [, setSearchParams] = useSearchParams()

  const handleSearch = (query) => {
    setSearchParams(query ? { q: query } : {})
  }

  return (
    <div className="min-h-screen bg-valo-dark text-white flex flex-col overflow-x-hidden">
      <AnnouncementModal />

      <Navbar onSearch={handleSearch} />

      {/* Full-width content — desktop sidebar removed */}
      <main className="relative flex-1 pt-14 sm:pt-16">
        <div className="holiday-ribbon" role="note" aria-label="Christmas season">
          <span className="holiday-ribbon-dot" aria-hidden="true" />
          <span>Season's greetings</span>
          <span className="holiday-ribbon-accent">·</span>
          <span className="holiday-ribbon-accent">VALO Community</span>
          <span className="holiday-ribbon-dot" aria-hidden="true" />
        </div>
        <div className="mx-auto w-full max-w-[1800px] px-3 py-4 sm:px-5 sm:py-5 md:px-6 md:py-6 lg:px-8 lg:py-8 pb-24 lg:pb-10">
          {children}
        </div>
      </main>

      <BottomBar />
      <SiteFooter />
    </div>
  )
}


function SiteFooter(){
 return <footer className="relative overflow-hidden border-t border-white/[.07] bg-[#0a0a0e] px-4 py-9 pb-28 sm:px-6 sm:pb-9 lg:px-8">
  <div className="relative mx-auto max-w-[1800px]">
   <div className="pointer-events-none absolute -top-24 left-0 h-48 w-48 rounded-full bg-[#ff4655]/[.06] blur-3xl" />
   <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
    <div className="max-w-sm"><div className="font-display text-xs font-black uppercase tracking-[.18em] text-white">LET'S BUILD <span className="text-[#ff4655]">VALO</span></div><p className="mt-2 text-xs leading-5 text-neutral-600">A home for VALORANT creators, live streams and competitive discovery.</p></div>
    <nav className="grid grid-cols-2 gap-x-8 gap-y-2 sm:grid-cols-3">
     {[['Live streams','/'],['Rankings','/leaderboard'],['Subscriptions','/subscriptions'],['Submit a streamer','/submit'],['Help centre','/help'],['Contact','/contact'],['System status','/status'],['Guidelines','/community-guidelines'],['Content policy','/content-policy'],['Privacy','/privacy'],['Terms','/terms'],['Cookies','/cookies'],['Delete account','/account/delete']].map(([label,to])=><a key={to} href={to} className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 transition hover:text-[#ff6975]">{label}</a>)}
    </nav>
   </div>
   <div className="mt-7 flex flex-col gap-2 border-t border-white/[.05] pt-4 text-[9px] font-mono uppercase tracking-wider text-neutral-600 sm:flex-row sm:items-center sm:justify-between"><span>© {new Date().getFullYear()} Let's Build VALO Community</span><span>Built for the community</span></div>
  </div>
 </footer>
}
