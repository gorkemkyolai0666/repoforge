import Link from 'next/link';
import { Layers, GitBranch, Sparkles, Shield, TrendingUp, ArrowRight, Check } from 'lucide-react';

const features = [
  { icon: Sparkles, title: 'Merge Çakışma Inbox', desc: 'Frontend, Backend ve Legacy depoları arası PR conflict ve branch drift\'leri otomatik kümeleme ile önceliklendirin — GitHub\'ta built-in yok.' },
  { icon: TrendingUp, title: 'Bağımlılık Blast Radius Isı Haritası', desc: 'Depo × dosya dependency heatmap, blast radius severity renkleri ve change impact score tahmini — regression riskini anında görün.' },
  { icon: GitBranch, title: 'CI Failure Cascade Radarı', desc: 'Pipeline failure\'da bağlı depolarda downstream etki önizlemesi — deployment kırılmalarını önleyin.' },
  { icon: Shield, title: 'Pipeline Etki Simulator', desc: 'CI revoke öncesi/sonrası pipeline bütünlüğü projeksiyonu — hatalı iptalleri önleyin.' },
  { icon: GitBranch, title: 'Güvenli Repo Workspace', desc: 'Kod depoları, PR oturumları, commit geçmişi ve pipeline bağlantıları tek workspace\'te.' },
  { icon: Layers, title: 'KVKK Uyumlu Denetim İzi', desc: 'Her repo değişikliği ve merge kararı kayıt altında — kurumsal compliance hazır.' },
];

const plans = [
  { name: 'Başlangıç', price: 'Ücretsiz', period: '', highlight: false, items: ['3 depo', '5 PR session', 'Temel çakışma inbox', 'Dosya sürüm kataloğu', 'E-posta desteği'] },
  { name: 'Pro', price: '₺549', period: '/ay', highlight: true, items: ['Sınırsız depo', '25 kullanıcı', 'Maruziyet heatmap + blast-radius score', 'Auto-merge kuralları', 'AI birleştirme kredileri', 'Öncelikli destek'] },
  { name: 'Kurumsal', price: 'Özel', period: '', highlight: false, items: ['Sınırsız kullanıcı', 'Cascade radar + revocation simulator', 'SSO/SAML', 'Org analytics lisansı', 'API & webhook', 'Özel hesap yöneticisi'] },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-lime text-primary-foreground">
              <Layers className="h-5 w-5" />
            </div>
            <span className="font-display text-lg font-extrabold">RepoForge</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/pricing" className="hidden text-sm font-medium text-muted-foreground hover:text-foreground sm:inline">Fiyatlandırma</Link>
            <Link href="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground">Giriş</Link>
            <Link href="/register" className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-lime-dark">
              Ücretsiz Başla <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      <section className="forge-hero">
        <div className="mx-auto max-w-6xl px-4 py-24 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-3 py-1 text-xs font-medium text-lime-light">
            GitHub kalitesinde, repo intelligence ile
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl font-display text-4xl font-extrabold leading-tight tracking-tight text-surface-foreground sm:text-6xl">
            Cloud storage ekipleri için <span className="text-lime-light">conflict-aware</span> repo ops
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
            RepoForge; merge çakışma inbox, bağımlılık blast radius ısı haritası, CI failure cascade radarı ve iptal etki simulator&apos;ü
            tek bir premium platformda birleştirir. GitHub kalibresinde veri yoğunluğu, tam Türkçe arayüz.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="/register" className="inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-3.5 text-base font-semibold text-primary-foreground shadow-lime-glow hover:bg-lime-dark">
              Ücretsiz Başla <ArrowRight className="h-5 w-5" />
            </Link>
            <Link href="/pricing" className="inline-flex items-center gap-2 rounded-xl border border-border px-8 py-3.5 text-base font-semibold text-foreground hover:border-lime/40">
              Fiyatlandırma
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-basalt/50 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center font-display text-3xl font-bold">GitHub&apos;yu aşan üç mutasyon</h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
            Built-in merge çakışması intelligence, permission dependency analysis ve template CI failure cascade — harici eklenti veya manuel sync gerektirmez.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="surface-card p-6 transition-all hover:border-lime/30 hover:shadow-lime-glow">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-lime/12 text-lime-light">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold">{f.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center font-display text-3xl font-bold">Basit, şeffaf fiyatlandırma</h2>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {plans.map((p) => (
              <div key={p.name} className={`surface-card p-8 ${p.highlight ? 'border-lime/40 ring-1 ring-lime/20' : ''}`}>
                {p.highlight && <span className="mb-4 inline-block rounded-full bg-lime/12 px-3 py-1 text-xs font-medium text-lime-light">En Popüler</span>}
                <h3 className="font-display text-xl font-bold">{p.name}</h3>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="font-display text-3xl font-extrabold">{p.price}</span>
                  <span className="text-muted-foreground">{p.period}</span>
                </div>
                <ul className="mt-6 space-y-3">
                  {p.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-lime-light" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/register" className={`mt-8 block rounded-lg py-2.5 text-center text-sm font-semibold ${p.highlight ? 'bg-primary text-primary-foreground hover:bg-lime-dark' : 'border border-border hover:border-lime/40'}`}>
                  Başla
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        <p>© 2026 RepoForge — Kod Platform A.Ş. · demo@repoforge.com.tr</p>
      </footer>
    </div>
  );
}
