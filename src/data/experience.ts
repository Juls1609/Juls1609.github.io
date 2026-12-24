import type { ProjectLink } from './projects';

type ExperienceItem = {
  label: string;
  title: string;
  text: string;
  links?: ProjectLink[];
};

export const experience: { intro: string; items: ExperienceItem[] } = {
  intro:
    'I am a data scientist in the Complex Systems group at Universidad Rey Juan Carlos in Madrid, supervised by Professor Javier M. Buldú.',
  items: [
    {
      label: 'Club analytics · 2025',
      title: 'Club performance dashboards',
      text: 'Built a Streamlit platform for CF Fuenlabrada, Athletic Club Femenino and DUX Logroño, working closely with team managers. It tracks teams and rivals across seasons and creates PDF reports for coaches.',
    },
    {
      label: 'Fan engagement · 2025',
      title: "FutBot on Barça's Discord",
      text: "Helped develop the bot that posts live match updates in FC Barcelona's official Discord channel, using Opta event data.",
      links: [
        { label: 'FC Barcelona', url: 'https://www.fcbarcelona.com/en/club/news/4406085/fc-barcelona-enhances-discord-experience-with-football-chatbot-during-live-games' },
        { label: 'Mundo Deportivo (Spanish)', url: 'https://www.mundodeportivo.com/futbol/fc-barcelona/20251120/1002572784/futbot-nueva-incorporacion-barca-canal-discord.html' },
        { label: 'Discord channel', url: 'https://discord.gg/93aPQUSn3j' },
      ],
    },
    {
      label: 'Research · 2025–2026',
      title: 'Skeletal tracking research',
      text: 'Analysed 3D skeletal tracking from a LALIGA match, a limited-access dataset, to study how players hold their heads on and off the ball. Published in Intelligent Sports and Health.',
      links: [{ label: 'Read the paper', url: 'https://www.sciencedirect.com/science/article/pii/S3050544526000423' }],
    },
  ],
};

export const talks = [
  { date: '29 June 2026', event: 'BF Sports Bootcamp', organiser: 'Organised by BF Sport' },
  { date: '21 May 2026', event: 'Football Analytics Workshop', organiser: 'Organised by Universidad Rey Juan Carlos and LALIGA' },
];
