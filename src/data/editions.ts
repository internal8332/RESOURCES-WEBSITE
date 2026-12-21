export type EditionId = 'ananya' | 'internal';

export type VideoCategory = 'all' | 'aimbot' | 'ui' | 'tools' | 'module';

export interface VideoResource {
  id: string;
  title: string;
  category: Exclude<VideoCategory, 'all'>;
  url: string;
  episode: number;
}

export interface EditionConfig {
  id: EditionId;
  name: string;
  shortName: string;
  wordmarkFirst: string;
  wordmarkAccent: string;
  wordmarkLast: string;
  tagline: string;
  heroTitle: string;
  heroDescription: string;
  gateGreeting: string;
  youtubeChannelUrl: string;
  discordUrl: string;
  cardImage: string;
  heroImage: string;
  avatarImage: string;
  cardSubtitle: string;
  videos: VideoResource[];
}

export const ANANYA_HERO_ART = '/src/assets/images/alya_hero_backdrop_1797828085481.jpg';
export const ANANYA_CARD_ART = '/src/assets/images/alya_card_ananya_1797828086480.jpg';
export const ANANYA_AVATAR_ART = '/src/assets/images/alya_avatar_gate_1797828085300.jpg';

export const INTERNAL_HERO_ART = '/src/assets/images/internal_boy_hero_1797828641289.jpg';
export const INTERNAL_CARD_ART = '/src/assets/images/internal_boy_card_1797828640971.jpg';
export const INTERNAL_AVATAR_ART = '/src/assets/images/internal_boy_avatar_1797828641737.jpg';

// Exact 32 videos preserved from the original Internal X Cheats HTML file.
export const INTERNAL_VIDEOS: VideoResource[] = [

  { episode: 1, id: 'M48tRpOxYVM', title: 'Particles Effect', category: 'ui', url: 'https://shrinkme.click/PARTICLES-EFFECT' },
  { episode: 2, id: '9RZJCP2wMiw', title: 'Female Voice', category: 'ui', url: 'https://shrinkme.click/FEMALE-VOICE' },
  { episode: 3, id: 'G0lw3zslQGU', title: 'Keybinding', category: 'tools', url: 'https://shrinkme.click/KEYBINDING' },
  { episode: 4, id: '1rroRv8v-UE', title: 'Notification System', category: 'ui', url: 'https://shrinkme.click/NOTIFICATION' },
  { episode: 5, id: 'kV9qY3aEXpo', title: 'Colour Change', category: 'ui', url: 'https://shrinkme.click/COLOUR-CHANGE' },
  { episode: 6, id: 'Ua-4JbQXE8M', title: 'How to Change DLL Name', category: 'tools', url: 'https://shrinkme.click/HOW-TO-CHANGE-DLL-NAME' },
  { episode: 7, id: 'oJBZjhR5MdQ', title: 'Camera On / Off', category: 'tools', url: 'https://shrinkme.click/CAMERA-ON-OFF' },
  { episode: 8, id: 'kEIhdx2F7Ls', title: 'Login Page', category: 'ui', url: 'https://shrinkme.click/LOGIN-PAGE' },
  { episode: 9, id: '-FSJSTopTgQ', title: 'Sections Layout', category: 'ui', url: 'https://shrinkme.click/SECTIONS' },
  { episode: 10, id: 'IP7_UQ3GezQ', title: 'DLL Injector', category: 'tools', url: 'https://shrinkme.click/DLL-INJECTOR' },
  { episode: 11, id: 'LRDEAAJcPM4', title: 'Aimbot Neck', category: 'aimbot', url: 'https://shrinkme.click/AIMBOT-NECK' },
  { episode: 12, id: '9RJrUr_LBFU', title: 'Aimbot AI', category: 'aimbot', url: 'https://shrinkme.click/AIMBOT-AI' },
  { episode: 13, id: '05P35reiUCM', title: 'Aimbot On / Off', category: 'aimbot', url: 'https://shrinkme.click/AIMBOT-ON-OFF' },
  { episode: 14, id: 'dXNXc1P1XXk', title: 'Protect Panel', category: 'module', url: 'https://shrinkme.click/PROTECT-PANEL' },
  { episode: 15, id: '-u1tShCE0Xs', title: 'Sniper Fix OB53', category: 'tools', url: 'https://shrinkme.click/SNIPER-FIX-OB53' },
  { episode: 16, id: 'm50heK3jAWU', title: 'Aimbot OB53', category: 'aimbot', url: 'https://shrinkme.click/AIMBOT-OB53' },
  { episode: 17, id: 'LelZb8_jhK0', title: 'Birthday Special', category: 'ui', url: 'https://shrinkme.click/BDAY-SPECIAL' },
  { episode: 18, id: 'mafyGTfLkD8', title: 'BS Root', category: 'module', url: 'https://shrinkme.click/BS-ROOT' },
  { episode: 19, id: '9h-G5JsWWB4', title: 'How to Dump', category: 'tools', url: 'https://shrinkme.click/HOW-TO-DUMP' },
  { episode: 20, id: 'DKV_grZYgYc', title: 'Offsets Guide', category: 'tools', url: 'https://shrinkme.click/OFFSETS' },
  { episode: 21, id: 'bbwDzSWR1MA', title: 'IDA Pro Setup', category: 'tools', url: 'https://shrinkme.click/IDA-PRO' },
  { episode: 22, id: 'bOkFLpfWkH0', title: 'Aimbot AI v2', category: 'aimbot', url: 'https://shrinkme.click/AIMBOTAI' },
  { episode: 23, id: 'x-Xx8ikMAaI', title: 'Aimbot OB55', category: 'aimbot', url: 'https://shrinkme.click/AIMBOT-OB55' },
];

