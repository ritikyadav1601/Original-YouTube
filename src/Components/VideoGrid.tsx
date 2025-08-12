import axios from "axios";
import { VideoCard } from "./VideoCard";
import { useVideos } from "@/context/VideoContext";
import { useRouter } from "next/router";

export function VideoGrid() {

    const router = useRouter();

    const {videos,loading} = useVideos()
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 ml-45" onClick={()=>{
            router.push("/video")
        }}>
            {videos.map(video => (
                <div key={video.id.videoId}>
                    <VideoCard
                        title={video.snippet.title}
                        image={video.snippet.thumbnails.medium.url}
                        logo={video.snippet.channelTitle} // placeholder
                        author={video.snippet.channelTitle}
                        views="N/A" // YouTube search API doesn't return views
                        timestamp={video.snippet.publishedAt}
                    />
                </div>
            ))}
        </div>
    );
}
