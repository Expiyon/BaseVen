"use client";

import Link from "next/link";
import { WalletConnect } from "@/components/WalletConnect";
import { EventCard } from "@/components/EventCard";
import { useFarcaster } from "./farcaster-provider";

// Mock data for demo events
const DEMO_EVENTS = [
  {
    id: "0x1234",
    name: "Base Builder Summit 2025",
    date: "2025-02-15T18:00:00Z",
    venue: "San Francisco, CA",
    standardPrice: "0.005",
    vipPrice: "0.02",
    ticketsSold: 85,
    maxTickets: 100,
    organizer: "0x742d35Cc6634C0532925a3b844Bc9e7595f8c0D1",
  },
  {
    id: "0x5678",
    name: "Farcaster Hackathon İstanbul",
    date: "2025-03-01T10:00:00Z",
    venue: "İstanbul, Türkiye",
    standardPrice: "0.003",
    vipPrice: "0.01",
    ticketsSold: 45,
    maxTickets: 200,
    organizer: "0x8ba1f109551bD432803012645Ac136ddd64DBA72",
  },
  {
    id: "0x9abc",
    name: "OnChain Summer Meetup",
    date: "2025-01-20T14:00:00Z",
    venue: "Los Angeles, CA",
    standardPrice: "0.002",
    vipPrice: "0.008",
    ticketsSold: 200,
    maxTickets: 200,
    organizer: "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2",
  },
];

const FEATURES = [
  {
    icon: "🎫",
    title: "NFT Biletler",
    description: "Biletler ERC-1155 NFT olarak cüzdanınızda. Transfer edin veya hediye edin.",
  },
  {
    icon: "⚡",
    title: "Anında Giriş",
    description: "QR kod ile check-in ve otomatik POAP rozeti kazanın.",
  },
  {
    icon: "🔗",
    title: "Sosyal Paylaşım",
    description: "Farcaster entegrasyonu ile arkadaşlarınızı davet edin.",
  },
  {
    icon: "💎",
    title: "Düşük Ücret",
    description: "Base L2 sayesinde gas ücretleri neredeyse sıfır.",
  },
];

export default function Home() {
  const { isInFrame, context } = useFarcaster();

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <Link href="/" className="logo">
            <img src="/logo.png" alt="BaseVen" width={36} height={36} />
            <span>BaseVen</span>
          </Link>

          <nav className="nav-links">
            <Link href="/" className="nav-link active">Keşfet</Link>
            <Link href="/create" className="nav-link">Etkinlik Oluştur</Link>
            <Link href="/my-tickets" className="nav-link">Biletlerim</Link>
          </nav>

          <WalletConnect />
        </div>
      </header>

      <main className="main-content">
        {/* Hero Section - Luma Style */}
        <section className="hero">
          {isInFrame && context && (
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
              👋 Hoş geldin, @{context.user?.username || "fren"}
            </p>
          )}

          <h1 className="hero-title">
            Harika etkinlikler<br />
            <span className="highlight">burada başlıyor.</span>
          </h1>

          <p className="hero-subtitle">
            Base ağında on-chain biletleme. Etkinlik oluşturun, bilet satın alın ve
            katılımınızı blockchain üzerinde kanıtlayın.
          </p>

          <div className="hero-cta">
            <Link href="/create" className="btn btn-primary">
              Etkinlik Oluştur
            </Link>
            <a href="#events" className="btn btn-secondary">
              Etkinlikleri Keşfet
            </a>
          </div>
        </section>

        {/* Features Section */}
        <section className="features-grid">
          {FEATURES.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">
                {feature.icon}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </section>

        {/* Events Section */}
        <section id="events" className="events-section">
          <div className="section-header">
            <h2 className="section-title">Yaklaşan Etkinlikler</h2>
            <Link href="/events" className="btn btn-ghost">
              Tümünü gör →
            </Link>
          </div>

          <div className="events-grid">
            {DEMO_EVENTS.map((event) => (
              <EventCard key={event.id} {...event} />
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <div className="footer-content">
          <div className="footer-links">
            <a href="https://base.org" target="_blank" rel="noopener noreferrer">
              Base
            </a>
            <a href="https://farcaster.xyz" target="_blank" rel="noopener noreferrer">
              Farcaster
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer">
              Yardım
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer">
              Gizlilik
            </a>
          </div>
          <p className="footer-text">
            © 2025 BaseVen
          </p>
        </div>
      </footer>
    </div>
  );
}
