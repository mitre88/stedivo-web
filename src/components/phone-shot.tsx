import Image from "next/image";
import {cn} from "@/lib/utils";

export function PhoneShot({
  src,
  alt,
  priority = false,
  className
}: {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("phone-frame", className)}>
      <Image
        src={src}
        alt={alt}
        width={1320}
        height={2868}
        sizes="(max-width: 640px) 72vw, 360px"
        priority={priority}
        className="h-auto w-full"
      />
    </div>
  );
}
