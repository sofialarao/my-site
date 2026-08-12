// Project Details Data
const projectsData = {
    1: {
        title: 'Modern E-commerce Platform',
        category: 'Web Design',
        heroImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        client: 'Digital Retail Co.',
        type: 'E-commerce Website',
        timeline: '4 months',
        team: 'UX/UI Designer, Web Developer',
        tools: 'Figma, HTML/CSS, JavaScript',
        overview: 'A comprehensive e-commerce platform redesign focused on improving user experience and increasing conversion rates. The project involved extensive user research, competitive analysis, and iterative design testing.',
        challenge: 'The client\'s existing platform had high cart abandonment rates and poor mobile experience. They needed a modern, user-friendly design that would streamline the shopping journey and increase sales.',
        approach: 'I conducted user interviews and usability testing to identify pain points. Created wireframes and prototypes to test different layouts. Implemented a mobile-first approach ensuring seamless experience across all devices.',
        solution: 'Redesigned the entire user interface with improved navigation, simplified checkout process, and enhanced product showcase. Added personalization features and better search functionality. The new design reduced friction in the purchasing journey.',
        results: 'Post-launch analytics showed a 35% increase in conversion rates, 45% reduction in cart abandonment, and significantly improved mobile engagement.'
    },
    2: {
        title: 'Tech Startup Branding',
        category: 'Branding',
        heroImage: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        client: 'TechInnovate Startup',
        type: 'Complete Brand Identity',
        timeline: '2 months',
        team: 'Branding Designer, Creative Director',
        tools: 'Adobe Illustrator, Adobe InDesign, Figma',
        overview: 'Developed a comprehensive brand identity for a forward-thinking tech startup. The branding system reflects innovation, reliability, and cutting-edge technology while remaining approachable.',
        challenge: 'A new tech startup needed to establish strong brand presence in a competitive market. They wanted a modern, tech-forward identity that would appeal to both B2B clients and top talent.',
        approach: 'Conducted stakeholder interviews to understand brand values and vision. Researched competitor branding and industry trends. Created mood boards and conceptual directions.',
        solution: 'Designed a dynamic logo system with flexibility for various applications. Developed a vibrant color palette, typography hierarchy, and comprehensive brand guidelines. Created templates for business materials.',
        results: 'The brand successfully launched with strong recognition in the market. Materials are being used consistently across all touchpoints, helping establish the startup\'s credibility and market presence.'
    },
    3: {
        title: 'Mobile App Interface',
        category: 'UI/UX',
        heroImage: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        client: 'FitTrack App',
        type: 'Mobile Application Design',
        timeline: '3 months',
        team: 'UX Designer, UI Designer, Product Manager',
        tools: 'Figma, Protopie, Adobe XD',
        overview: 'Designed an intuitive fitness tracking mobile application with a focus on user engagement and habit formation. The interface prioritizes data visualization and motivational elements.',
        challenge: 'The fitness app market is saturated. The app needed a distinctive, engaging interface that motivates users to track regularly and stay committed to fitness goals.',
        approach: 'Conducted user research with fitness enthusiasts. Created user personas and journey maps. Developed wireframes focusing on simplicity and engagement. Built interactive prototypes for user testing.',
        solution: 'Designed a clean, visually appealing interface with prominent progress tracking, achievement badges, and social features. Implemented dark mode for reduced eye strain. Created smooth animations to enhance engagement.',
        results: 'App launched with 4.8-star rating on app stores. High daily active user rate and strong retention metrics. Users particularly praised the motivational design and ease of use.'
    },
    4: {
        title: 'Creative Agency Website',
        category: 'Web Design',
        heroImage: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        client: 'Creative Solutions Agency',
        type: 'Corporate Website',
        timeline: '5 weeks',
        team: 'Web Designer, Frontend Developer',
        tools: 'Figma, HTML/CSS, JavaScript',
        overview: 'Created a bold and creative portfolio website for a design agency. The site showcases their work, establishes thought leadership, and generates leads through compelling case studies.',
        challenge: 'The agency needed a website that stood out among competitors and effectively communicated their creative capabilities while remaining professional and trustworthy.',
        approach: 'Analyzed competitor websites and design trends. Created a design system with custom animations. Developed interactive elements to engage visitors and encourage exploration.',
        solution: 'Built a modern website featuring dynamic animations, an interactive project showcase, and engaging case studies. Implemented smooth scrolling and micro-interactions. Optimized for performance.',
        results: 'Website received design awards and significantly increased inbound inquiries. Improved SEO rankings and brand perception within the industry.'
    },
    5: {
        title: 'Fashion Brand Identity',
        category: 'Branding',
        heroImage: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        client: 'Luxury Fashion Label',
        type: 'Luxury Brand Identity',
        timeline: '3 months',
        team: 'Branding Designer, Art Director',
        tools: 'Adobe Illustrator, Adobe Photoshop, Figma',
        overview: 'Developed an elegant and sophisticated brand identity for a luxury fashion label. The branding reflects exclusivity, timeless style, and premium quality.',
        challenge: 'A new luxury fashion brand needed to establish prestige and differentiation in the high-end market while appealing to discerning customers.',
        approach: 'Conducted market research on luxury branding. Created mood boards reflecting the brand aesthetic. Developed logo concepts with refined elegance.',
        solution: 'Designed a minimalist yet distinctive logo with elegant typography. Created a neutral color palette with gold accents. Developed premium packaging design and sophisticated brand collateral.',
        results: 'Brand successfully positioned as a luxury label. Strong visual consistency across all materials enhanced perceived value and attracted target customers.'
    },
    6: {
        title: 'SaaS Dashboard Design',
        category: 'UI/UX',
        heroImage: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
        client: 'Analytics Platform Company',
        type: 'SaaS Dashboard Application',
        timeline: '4 months',
        team: 'UX Designer, UI Designer, Data Analyst',
        tools: 'Figma, Adobe XD, JavaScript',
        overview: 'Designed a comprehensive analytics dashboard for a SaaS platform. The interface simplifies complex data presentation while maintaining depth for advanced users.',
        challenge: 'The platform needed to present complex analytics data in an accessible way without sacrificing functionality for advanced users. Balance between simplicity and power was crucial.',
        approach: 'Conducted user research with power users and casual users. Created user personas with different technical levels. Developed information architecture for data hierarchy.',
        solution: 'Designed a customizable dashboard with multiple view options. Implemented progressive disclosure for advanced features. Created interactive data visualizations. Added guided tutorials for onboarding.',
        results: 'User satisfaction increased significantly. Time to insight reduced by 40%. New users onboarded 50% faster with improved learning curve.'
    }
};

