"use client";

import { useEffect, useState, createContext, useContext, ReactNode } from "react";
import sdk from "@farcaster/frame-sdk";
import type { Context } from "@farcaster/frame-sdk";

type MiniAppContext = Context.MiniAppContext;

interface FarcasterContextType {
    context: MiniAppContext | null;
    isLoaded: boolean;
    isInFrame: boolean;
    sendCast: (text: string, embeds?: string[]) => Promise<void>;
}

const FarcasterContext = createContext<FarcasterContextType>({
    context: null,
    isLoaded: false,
    isInFrame: false,
    sendCast: async () => { },
});

export function useFarcaster() {
    return useContext(FarcasterContext);
}

interface FarcasterProviderProps {
    children: ReactNode;
}

export function FarcasterProvider({ children }: FarcasterProviderProps) {
    const [context, setContext] = useState<MiniAppContext | null>(null);
    const [isLoaded, setIsLoaded] = useState(false);
    const [isInFrame, setIsInFrame] = useState(false);

    useEffect(() => {
        const initFarcaster = async () => {
            try {
                // Check if we're in a mini app environment
                const inMiniApp = await sdk.isInMiniApp();

                if (inMiniApp) {
                    const frameContext = await sdk.context;
                    setContext(frameContext);
                    setIsInFrame(true);

                    // Signal that the app is ready
                    sdk.actions.ready();
                } else {
                    setIsInFrame(false);
                }
            } catch (error) {
                console.log("Not in a Farcaster frame context");
                setIsInFrame(false);
            }
            setIsLoaded(true);
        };

        initFarcaster();
    }, []);

    const sendCast = async (text: string, embeds?: string[]) => {
        if (!isInFrame) {
            // Open Warpcast compose in new tab for non-frame environment
            window.open(
                `https://warpcast.com/~/compose?text=${encodeURIComponent(text)}${embeds ? `&embeds[]=${embeds.map(e => encodeURIComponent(e)).join("&embeds[]=")}` : ""
                }`,
                "_blank"
            );
            return;
        }

        try {
            // SDK expects embeds as tuple [string] or [string, string]
            const embedUrls = embeds?.slice(0, 2) as [string] | [string, string] | undefined;
            await sdk.actions.composeCast({
                text,
                embeds: embedUrls,
            });
        } catch (error) {
            console.error("Failed to compose cast:", error);
        }
    };

    return (
        <FarcasterContext.Provider value={{ context, isLoaded, isInFrame, sendCast }}>
            {children}
        </FarcasterContext.Provider>
    );
}