// Ready for Ananya X Cheats videos whenever the user shares them.
export const ANANYA_VIDEOS: VideoResource[] = [];

export const EDITIONS: Record<EditionId, EditionConfig> = {
  ananya: {
    id: 'ananya',
    name: 'ANANYA X CHEATS',
    shortName: 'Ananya X',
    wordmarkFirst: 'ANANYA',
    wordmarkAccent: 'X',
    wordmarkLast: 'CHEATS',
    tagline: 'Alya Winter Edition',
    heroTitle: 'Ananya Panel Making Series',
    heroDescription:
      'Dedicated hub for Ananya X Cheats tutorials and downloadable project files. New videos will appear right here as soon as they are added.',
    gateGreeting:
      'Welcome to the Ananya X Cheats community. Subscribe to the YouTube channel below to unlock this edition.',
    youtubeChannelUrl: 'https://www.youtube.com/@internalxcheat?sub_confirmation=1',
    discordUrl: 'https://discord.gg/3JvJSsJkh7',
    cardImage: ANANYA_CARD_ART,
    heroImage: ANANYA_HERO_ART,
    avatarImage: ANANYA_AVATAR_ART,
    cardSubtitle: 'Alya Edition · New Series Hub',
    videos: ANANYA_VIDEOS,
  },
  internal: {
    id: 'internal',
    name: 'INTERNAL X CHEATS',
    shortName: 'Internal X',
    wordmarkFirst: 'INTERNAL',
    wordmarkAccent: 'X',
    wordmarkLast: 'CHEATS',
    tagline: 'Panel Series Pro Max',
    heroTitle: 'Panel Making Series',
    heroDescription:
      'Browse the complete Internal X Cheats tutorial library with instant YouTube playback and direct resource links for every episode.',
    gateGreeting:
      'Welcome to the Internal X Cheats community. Subscribe to the YouTube channel below to continue.',
    youtubeChannelUrl: 'https://www.youtube.com/@internalxcheat?sub_confirmation=1',
    discordUrl: 'https://discord.gg/3JvJSsJkh7',
    cardImage: INTERNAL_CARD_ART,
    heroImage: INTERNAL_HERO_ART,
    avatarImage: INTERNAL_AVATAR_ART,
    cardSubtitle: `Blue Winter Edition · ${INTERNAL_VIDEOS.length} Videos`,
    videos: INTERNAL_VIDEOS,
  },
};

export const CATEGORY_LABELS: { id: VideoCategory; label: string }[] = [
  { id: 'all', label: 'All Episodes' },
  { id: 'aimbot', label: 'Aimbot' },
  { id: 'ui', label: 'UI & Effects' },
  { id: 'tools', label: 'Tools & Guides' },
  { id: 'module', label: 'Modules & Bypass' },
];
