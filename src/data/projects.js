// The first FEATURED_COUNT projects are always visible.
// Everything after that sits behind the "See More" button.
export const FEATURED_COUNT = 6;

export const projects = [
  {
    id: 'fitness',
    name: 'AIVO — AI Fitness Management',
    description:
      'A full-stack fitness tracking platform for logging workouts, monitoring progress, and managing training plans, with a REST API backing a responsive React dashboard.',
    stack: ['React', 'Flask', 'MongoDB', 'Tailwind CSS'],
    github: 'https://github.com/skmuntasir/aivo-fitness-tracker',
    live: 'https://aivo-ai-fitness-tracker.vercel.app',
    image: '/aivo-fitness.png',
  },
  {
    id: 'restaurant',
    name: 'Red Wood Restaurant Management',
    description:
      'An end-to-end restaurant operations system covering menu management, orders, and table/reservation workflows through a clean, role-based interface.',
    stack: ['React', 'Flask', 'MongoDB', 'Tailwind CSS'],
    github: 'https://github.com/skmuntasir/restaurant-management',
    live: 'https://restro-sktasrian.vercel.app',
    image: '/redwood-restaurant.png',
  },
  {
    id: 'carelink',
    name: 'CareLink',
    description:
      'A doctor–patient consultation platform covering appointment booking, payments with automated refunds, real-time chat, e-prescriptions, and health records, secured with role-based access control.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.IO', 'Tailwind CSS'],
    github: 'https://github.com/skmuntasir/CareLink',
    live: 'https://carelink-med.vercel.app/',
    image: '/carelink.png',
  },
  {
    id: 'astra',
    name: 'Astra Infinite',
    description:
      'An immersive, scroll-driven astronomy experience, a journey from Earth to the edge of the observable universe, with 3D scenes, a star map, and an exoplanet atlas.',
    stack: ['React', 'TypeScript', 'Three.js', 'React Three Fiber', 'Tailwind CSS'],
    github: 'https://github.com/skmuntasir/Astra',
    live: 'https://astra-infinite.vercel.app/',
    image: '/astra-infinite.png',
  },
  {
    id: 'lunar-descent',
    name: 'Lunar Descent',
    description:
      'A team-collaborative lunar landing game built for a university project, contributed alongside two teammates.',
    stack: ['Python', 'OpenGL', 'GLUT', 'PyGame'],
    github: 'https://github.com/Jaky-Chow01/project-Lunar-Descent-',
    live: null, // desktop app: no Live Demo button
    image: '/lunar-descent.png',
  },
  {
    id: 'survival',
    name: 'OpenGL Space Survival',
    description:
      'An on-rails 3D space combat game with procedural asteroid fields, boss encounters, and difficulty that scales with score, built from scratch with PyOpenGL/GLUT.',
    stack: ['Python', 'PyOpenGL', 'GLUT'],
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
