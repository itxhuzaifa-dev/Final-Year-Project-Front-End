"use client"

import { useState, useEffect, useRef } from "react"
import { X, Play, Pause, Volume2, VolumeX, Maximize, Minimize, Radio, ChefHat, Sparkles, Clock } from "lucide-react"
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
    const [viewerCount, setViewerCount] = useState(Math.floor(Math.random() * 50) + 25)
    const playerRef = useRef(null)
    const playerInstanceRef = useRef(null)
    const containerRef = useRef(null)

    // Simulate viewer count changes
    useEffect(() => {
        if (!isLive) return
        const interval = setInterval(() => {
            setViewerCount(prev => prev + Math.floor(Math.random() * 5) - 2)
        }, 5000)
        return () => clearInterval(interval)
    }, [isLive])

    // Improved YouTube video ID extraction
    const extractVideoId = (url) => {
        if (!url) return ""
        
        // Handle different YouTube URL formats
        const patterns = [
            /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/v\/|youtube\.com\/live\/)([^#&?]*).*/,
            /^([^#&?]*).*/  // Fallback for just the ID
        ]
        
        for (const pattern of patterns) {
            const match = url.match(pattern)
            if (match && match[1]) {
                return match[1]
            }
        }
        
        // If no pattern matches, return the original string (might be just the ID)
        return url
    }

    const videoId = extractVideoId(linkOFStream)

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
        if (!isOpen || !videoId) return

        // Reset player when dialog opens
        if (playerInstanceRef.current) {
            try {
                playerInstanceRef.current.destroy()
            } catch (e) {
                console.error("Error destroying player:", e)
            }
            playerInstanceRef.current = null
        }
        setIsLoading(true)

        const loadYouTubeAPI = () => {
            // Check if YouTube API is already loaded
            if (window.YT && window.YT.Player) {
                initializePlayer()
                return
            }

            // Load YouTube API
            const tag = document.createElement("script")
            tag.src = "https://www.youtube.com/iframe_api"
            tag.id = "youtube-api-script"
            
            // Check if script already exists
            const existingScript = document.getElementById("youtube-api-script")
            if (existingScript) {
                existingScript.remove()
            }
            
            const firstScriptTag = document.getElementsByTagName("script")[0]
            firstScriptTag.parentNode.insertBefore(tag, firstScriptTag)

            // Set up the callback
            window.onYouTubeIframeAPIReady = initializePlayer
        }

        const initializePlayer = () => {
            if (!playerRef.current || playerInstanceRef.current) return

            try {
                playerInstanceRef.current = new window.YT.Player(playerRef.current, {
                    videoId: videoId,
                    playerVars: {
                        autoplay: 1,
                        modestbranding: 1,
                        rel: 0,
                        controls: 0,
                        showinfo: 0,
                        fs: 0,
                        origin: window.location.origin // Add origin for security
                    },
                    events: {
                        onReady: onPlayerReady,
                        onStateChange: onPlayerStateChange,
                        onError: onPlayerError
                    },
                })
            } catch (error) {
                console.error("Error initializing YouTube player:", error)
                setIsLoading(false)
            }
        }

        // Add a small delay to ensure DOM is ready
        setTimeout(loadYouTubeAPI, 100)

        return () => {
            // Clean up player when dialog closes
            if (playerInstanceRef.current) {
                try {
                    playerInstanceRef.current.destroy()
                    playerInstanceRef.current = null
                } catch (e) {
                    console.error("Error cleaning up player:", e)
                }
            }
        }
    }, [isOpen, videoId])

    const onPlayerReady = (event) => {
        setIsLoading(false)
        try {
            // Check if the video is a live stream
            const playerState = event.target.getPlayerState()
            const isCurrentlyPlaying =
                playerState === window.YT.PlayerState.PLAYING || 
                playerState === window.YT.PlayerState.BUFFERING
            setIsLive(isCurrentlyPlaying)
            setIsPlaying(isCurrentlyPlaying)
            setIsMuted(event.target.isMuted())
        } catch (error) {
            console.error("Error in onPlayerReady:", error)
        }
    }

    const onPlayerStateChange = (event) => {
        try {
            // Update live status based on player state
            const isCurrentlyPlaying =
                event.data === window.YT.PlayerState.PLAYING || 
                event.data === window.YT.PlayerState.BUFFERING
            setIsLive(isCurrentlyPlaying)
            setIsPlaying(isCurrentlyPlaying)
        } catch (error) {
            console.error("Error in onPlayerStateChange:", error)
        }
    }

    const onPlayerError = (event) => {
        console.error("YouTube Player Error:", event.data)
        setIsLoading(false)
        setIsLive(false)
        setIsPlaying(false)
    }

    const togglePlay = () => {
        if (!playerInstanceRef.current) return

        try {
            if (isPlaying) {
                playerInstanceRef.current.pauseVideo()
            } else {
                playerInstanceRef.current.playVideo()
            }
            setIsPlaying(!isPlaying)
        } catch (error) {
            console.error("Error toggling play:", error)
        }
    }

    const toggleMute = () => {
        if (!playerInstanceRef.current) return

        try {
            if (isMuted) {
                playerInstanceRef.current.unMute()
            } else {
                playerInstanceRef.current.mute()
            }
            setIsMuted(!isMuted)
        } catch (error) {
            console.error("Error toggling mute:", error)
        }
    }

    const toggleFullscreen = () => {
        if (!containerRef.current) return

        try {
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
        } catch (error) {
            console.error("Error toggling fullscreen:", error)
        }
    }

    // Listen for fullscreen change
    useEffect(() => {
        const handleFullscreenChange = () => {
            setIsFullscreen(
                !!(document.fullscreenElement || 
                   document.webkitFullscreenElement || 
                   document.msFullscreenElement)
            )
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
        <>
            <style jsx global>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-10px); }
                }
                
                @keyframes pulse-ring {
                    0% {
                        transform: scale(0.33);
                        opacity: 1;
                    }
                    40%, 100% {
                        opacity: 0;
                    }
                    100% {
                        transform: scale(1);
                    }
                }
                
                @keyframes shimmer {
                    0% { background-position: -1000px 0; }
                    100% { background-position: 1000px 0; }
                }
                
                .animate-float {
                    animation: float 3s ease-in-out infinite;
                }
                
                .animate-pulse-ring {
                    animation: pulse-ring 1.5s cubic-bezier(0.215, 0.61, 0.355, 1) infinite;
                }
                
                .shimmer {
                    background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.08) 50%, transparent 100%);
                    background-size: 1000px 100%;
                    animation: shimmer 2s infinite;
                }
                
                .glow {
                    box-shadow: 0 0 20px rgba(239, 68, 68, 0.5), 0 0 40px rgba(239, 68, 68, 0.3), 0 0 60px rgba(239, 68, 68, 0.1);
                }
                
                .gradient-border {
                    background: linear-gradient(45deg, #ef4444, #f97316, #ef4444);
                    background-size: 200% 200%;
                    animation: gradient-shift 3s ease infinite;
                }
                
                @keyframes gradient-shift {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
            `}</style>
            
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogTrigger asChild>
                    <button className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-red-600 via-orange-600 to-red-600 p-[1.5px] transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-red-500/20 gradient-border">
                        <div className="relative flex items-center gap-2 rounded-xl bg-black/90 backdrop-blur-xl px-3 py-2 transition-all duration-300 group-hover:bg-black/80">
                            {/* Animated background shimmer */}
                            <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            
                            {/* Live indicator with multiple rings */}
                            <div className="relative">
                                <div className="absolute inset-0 animate-pulse-ring rounded-full bg-red-500"></div>
                                <div className="absolute inset-0 animate-pulse-ring rounded-full bg-red-500" style={{ animationDelay: '0.5s' }}></div>
                                <div className="relative w-2 h-2 bg-red-500 rounded-full glow"></div>
                            </div>
                            
                            {/* Text with gradient */}
                            <span className="relative text-sm font-medium bg-gradient-to-r from-white via-red-100 to-white bg-clip-text text-transparent whitespace-nowrap">
                                Live Kitchen
                            </span>
                            
                            {/* Floating chef hat icon */}
                            <ChefHat className="w-4 h-4 text-orange-400 animate-float" />
                        </div>
                    </button>
                </DialogTrigger>
                
                <DialogContent className="sm:max-w-5xl p-0 overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-900 border border-gray-800/50 shadow-2xl">
                    {/* Animated header */}
                    <DialogHeader className="relative p-6 bg-gradient-to-r from-red-950/50 via-orange-950/50 to-red-950/50 border-b border-red-900/30 overflow-hidden">
                        <div className="absolute inset-0 shimmer"></div>
                        <DialogTitle className="relative flex items-center gap-3 text-xl text-white">
                            <Radio className="w-6 h-6 text-red-500 animate-pulse" />
                            Live Kitchen Stream
                            <Sparkles className="w-5 h-5 text-yellow-400 animate-float" />
                        </DialogTitle>
                        {isLive && (
                            <div className="relative mt-2 flex items-center gap-4 text-sm text-gray-300">
                                <span className="flex items-center gap-2">
                                    <Clock className="w-4 h-4" />
                                    Streaming Now
                                </span>
                                <span className="flex items-center gap-2">
                                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                                    {viewerCount} watching
                                </span>
                            </div>
                        )}
                    </DialogHeader>
                    
                    <div
                        ref={containerRef}
                        className="relative bg-black"
                        onMouseEnter={() => setShowControls(true)}
                        onMouseLeave={() => setShowControls(false)}
                        onTouchStart={() => setShowControls(true)}
                    >
                        {/* Video container with aspect ratio */}
                        <div className="relative pt-[56.25%] bg-gradient-to-br from-gray-900 to-black overflow-hidden">
                            {/* Loading state with animated gradient */}
                            {isLoading && (
                                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-red-950/20 to-orange-950/20">
                                    <div className="relative">
                                        <div className="w-20 h-20 border-4 border-red-600/20 rounded-full"></div>
                                        <div className="absolute inset-0 w-20 h-20 border-4 border-transparent border-t-red-600 rounded-full animate-spin"></div>
                                        <ChefHat className="absolute inset-0 m-auto w-8 h-8 text-red-600 animate-pulse" />
                                    </div>
                                </div>
                            )}
                            
                            {/* YouTube player */}
                            <div
                                ref={playerRef}
                                id="youtube-player"
                                className="absolute inset-0 w-full h-full"
                                onClick={() => setShowControls(!showControls)}
                            ></div>

                            {/* Custom controls overlay */}
                            {!isLoading && (showControls || isMobile) && (
                                <div className="absolute inset-0 flex flex-col justify-between p-6 bg-gradient-to-t from-black/80 via-transparent to-black/40 pointer-events-none">
                                    {/* Top bar */}
                                    <div className="w-full flex justify-between items-start">
                                        {isLive ? (
                                            <div className="group flex items-center gap-3 bg-red-600/90 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg transition-all duration-300 hover:bg-red-600 hover:scale-105 hover:shadow-red-500/50">
                                                <div className="relative">
                                                    <div className="absolute inset-0 animate-pulse-ring rounded-full bg-white"></div>
                                                    <div className="w-2 h-2 bg-white rounded-full"></div>
                                                </div>
                                                <span className="uppercase tracking-wider">Live</span>
                                            </div>
                                        ) : (
                                            <div className="flex items-center gap-3 bg-gray-800/90 backdrop-blur-md text-gray-300 px-4 py-2 rounded-full text-sm font-medium shadow-lg">
                                                <X className="w-4 h-4" />
                                                <span className="uppercase tracking-wider">Offline</span>
                                            </div>
                                        )}
                                        
                                        {isLive && (
                                            <div className="bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full text-white text-sm flex items-center gap-2">
                                                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                                                {viewerCount} viewers
                                            </div>
                                        )}
                                    </div>

                                    {/* Bottom controls */}
                                    <div className="w-full flex justify-between items-center gap-4 pointer-events-auto">
                                        {/* Play/Pause button */}
                                        <button
                                            onClick={togglePlay}
                                            className="group relative w-14 h-14 md:w-12 md:h-12 flex items-center justify-center bg-white/10 backdrop-blur-md rounded-full text-white transition-all duration-300 hover:bg-white/20 hover:scale-110 hover:shadow-lg hover:shadow-white/20"
                                        >
                                            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-red-600/20 to-orange-600/20 scale-0 group-hover:scale-100 transition-transform duration-300"></div>
                                            {isPlaying ? 
                                                <Pause className="relative w-6 h-6 transition-transform duration-200" /> : 
                                                <Play className="relative w-6 h-6 transition-transform duration-200 translate-x-0.5" />
                                            }
                                        </button>

                                        <div className="flex items-center gap-3">
                                            {/* Mute button */}
                                            <button
                                                onClick={toggleMute}
                                                className="group relative w-10 h-10 md:w-9 md:h-9 flex items-center justify-center bg-white/10 backdrop-blur-md rounded-full text-white transition-all duration-300 hover:bg-white/20 hover:scale-110"
                                            >
                                                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-red-600/20 to-orange-600/20 scale-0 group-hover:scale-100 transition-transform duration-300"></div>
                                                {isMuted ? 
                                                    <VolumeX className="relative w-5 h-5" /> : 
                                                    <Volume2 className="relative w-5 h-5" />
                                                }
                                            </button>

                                            {/* Fullscreen button */}
                                            <button
                                                onClick={toggleFullscreen}
                                                className="group relative w-10 h-10 md:w-9 md:h-9 flex items-center justify-center bg-white/10 backdrop-blur-md rounded-full text-white transition-all duration-300 hover:bg-white/20 hover:scale-110"
                                            >
                                                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-red-600/20 to-orange-600/20 scale-0 group-hover:scale-100 transition-transform duration-300"></div>
                                                {isFullscreen ? 
                                                    <Minimize className="relative w-5 h-5" /> : 
                                                    <Maximize className="relative w-5 h-5" />
                                                }
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Enhanced status indicator */}
                        <div className="relative py-6 flex flex-col items-center bg-gradient-to-b from-black to-gray-900 overflow-hidden">
                            <div className="absolute inset-0 shimmer opacity-10"></div>
                            
                            {isLive ? (
                                <>
                                    <div className="relative flex items-center gap-3 bg-gradient-to-r from-red-600 to-orange-600 text-white px-8 py-4 rounded-full font-bold shadow-2xl animate-pulse glow mb-3">
                                        <Radio className="w-5 h-5" />
                                        <span className="text-lg uppercase tracking-wide">Live from the Kitchen</span>
                                    </div>
                                    <p className="text-gray-400 text-sm flex items-center gap-2">
                                        <ChefHat className="w-4 h-4 text-orange-400" />
                                        Our chefs are preparing today's specials
                                    </p>
                                </>
                            ) : (
                                <>
                                    <div className="relative flex items-center gap-3 bg-gradient-to-r from-gray-700 to-gray-800 text-gray-300 px-8 py-4 rounded-full font-medium shadow-xl mb-3">
                                        <X className="w-5 h-5" />
                                        <span className="text-lg">Currently Offline</span>
                                    </div>
                                    <p className="text-gray-500 text-sm">Check back during kitchen hours</p>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Enhanced footer */}
                    <div className="relative p-6 text-center bg-gradient-to-b from-gray-900 to-black border-t border-gray-800/50 overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-red-950/10 via-orange-950/10 to-red-950/10"></div>
                        <p className="relative text-gray-300 text-sm md:text-base mb-2">
                            Experience the magic behind your meal with our live kitchen broadcasts
                        </p>
                        <div className="relative flex items-center justify-center gap-4 text-xs text-gray-500">
                            <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                Daily 11AM-9PM
                            </span>
                            <span className="flex items-center gap-1">
                                <Sparkles className="w-3 h-3 text-yellow-400" />
                                Special Events
                            </span>
                        </div>
                        {isMobile && (
                            <p className="relative text-xs mt-3 text-gray-600">
                                Tap on the video to show/hide controls
                            </p>
                        )}
                    </div>
                </DialogContent>
            </Dialog>
        </>
    )
}