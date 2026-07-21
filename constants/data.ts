import { Question } from '@/types/screen';

/** 3 days in milliseconds — forces periodic re-authentication while staying within 7-day JWT limits */
export const INACTIVITY_TIMEOUT = 3 * 24 * 60 * 60 * 1000;

export const pagesToHideTabBar = ['[chat]', '[group]', 'meeting', 'videocall', 'incoming'];

export const CAMPUSES = [
  'UNIVERSITY OF JOS',
  'UNIVERSITY OF IBADAN',
  'UNIVERSITY OF LAGOS',
  'OBAFEMI AWOLOWO UNIVERSITY',
  'AHMADU BELLO UNIVERSITY',
  'UNIVERSITY OF NIGERIA, NSUKKA',
  'UNIVERSITY OF ILORIN',
  'UNIVERSITY OF BENIN',
  'UNIVERSITY OF ABUJA',
  'UNIVERSITY OF PORT HARCOURT',
  'FEDERAL UNIVERSITY OF TECHNOLOGY, AKURE',
  'FEDERAL UNIVERSITY OF TECHNOLOGY, MINNA',
  'FEDERAL UNIVERSITY OF TECHNOLOGY, OWERRI',
  'UNIVERSITY OF CALABAR',
  'UNIVERSITY OF UYO',
  'BAYERO UNIVERSITY KANO',
  'NNAMDI AZIKIWE UNIVERSITY',
  'USMANU DANFODIYO UNIVERSITY',
  'UNIVERSITY OF MAIDUGURI',
  'FEDERAL UNIVERSITY OF AGRICULTURE, ABEOKUTA',
  'MICHAEL OKPARA UNIVERSITY OF AGRICULTURE',
  'UNIVERSITY OF AGRICULTURE, MAKURDI',
  'FEDERAL UNIVERSITY, LOKOJA',
  'FEDERAL UNIVERSITY, LAFIA',
  'FEDERAL UNIVERSITY, KASHERE',
  'FEDERAL UNIVERSITY, WUKARI',
  'FEDERAL UNIVERSITY, DUTSIN-MA',
  'FEDERAL UNIVERSITY, DUTSE',
  'FEDERAL UNIVERSITY, NDUFU-ALIKE',
  'FEDERAL UNIVERSITY, OYE-EKITI',
  'FEDERAL UNIVERSITY, OTUOKE',
  'FEDERAL UNIVERSITY, GASHUA',
  'FEDERAL UNIVERSITY, GUSAU',
  'FEDERAL UNIVERSITY, BIRNIN KEBBI',
  'NATIONAL OPEN UNIVERSITY OF NIGERIA',
  'NIGERIAN DEFENCE ACADEMY',
  'POLICE ACADEMY WUDIL',
  'AIR FORCE INSTITUTE OF TECHNOLOGY',
  'YABA COLLEGE OF TECHNOLOGY',
  'LAGOS STATE UNIVERSITY',
  'KADUNA STATE UNIVERSITY',
  'KANO UNIVERSITY OF SCIENCE AND TECHNOLOGY',
  'KWARA STATE UNIVERSITY',
  'KOGI STATE UNIVERSITY',
  'BENUE STATE UNIVERSITY',
  'ENUGU STATE UNIVERSITY OF SCIENCE AND TECHNOLOGY',
  'RIVERS STATE UNIVERSITY',
  'DELTA STATE UNIVERSITY',
  'EDO STATE UNIVERSITY',
  'AMBROSE ALLI UNIVERSITY',
  'ONDO STATE UNIVERSITY OF SCIENCE AND TECHNOLOGY',
  'EKITI STATE UNIVERSITY',
  'OSUN STATE UNIVERSITY',
  'OLABISI ONABANJO UNIVERSITY',
  'TAI SOLARIN UNIVERSITY OF EDUCATION',
  'IGNATIUS AJURU UNIVERSITY OF EDUCATION',
  'COVENANT UNIVERSITY',
  'BABCOCK UNIVERSITY',
  'AFE BABALOLA UNIVERSITY',
  'BOWEN UNIVERSITY',
  'REDEEMERS UNIVERSITY',
  'BELLS UNIVERSITY OF TECHNOLOGY',
  'LEAD CITY UNIVERSITY',
  'BINGHAM UNIVERSITY',
  'BAZE UNIVERSITY',
  'NILE UNIVERSITY OF NIGERIA',
  'PAN-ATLANTIC UNIVERSITY',
  'IGBINEDION UNIVERSITY',
  'MADONNA UNIVERSITY',
  'AL-HIKMAH UNIVERSITY',
  'AMERICAN UNIVERSITY OF NIGERIA',
  'PAUL UNIVERSITY',
  'RENAISSANCE UNIVERSITY',
  'SALEM UNIVERSITY',
  'CALEB UNIVERSITY',
  'JOSEPH AYO BABALOLA UNIVERSITY',
  'FOUNTAIN UNIVERSITY',
  'VERITAS UNIVERSITY',
  'WESTERN DELTA UNIVERSITY',
  'CRAWFORD UNIVERSITY',
  'AJAYI CROWTHER UNIVERSITY'
];
export const FACULTIES = [
  'AGRICULTURE', 
  'ARTS', 
  'BASIC MEDICAL SCIENCES',
  'CLINICAL SCIENCES',
  'COMMUNICATION AND INFORMATION SCIENCES',
  'DENTISTRY',
  'EDUCATION', 
  'ENGINEERING', 
  'ENVIRONMENTAL SCIENCES',
  'LAW', 
  'LIFE SCIENCES',
  'MANAGEMENT SCIENCES',
  'MEDICAL SCIENCES', 
  'PHARMACY',
  'PHYSICAL SCIENCES',
  'PUBLIC HEALTH',
  'SCIENCE', 
  'SOCIAL SCIENCE', 
  'TECHNOLOGY',
  'VETERINARY MEDICINE'
];

