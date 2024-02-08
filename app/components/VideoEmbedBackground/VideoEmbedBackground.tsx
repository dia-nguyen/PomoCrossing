"use client";
const VIDEO_BG_URL = process.env.VIDEO_BG_URL;

export default function VideoEmbedBackground(){

  return (
     <div className="fixed top-0 left-0 w-screen h-screen z-[-1]">
      <video className="w-full h-full absolute inset-0 object-cover" key="cherry-blossom" loop autoPlay muted>
        <source src={`${VIDEO_BG_URL}/golden-sea.mp4`}  type="video/mp4" />
      </video>
    </div>
  )
}
