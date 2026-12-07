import Image from "next/image";
import { KagojMindLogo } from "@/components/brand/kagojmind-logo";

export function LandingReadingNook() {
  return (
    <div aria-hidden="true" className="relative isolate aspect-[780/520] w-full">
      <Image src="/brand/landing-reading-nook.svg" alt="" fill unoptimized sizes="(max-width: 1023px) 95vw, 780px" className="object-contain dark:brightness-75" />
      <div className="absolute left-[36%] top-[25%] z-10 w-[34%] -rotate-6">
        <KagojMindLogo size={300} className="h-auto w-full" />
      </div>
    </div>
  );
}
