/** The mixes listed on the Mixes page, newest first. */
export type Mix = {
  title: string;
  details: string;
  /** The track's page on SoundCloud. */
  url: string;
  cover: string;
  repost?: boolean;
};

export const mixes: Mix[] = [
  {
    title: "Spring Mix",
    details: "24 Apr 2024 · 60 min",
    url: "https://soundcloud.com/stereo-master/jamie-mix-24-04-2024",
    cover: "/covers/spring-mix.jpg",
  },
  {
    title: "Sonic Sounds Vol. 2",
    details: "18 Jan 2024 · 62 min",
    url: "https://soundcloud.com/stereo-master/sonic-sounds-vol-2-18-01-2024",
    cover: "/covers/sonic-sounds-vol-2.jpg",
  },
  {
    title: "Vanishing Point",
    details: "NTS 2023 · 21 Aug 2023 · 60 min",
    url: "https://soundcloud.com/user-612196404/vanishing-point-w-stereo",
    cover: "/covers/vanishing-point.jpg",
    repost: true,
  },
  {
    title: "Sonic Sounds Mix",
    details: "21 Jun 2023 · 64 min",
    url: "https://soundcloud.com/stereo-master/sonic-sounds-mix-21-06-2023",
    cover: "/covers/sonic-sounds-mix.jpg",
  },
];
