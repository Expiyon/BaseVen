"use client";

import { useConnect, useAccount, useDisconnect, useBalance } from "wagmi";
import { coinbaseWallet } from "wagmi/connectors";
import { formatEther } from "viem";

export function WalletConnect() {
    const { connect, isPending } = useConnect();
    const { address, isConnected, chain } = useAccount();
    const { disconnect } = useDisconnect();
    const { data: balance } = useBalance({ address });

    const handleConnect = () => {
        connect({
            connector: coinbaseWallet({
                appName: "BaseVen",
                preference: "smartWalletOnly",
            }),
        });
    };

    if (isConnected && address) {
        return (
            <div className="wallet-connected">
                <div className="wallet-info">
                    <div className="wallet-address">
                        <span className="chain-badge">{chain?.name || "Base"}</span>
                        <span className="address">
                            {address.slice(0, 6)}...{address.slice(-4)}
                        </span>
                    </div>
                    {balance && (
                        <div className="wallet-balance">
                            {parseFloat(formatEther(balance.value)).toFixed(4)} {balance.symbol}
                        </div>
                    )}
                </div>
                <button
                    onClick={() => disconnect()}
                    className="disconnect-btn"
                >
                    Disconnect
                </button>
            </div>
        );
    }

    return (
        <button
            onClick={handleConnect}
            disabled={isPending}
            className="connect-btn"
        >
            {isPending ? (
                <span className="loading">Connecting...</span>
            ) : (
                <>
                    <WalletIcon />
                    <span>Connect Wallet</span>
                </>
            )}
        </button>
    );
}

function WalletIcon() {
    return (
        <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
            <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
            <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
        </svg>
    );
}
