import type { Platform } from "@/components/PlatformIcon";

export const booking = {
  email: "stereomaster@info.com",
  // Placeholder address. Set to false once the real one is in, and it becomes
  // a link that opens an email.
  isPlaceholder: true,
};

export const links: { platform: Platform; label: string; href: string }[] = [
  { platform: "linktree", label: "Linktree", href: "https://linktr.ee/stereo_master" },
  { platform: "residentAdvisor", label: "Resident Advisor", href: "https://ra.co/dj/stereomaster" },
  { platform: "soundcloud", label: "SoundCloud", href: "https://soundcloud.com/stereo-master" },
];