export const DEPARTMENTS = [
  'ACCOUNTING',
  'ADULT EDUCATION',
  'AGRICULTURAL ECONOMICS',
  'AGRICULTURAL EXTENSION',
  'AGRONOMY',
  'ANATOMY',
  'ANIMAL SCIENCE',
  'ARCHITECTURE',
  'BANKING AND FINANCE',
  'BIOCHEMISTRY',
  'BIOMEDICAL ENGINEERING',
  'BOTANY',
  'BUILDING',
  'BUSINESS ADMINISTRATION',
  'CHEMICAL ENGINEERING',
  'CIVIL ENGINEERING',
  'COMPUTER ENGINEERING',
  'COMPUTER SCIENCE',
  'CROP PROTECTION',
  'DENTISTRY',
  'ECONOMICS',
  'EDUCATIONAL MANAGEMENT',
  'ELECTRICAL ENGINEERING',
  'ENGLISH',
  'ESTATE MANAGEMENT',
  'FINE AND APPLIED ARTS',
  'FOOD SCIENCE AND TECHNOLOGY',
  'GEOGRAPHY',
  'GEOLOGY',
  'GUIDANCE AND COUNSELING',
  'HISTORY',
  'INDUSTRIAL CHEMISTRY',
  'INTERNATIONAL RELATIONS',
  'LAW',
  'LINGUISTICS AND NIGERIAN LANGUAGES',
  'MARKETING',
  'MASS COMMUNICATION',
  'MATHEMATICS',
  'MECHANICAL ENGINEERING',
  'MEDICAL LABORATORY SCIENCE',
  'MEDICINE AND SURGERY',
  'METALLURGICAL AND MATERIALS ENGINEERING',
  'MICROBIOLOGY',
  'MUSIC',
  'NURSING',
  'OPTOMETRY',
  'PETROLEUM ENGINEERING',
  'PHARMACY',
  'PHILOSOPHY',
  'PHYSICS',
  'PHYSIOLOGY',
  'POLITICAL SCIENCE',
  'PSYCHOLOGY',
  'PUBLIC ADMINISTRATION',
  'PUBLIC HEALTH',
  'QUANTITY SURVEYING',
  'RADIOGRAPHY',
  'RELIGIOUS STUDIES',
  'SOCIOLOGY',
  'SPECIAL EDUCATION',
  'SURVEYING AND GEOINFORMATICS',
  'SYSTEMS ENGINEERING',
  'THEATRE ARTS',
  'URBAN AND REGIONAL PLANNING',
  'VETERINARY MEDICINE',
  'ZOOLOGY'
];

export const NIGERIAN_STATES = [
  'ABIA', 'ADAMAWA', 'AKWA IBOM', 'ANAMBRA', 'BAUCHI', 'BAYELSA', 'BENUE', 
  'BORNO', 'CROSS RIVER', 'DELTA', 'EBONYI', 'EDO', 'EKITI', 'ENUGU', 
  'FCT - ABUJA', 'GOMBE', 'IMO', 'JIGAWA', 'KADUNA', 'KANO', 'KATSINA', 
  'KEBBI', 'KOGI', 'KWARA', 'LAGOS', 'NASARAWA', 'NIGER', 'OGUN', 'ONDO', 
  'OSUN', 'OYO', 'PLATEAU', 'RIVERS', 'SOKOTO', 'TARABA', 'YOBE', 'ZAMFARA'
];

export const mockCommunities = [
  {
    id: 'unijos',
    name: 'Unijos Community',
    members: 2569,
    avatar: require('@/assets/images/Avatar.png'),
  },
  {
    id: 'abu-zaria',
    name: 'ABU Zaria Community',
    members: 1469,
    avatar: require('@/assets/images/Avatar.png'),
  },
  {
    id: 'bida-poly',
    name: 'Bida Poly Community',
    members: 1503,
    avatar: require('@/assets/images/Avatar.png'),
  },
  {
    id: 'lautech',
    name: 'LAUTECH Community',
    members: 5090,
    avatar: require('@/assets/images/Avatar.png'),
  },
];


