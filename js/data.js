/* ==========================================================================
   Zachary Stallings Portfolio - data.js
   --------------------------------------------------------------------------
   All site content lives here. Edit this file to update projects, experience,
   skills, and links. No other file needs to change.

   Project media entries:
     { type: 'image',   src: 'assets/projects/slug/file.jpg', alt: '...' }
     { type: 'youtube', id: 'VIDEO_ID', title: '...', poster: 'optional/path.jpg' }
   Add `fit: 'contain'` to an image entry if it should not be cropped.
   ========================================================================== */

window.PORTFOLIO = {

  /* Rotating phrase in the hero, after "I build for the web, then I" */
  rotator: [
    'break it on purpose.',
    'automate the tests.',
    'ship it to real users.',
    'make it a little more fun.'
  ],

  /* Scrolling strip under the hero */
  ticker: [
    'JavaScript', 'TypeScript', 'Python', 'Playwright', 'Appium', 'React', 'Redux',
    'Node.js', 'Express', 'Django', 'Flask', 'PostgreSQL', 'Sequelize', 'SQLAlchemy',
    'WebSockets', 'AWS S3', 'Redis', 'Git'
  ],

  /* Social links shown in the contact section. Leave url empty to hide. */
  socials: [
    { label: 'LinkedIn', url: '' },
    { label: 'GitHub', url: '' }
  ],

  skills: [
    { group: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'HTML', 'CSS', 'SCSS', 'SQL'] },
    { group: 'Frontend', items: ['React', 'Redux', 'Single-page sites', 'Responsive layouts'] },
    { group: 'Backend', items: ['Node.js', 'Express', 'Django', 'Flask', 'Sequelize', 'SQLAlchemy', 'WebSockets', 'REST APIs'] },
    { group: 'Testing and QA', items: ['Playwright', 'Appium', 'Manual game QA', 'Test planning', 'Bug triage', 'Crash log analysis'] },
    { group: 'Infrastructure and data', items: ['AWS S3', 'PostgreSQL', 'SQLite', 'Redis', 'Git', 'CI/CD', 'SCRUM'] }
  ],

  experience: [
    {
      org: 'QA Wolf',
      period: 'Feb 2025 to Present',
      location: 'Remote',
      tag: 'Current',
      photo: {
        src: 'assets/img/qawolf.png',
        alt: 'The QA Wolf team at a dinner, with the QA Wolf logo',
        caption: 'The QA Wolf team'
      },
      roles: [
        {
          title: 'QA Engineer',
          period: 'Feb 2025 to Present',
          points: [
            'Write and maintain Playwright and Appium test suites for web, iOS, and Android products.',
            'Outline test coverage for each client, documenting what their suite protects and where the gaps are.',
            'Investigate failures across client test suites and deliver solid resolutions in under two hours.',
            'Respond to client requests within a five-minute window, keeping communication fast and clear.',
            'Own QA for enterprise clients spanning HR tech, product analytics, hospitality, user research, and automotive.'
          ],
          chipsLabel: 'A few of my clients',
          chips: [
            'Statsig', 'HireVue', 'Rippling', '7shifts', 'UserTesting', 'Rivian', 'Figma',
            'Socket.dev', 'ProofPilot', 'Fun.xyz', 'Braintrust', 'Cameo', 'Citizen', 'Brilliant.org'
          ]
        }
      ]
    },
    {
      org: 'Toontown Rewritten',
      period: 'Apr 2021 to Present',
      location: 'Remote',
      photo: {
        src: 'assets/img/zach-flippy.png',
        alt: 'Zachary standing with the Toontown Rewritten mascot at an in-person event',
        caption: 'In person with the Toontown Rewritten team'
      },
      roles: [
        {
          title: 'Full Stack Software Engineer',
          period: 'Jun 2023 to Present',
          points: [
            'Converted the website\'s legacy Java backend to Python using Django, giving the team a modern and maintainable foundation.',
            'Built single-page launch sites for major game updates and in-person ToonFest events, partnering with brand artists, UX designers, and creative media leads.',
            'Developed staff tools with API integrations to the live game, so non-technical staff can manage blog posts, moderate in-game chat, and review player-submitted character names.',
            'Served as Design Director and front-end engineer for a new game launcher built from scratch, running weekly SCRUM sprints and writing user stories.',
            'Introduced automated Playwright testing for the Django-based website.'
          ],
          chips: ['Python', 'Django', 'JavaScript', 'SCSS', 'Redis', 'Playwright', 'CI/CD']
        },
        {
          title: 'QA Director',
          period: 'Apr 2021 to Present',
          points: [
            'Started in manual in-game testing for Sellbot Task Force, the biggest update to Toontown since 2007: over 40 new tasks, two boss mini-games, and a brand new boss, The Boiler.',
            'Led manual QA for Toontown Remastered, directing a team through full rebuilds of Donald\'s Dreamland and The Brrrgh with new models and textures.',
            'Owned collision testing, texture review, and the overall quality bar, working directly with 3D artists, producers, and game leads to ship each release.',
            'Ran focused testing for The Brrrgh\'s new ice skating mechanic, covering players prone to motion sickness and hardening the feature against exploits.',
            'Coordinated bug management across content and gameplay modes, analyzed crash logs, and wrote reproducible reports for programming, design, and art.'
          ],
          chips: ['Manual QA', 'Test planning', 'Bug triage', 'Crash log analysis', 'Cross-team coordination']
        }
      ]
    },
    {
      org: 'App Academy',
      period: 'Mar 2023 to Sep 2023',
      location: 'Remote',
      tag: 'Education',
      roles: [
        {
          title: 'Full Stack Software Engineering Bootcamp',
          period: '2023',
          points: [
            'Intensive full stack program covering JavaScript, Python, React, Redux, Express, Flask, SQLAlchemy, and Sequelize.',
            'Shipped Slacord as a four-person team and Amazing as a solo project. Both are in the projects section below.'
          ],
          chips: ['JavaScript', 'Python', 'React', 'Redux', 'Flask', 'Express']
        }
      ]
    }
  ],

  projects: [
    {
      slug: 'contentpacks',
      title: 'Toontown Content Packs',
      short: 'Content Packs',
      org: 'Personal project',
      role: 'Founder and Full Stack Engineer',
      year: '2014 to Present',
      description: [
        'Toontown Content Packs started in 2014 as a simple HTML and CSS website. In 2026 it became a full stack application where users create accounts, submit Content Packs, and build profiles that show off their social platforms.',
        'The site has passed 800,000 downloads. More than 100 content creators have made accounts, and around 9,000 unique visitors stop by every month. Because Content Packs re-theme Toontown, the site can be re-themed too, with a library of switchable themes built right in.',
        'Under the hood: two-factor authentication, email account support, and a steady stream of critical security updates.'
      ],
      stack: ['React', 'Redux', 'Express.js', 'PostgreSQL', 'Sequelize', 'AWS S3'],
      links: [
        { label: 'Visit contentpacks.net', url: 'https://contentpacks.net/' }
      ],
      media: [
        { type: 'image', src: 'assets/projects/contentpacks/01.jpg', alt: 'Toontown Content Packs homepage' },
        { type: 'image', src: 'assets/projects/contentpacks/02.jpg', alt: 'Toontown Content Packs, scrolled to the pack listings' },
        { type: 'image', src: 'assets/projects/contentpacks/03.jpg', alt: 'Toontown Content Packs, further down the homepage' },
        { type: 'image', src: 'assets/projects/contentpacks/og.jpg', alt: 'Toontown Content Packs social preview image' }
      ]
    },
    {
      slug: 'unm',
      title: 'Under New Management',
      short: 'Under New Management',
      org: 'Toontown Rewritten',
      role: 'Frontend Engineer',
      year: '',
      description: [
        'A single-page launch site for one of Toontown Rewritten\'s biggest updates to date. I partnered with brand artists, UX designers, and creative media leads to turn their concepts into a page that matches the update\'s in-game look and feel.',
        'Built as a responsive standalone page on the Django-based site, with careful attention to typography, layout, and pacing as you scroll.'
      ],
      stack: ['HTML', 'SCSS', 'JavaScript', 'Django'],
      links: [
        { label: 'View the page', url: 'https://www.toontownrewritten.com/undernewmanagement' }
      ],
      media: [
        { type: 'image', src: 'assets/projects/unm/01.jpg', alt: 'Under New Management launch page, framed title sign in a wood-paneled office' },
        { type: 'image', src: 'assets/projects/unm/02.jpg', alt: 'Under New Management launch page, bulletin board section' },
        { type: 'image', src: 'assets/projects/unm/04.jpg', alt: 'Under New Management launch page, Upgrade Your Suit section' },
        { type: 'image', src: 'assets/projects/unm/05.jpg', alt: 'Under New Management launch page, New Status Effects section' },
        { type: 'image', src: 'assets/projects/unm/06.jpg', alt: 'Under New Management launch page, New Cosmetics section' },
        { type: 'image', src: 'assets/projects/unm/07.jpg', alt: 'Under New Management launch page, cosmetic hats showcase' }
      ]
    },
    {
      slug: 'toonfest',
      title: 'ToonFest Columbus and Oklahoma City',
      short: 'ToonFest',
      org: 'Toontown Rewritten',
      role: 'Frontend Engineer',
      year: '',
      description: [
        'Two single-page sites showcasing Toontown Rewritten\'s in-person ToonFest events in Columbus, Ohio and Oklahoma City.',
        'Each page gives its event a personality of its own while sharing a common structure, so fans get everything they need about the event in one scroll.'
      ],
      stack: ['HTML', 'SCSS', 'JavaScript', 'Django'],
      links: [
        { label: 'ToonFest Columbus', url: 'https://www.toontownrewritten.com/toonfest/columbus' },
        { label: 'ToonFest Oklahoma City', url: 'https://www.toontownrewritten.com/toonfest/oklahomacity' }
      ],
      media: [
        { type: 'image', src: 'assets/projects/toonfest/columbus-01.jpg', alt: 'ToonFest Columbus page, hero with event dates and tickets' },
        { type: 'image', src: 'assets/projects/toonfest/columbus-03.jpg', alt: 'ToonFest Columbus page, Join Us For A Weekend Of Fun section' },
        { type: 'image', src: 'assets/projects/toonfest/columbus-06.jpg', alt: 'ToonFest Columbus page, Activities To Expect section' },
        { type: 'image', src: 'assets/projects/toonfest/okc-01.jpg', alt: 'ToonFest Oklahoma City page, The Great Fanfair hero' },
        { type: 'image', src: 'assets/projects/toonfest/okc-02.jpg', alt: 'ToonFest Oklahoma City page, trailer inside a theater curtain' },
        { type: 'image', src: 'assets/projects/toonfest/okc-06.jpg', alt: 'ToonFest Oklahoma City page, Activities and Explore Oklahoma City sections' }
      ]
    },
    {
      slug: 'django',
      title: 'Django Backend Migration',
      short: 'Django Migration',
      org: 'Toontown Rewritten',
      role: 'Full Stack Engineer',
      year: '',
      description: [
        'Toontown Rewritten\'s website ran on a legacy Java backend. I converted it to Python using Django, giving the team a modern, maintainable foundation for the public site and its staff tools.',
        'The new backend powers interfaces that connect to the live game, so non-technical staff can manage blog posts, moderate in-game chat, and review player-submitted names without an engineer in the loop.'
      ],
      stack: ['Python', 'Django', 'Redis'],
      links: [
        { label: 'toontownrewritten.com', url: 'https://www.toontownrewritten.com/' }
      ],
      media: [
        { type: 'image', src: 'assets/projects/django/cover.jpg', alt: 'Java to Python and Django backend migration' }
      ]
    },
    {
      slug: 'dreamland',
      title: 'Donald\'s Dreamland Remastered',
      short: 'Dreamland Remastered',
      org: 'Toontown Rewritten',
      role: 'QA Director',
      year: '2024',
      description: [
        'The developers rebuilt Donald\'s Dreamland from the ground up with new models and textures. I managed the manual QA team responsible for making sure nothing shipped broken.',
        'That meant collision testing across the entire land, catching texture mishaps, and holding the release to a high quality bar, working directly with 3D artists, producers, and game leads to push it out.'
      ],
      stack: ['Manual QA', 'Test planning', 'Bug triage'],
      links: [
        { label: 'Read the release post', url: 'https://www.toontownrewritten.com/news/item/909/toontown-remastered-dreaming-for-tomorrow' }
      ],
      media: [
        { type: 'image', src: 'assets/projects/dreamland/cover.jpg', alt: 'Donald\'s Dreamland Remastered announcement art' },
        { type: 'image', src: 'assets/projects/dreamland/01.jpg', alt: 'Toontown Remastered: Dreaming For Tomorrow release post' },
        { type: 'image', src: 'assets/projects/dreamland/02.jpg', alt: 'Release post with before and after screenshots of the remastered land' }
      ]
    },
    {
      slug: 'brrrgh',
      title: 'The Brrrgh Remastered',
      short: 'Brrrgh Remastered',
      org: 'Toontown Rewritten',
      role: 'QA Director',
      year: '2025',
      description: [
        'A full remaster of The Brrrgh that introduced a brand new mechanic: ice skating. New mechanics bring new failure modes, so QA went far deeper than a visual pass.',
        'Alongside collision and texture review, the team ran intensive testing for players prone to motion sickness and worked to make sure the new feature could not be exploited.'
      ],
      stack: ['Manual QA', 'Test planning', 'Exploit testing'],
      links: [
        { label: 'Read the release post', url: 'https://www.toontownrewritten.com/news/item/1019/toontown-remastered-an-ice-improvement' }
      ],
      media: [
        { type: 'image', src: 'assets/projects/brrrgh/cover.jpg', alt: 'The Brrrgh Remastered announcement art' },
        { type: 'image', src: 'assets/projects/brrrgh/01.jpg', alt: 'Toontown Remastered: An Ice Improvement release post' },
        { type: 'image', src: 'assets/projects/brrrgh/03.jpg', alt: 'Release post with screenshots of the remastered Brrrgh' }
      ]
    },
    {
      slug: 'sellbot',
      title: 'Sellbot Task Force',
      short: 'Sellbot Task Force',
      org: 'Toontown Rewritten',
      role: 'QA Game Tester',
      year: '2022',
      description: [
        'My start at Toontown Rewritten: manual in-game testing for the biggest update to Toontown since 2007.',
        'Over 40 new in-game tasks, two new boss mini-games, and the first new boss since 2007, The Boiler. Every one of them tested by hand before players ever saw them.'
      ],
      stack: ['Manual QA', 'Crash log analysis', 'Reproduction steps'],
      links: [
        { label: 'Watch the trailer', url: 'https://www.youtube.com/watch?v=iNalvP3wphg' }
      ],
      media: [
        { type: 'youtube', id: 'iNalvP3wphg', title: 'Sellbot Task Force trailer', poster: 'assets/projects/sellbot/cover.jpg' }
      ]
    },
    {
      slug: 'slacord',
      title: 'Slacord',
      short: 'Slacord',
      org: 'App Academy',
      role: 'Team project, four engineers',
      year: '2023',
      description: [
        'A Discord clone that three other engineers and I built in one week. Real-time messaging over WebSockets, servers and channels, and a near 1:1 rebuild of Discord\'s homepage made from scratch.',
        'The homepage is a snapshot of what Discord looked like at the time, so it is a little outdated now, which honestly makes it more fun.'
      ],
      stack: ['Python', 'Flask', 'SQLAlchemy', 'React', 'Redux', 'WebSockets', 'AWS S3'],
      links: [
        { label: 'Open Slacord', url: 'https://slacord.onrender.com/' }
      ],
      media: [
        { type: 'image', src: 'assets/projects/slacord/home-hero.jpg', alt: 'Slacord homepage, Imagine A Place hero section' },
        { type: 'image', src: 'assets/projects/slacord/home-servers.jpg', alt: 'Slacord homepage, invite-only servers section' },
        { type: 'image', src: 'assets/projects/slacord/home-roles.jpg', alt: 'Slacord homepage, From Few To A Fandom section' },
        { type: 'image', src: 'assets/projects/slacord/home-voice.jpg', alt: 'Slacord homepage, Reliable Tech For Staying Close section' }
      ]
    },
    {
      slug: 'amazing',
      title: 'Amazing',
      short: 'Amazing',
      org: 'App Academy',
      role: 'Solo project',
      year: '2023',
      description: [
        'The first full stack application I built entirely on my own. An Amazon-style store where you can browse products, add them to a cart, and check out.',
        'Full cart functionality, a wishlist feature, and a two-tier Redux store keeping the UI and the Express backend in sync.'
      ],
      stack: ['JavaScript', 'React', 'Redux', 'Express', 'Sequelize', 'AWS S3'],
      links: [],
      media: [
        { type: 'image', src: 'assets/projects/amazing/cover.jpg', alt: 'Amazing, an Amazon-style e-commerce clone' }
      ]
    }
  ]
};
