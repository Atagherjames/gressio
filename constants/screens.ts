import CommunityIcon from '@/components/icons/Community';
import HomeIcon from '@/components/icons/Home';
import MySpaceIcon from '@/components/icons/MySpace';
import ProfileIcon from '@/components/icons/Profile';

export const TAB_SCREENS = [
    { name: 'index', title: 'HOME', icon: HomeIcon },
    { name: 'space', title: 'MY SPACE', icon: MySpaceIcon },
    { name: 'material', title: 'STUDY', isCenter: true },
    { name: 'community', title: 'COMMUNITY', icon: CommunityIcon },
    { name: 'profile', title: 'PROFILE', icon: ProfileIcon },
];


export const SHARED_SCREENS = [
    'notification',
    'clips',
    '(advert)',
    'news/index',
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
];
