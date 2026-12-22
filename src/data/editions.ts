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
  { episode: 1, id: 'RA1jhnu4fks', title: 'Module Part 2', category: 'module', url: 'https://www.mediafire.com/file/exqwmekcyl9kzuz/Module+PART+2.rar/file' },
  { episode: 2, id: 'sJwiOQO9ueg', title: 'Chams Menu', category: 'ui', url: 'https://shrinkme.click/CHAMS-MENU' },
  { episode: 3, id: 'oSay9eFOauw', title: 'Module Pack', category: 'module', url: 'https://www.mediafire.com/file/2gox181lr3t3x26/Module.rar/file' },
  { episode: 4, id: 'EsBd5OT7dlQ', title: 'UI Hider', category: 'ui', url: 'https://shrinkme.click/UI-HIDER' },
  { episode: 5, id: 'ksTVDIxc-AE', title: 'Aimbot Body', category: 'aimbot', url: 'https://shrinkme.click/AIMBOT-BODY' },
  { episode: 6, id: 'evbuY3QC83A', title: 'Bypass Method', category: 'module', url: 'https://shrinkme.click/BYPASS-METHOD' },
  { episode: 7, id: 'cvVBdVPQFFc', title: 'Aimbot Head', category: 'aimbot', url: 'https://shrinkme.click/AIMBOT-HEAD' },
  { episode: 8, id: 'M48tRpOxYVM', title: 'Particles Effect', category: 'ui', url: 'https://shrinkme.click/PARTICLES-EFFECT' },
  { episode: 9, id: '9RZJCP2wMiw', title: 'Female Voice', category: 'ui', url: 'https://shrinkme.click/FEMALE-VOICE' },
  { episode: 10, id: 'G0lw3zslQGU', title: 'Keybinding', category: 'tools', url: 'https://shrinkme.click/KEYBINDING' },
  { episode: 11, id: '1rroRv8v-UE', title: 'Notification System', category: 'ui', url: 'https://shrinkme.click/NOTIFICATION' },
  { episode: 12, id: 'kV9qY3aEXpo', title: 'Colour Change', category: 'ui', url: 'https://shrinkme.click/COLOUR-CHANGE' },
  { episode: 13, id: 'Ua-4JbQXE8M', title: 'How to Change DLL Name', category: 'tools', url: 'https://shrinkme.click/HOW-TO-CHANGE-DLL-NAME' },
  { episode: 14, id: 'oJBZjhR5MdQ', title: 'Camera On / Off', category: 'tools', url: 'https://shrinkme.click/CAMERA-ON-OFF' },
  { episode: 15, id: 'kEIhdx2F7Ls', title: 'Login Page', category: 'ui', url: 'https://shrinkme.click/LOGIN-PAGE' },
  { episode: 16, id: '-FSJSTopTgQ', title: 'Sections Layout', category: 'ui', url: 'https://shrinkme.click/SECTIONS' },
  { episode: 17, id: 'IP7_UQ3GezQ', title: 'DLL Injector', category: 'tools', url: 'https://shrinkme.click/DLL-INJECTOR' },
  { episode: 18, id: 'LRDEAAJcPM4', title: 'Aimbot Neck', category: 'aimbot', url: 'https://shrinkme.click/AIMBOT-NECK' },
  { episode: 19, id: 'b_9Y9ZWctbc', title: 'Discord Community', category: 'tools', url: 'https://discord.gg/3JvJSsJkh7' },
  { episode: 20, id: '9RJrUr_LBFU', title: 'Aimbot AI', category: 'aimbot', url: 'https://shrinkme.click/AIMBOT-AI' },
  { episode: 21, id: '05P35reiUCM', title: 'Aimbot On / Off', category: 'aimbot', url: 'https://shrinkme.click/AIMBOT-ON-OFF' },
  { episode: 22, id: 'dXNXc1P1XXk', title: 'Protect Panel', category: 'module', url: 'https://shrinkme.click/PROTECT-PANEL' },
  { episode: 23, id: '-u1tShCE0Xs', title: 'Sniper Fix OB53', category: 'tools', url: 'https://shrinkme.click/SNIPER-FIX-OB53' },
  { episode: 24, id: 'm50heK3jAWU', title: 'Aimbot OB53', category: 'aimbot', url: 'https://shrinkme.click/AIMBOT-OB53' },
  { episode: 25, id: 'LelZb8_jhK0', title: 'Birthday Special', category: 'ui', url: 'https://shrinkme.click/BDAY-SPECIAL' },
  { episode: 26, id: 'mafyGTfLkD8', title: 'BS Root', category: 'module', url: 'https://shrinkme.click/BS-ROOT' },
  { episode: 27, id: '9h-G5JsWWB4', title: 'How to Dump', category: 'tools', url: 'https://shrinkme.click/HOW-TO-DUMP' },
  { episode: 28, id: 'DKV_grZYgYc', title: 'Offsets Guide', category: 'tools', url: 'https://shrinkme.click/OFFSETS' },
  { episode: 29, id: 'bbwDzSWR1MA', title: 'IDA Pro Setup', category: 'tools', url: 'https://shrinkme.click/IDA-PRO' },
  { episode: 30, id: 'vzqfVA582v4', title: 'Aimbot OB54', category: 'aimbot', url: 'https://shrinkme.click/AIMBOT-OB54' },
  { episode: 31, id: 'bOkFLpfWkH0', title: 'Aimbot AI v2', category: 'aimbot', url: 'https://shrinkme.click/AIMBOTAI' },
  { episode: 32, id: 'x-Xx8ikMAaI', title: 'Aimbot OB55', category: 'aimbot', url: 'https://shrinkme.click/AIMBOT-OB55' },
];

// Ananya X Cheats videos
export const ANANYA_VIDEOS: VideoResource[] = [
  { episode: 1, id: 'Q3eHvyRbcsU', title: 'Episode 01', category: 'aimbot', url: 'https://shrinkme.click/AIMBOT-OB56' },
];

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
      'Browse the Ananya X Cheats tutorial library with instant YouTube playback and direct resource links for every episode.',
    gateGreeting:
      'Welcome to the Ananya X Cheats community. Subscribe to the YouTube channel below to unlock this edition.',
    youtubeChannelUrl: 'https://www.youtube.com/@internalxcheat?sub_confirmation=1',
    discordUrl: 'https://discord.gg/3JvJSsJkh7',
    cardImage: ANANYA_CARD_ART,
    heroImage: ANANYA_HERO_ART,
    avatarImage: ANANYA_AVATAR_ART,
    cardSubtitle: `Alya Edition · ${ANANYA_VIDEOS.length} ${ANANYA_VIDEOS.length === 1 ? 'Video' : 'Videos'}`,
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
