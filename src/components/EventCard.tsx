"use client";

import Link from "next/link";

interface EventCardProps {
    id: string;
    name: string;
    date: string;
    venue: string;
    imageUrl?: string;
    standardPrice: string;
    vipPrice: string;
    ticketsSold: number;
    maxTickets: number;
    organizer: string;
}

export function EventCard({
    id,
    name,
    date,
    venue,
    imageUrl,
    standardPrice,
    ticketsSold,
    maxTickets,
}: EventCardProps) {
    const soldPercentage = (ticketsSold / maxTickets) * 100;
    const isSoldOut = ticketsSold >= maxTickets;
    const isAlmostSoldOut = soldPercentage >= 80;

    const eventDate = new Date(date);
    const isUpcoming = eventDate > new Date();
    const daysUntil = Math.ceil((eventDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24));

    // Format date nicely
    const formattedDate = eventDate.toLocaleDateString("tr-TR", {
        weekday: "short",
        month: "short",
        day: "numeric",
    });

    const formattedTime = eventDate.toLocaleTimeString("tr-TR", {
        hour: "2-digit",
        minute: "2-digit",
    });

    return (
        <Link href={`/events/${id}`} className="event-card-link">
            <article className="event-card">
                <div className="event-image-container">
                    {imageUrl ? (
                        <img src={imageUrl} alt={name} className="event-image" />
                    ) : (
                        <div className="event-image-placeholder">
                            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" opacity={0.4}>
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                <line x1="16" y1="2" x2="16" y2="6" />
                                <line x1="8" y1="2" x2="8" y2="6" />
                                <line x1="3" y1="10" x2="21" y2="10" />
                            </svg>
                        </div>
                    )}

                    <div className="event-badges">
                        {isSoldOut ? (
                            <span className="badge badge-sold-out">Tükendi</span>
                        ) : isAlmostSoldOut ? (
                            <span className="badge badge-almost-sold">Son biletler</span>
                        ) : isUpcoming && daysUntil <= 7 ? (
                            <span className="badge badge-soon">
                                {daysUntil === 0 ? "Bugün" : daysUntil === 1 ? "Yarın" : `${daysUntil} gün`}
                            </span>
                        ) : null}
                    </div>
                </div>

                <div className="event-content">
                    <div className="event-date-badge">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                            <line x1="16" y1="2" x2="16" y2="6" />
                            <line x1="8" y1="2" x2="8" y2="6" />
                            <line x1="3" y1="10" x2="21" y2="10" />
                        </svg>
                        {formattedDate} · {formattedTime}
                    </div>

                    <div className="event-info">
                        <h3 className="event-name">{name}</h3>
                        <p className="event-venue">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                <circle cx="12" cy="10" r="3" />
                            </svg>
                            {venue}
                        </p>
                    </div>
                </div>

                <div className="event-footer">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                Başlangıç
                            </span>
                            <div style={{ fontWeight: '600' }}>{standardPrice} ETH</div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <div className="ticket-progress">
                                <div className="progress-bar" style={{ width: '80px' }}>
                                    <div
                                        className="progress-fill"
                                        style={{ width: `${soldPercentage}%` }}
                                    />
                                </div>
                                <span className="progress-text">
                                    {ticketsSold}/{maxTickets}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </article>
        </Link>
    );
}
