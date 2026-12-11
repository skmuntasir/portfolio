// The first FEATURED_COUNT projects are always visible.
// Everything after that sits behind the "See More" button.
export const FEATURED_COUNT = 6;

export const projects = [
  {
    id: 'fitness',
    name: 'AIVO — AI Fitness Management',
    description:
      "An AI-powered fitness management platform designed to deliver personalized workout and nutrition guidance while helping users track their fitness journey. Developed AI-assisted coaching features using user profiles, fitness goals, and activity history to generate personalized workout and meal recommendations. Implemented fitness tracking, calorie estimation, progress analytics, streak calendars, leaderboards, and friend challenges, alongside real-time chat, social feeds, friend connections, and administrative management features.",
    stack: ['React', 'Python', 'Flask', 'MongoDB'],
    github: 'https://github.com/skmuntasir/aivo-fitness-tracker',
    live: 'https://aivofit.vercel.app',
    image: '/aivo-fitness.png',
  },
  {
    id: 'restaurant',
    name: 'Red Wood Restaurant Management',
    description:
      'A restaurant management and point-of-sale platform designed to streamline daily restaurant operations through centralized management of tables, menus, orders, and staff. Developed POS functionality with table management, menu administration, and order processing workflows. Implemented staff management, role-based access control (RBAC), simulated payment processing, and revenue analytics to support restaurant operations and business monitoring.',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    github: 'https://github.com/skmuntasir/restaurant-management',
    live: 'https://redwood-restro.vercel.app',
    image: '/redwood-restaurant.png',
  },
  {
    id: 'carelink',
    name: 'CareLink',
    description:
      'A full-stack healthcare management platform connecting patients and doctors through integrated appointment management, communication, and healthcare services. Developed patient-doctor management, appointment scheduling, and doctor verification workflows. Implemented consultation management, prescriptions, and digital health record features, alongside real-time communication and notifications using Socket.IO and simulated payment and refund workflows.',
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Socket.IO'],
    github: 'https://github.com/skmuntasir/CareLink',
    live: 'https://carelink-med.vercel.app/',
    image: '/carelink.png',
  },
  {
    id: 'astra',
    name: 'Astra Infinite',
    description:
      'An immersive 3D astronomy platform designed to make exploring space more interactive through visual storytelling and browser-based 3D experiences. Developed interactive space visualizations featuring celestial objects, galaxies, nebulae, and black holes. Implemented interactive star maps, scroll-driven exploration, and an exoplanet atlas using Three.js and WebGL to create an engaging, immersive astronomy experience.',
    stack: ['React', 'TypeScript', 'Three.js', 'WebGL'],
    github: 'https://github.com/skmuntasir/Astra',
    live: 'https://astra-infinite.vercel.app/',
    image: '/astra-infinite.png',
  },
  {
    id: 'lunar-descent',
    name: 'Lunar Descent',
    description:
      'A team-based lunar landing simulation game developed as a university project, built around spacecraft navigation, controlled descent, and precision landing mechanics. Collaborated with two teammates to develop the gameplay experience, implementing spacecraft movement, landing controls, and physics-based interactions within a simulated lunar environment. The project involved working with Python and Pygame to create the game interface, manage gameplay logic, and build an interactive experience that challenges players to control their spacecraft and achieve a safe landing.',
    stack: ['Python', 'Pygame', 'OpenGL', 'GLUT'],
    github: 'https://github.com/Jaky-Chow01/project-Lunar-Descent-',
    live: null, // desktop app: no Live Demo button
    image: '/lunar-descent.png',
  },
  {
    id: 'survival',
    name: 'OpenGL Space Survival',
    description:
      'An on-rails 3D space combat survival game developed using Python and PyOpenGL, featuring a spacecraft navigating through procedurally generated asteroid fields and increasingly challenging enemy encounters. Developed the core gameplay mechanics, including spacecraft movement, projectile firing, collision detection, asteroid interactions, and score tracking. Implemented boss encounters and progressive difficulty scaling to create an increasingly demanding survival experience. Built the 3D environment and rendering pipeline using OpenGL and GLUT, with gameplay systems designed to deliver an interactive arcade-style space combat experience.',
    stack: ['Python', 'PyOpenGL', 'OpenGL', 'GLUT'],
    github: 'https://github.com/skmuntasir/OpenGL-Space-Survival',
    live: null,
    image: '/opengl-space-survival.png',
  },

  // ---- Hidden behind "See More" ----
  {
    id: 'shooter',
    name: 'OpenGL Space Shooter',
    description:
      'A top-down 3D arena shooter built with raw PyOpenGL/GLUT, featuring a custom humanoid model, dynamic enemy spawning, and first/third-person camera modes.',
    stack: ['Python', 'PyOpenGL', 'GLUT'],
    github: 'https://github.com/skmuntasir/OpenGL-Space-Shooter',
    live: null,
    image: '/opengl-space-shooter.png',
  },
  {
    id: 'tree',
    name: 'Tree Sterility Detection',
    description:
      'A machine learning pipeline benchmarking five classifiers (KNN, Decision Tree, Logistic Regression, Naive Bayes, and a Neural Network) to predict tree seedling sterility from ecological and biochemical data.',
    stack: ['Python', 'scikit-learn', 'pandas', 'NumPy', 'Jupyter'],
    github: 'https://github.com/skmuntasir/Tree-Sterility-Detection',
    live: null,
    image: '/tree-sterility-detection.png',
  },
];
