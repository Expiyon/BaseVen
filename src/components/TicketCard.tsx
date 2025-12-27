"use client";

import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { useAccount, useSignMessage } from "wagmi";

interface TicketCardProps {
    eventId: string;
    eventName: string;
    eventDate: string;
    venue: string;
    ticketType: "standard" | "vip" | "community";
    ticketNumber: number;
    imageUrl?: string;
}

export function TicketCard({
    eventId,
    eventName,
    eventDate,
    venue,
    ticketType,
    ticketNumber,
    imageUrl,
}: TicketCardProps) {
    const [showQR, setShowQR] = useState(false);
    const [qrData, setQrData] = useState<string | null>(null);
    const { address } = useAccount();
    const { signMessageAsync } = useSignMessage();

    const ticketTypeLabels = {
        standard: "Standard",
        vip: "VIP",
        community: "Community",
    };

    const ticketTypeColors = {
        standard: "from-blue-500 to-blue-700",
        vip: "from-purple-500 to-pink-600",
        community: "from-green-500 to-teal-600",
    };

    const generateQRCode = async () => {
        if (!address) return;

        try {
            // Create check-in message
            const message = `BaseVen Check-In\nEvent: ${eventId}\nAddress: ${address}\nTimestamp: ${Date.now()}`;

            // Sign the message
            const signature = await signMessageAsync({ message });

            // Create QR data with signature
            const qrPayload = JSON.stringify({
                eventId,
                address,
                ticketType,
                signature,
                timestamp: Date.now(),
            });

            setQrData(qrPayload);
            setShowQR(true);
        } catch (error) {
            console.error("Failed to generate QR:", error);
        }
    };

    return (
        <div className="ticket-card">
            <div className={`ticket-header bg-gradient-to-r ${ticketTypeColors[ticketType]}`}>
                <div className="ticket-type-badge">
                    {ticketTypeLabels[ticketType]}
                </div>
                {imageUrl && (
                    <div className="ticket-image">
                        <img src={imageUrl} alt={eventName} />
                    </div>
                )}
            </div>

            <div className="ticket-body">
                <h3 className="event-name">{eventName}</h3>

                <div className="ticket-details">
                    <div className="detail-row">
                        <CalendarIcon />
                        <span>{new Date(eventDate).toLocaleDateString("tr-TR", {
                            weekday: "long",
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                        })}</span>
                    </div>

                    <div className="detail-row">
                        <LocationIcon />
                        <span>{venue}</span>
                    </div>

                    <div className="detail-row">
                        <TicketIcon />
                        <span>Bilet #{ticketNumber}</span>
                    </div>
                </div>

                {showQR && qrData ? (
                    <div className="qr-container">
                        <QRCodeSVG
                            value={qrData}
                            size={200}
                            level="H"
                            includeMargin
                            className="qr-code"
                        />
                        <p className="qr-hint">Girişte bu QR kodu gösterin</p>
                        <button
                            onClick={() => setShowQR(false)}
                            className="hide-qr-btn"
                        >
                            QR&apos;ı Gizle
                        </button>
                    </div>
                ) : (
                    <button onClick={generateQRCode} className="show-qr-btn">
                        <QRIcon />
                        Giriş QR Kodu
                    </button>
                )}
            </div>

            <div className="ticket-footer">
                <div className="ticket-perforations" />
                <div className="barcode-placeholder">
                    ||||| |||| ||||| |||| ||||| |||| |||||
                </div>
            </div>
        </div>
    );
}

// Icon components
function CalendarIcon() {
    return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
    );
}

function LocationIcon() {
    return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
        </svg>
    );
}

function TicketIcon() {
    return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
            <path d="M13 5v2" />
            <path d="M13 17v2" />
            <path d="M13 11v2" />
        </svg>
    );
}

function QRIcon() {
    return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="7" height="7" />
            <rect x="14" y="3" width="7" height="7" />
            <rect x="3" y="14" width="7" height="7" />
            <rect x="14" y="14" width="3" height="3" />
            <rect x="18" y="14" width="3" height="3" />
            <rect x="14" y="18" width="3" height="3" />
            <rect x="18" y="18" width="3" height="3" />
        </svg>
    );
}
