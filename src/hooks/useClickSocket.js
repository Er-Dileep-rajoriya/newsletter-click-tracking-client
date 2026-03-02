import { useEffect } from "react";
import { io } from "socket.io-client";

const SOCKET_URL = "http://localhost:8080";

export const useClickSocket = (token, campaignId, onUpdate) => {
    useEffect(() => {
        if (!token) return;

        const socket = io(SOCKET_URL, {
            query: { token },
            transports: ["websocket"],
        });

        socket.on("connect", () => {
            console.log("Connected:", socket.id);
        });

        socket.on("clickUpdate", async () => {
            try {
                const res = await fetch(
                    `http://localhost:8080/api/click-stats/${campaignId}/click-stats`
                );
                const data = await res.json();
                onUpdate(data);
            } catch (err) {
                console.error("Failed to fetch updated stats", err);
            }
        });

        socket.on("disconnect", () => {
            console.log("Disconnected");
        });

        return () => socket.disconnect();
    }, [token, campaignId]);
};