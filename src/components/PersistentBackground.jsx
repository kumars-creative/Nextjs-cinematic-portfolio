"use client";

import dynamic from "next/dynamic";

const VideoScrub = dynamic(() => import("@/components/VideoScrub"), { ssr: false });

export default function PersistentBackground() {
  return <VideoScrub />;
}
