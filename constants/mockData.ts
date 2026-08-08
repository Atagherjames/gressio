import { VideoItem } from '@/types/video';

export const COURSE_VIDEOS: VideoItem[] = [
  { id: 1, title: 'House of the Dragon', sub: 'Epic fantasy series', time: '1:02:15', views: '2M views . 1 day ago', source: require('@/assets/videos/HOUSE_OF_THE_DRAGON.mp4') },
  { id: 2, title: 'Ronaldo The GOAT', sub: 'Best goals compilation', time: '10:05', views: '15M views . 1 month ago', source: require('@/assets/videos/RONALDO_THE_GOAT.mp4') },
  { id: 3, title: 'Scorpion vs Sub-Zero', sub: 'Mortal Kombat Fight', time: '05:30', views: '500K views . 5 days ago', source: require('@/assets/videos/SCORPION_VS_SUB-ZERO.mp4') },
  { id: 4, title: 'Welcome to UNIJOS', sub: '0724 Campus updates', time: '08:45', views: '12.4K views . 2 weeks ago', source: require('@/assets/videos/0724.mp4') }
];
