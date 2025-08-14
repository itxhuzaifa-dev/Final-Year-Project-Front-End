"use client"

import { useState, useEffect, useRef } from "react"
import { X, Play, Pause, Volume2, VolumeX, Maximize, Minimize } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
type LiveKitchenStreamPopoverProps = {
  type: string;
  linkOFStream: string;
};
export default function LiveKitchenStreamPopover({
  linkOFStream
}: LiveKitchenStreamPopoverProps) {
    const [isLive, setIsLive] = useState(false)
    const [isLoading, setIsLoading] = useState(true)
    const [isPlaying, setIsPlaying] = useState(false)
    const [isMuted, setIsMuted] = useState(false)
    const [isFullscreen, setIsFullscreen] = useState(false)
    const [isMobile, setIsMobile] = useState(false)
    const [showControls, setShowControls] = useState(false)
    const [isOpen, setIsOpen] = useState(false)
    const playerRef = useRef(null)
    const playerInstanceRef = useRef(null)
    const containerRef = useRef(null)

    // YouTube video ID - replace with your actual live stream ID
    // const videoId = linkOFStream.length>0 ? linkOFStream.split("=")[1]: "" // Example: lofi girl livestream
    const videoId = linkOFStream.includes("live")? linkOFStream.split("live/")[1]:  linkOFStream // Example: lofi girl livestream

    // Check if device is mobile
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth <= 768)
        }

        checkMobile()
        window.addEventListener("resize", checkMobile)

        return () => window.removeEventListener("resize", checkMobile)
    }, [])

    // Load YouTube API when dialog is opened
    useEffect(() => {
        if (!isOpen) return

        // Reset player when dialog opens
        playerInstanceRef.current = null
        setIsLoading(true)

        // Load YouTube API
        const tag = document.createElement("script")
        tag.src = "https://www.youtube.com/iframe_api"
        const firstScriptTag = document.getElementsByTagName("script")[0]
        firstScriptTag.parentNode.insertBefore(tag, firstScriptTag)

        // Initialize YouTube player when API is ready
        window.onYouTubeIframeAPIReady = () => {
            if (!playerRef.current) return

            playerInstanceRef.current = new window.YT.Player(playerRef.current, {
                videoId: videoId,
                playerVars: {
                    autoplay: 1,
                    modestbranding: 1,
                    rel: 0,
                    controls: 0, // Hide default controls
                    showinfo: 0,
                    fs: 0, // Disable fullscreen button
                },
                events: {
                    onReady: onPlayerReady,
                    onStateChange: onPlayerStateChange,
                },
            })
        }

        // If YouTube API is already loaded
        if (window.YT && window.YT.Player && playerRef.current) {
            window.onYouTubeIframeAPIReady()
        }

        return () => {
            // Clean up player when dialog closes
            if (playerInstanceRef.current) {
                playerInstanceRef.current.destroy()
            }
        }
    }, [isOpen])

    const onPlayerReady = (event) => {
        setIsLoading(false)
        // Check if the video is a live stream
        const playerState = event.target.getPlayerState()
        const isCurrentlyPlaying =
            playerState === window.YT.PlayerState.PLAYING || playerState === window.YT.PlayerState.BUFFERING
        setIsLive(isCurrentlyPlaying)
        setIsPlaying(isCurrentlyPlaying)
        setIsMuted(event.target.isMuted())
    }

    const onPlayerStateChange = (event) => {
        // Update live status based on player state
        const isCurrentlyPlaying =
            event.data === window.YT.PlayerState.PLAYING || event.data === window.YT.PlayerState.BUFFERING
        setIsLive(isCurrentlyPlaying)
        setIsPlaying(isCurrentlyPlaying)
    }

    const togglePlay = () => {
        if (!playerInstanceRef.current) return

        if (isPlaying) {
            playerInstanceRef.current.pauseVideo()
        } else {
            playerInstanceRef.current.playVideo()
        }
        setIsPlaying(!isPlaying)
    }

    const toggleMute = () => {
        if (!playerInstanceRef.current) return

        if (isMuted) {
            playerInstanceRef.current.unMute()
        } else {
            playerInstanceRef.current.mute()
        }
        setIsMuted(!isMuted)
    }

    const toggleFullscreen = () => {
        if (!containerRef.current) return

        if (!isFullscreen) {
            if (containerRef.current.requestFullscreen) {
                containerRef.current.requestFullscreen()
            } else if (containerRef.current.webkitRequestFullscreen) {
                containerRef.current.webkitRequestFullscreen()
            } else if (containerRef.current.msRequestFullscreen) {
                containerRef.current.msRequestFullscreen()
            }
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen()
            } else if (document.webkitExitFullscreen) {
                document.webkitExitFullscreen()
            } else if (document.msExitFullscreen) {
                document.msExitFullscreen()
            }
        }
    }

    // Listen for fullscreen change
    useEffect(() => {
        const handleFullscreenChange = () => {
            setIsFullscreen(document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement)
        }

        document.addEventListener("fullscreenchange", handleFullscreenChange)
        document.addEventListener("webkitfullscreenchange", handleFullscreenChange)
        document.addEventListener("msfullscreenchange", handleFullscreenChange)

        return () => {
            document.removeEventListener("fullscreenchange", handleFullscreenChange)
            document.removeEventListener("webkitfullscreenchange", handleFullscreenChange)
            document.removeEventListener("msfullscreenchange", handleFullscreenChange)
        }
    }, [])

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <button
                    className="absolute top-1 right-[2px] 
             lg:right-[10%]
             flex items-center justify-center rounded-md border border-gray-800 bg-black text-white 
             px-2 py-1 text-xs gap-1 
             md:px-4 md:py-2 md:text-sm md:gap-2"
                >
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                    Watch Live Kitchen Stream
                </button>



            </DialogTrigger>
            <DialogContent className="sm:max-w-4xl p-0 overflow-hidden bg-black border-gray-800">
                <DialogHeader className="p-4 bg-gray-900">
                    <DialogTitle className="text-white">Live Kitchen Stream</DialogTitle>
                </DialogHeader>
                <div
                    ref={containerRef}
                    className="relative"
                    onMouseEnter={() => setShowControls(true)}
                    onMouseLeave={() => setShowControls(false)}
                    onTouchStart={() => setShowControls(true)}
                >
                    {/* Responsive container for the YouTube embed */}
                    <div className="relative pt-[56.25%] bg-gray-900 overflow-hidden">
                        {isLoading && (
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
                            </div>
                        )}
                        <div
                            ref={playerRef}
                            id="youtube-player"
                            className="absolute inset-0 w-full h-full"
                            onClick={() => setShowControls(!showControls)}
                        ></div>

                        {/* Custom mobile controls */}
                        {!isLoading && (showControls || isMobile) && (
                            <div className="absolute inset-0 flex flex-col justify-between p-4 bg-gradient-to-t from-black/70 to-transparent">
                                {/* Top bar with status */}
                                <div className="w-full flex justify-between items-center">
                                    {isLive ? (
                                        <div className="flex items-center gap-2 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                                            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                                            <span>LIVE</span>
                                        </div>
                                    ) : (
                                        <div className="flex items-center gap-2 bg-gray-700 text-white px-3 py-1 rounded-full text-sm font-medium">
                                            <X className="w-3 h-3" />
                                            <span>OFFLINE</span>
                                        </div>
                                    )}
                                </div>

                                {/* Bottom controls */}
                                <div className="w-full flex justify-between items-center">
                                    {/* Play/Pause button */}
                                    <button
                                        onClick={togglePlay}
                                        className="w-12 h-12 md:w-10 md:h-10 flex items-center justify-center bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
                                    >
                                        {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                                    </button>

                                    <div className="flex items-center gap-3">
                                        {/* Mute button */}
                                        <button
                                            onClick={toggleMute}
                                            className="w-10 h-10 md:w-8 md:h-8 flex items-center justify-center bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
                                        >
                                            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                                        </button>

                                        {/* Fullscreen button */}
                                        <button
                                            onClick={toggleFullscreen}
                                            className="w-10 h-10 md:w-8 md:h-8 flex items-center justify-center bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
                                        >
                                            {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Status indicator below video */}
                    <div className="py-4 flex justify-center bg-gray-900">
                        {isLive ? (
                            <div className="flex items-center gap-2 bg-red-600 text-white px-6 py-3 rounded-full font-medium shadow-lg animate-pulse">
                                <div className="w-3 h-3 bg-white rounded-full"></div>
                                <span>We are live in the kitchen</span>
                            </div>
                        ) : (
                            <div className="flex items-center gap-2 bg-gray-700 text-white px-6 py-3 rounded-full font-medium shadow-lg">
                                <X className="w-4 h-4" />
                                <span>We are offline</span>
                            </div>
                        )}
                    </div>
                </div>

                <div className="p-4 text-center text-gray-400 bg-gray-900">
                    <p className="text-sm">
                        Join us for our daily live cooking sessions where our chefs prepare today's specials!
                    </p>
                    {isMobile && <p className="text-xs mt-2 text-gray-500">Tap on the video to show/hide controls</p>}
                </div>
            </DialogContent>
        </Dialog>
    )
}