export const mockQuestions: Question[] = [
  {
    id: '1',
    text: 'What field connects both Biology and Computer Science?',
    options: [
      { id: 'A', text: 'Innovation' },
      { id: 'B', text: 'Chemistry' },
      { id: 'C', text: 'Art' },
      { id: 'D', text: 'History' },
    ],
    correctId: 'A',
  },
  {
    id: '2',
    text: 'Which of these is part of what’s inside the Gressio Science video?',
    options: [
      { id: 'A', text: 'Student success stories' },
      { id: 'B', text: 'Quick tour of top science departments' },
      { id: 'C', text: 'Campus events and sports' },
      { id: 'D', text: 'Job interview tips' },
    ],
    correctId: 'B',
  },
  {
    id: '3',
    text: 'Which skill is MOST important for planning a science project?',
    options: [
      { id: 'A', text: 'Curiosity' },
      { id: 'B', text: 'Ignoring data' },
      { id: 'C', text: 'Copying others’ work' },
      { id: 'D', text: 'Guessing without testing' },
    ],
    correctId: 'A',
  },
];


export const courses = [
  {
    id: '1',
    title: 'Data Management',
    image: require('@/assets/images/courseone.jpg'),
    label: 'See Course',
    videoUrl:
      'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    // thumbnailUri: 'https://...' // optional, if you ever pre-generate thumbs
  },
  {
    id: '2',
    title: 'Data Management',
    image: require('@/assets/images/coursetwo.jpg'),
    label: 'See Course',
    videoUrl:
      'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  },
  {
    id: '3',
    title: 'Data Management',
    image: require('@/assets/images/coursethree.jpg'),
    label: 'See Course',
    videoUrl:
      'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  },
  {
    id: '4',
    title: 'Data Management',
    image: require('@/assets/images/coursefour.jpg'),
    label: 'See Course',
    videoUrl:
      'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  },
];


export const steps = [
  { label: 'INTRO', time: '00:00–01:35' },
  { label: 'Step 1', time: '01:36–04:10' },
  { label: 'Step 2', time: '04:11–07:20' },
  { label: 'Step 3', time: '07:21–10:00' },
  { label: 'Step 4', time: '10:01–12:30' },
];

export const profileData = {
  username: 'JOHNSON SARAH',
  bio: 'Bio',
  followers: 267,
  following: 26700,
  likes: 206700,
  profilePic: require('@/assets/images/profile.png'),
  clips: [
    { id: '1', image: require('@/assets/images/podtwo.png') },
    { id: '2', image: require('@/assets/images/podone.png') },
    { id: '3', image: require('@/assets/images/podthree.png') },
    { id: '4', image: require('@/assets/images/profile.png') }
  ],
  posts: [
    {
      id: '1',
      profileImg: require('@/assets/images/profile.png'),
      username: 'JOHNSON SARAH',
      handle: '@rahson',
      text: 'Lorem ipsum id aenean aliquet lectus mi eu augue ut volutpat...',
      images: [
        require('@/assets/images/podtwo.png'),
        require('@/assets/images/podtwo.png'),
        require('@/assets/images/podtwo.png'),
        require('@/assets/images/podtwo.png'),
      ],
    },
    {
      id: '2',
      profileImg: require('@/assets/images/profile.png'),
      username: 'JOHNSON SARAH',
      handle: '@rahson',
      text: 'Another example post with different text and images...',
      images: [
        require('@/assets/images/podtwo.png'),
        require('@/assets/images/podtwo.png'),
      ],
    }
  ],
  saved: [
    {
      id: 's1',
      profileImg: require('@/assets/images/profile.png'),
      username: 'JOHNSON SARAH',
      handle: '@rahson',
      text: 'This is a saved post example, just like normal posts.',
      images: [
        require('@/assets/images/podone.png'),
        require('@/assets/images/podthree.png'),
      ],
    },
    {
      id: 's2',
      profileImg: require('@/assets/images/profile.png'),
      username: 'JOHNSON SARAH',
      handle: '@rahson',
      text: 'Another saved post, for testing.',
      images: [
        require('@/assets/images/podthree.png')
      ],
    }
  ]
};


export const finishedNotes = [
  {
    id: '1',
    type: 'Interesting Idea',
    title: 'New Product Idea Design',
    description:
      'Create a mobile app UI kit that provides a basic notes functionality but with some improvement.',
    withImage: false,
    footerColor: '#EFEEF0',
    cardColor: '#FFFFFF',
  },
  {
    id: '2',
    type: 'Interesting Idea',
    title: 'New Product Idea Design',
    description:
      'Create a mobile app UI kit that provides a basic notes functionality but with some improvement.',
    withImage: true,
    footerColor: '#6A3EA1',
    cardColor: '#EFE9F7',
  },
  {
    id: '3',
    type: 'Monthly Buy List',
    title: 'Monthly Buy List',
    checklist: ['Item 1', 'Item 2', 'Item 3', 'Item 4'],
    footerColor: '#F8C715',
    cardColor: '#FDEBAB',
  },
  {
    id: '4',
    type: 'Monthly Buy List',
    title: 'Monthly Buy List',
    checklist: ['Item 1', 'Sub item 1', 'Sub item 2'],
    footerColor: '#DEDC52',
    cardColor: '#F7F6D4',
  },
];