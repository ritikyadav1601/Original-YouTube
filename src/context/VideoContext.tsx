import React, { createContext, useState, useEffect, useContext, ReactNode } from "react";
import axios from "axios";

// Define types for YouTube video snippet
interface Thumbnail {
    url: string;
    width: number;
    height: number;
}

interface Snippet {
    title: string;
    channelTitle: string;
    publishedAt: string;
    thumbnails: {
        medium: Thumbnail;
    };
}

interface Video {
    id: { videoId: string };
    snippet: Snippet;
}

// Context type
interface VideoContextType {
    videos: Video[];
    loading: boolean;
    query: string;
    setQuery: (term: string) => void;
}

// Create the context
const VideoContext = createContext<VideoContextType | undefined>(undefined);

// Provider props type
interface VideoProviderProps {
    children: ReactNode;
}

// Provider component
export function VideoProvider({ children }: VideoProviderProps) {
    const [videos, setVideos] = useState<Video[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [query, setQuery] = useState<string>("learn coding");

    useEffect(() => {
        async function fetchVideos() {
            try {
                const res = await axios.get<{ items: Video[] }>(
                    `https://www.googleapis.com/youtube/v3/search`,
                    {
                        params: {
                            part: "snippet",
                            maxResults: 30,
                            q: query  ,
                            type: "video",
                            key: process.env.NEXT_PUBLIC_API_KEY
                        }
                    }
                );
                setVideos(res.data.items);
            } catch (error) {
                console.error("Error fetching videos:", error);
            } finally {
                setLoading(false);
            }
        }

        fetchVideos();
    }, [query]);

    return (
        <VideoContext.Provider value={{ videos, loading, query, setQuery }}>
            {children}
        </VideoContext.Provider>
    );
}

// Custom hook
export function useVideos() {
    const context = useContext(VideoContext);
    if (!context) {
        throw new Error("useVideos must be used within a VideoProvider");
    }
    return context;
}
