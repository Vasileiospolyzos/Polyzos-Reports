import React, { useMemo, useState } from 'react'

const SAMPLE_REPORTS = [
  {
    id: 'iran-strikes-2025',
    title: 'Iran–US: Escalation Ladder after June 16, 2025',
    summary: 'Executive brief on escalation dynamics after strikes on Iranian nuclear infrastructure: deterrence signals, coalition responses, and market risk pricing.',
    date: '2025-06-24',
    tags: ['Geopolitics','Defense','Energy'],
    cover: 'https://images.unsplash.com/photo-1504208434309-cb69f4fe52b0?q=80&w=1600&auto=format&fit=crop',
    readingTime: 8
  },
  {
    id: 'israel-syria-chicken-game',
    title: "Israel–Syria: A 'Chicken Game' on Multiple Fronts",
    summary: 'Game-theoretic read of recent Israeli operations in Syria. Payoffs, commitment mechanisms, exit ramps.',
    date: '2025-07-17',
    tags: ['Strategy','Game Theory','Middle East'],
    cover: 'https://images.unsplash.com/photo-1526481280698-8fcc13fd5f90?q=80&w=1600&auto=format&fit=crop',
    readingTime: 6
  },
  {
    id: 'rearm-europe-brief',
    title: 'ReArm Europe: Fiscal Space, Industrial Base, and Alliance Signalling',
    summary: "Policy brief on Europe's rearmament debate: budget rules, procurement bottlenecks, NATO signalling effects.",
    date: '2025-07-04',
    tags: ['Europe','Economy','Defense'],
    cover: 'https://images.unsplash.com/photo-1526243741027-444d633d7365?q=80&w=1600&auto=format&fit=crop',
    readingTime: 7
  }
]

function Header() {
  return (
    <div className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b">
      <div className="container py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="font-extrabold text-xl">Polyzos Reports</div>
          <div className="text-sm text-gray-500">Diplomacy • Geopolitics • Economy</div>
        </div>
        <nav className="hidden md:flex gap-4 text-sm">
          <a href="#home" className="hover:underline">Home</a>
          <a href="#reports" className="hover:underline">Reports</a>
          <a href="#about" className="hover:underline">About</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </nav>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section id="home" className="container py-14">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl font-extrabold leading-tight">Strategic analysis for a turbulent world.</h1>
          <p className="mt-4 text-gray-600">Think‑tank style reports με διπλωματική, διεθνολογική και οικονομική οπτική. Σύντομα executive summaries, καθαρά διαγράμματα, σοβαρή τεκμηρίωση.</p>
          <div className="mt-6 flex gap-3">
            <a href="#reports" className="btn primary">View latest reports</a>
            <a href="#contact" className="btn">Get in touch</a>
          </div>
        </div>
        <div className="card h-64 bg-center bg-cover" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1600&auto=format&fit=crop')` }} />
      </div>
    </section>
  )
}

function ReportsGrid({ query, tag }) {
  const filtered = useMemo(() => {
    return SAMPLE_REPORTS.filter(r => {
      const matchesQuery = (r.title + r.summary).toLowerCase().includes(query.toLowerCase())
      const matchesTag = tag ? r.tags.includes(tag) : true
      return matchesQuery && matchesTag
    })
  }, [query, tag])

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {filtered.map(r => (
        <div className="card" key={r.id}>
          <div className="h-36 bg-cover bg-center" style={{ backgroundImage: `url('${r.cover}')` }} />
          <div className="p-5">
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span className="badge">{new Date(r.date).toLocaleDateString()}</span>
              <span>{r.readingTime} min read</span>
            </div>
            <h3 className="mt-3 font-bold text-lg">{r.title}</h3>
            <p className="mt-2 text-sm text-gray-600">{r.summary}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {r.tags.map(t => <span className="badge" key={t}>{t}</span>)}
            </div>
            <div className="mt-4 flex gap-2">
              <a className="btn" href="#">Read</a>
              <a className="btn" href="#">PDF</a>
              <a className="btn" href="#">Share</a>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

function ReportsSection() {
  const [query, setQuery] = useState('')
  const [tag, setTag] = useState('')

  return (
    <section id="reports" className="container py-12">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h2 className="text-3xl font-extrabold">Latest Reports</h2>
        <div className="flex items-center gap-2">
          <input className="border rounded-xl px-3 py-2" placeholder="Search reports…" value={query} onChange={e => setQuery(e.target.value)} />
          <select className="border rounded-xl px-3 py-2" onChange={e => setTag(e.target.value)}>
            <option value="">All categories</option>
            <option>Geopolitics</option>
            <option>Defense</option>
            <option>Europe</option>
            <option>Economy</option>
            <option>Middle East</option>
            <option>Strategy</option>
            <option>Game Theory</option>
            <option>Energy</option>
          </select>
        </div>
      </div>

      <div className="mt-6">
        <ReportsGrid query={query} tag={tag || null} />
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="container py-12">
      <h2 className="text-3xl font-extrabold">About</h2>
      <div className="mt-4 grid md:grid-cols-2 gap-6">
        <p className="text-gray-600">
          Πολιζός (Los) — φοιτητής Διεθνών, Ευρωπαϊκών και Οικονομικών Σπουδών, με έμφαση στη διπλωματία, την ευρωπαϊκή πολιτική και τη γεωοικονομία. Στόχος: καθαρή, εφαρμόσιμη ανάλυση για decision‑makers.
        </p>
        <div className="card p-6 text-sm text-gray-600">
          <div className="font-semibold mb-2">Coverage & Method</div>
          <ul className="list-disc pl-5 space-y-1">
            <li>EU policy, CFSP/CSDP, NATO</li>
            <li>Middle East security & energy</li>
            <li>Game theory & deterrence modelling</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="container py-12">
      <h2 className="text-3xl font-extrabold">Contact</h2>
      <div className="card p-6 mt-4 grid md:grid-cols-2 gap-6">
        <div>
          <p className="text-sm text-gray-600">Για συνεργασίες, briefings, ή media requests:</p>
          <div className="mt-3 text-sm">contact@polyzos.gr</div>
          <div className="mt-1 text-sm">Athens • EU focus</div>
        </div>
        <div className="space-y-3">
          <input className="border rounded-xl px-3 py-2 w-full" placeholder="Your name" />
          <input className="border rounded-xl px-3 py-2 w-full" placeholder="Your email" />
          <input className="border rounded-xl px-3 py-2 w-full" placeholder="Subject" />
          <button className="btn primary w-full">Send</button>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <ReportsSection />
        <About />
        <Contact />
      </main>
      <footer className="border-t mt-10">
        <div className="container py-8 text-sm text-gray-500 flex items-center justify-between flex-wrap gap-3">
          <div>© {new Date().getFullYear()} Polyzos Reports. All rights reserved.</div>
          <div className="flex items-center gap-3">
            <a href="#" className="hover:underline">Privacy</a>
            <a href="#" className="hover:underline">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