// Load project data on page load
document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const projectId = urlParams.get('id') || '1';
    const project = projectsData[projectId];

    if (project) {
        // Update page title
        document.title = `${project.title} - Sofía`;

        // Update header content
        document.getElementById('projectTitle').textContent = project.title;
        document.getElementById('projectCategory').textContent = project.category;

        // Update hero image
        document.getElementById('projectHeroImage').style.background = project.heroImage;

        // Update main content
        document.getElementById('projectOverview').textContent = project.overview;
        document.getElementById('projectChallenge').textContent = project.challenge;
        document.getElementById('projectApproach').textContent = project.approach;
        document.getElementById('projectSolution').textContent = project.solution;
        document.getElementById('projectResults').textContent = project.results;

        // Update sidebar details
        document.getElementById('projectClient').textContent = project.client;
        document.getElementById('projectType').textContent = project.type;
        document.getElementById('projectTimeline').textContent = project.timeline;
        document.getElementById('projectTeam').textContent = project.team;
        document.getElementById('projectTools').textContent = project.tools;

        // Update navigation links
        const prevId = projectId > 1 ? parseInt(projectId) - 1 : 6;
        const nextId = projectId < 6 ? parseInt(projectId) + 1 : 1;
        
        document.querySelector('.prev-project').href = `project.html?id=${prevId}`;
        document.querySelector('.next-project').href = `project.html?id=${nextId}`;
    }
});