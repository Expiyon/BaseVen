"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { parseEther } from "viem";
import { WalletConnect } from "@/components/WalletConnect";
import { useFarcaster } from "@/app/farcaster-provider";

// Mock event data - would come from contract in production
const MOCK_EVENT = {
    id: "0x1234",
    name: "Base Builder Summit 2025",
    date: "2025-02-15T18:00:00Z",
    venue: "San Francisco, CA",
    description: "Web3'ün geleceğini inşa eden builder'lar için en büyük buluşma. Base ekosistemindeki en yenilikçi projeler, workshop'lar ve networking fırsatları sizi bekliyor.",
    organizer: "0x742d35Cc6634C0532925a3b844Bc9e7595f8c0D1",
    standardPrice: "0.005",
    vipPrice: "0.02",
    communityPrice: "0.003",
    ticketsSold: 85,
    maxTickets: 100,
    maxStandard: 70,
    maxVIP: 20,
    maxCommunity: 10,
    soldStandard: 60,
    soldVIP: 15,
    soldCommunity: 10,
    imageUrl: "",
};

export default function EventDetailPage() {
    const params = useParams();
    const { isConnected, address } = useAccount();
    const { sendCast, isInFrame } = useFarcaster();
    const [selectedTicketType, setSelectedTicketType] = useState<"standard" | "vip" | "community">("standard");
    const [quantity, setQuantity] = useState(1);

    const { writeContract, data: hash, isPending } = useWriteContract();
    const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });

    const event = MOCK_EVENT; // In production, fetch from contract

    const ticketOptions = [
        {
            type: "standard" as const,
            label: "Standart",
            price: event.standardPrice,
            sold: event.soldStandard,
            max: event.maxStandard,
            perks: ["Etkinlik girişi", "Networking alanı", "Demo sunumları"],
        },
        {
            type: "vip" as const,
            label: "VIP",
            price: event.vipPrice,
            sold: event.soldVIP,
            max: event.maxVIP,
            perks: ["Tüm standart ayrıcalıklar", "VIP lounge erişimi", "Özel workshop'lar", "Ekip ile birebir görüşme"],
        },
        {
            type: "community" as const,
            label: "Community",
            price: event.communityPrice,
            sold: event.soldCommunity,
            max: event.maxCommunity,
            perks: ["Tüm standart ayrıcalıklar", "Erken erişim", "Özel Discord rolü"],
            gated: true,
        },
    ];

    const selectedOption = ticketOptions.find(o => o.type === selectedTicketType)!;
    const totalPrice = parseFloat(selectedOption.price) * quantity;
    const isSoldOut = selectedOption.sold >= selectedOption.max;

    const handlePurchase = async () => {
        if (!isConnected) return;

        try {
            // TODO: Replace with actual contract call
            // writeContract({
            //   address: event.contractAddress,
            //   abi: TICKET_NFT_ABI,
            //   functionName: 'purchaseTicket',
            //   args: [ticketTypeId, quantity],
            //   value: parseEther(totalPrice.toString()),
            // });

            console.log("Purchasing:", { selectedTicketType, quantity, totalPrice });
        } catch (error) {
            console.error("Purchase failed:", error);
        }
    };

    const handleShare = () => {
        const shareText = `🎫 ${event.name} etkinliğine bilet aldım!\n\nSen de gel: baseven.xyz/events/${params.id}`;

        if (isInFrame) {
            sendCast(shareText, [`https://baseven.xyz/events/${params.id}`]);
        } else {
            window.open(
                `https://warpcast.com/~/compose?text=${encodeURIComponent(shareText)}`,
                "_blank"
            );
        }
    };

    const eventDate = new Date(event.date);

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
                        <Link href="/my-tickets" className="nav-link">Biletlerim</Link>
                    </nav>

                    <WalletConnect />
                </div>
            </header>

            <main className="main-content" style={{ maxWidth: "1000px" }}>
                {/* Back Button */}
                <Link href="/" className="btn btn-ghost" style={{ marginBottom: "24px", display: "inline-flex" }}>
                    ← Geri
                </Link>

                <div className="event-detail-grid">
                    {/* Left Column - Event Info */}
                    <div className="event-detail-info">
                        {/* Event Image */}
                        <div className="event-detail-image">
                            {event.imageUrl ? (
                                <img src={event.imageUrl} alt={event.name} />
                            ) : (
                                <div className="event-image-placeholder" style={{ height: "300px", borderRadius: "var(--radius-lg)" }}>
                                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                        <line x1="16" y1="2" x2="16" y2="6" />
                                        <line x1="8" y1="2" x2="8" y2="6" />
                                        <line x1="3" y1="10" x2="21" y2="10" />
                                    </svg>
                                </div>
                            )}
                        </div>

                        {/* Event Details */}
                        <h1 style={{ fontSize: "2rem", fontWeight: "700", marginBottom: "16px" }}>
                            {event.name}
                        </h1>

                        <div className="event-meta" style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "24px" }}>
                            <div className="detail-row">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2">
                                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                    <line x1="16" y1="2" x2="16" y2="6" />
                                    <line x1="8" y1="2" x2="8" y2="6" />
                                    <line x1="3" y1="10" x2="21" y2="10" />
                                </svg>
                                <span>
                                    {eventDate.toLocaleDateString("tr-TR", {
                                        weekday: "long",
                                        year: "numeric",
                                        month: "long",
                                        day: "numeric",
                                        hour: "2-digit",
                                        minute: "2-digit",
                                    })}
                                </span>
                            </div>

                            <div className="detail-row">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2">
                                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                    <circle cx="12" cy="10" r="3" />
                                </svg>
                                <span>{event.venue}</span>
                            </div>

                            <div className="detail-row">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2">
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                    <circle cx="12" cy="7" r="4" />
                                </svg>
                                <span>Organizatör: {event.organizer.slice(0, 6)}...{event.organizer.slice(-4)}</span>
                            </div>
                        </div>

                        <div style={{ marginBottom: "24px" }}>
                            <h3 style={{ fontSize: "1.1rem", fontWeight: "600", marginBottom: "8px" }}>Etkinlik Hakkında</h3>
                            <p style={{ color: "var(--text-secondary)", lineHeight: "1.7" }}>
                                {event.description}
                            </p>
                        </div>

                        {/* Progress */}
                        <div style={{ padding: "16px", background: "var(--surface)", borderRadius: "var(--radius-md)", marginBottom: "16px" }}>
                            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                                <span style={{ color: "var(--text-secondary)" }}>Satılan Biletler</span>
                                <span style={{ fontWeight: "600" }}>{event.ticketsSold} / {event.maxTickets}</span>
                            </div>
                            <div className="progress-bar" style={{ height: "8px" }}>
                                <div
                                    className="progress-fill"
                                    style={{ width: `${(event.ticketsSold / event.maxTickets) * 100}%` }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Purchase */}
                    <div className="event-purchase-card" style={{
                        background: "var(--surface)",
                        borderRadius: "var(--radius-lg)",
                        border: "1px solid var(--border)",
                        padding: "24px",
                        position: "sticky",
                        top: "100px",
                        height: "fit-content"
                    }}>
                        <h3 style={{ fontSize: "1.25rem", fontWeight: "600", marginBottom: "20px" }}>
                            Bilet Seç
                        </h3>

                        {/* Ticket Type Selection */}
                        <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "24px" }}>
                            {ticketOptions.map((option) => {
                                const optionSoldOut = option.sold >= option.max;
                                return (
                                    <label
                                        key={option.type}
                                        className={`ticket-option ${selectedTicketType === option.type ? "selected" : ""} ${optionSoldOut ? "sold-out" : ""}`}
                                        style={{
                                            display: "block",
                                            padding: "16px",
                                            background: selectedTicketType === option.type ? "var(--surface-hover)" : "transparent",
                                            border: `2px solid ${selectedTicketType === option.type ? "var(--primary)" : "var(--border)"}`,
                                            borderRadius: "var(--radius-md)",
                                            cursor: optionSoldOut ? "not-allowed" : "pointer",
                                            opacity: optionSoldOut ? 0.5 : 1,
                                            transition: "all 0.2s ease",
                                        }}
                                    >
                                        <input
                                            type="radio"
                                            name="ticketType"
                                            value={option.type}
                                            checked={selectedTicketType === option.type}
                                            onChange={() => !optionSoldOut && setSelectedTicketType(option.type)}
                                            disabled={optionSoldOut}
                                            style={{ display: "none" }}
                                        />
                                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                                            <span style={{ fontWeight: "600" }}>
                                                {option.label}
                                                {option.gated && <span style={{ marginLeft: "8px", fontSize: "0.75rem", background: "var(--gradient-purple)", padding: "2px 8px", borderRadius: "var(--radius-full)" }}>🔒 Gated</span>}
                                            </span>
                                            <span style={{ color: "var(--accent)", fontWeight: "700" }}>
                                                {option.price} ETH
                                            </span>
                                        </div>
                                        <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                                            {optionSoldOut ? "Tükendi" : `${option.max - option.sold} kaldı`}
                                        </div>
                                        {selectedTicketType === option.type && (
                                            <ul style={{ marginTop: "12px", paddingLeft: "16px" }}>
                                                {option.perks.map((perk, i) => (
                                                    <li key={i} style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: "4px" }}>
                                                        ✓ {perk}
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </label>
                                );
                            })}
                        </div>

                        {/* Quantity */}
                        <div style={{ marginBottom: "24px" }}>
                            <label style={{ display: "block", marginBottom: "8px", fontSize: "0.9rem", color: "var(--text-secondary)" }}>
                                Adet
                            </label>
                            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    className="btn btn-secondary"
                                    style={{ width: "40px", height: "40px", padding: 0 }}
                                >
                                    -
                                </button>
                                <span style={{ fontSize: "1.25rem", fontWeight: "600", minWidth: "40px", textAlign: "center" }}>
                                    {quantity}
                                </span>
                                <button
                                    onClick={() => setQuantity(Math.min(5, quantity + 1))}
                                    className="btn btn-secondary"
                                    style={{ width: "40px", height: "40px", padding: 0 }}
                                >
                                    +
                                </button>
                            </div>
                        </div>

                        {/* Total */}
                        <div style={{
                            padding: "16px",
                            background: "var(--surface-elevated)",
                            borderRadius: "var(--radius-md)",
                            marginBottom: "16px",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center"
                        }}>
                            <span style={{ color: "var(--text-secondary)" }}>Toplam</span>
                            <span style={{ fontSize: "1.5rem", fontWeight: "700", color: "var(--accent)" }}>
                                {totalPrice.toFixed(4)} ETH
                            </span>
                        </div>

                        {/* Purchase Button */}
                        {isConnected ? (
                            <button
                                onClick={handlePurchase}
                                disabled={isSoldOut || isPending || isConfirming}
                                className="btn btn-primary"
                                style={{ width: "100%", padding: "16px" }}
                            >
                                {isPending || isConfirming ? (
                                    <span className="loading">İşleniyor...</span>
                                ) : isSoldOut ? (
                                    "Tükendi"
                                ) : (
                                    "🎫 Bilet Al"
                                )}
                            </button>
                        ) : (
                            <div style={{ textAlign: "center" }}>
                                <p style={{ marginBottom: "12px", color: "var(--text-secondary)", fontSize: "0.9rem" }}>
                                    Bilet almak için cüzdanınızı bağlayın
                                </p>
                                <WalletConnect />
                            </div>
                        )}

                        {isSuccess && (
                            <div style={{
                                marginTop: "16px",
                                padding: "16px",
                                background: "rgba(0, 211, 149, 0.1)",
                                borderRadius: "var(--radius-md)",
                                textAlign: "center"
                            }}>
                                <p style={{ color: "var(--accent)", fontWeight: "600", marginBottom: "8px" }}>
                                    🎉 Bilet başarıyla alındı!
                                </p>
                                <button onClick={handleShare} className="btn btn-secondary" style={{ marginTop: "8px" }}>
                                    Paylaş 📢
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            <style jsx>{`
        .event-detail-grid {
          display: grid;
          grid-template-columns: 1fr 380px;
          gap: 32px;
        }
        
        @media (max-width: 900px) {
          .event-detail-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
        </div>
    );
}
