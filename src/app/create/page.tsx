"use client";

import { useState } from "react";
import Link from "next/link";
import { useAccount } from "wagmi";
import { WalletConnect } from "@/components/WalletConnect";

export default function CreateEventPage() {
    const { isConnected, address } = useAccount();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: "",
        date: "",
        time: "",
        venue: "",
        description: "",
        standardPrice: "0.005",
        vipPrice: "0.02",
        maxTickets: "100",
        standardPercentage: 70,
        vipPercentage: 20,
        communityPercentage: 10,
        communityGated: false,
        gatedChannel: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Creating event:", formData);
        // TODO: Call EventFactory.createEvent
    };

    const totalPercentage = formData.standardPercentage + formData.vipPercentage + formData.communityPercentage;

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
                        <Link href="/create" className="nav-link active">Oluştur</Link>
                        <Link href="/my-tickets" className="nav-link">Biletlerim</Link>
                    </nav>

                    <WalletConnect />
                </div>
            </header>

            <main className="main-content" style={{ maxWidth: "700px" }}>
                <div style={{ marginBottom: "32px" }}>
                    <h1 style={{ fontSize: "2rem", fontWeight: "700", marginBottom: "8px" }}>
                        Yeni Etkinlik Oluştur
                    </h1>
                    <p style={{ color: "var(--text-secondary)" }}>
                        On-chain biletleme ile etkinliğinizi Base ağında yayınlayın.
                    </p>
                </div>

                {!isConnected ? (
                    <div style={{
                        textAlign: "center",
                        padding: "48px",
                        background: "var(--surface)",
                        borderRadius: "var(--radius-lg)",
                        border: "1px solid var(--border)"
                    }}>
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="1.5" style={{ marginBottom: "16px" }}>
                            <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
                            <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
                            <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
                        </svg>
                        <h3 style={{ marginBottom: "8px" }}>Cüzdan Bağlantısı Gerekli</h3>
                        <p style={{ color: "var(--text-secondary)", marginBottom: "24px" }}>
                            Etkinlik oluşturmak için cüzdanınızı bağlayın.
                        </p>
                        <WalletConnect />
                    </div>
                ) : (
                    <form onSubmit={handleSubmit}>
                        {/* Progress Steps */}
                        <div style={{
                            display: "flex",
                            marginBottom: "32px",
                            gap: "8px"
                        }}>
                            {[1, 2, 3].map((s) => (
                                <div
                                    key={s}
                                    onClick={() => setStep(s)}
                                    style={{
                                        flex: 1,
                                        height: "4px",
                                        background: s <= step ? "var(--primary)" : "var(--surface-hover)",
                                        borderRadius: "var(--radius-full)",
                                        cursor: "pointer",
                                        transition: "background 0.2s ease",
                                    }}
                                />
                            ))}
                        </div>

                        {/* Step 1: Basic Info */}
                        {step === 1 && (
                            <div className="form-section" style={{
                                background: "var(--surface)",
                                padding: "24px",
                                borderRadius: "var(--radius-lg)",
                                border: "1px solid var(--border)"
                            }}>
                                <h3 style={{ marginBottom: "24px", fontSize: "1.1rem", fontWeight: "600" }}>
                                    📝 Etkinlik Bilgileri
                                </h3>

                                <div style={{ marginBottom: "20px" }}>
                                    <label style={{ display: "block", marginBottom: "8px", fontWeight: "500" }}>
                                        Etkinlik Adı *
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Base Builder Summit 2025"
                                        required
                                        style={{
                                            width: "100%",
                                            padding: "14px 16px",
                                            background: "var(--surface-elevated)",
                                            border: "1px solid var(--border)",
                                            borderRadius: "var(--radius-md)",
                                            color: "var(--foreground)",
                                            fontSize: "1rem",
                                        }}
                                    />
                                </div>

                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "20px" }}>
                                    <div>
                                        <label style={{ display: "block", marginBottom: "8px", fontWeight: "500" }}>
                                            Tarih *
                                        </label>
                                        <input
                                            type="date"
                                            name="date"
                                            value={formData.date}
                                            onChange={handleChange}
                                            required
                                            style={{
                                                width: "100%",
                                                padding: "14px 16px",
                                                background: "var(--surface-elevated)",
                                                border: "1px solid var(--border)",
                                                borderRadius: "var(--radius-md)",
                                                color: "var(--foreground)",
                                                fontSize: "1rem",
                                            }}
                                        />
                                    </div>
                                    <div>
                                        <label style={{ display: "block", marginBottom: "8px", fontWeight: "500" }}>
                                            Saat *
                                        </label>
                                        <input
                                            type="time"
                                            name="time"
                                            value={formData.time}
                                            onChange={handleChange}
                                            required
                                            style={{
                                                width: "100%",
                                                padding: "14px 16px",
                                                background: "var(--surface-elevated)",
                                                border: "1px solid var(--border)",
                                                borderRadius: "var(--radius-md)",
                                                color: "var(--foreground)",
                                                fontSize: "1rem",
                                            }}
                                        />
                                    </div>
                                </div>

                                <div style={{ marginBottom: "20px" }}>
                                    <label style={{ display: "block", marginBottom: "8px", fontWeight: "500" }}>
                                        Mekan *
                                    </label>
                                    <input
                                        type="text"
                                        name="venue"
                                        value={formData.venue}
                                        onChange={handleChange}
                                        placeholder="San Francisco, CA"
                                        required
                                        style={{
                                            width: "100%",
                                            padding: "14px 16px",
                                            background: "var(--surface-elevated)",
                                            border: "1px solid var(--border)",
                                            borderRadius: "var(--radius-md)",
                                            color: "var(--foreground)",
                                            fontSize: "1rem",
                                        }}
                                    />
                                </div>

                                <div style={{ marginBottom: "20px" }}>
                                    <label style={{ display: "block", marginBottom: "8px", fontWeight: "500" }}>
                                        Açıklama
                                    </label>
                                    <textarea
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        placeholder="Etkinliğiniz hakkında bilgi verin..."
                                        rows={4}
                                        style={{
                                            width: "100%",
                                            padding: "14px 16px",
                                            background: "var(--surface-elevated)",
                                            border: "1px solid var(--border)",
                                            borderRadius: "var(--radius-md)",
                                            color: "var(--foreground)",
                                            fontSize: "1rem",
                                            resize: "vertical",
                                        }}
                                    />
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setStep(2)}
                                    className="btn btn-primary"
                                    style={{ width: "100%" }}
                                >
                                    Devam Et →
                                </button>
                            </div>
                        )}

                        {/* Step 2: Ticket Configuration */}
                        {step === 2 && (
                            <div className="form-section" style={{
                                background: "var(--surface)",
                                padding: "24px",
                                borderRadius: "var(--radius-lg)",
                                border: "1px solid var(--border)"
                            }}>
                                <h3 style={{ marginBottom: "24px", fontSize: "1.1rem", fontWeight: "600" }}>
                                    🎫 Bilet Ayarları
                                </h3>

                                <div style={{ marginBottom: "20px" }}>
                                    <label style={{ display: "block", marginBottom: "8px", fontWeight: "500" }}>
                                        Toplam Bilet Sayısı *
                                    </label>
                                    <input
                                        type="number"
                                        name="maxTickets"
                                        value={formData.maxTickets}
                                        onChange={handleChange}
                                        min="1"
                                        required
                                        style={{
                                            width: "100%",
                                            padding: "14px 16px",
                                            background: "var(--surface-elevated)",
                                            border: "1px solid var(--border)",
                                            borderRadius: "var(--radius-md)",
                                            color: "var(--foreground)",
                                            fontSize: "1rem",
                                        }}
                                    />
                                </div>

                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "20px" }}>
                                    <div>
                                        <label style={{ display: "block", marginBottom: "8px", fontWeight: "500" }}>
                                            Standart Fiyat (ETH) *
                                        </label>
                                        <input
                                            type="text"
                                            name="standardPrice"
                                            value={formData.standardPrice}
                                            onChange={handleChange}
                                            required
                                            style={{
                                                width: "100%",
                                                padding: "14px 16px",
                                                background: "var(--surface-elevated)",
                                                border: "1px solid var(--border)",
                                                borderRadius: "var(--radius-md)",
                                                color: "var(--foreground)",
                                                fontSize: "1rem",
                                            }}
                                        />
                                    </div>
                                    <div>
                                        <label style={{ display: "block", marginBottom: "8px", fontWeight: "500" }}>
                                            VIP Fiyat (ETH) *
                                        </label>
                                        <input
                                            type="text"
                                            name="vipPrice"
                                            value={formData.vipPrice}
                                            onChange={handleChange}
                                            required
                                            style={{
                                                width: "100%",
                                                padding: "14px 16px",
                                                background: "var(--surface-elevated)",
                                                border: "1px solid var(--border)",
                                                borderRadius: "var(--radius-md)",
                                                color: "var(--foreground)",
                                                fontSize: "1rem",
                                            }}
                                        />
                                    </div>
                                </div>

                                {/* Ticket Distribution */}
                                <div style={{ marginBottom: "20px" }}>
                                    <label style={{ display: "block", marginBottom: "16px", fontWeight: "500" }}>
                                        Bilet Dağılımı
                                        <span style={{
                                            marginLeft: "8px",
                                            color: totalPercentage === 100 ? "var(--accent)" : "#ef4444",
                                            fontSize: "0.85rem"
                                        }}>
                                            ({totalPercentage}%)
                                        </span>
                                    </label>

                                    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                                        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                                            <span style={{ width: "100px", fontSize: "0.9rem" }}>Standart</span>
                                            <input
                                                type="range"
                                                min="0"
                                                max="100"
                                                value={formData.standardPercentage}
                                                onChange={(e) => setFormData(prev => ({ ...prev, standardPercentage: parseInt(e.target.value) }))}
                                                style={{ flex: 1 }}
                                            />
                                            <span style={{ width: "40px", textAlign: "right" }}>{formData.standardPercentage}%</span>
                                        </div>
                                        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                                            <span style={{ width: "100px", fontSize: "0.9rem" }}>VIP</span>
                                            <input
                                                type="range"
                                                min="0"
                                                max="100"
                                                value={formData.vipPercentage}
                                                onChange={(e) => setFormData(prev => ({ ...prev, vipPercentage: parseInt(e.target.value) }))}
                                                style={{ flex: 1 }}
                                            />
                                            <span style={{ width: "40px", textAlign: "right" }}>{formData.vipPercentage}%</span>
                                        </div>
                                        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                                            <span style={{ width: "100px", fontSize: "0.9rem" }}>Community</span>
                                            <input
                                                type="range"
                                                min="0"
                                                max="100"
                                                value={formData.communityPercentage}
                                                onChange={(e) => setFormData(prev => ({ ...prev, communityPercentage: parseInt(e.target.value) }))}
                                                style={{ flex: 1 }}
                                            />
                                            <span style={{ width: "40px", textAlign: "right" }}>{formData.communityPercentage}%</span>
                                        </div>
                                    </div>
                                </div>

                                <div style={{ display: "flex", gap: "12px" }}>
                                    <button
                                        type="button"
                                        onClick={() => setStep(1)}
                                        className="btn btn-secondary"
                                        style={{ flex: 1 }}
                                    >
                                        ← Geri
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setStep(3)}
                                        className="btn btn-primary"
                                        style={{ flex: 1 }}
                                        disabled={totalPercentage !== 100}
                                    >
                                        Devam Et →
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Step 3: Community Gating & Review */}
                        {step === 3 && (
                            <div className="form-section" style={{
                                background: "var(--surface)",
                                padding: "24px",
                                borderRadius: "var(--radius-lg)",
                                border: "1px solid var(--border)"
                            }}>
                                <h3 style={{ marginBottom: "24px", fontSize: "1.1rem", fontWeight: "600" }}>
                                    🔒 Community Gating & Onay
                                </h3>

                                <div style={{
                                    padding: "16px",
                                    background: "var(--surface-elevated)",
                                    borderRadius: "var(--radius-md)",
                                    marginBottom: "20px"
                                }}>
                                    <label style={{ display: "flex", alignItems: "center", gap: "12px", cursor: "pointer" }}>
                                        <input
                                            type="checkbox"
                                            name="communityGated"
                                            checked={formData.communityGated}
                                            onChange={handleChange}
                                            style={{ width: "20px", height: "20px" }}
                                        />
                                        <div>
                                            <span style={{ fontWeight: "500" }}>Community Biletlerini Kısıtla</span>
                                            <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginTop: "4px" }}>
                                                Sadece belirli bir kanalı takip edenler satın alabilsin
                                            </p>
                                        </div>
                                    </label>
                                </div>

                                {formData.communityGated && (
                                    <div style={{ marginBottom: "20px" }}>
                                        <label style={{ display: "block", marginBottom: "8px", fontWeight: "500" }}>
                                            Farcaster Kanal Adı
                                        </label>
                                        <div style={{ position: "relative" }}>
                                            <span style={{
                                                position: "absolute",
                                                left: "14px",
                                                top: "50%",
                                                transform: "translateY(-50%)",
                                                color: "var(--text-muted)"
                                            }}>
                                                /
                                            </span>
                                            <input
                                                type="text"
                                                name="gatedChannel"
                                                value={formData.gatedChannel}
                                                onChange={handleChange}
                                                placeholder="base"
                                                style={{
                                                    width: "100%",
                                                    padding: "14px 16px 14px 28px",
                                                    background: "var(--surface-elevated)",
                                                    border: "1px solid var(--border)",
                                                    borderRadius: "var(--radius-md)",
                                                    color: "var(--foreground)",
                                                    fontSize: "1rem",
                                                }}
                                            />
                                        </div>
                                    </div>
                                )}

                                {/* Summary */}
                                <div style={{
                                    padding: "20px",
                                    background: "var(--surface-elevated)",
                                    borderRadius: "var(--radius-md)",
                                    marginBottom: "24px"
                                }}>
                                    <h4 style={{ marginBottom: "16px", fontWeight: "600" }}>Özet</h4>
                                    <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "0.9rem" }}>
                                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                                            <span style={{ color: "var(--text-secondary)" }}>Etkinlik</span>
                                            <span>{formData.name || "-"}</span>
                                        </div>
                                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                                            <span style={{ color: "var(--text-secondary)" }}>Tarih</span>
                                            <span>{formData.date || "-"}</span>
                                        </div>
                                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                                            <span style={{ color: "var(--text-secondary)" }}>Mekan</span>
                                            <span>{formData.venue || "-"}</span>
                                        </div>
                                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                                            <span style={{ color: "var(--text-secondary)" }}>Toplam Bilet</span>
                                            <span>{formData.maxTickets}</span>
                                        </div>
                                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                                            <span style={{ color: "var(--text-secondary)" }}>Standart Fiyat</span>
                                            <span>{formData.standardPrice} ETH</span>
                                        </div>
                                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                                            <span style={{ color: "var(--text-secondary)" }}>VIP Fiyat</span>
                                            <span>{formData.vipPrice} ETH</span>
                                        </div>
                                    </div>
                                </div>

                                <div style={{
                                    padding: "16px",
                                    background: "rgba(0, 82, 255, 0.1)",
                                    borderRadius: "var(--radius-md)",
                                    marginBottom: "24px",
                                    fontSize: "0.85rem",
                                    color: "var(--text-secondary)"
                                }}>
                                    ⚠️ Etkinlik oluşturmak Base ağında bir işlem gerektirir. Gas ücreti yaklaşık ~$0.01
                                </div>

                                <div style={{ display: "flex", gap: "12px" }}>
                                    <button
                                        type="button"
                                        onClick={() => setStep(2)}
                                        className="btn btn-secondary"
                                        style={{ flex: 1 }}
                                    >
                                        ← Geri
                                    </button>
                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                        style={{ flex: 1 }}
                                    >
                                        🚀 Etkinlik Oluştur
                                    </button>
                                </div>
                            </div>
                        )}
                    </form>
                )}
            </main>
        </div>
    );
}
