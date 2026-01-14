"use client";

import { CldVideoPlayer } from "next-cloudinary";
import "next-cloudinary/dist/cld-video-player.css";

export default function VideoPlayer() {
  return (
    <CldVideoPlayer
      width={900}
      height={506}
      src="https://res.cloudinary.com/dvnyzzj3m/video/upload/v1768403113/Woman_Enjoys_Sweet_Laddu_Bite_i2vsjo.mp4"
      controls
      autoplay={false}
      muted={false}
    />
  );
}
