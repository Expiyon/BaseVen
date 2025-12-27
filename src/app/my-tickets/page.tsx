"use client";

import Link from "next/link";
import { useAccount } from "wagmi";
import { WalletConnect } from "@/components/WalletConnect";
import { TicketCard } from "@/components/TicketCard";

// Mock tickets data
const MOCK_TICKETS = [
    {
        eventId: "0x1234",
        eventName: "Base Builder Summit 2025",
        eventDate: "2025-02-15T18:00:00Z",
        venue: "San Francisco, CA",
        ticketType: "vip" as const,
        ticketNumber: 42,
    },
    {
        eventId: "0x5678",
        eventName: "Farcaster Hackathon İstanbul",
        eventDate: "2025-03-01T10:00:00Z",
        venue: "İstanbul, Türkiye",
        ticketType: "standard" as const,
        ticketNumber: 156,
    },
];

export default function MyTicketsPage() {
    const { isConnected, address } = useAccount();

    return (
        <div className="app-container">
            {/* Header */}
            <header className="app-header">
                <div className="header-content">
                    <Link href="/" className="logo">
                        <img src="/logo.png" alt="BaseVen" width={40} height={40} style={{ borderRadius: '8px' }} />
                        <span>BaseVen</span>
                    </Link>

                    <nav className="nav-links">
                        <Link href="/" className="nav-link">Etkinlikler</Link>
                        <Link href="/create" className="nav-link">Oluştur</Link>
                        <Link href="/my-tickets" className="nav-link active">Biletlerim</Link>
                    </nav>

                    <WalletConnect />
                </div>
            </header>

            <main className="main-content">
                <div style={{ marginBottom: "32px" }}>
                    <h1 style={{ fontSize: "2rem", fontWeight: "700", marginBottom: "8px" }}>
                        Biletlerim
                    </h1>
                    <p style={{ color: "var(--text-secondary)" }}>
                        Satın aldığınız NFT biletler ve katılım rozetleri
                    </p>
                </div>

                {!isConnected ? (
                    <div style={{
                        textAlign: "center",
                        padding: "64px 24px",
                        background: "var(--surface)",
                        borderRadius: "var(--radius-lg)",
                        border: "1px solid var(--border)"
                    }}>
                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="1.5" style={{ marginBottom: "24px" }}>
                            <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
                            <path d="M13 5v2" />
                            <path d="M13 17v2" />
                            <path d="M13 11v2" />
                        </svg>
                        <h3 style={{ fontSize: "1.25rem", marginBottom: "8px" }}>Biletlerinizi Görüntüleyin</h3>
                        <p style={{ color: "var(--text-secondary)", marginBottom: "24px", maxWidth: "400px", margin: "0 auto 24px" }}>
                            Cüzdanınızı bağlayarak sahip olduğunuz etkinlik biletlerini ve katılım rozetlerini görüntüleyebilirsiniz.
                        </p>
                        <WalletConnect />
                    </div>
                ) : MOCK_TICKETS.length === 0 ? (
                    <div style={{
                        textAlign: "center",
                        padding: "64px 24px",
                        background: "var(--surface)",
                        borderRadius: "var(--radius-lg)",
                        border: "1px solid var(--border)"
                    }}>
                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="1.5" style={{ marginBottom: "24px" }}>
                            <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
                        </svg>
                        <h3 style={{ fontSize: "1.25rem", marginBottom: "8px" }}>Henüz Biletiniz Yok</h3>
                        <p style={{ color: "var(--text-secondary)", marginBottom: "24px" }}>
                            Etkinliklere göz atarak ilk biletinizi alabilirsiniz.
                        </p>
                        <Link href="/" className="btn btn-primary">
                            Etkinliklere Göz At
                        </Link>
                    </div>
                ) : (
                    <>
                        {/* Tabs */}
                        <div style={{
                            display: "flex",
                            gap: "8px",
                            marginBottom: "24px",
                            borderBottom: "1px solid var(--border)",
                            paddingBottom: "16px"
                        }}>
                            <button className="btn btn-primary" style={{ borderRadius: "var(--radius-full)" }}>
                                🎫 Biletler ({MOCK_TICKETS.length})
                            </button>
                            <button className="btn btn-ghost" style={{ borderRadius: "var(--radius-full)" }}>
                                🏆 Rozetler (2)
                            </button>
                        </div>

                        {/* Tickets Grid */}
                        <div style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
                            gap: "24px"
                        }}>
                            {MOCK_TICKETS.map((ticket, index) => (
                                <TicketCard key={index} {...ticket} />
                            ))}
                        </div>

                        {/* Past Events Section */}
                        <div style={{ marginTop: "48px" }}>
                            <h2 style={{ fontSize: "1.25rem", fontWeight: "600", marginBottom: "16px", color: "var(--text-secondary)" }}>
                                Geçmiş Etkinlikler
                            </h2>
                            <div style={{
                                padding: "32px",
                                background: "var(--surface)",
                                borderRadius: "var(--radius-lg)",
                                border: "1px solid var(--border)",
                                textAlign: "center"
                            }}>
                                <p style={{ color: "var(--text-muted)" }}>
                                    Henüz geçmiş etkinlik yok
                                </p>
                            </div>
                        </div>
                    </>
                )}
            </main>
        </div>
    );
}
