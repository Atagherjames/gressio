import CommunityIcon from '@/components/icons/Community';
import HomeIcon from '@/components/icons/Home';
import MySpaceIcon from '@/components/icons/MySpace';
import PlayIcon from '@/components/icons/Play';

export const TAB_SCREENS = [
    { name: 'index', title: 'HOME', icon: HomeIcon },
    { name: 'space', title: 'MY SPACE', icon: MySpaceIcon },
    { name: 'material', title: 'STUDY', isCenter: true },
    { name: 'clips', title: 'PLAY', icon: PlayIcon },
    { name: 'community', title: 'COMMUNITY', icon: CommunityIcon },
];


export const SHARED_SCREENS = [
    'notification',
    'profile',
    '(advert)',
    'news/index',
    'news/[id]',
    'edit-profile',
    '(marketplace)',
    'studyai',
    'downloads',
    'courses',
    'answer-pq',
    'add-course',
    'course-outline'
];

export const PAGES_TO_HIDE_TAB_BAR = [
    '[chat]',
    '[group]',
    'meeting',
    'videocall',
    'incoming',
    'paid-details',
    'create-trend',
    'clips',
    'post',
    'create',
    'news',
];
