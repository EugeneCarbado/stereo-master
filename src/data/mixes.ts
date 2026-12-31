/** The mixes listed on the Mixes page, newest first. */
export type Mix = {
  title: string;
  date: string;
  /** The track's page on SoundCloud. */
  url: string;
  cover: string;
  /** The account it was first posted on, if it is a repost. */
  repostFrom?: string;
};

export const mixes: Mix[] = [
  {
    title: "Spring Mix",
    date: "24 Apr 2024",
    url: "https://soundcloud.com/stereo-master/jamie-mix-24-04-2024",
    cover: "/covers/spring-mix.jpg",
  },
  {
    title: "Sonic Sounds Vol. 2",
    date: "18 Jan 2024",
    url: "https://soundcloud.com/stereo-master/sonic-sounds-vol-2-18-01-2024",
    cover: "/covers/sonic-sounds-vol-2.jpg",
  },
  {
    title: "Vanishing Point",
    date: "21 Aug 2023",
    url: "https://soundcloud.com/user-612196404/vanishing-point-w-stereo",
    cover: "/covers/vanishing-point.jpg",
    repostFrom: "NTS 2023",
  },
  {
    title: "Sonic Sounds Mix",
    date: "21 Jun 2023",
    url: "https://soundcloud.com/stereo-master/sonic-sounds-mix-21-06-2023",
    cover: "/covers/sonic-sounds-mix.jpg",
  },
];
