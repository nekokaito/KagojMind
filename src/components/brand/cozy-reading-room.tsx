import Image from "next/image";
import { KagojMindLogo } from "@/components/brand/kagojmind-logo";

/** Decorative reading nook, with the existing brand mascot kept intact. */
export function CozyReadingRoom() {
  return (
    <div aria-hidden="true" className="relative isolate mx-auto aspect-[640/420] w-full max-w-[640px] overflow-hidden rounded-2xl">
      <Image
        src="/brand/cozy-reading-room.svg"
        alt=""
        fill
        sizes="(max-width: 768px) 90vw, 640px"
        className="object-contain dark:brightness-[0.78]"
        unoptimized
      />
      <div className="absolute left-[32%] top-[24%] w-[34%] -rotate-6">
        <KagojMindLogo size={220} className="h-auto w-full" />
      </div>
    </div>
  );
}
