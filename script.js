// ============================================
// ENHANCED INTERACTIVE PORTFOLIO FEATURES
// ============================================

// Initialize all features when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeEnhancedFeatures();
});

function initializeEnhancedFeatures() {
    setupPreloader();
    setupScrollAnimations();
    setupSkillProgressBars();
    setupParticleEffects();
    setupTypingAnimations();
    setupCounterAnimations();
    setupEnhancedHoverEffects();
    setupScrollProgressIndicator();
    setupEnhancedChatbot();
    setupFormEnhancements();
    setupMobileOptimizations();
}

// ============================================
// PRELOADER
// ============================================

function setupPreloader() {
    const preloader = document.createElement('div');
    preloader.id = 'preloader';
    preloader.innerHTML = `
        <div class="preloader-content">
            <div class="preloader-spinner">
                <div class="spinner-ring"></div>
                <div class="spinner-ring"></div>
                <div class="spinner-ring"></div>
            </div>
            <div class="preloader-text">Loading...</div>
        </div>
    `;
    document.body.appendChild(preloader);

    // Hide preloader after page loads
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('fade-out');
            setTimeout(() => {
                preloader.remove();
                document.body.classList.add('loaded');
            }, 500);
        }, 1000);
    });
}

// ============================================
// SCROLL ANIMATIONS WITH INTERSECTION OBSERVER
// ============================================

function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                // Add stagger effect for child elements
                const children = entry.target.querySelectorAll('.floating-card, .timeline-item, .skill-category, .achievement-item');
                children.forEach((child, index) => {
                    setTimeout(() => {
                        child.classList.add('animate-in');
                    }, index * 100);
                });
            }
        });
    }, observerOptions);

    // Observe all sections with reveal-on-scroll class
    document.querySelectorAll('.reveal-on-scroll').forEach(section => {
        observer.observe(section);
    });
}

// ============================================
// SKILL PROGRESS BARS
// ============================================

function setupSkillProgressBars() {
    const skillCategories = document.querySelectorAll('.skill-category');

    skillCategories.forEach(category => {
        const skillItems = category.querySelectorAll('.skill-item');
        skillItems.forEach(item => {
            // Create progress bar container
            const progressContainer = document.createElement('div');
            progressContainer.className = 'skill-progress-container';

            const progressBar = document.createElement('div');
            progressBar.className = 'skill-progress-bar';

            // Add random progress levels based on skill importance
            const skillText = item.textContent.toLowerCase();
            let progress = 75; // default

            if (skillText.includes('python') || skillText.includes('c++') || skillText.includes('aws')) {
                progress = 90;
            } else if (skillText.includes('power bi') || skillText.includes('sql')) {
                progress = 85;
            } else if (skillText.includes('html') || skillText.includes('css')) {
                progress = 80;
            }

            progressBar.style.width = '0%';
            progressBar.setAttribute('data-progress', progress + '%');

            progressContainer.appendChild(progressBar);
            item.appendChild(progressContainer);
        });
    });

    // Animate progress bars when skills section is visible
    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
        const skillsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateSkillBars();
                    skillsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        skillsObserver.observe(skillsSection);
    }
}

function animateSkillBars() {
    const progressBars = document.querySelectorAll('.skill-progress-bar');
    progressBars.forEach((bar, index) => {
        setTimeout(() => {
            const targetWidth = bar.getAttribute('data-progress');
            bar.style.width = targetWidth;
        }, index * 200);
    });
}

// ============================================
// PARTICLE EFFECTS
// ============================================

function setupParticleEffects() {
    const heroSection = document.querySelector('.hero');
    if (!heroSection) return;

    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles-container';
    heroSection.appendChild(particlesContainer);

    // Create particles
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 6 + 2}px;
            height: ${particle.style.width};
            background: ${Math.random() > 0.5 ? 'rgba(37, 99, 235, 0.3)' : 'rgba(124, 58, 237, 0.3)'};
            border-radius: 50%;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            animation: float ${Math.random() * 10 + 10}s linear infinite;
            pointer-events: none;
        `;
        particlesContainer.appendChild(particle);
    }
}

// ============================================
// TYPING ANIMATIONS
// ============================================

function setupTypingAnimations() {
    const typingElements = document.querySelectorAll('[data-type]');

    typingElements.forEach(element => {
        const text = element.getAttribute('data-type');
        const speed = parseInt(element.getAttribute('data-speed')) || 100;

        element.textContent = '';
        let i = 0;

        function typeWriter() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, speed);
            }
        }

        // Start typing when element is visible
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    typeWriter();
                    observer.unobserve(entry.target);
                }
            });
        });

        observer.observe(element);
    });
}

// ============================================
// COUNTER ANIMATIONS
// ============================================

function setupCounterAnimations() {
    const counters = document.querySelectorAll('[data-counter]');

    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-counter'));
        const duration = parseInt(counter.getAttribute('data-duration')) || 2000;
        const suffix = counter.getAttribute('data-suffix') || '';

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(counter, target, duration, suffix);
                    observer.unobserve(entry.target);
                }
            });
        });

        observer.observe(counter);
    });
}

function animateCounter(element, target, duration, suffix) {
    let current = 0;
    const increment = target / (duration / 16); // 60fps

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current) + suffix;
    }, 16);
}

// ============================================
// ENHANCED HOVER EFFECTS
// ============================================

function setupEnhancedHoverEffects() {
    // Enhanced floating card hover effects
    document.querySelectorAll('.floating-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '';
        });
    });

    // Button ripple effects
    document.querySelectorAll('.btn-primary, .btn-secondary').forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.5);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;

            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

// ============================================
// SCROLL PROGRESS INDICATOR
// ============================================

function setupScrollProgressIndicator() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress-bar';
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
}

// ============================================
// ENHANCED CHATBOT
// ============================================

function setupEnhancedChatbot() {
    const chatbotWidget = document.getElementById('chatbotWidget');
    const chatbotMessages = document.getElementById('chatbotMessages');
    const chatbotInput = document.getElementById('chatbotInput');
    const chatbotSendBtn = document.querySelector('#chatbotWidget button');

    if (!chatbotWidget) return;

    // Enhanced chatbot responses based on full portfolio content
    const responses = {
        'hello|hi|hey|greetings': [
            'Hello! 👋 Welcome to my portfolio!',
            'Hi there! How can I help you today?',
            'Hey! Great to see you here! Feel free to ask me anything about my skills, projects, or experience.',
            'Welcome! I\'m Pavan Kumar. What would you like to know?'
        ],
        'name|who.*you': [
            'I\'m Pavan Kumar Nandyala, a Computer Science student at GMR Institute of Technology.',
            'My name is Pavan Kumar Nandyala. I\'m passionate about Python, Cloud Computing, and Data Visualization.',
            'I\'m Pavan Kumar, a detail-oriented CSE student with expertise in Python and AWS.'
        ],
        'location|where|address': [
            'I\'m from Ananthavaram, Guntur, Andhra Pradesh, India.',
            'You can find me in Ananthavaram, Guntur, India. Feel free to reach out!'
        ],
        'skills|expertise|technology|what.*can|what.*know': [
            'My core skills include:\n• Programming: Python, C, C++, Java, SQL\n• Data Visualization: Power BI, Excel, Python Visualization\n• Cloud: AWS EC2, S3\n• Web: HTML, CSS, Responsive Design',
            'I specialize in Python development, Data Visualization with Power BI, and Cloud Computing with AWS.',
            'I\'m proficient in Python, C++, AWS, Power BI, and SQL. I also have expertise in data preprocessing and analysis.',
            'My technical toolkit includes Python, C/C++, SQL, Power BI for data visualization, and AWS cloud services.'
        ],
        'python|java|c\\+\\+|programming.*language': [
            'Python is my primary language - I\'m very proficient in it. I also work with C, C++, Java for OOP concepts, and SQL for databases.',
            'I have strong experience with Python and modern C++. I also know Java, C, and SQL for various applications.'
        ],
        'data.*visual|power.*bi|excel|dashboard|analytics': [
            'I\'m skilled in Power BI for creating professional dashboards and data visualization. I also use Excel for data analysis and Python visualization libraries.',
            'I create visual insights using Power BI and excel at data preprocessing and Python visualization techniques.',
            'My data visualization skills include Power BI dashboards, Excel analytics, and Python visualization libraries. I focus on turning raw data into actionable insights!'
        ],
        'cloud|aws|ec2|s3|infrastructure': [
            'I have hands-on experience with AWS services including EC2 for compute and S3 for storage. I completed an internship focused on cloud computing.',
            'My AWS skills include EC2 instance management and S3 storage solutions. I\'m passionate about cloud infrastructure deployment.',
            'I have practical AWS experience from my CloudTek Solutions internship. I work with EC2 and S3 services for cloud solutions.'
        ],
        'education|study|college|university|b.tech|degree': [
            'I\'m pursuing B.Tech in Computer Science & Engineering at GMR Institute of Technology, Rajam, since 2023.\nI also completed my 10+2 from Vignan Co-operative Junior College and SSC from Jai Bharath High School.',
            'I\'m a B.Tech CSE student at GMRIT (2023-Present). My educational foundation includes strong programming and mathematics background.',
            'Currently pursuing my degree in Computer Science & Engineering at GMR Institute of Technology. My academic focus is on emerging technologies and practical applications.'
        ],
        'experience|internship|work|hastek': [
            'I completed a Cloud Computing internship at HashTek Solutions from June-July 2025, where I gained hands-on experience with AWS services including EC2 and S3 for infrastructure deployment.',
            'My internship experience at HashTek Solutions involved working with AWS cloud services and gaining practical knowledge of cloud infrastructure management.',
            'I did a 2-month cloud computing internship at HashTek Solutions, focusing on AWS EC2 and S3 services for cloud infrastructure.'
        ],
        'certifications|certificate|courses|training': [
            'I have 7 professional certifications including:\n• Object-Oriented Programming with Java (Coursera)\n• Python Programming (edX, SoloLearn)\n• The Joy of Computing in Python (NPTEL)\n• Programming in Modern C++ (NPTEL)\n• Cloud Computing with AWS (HashTek Solutions)\n• Intermediate Data Essentials (L&T EduTech)',
            'My certifications span programming languages (Python, Java, C++), cloud computing (AWS), and data analytics. All from renowned platforms like Coursera, NPTEL, edX, and SoloLearn.',
            'I\'ve earned 7 certifications covering Python, Java, C++, AWS Cloud, and Data Analytics from prestigious institutions.'
        ],
        'achievement|award|prize|trophy|vibe.*data': [
            'I won 1st prize in the "Vibe with Data" event at STEPCONE 2026, a data storytelling and visualization competition.',
            'My achievements include winning "Vibe with Data" competition and participating in NSS volunteer activities.\nI\'m focused on continuous learning and community engagement.',
            '1st Prize in "Vibe with Data" event at STEPCONE 2026 - a data visualization and storytelling competition!',
            'I\'ve won awards in data visualization competitions and actively participate in community service through NSS volunteering.'
        ],
        'nss|volunteer|community|social': [
            'I\'m an NSS volunteer and participated in a 7-day rural development camp focusing on health and environment initiatives in March 2025.',
            'I\'m actively involved in community service through NSS. I participated in a rural development camp with a focus on health and environmental initiatives.',
            'Yes! I volunteer with NSS and participated in community development activities and health awareness programs.'
        ],
        'interests|hobby|passion|like|love': [
            'My interests include Continuous Learning, Music, Technology Innovation, and Data Visualization. I\'m passionate about solving real-world problems with code!',
            'I love learning new technologies, exploring music, and discovering patterns in data. Continuous improvement is my philosophy!',
            'I\'m passionate about continuous learning, technology, and using data to drive meaningful insights. I also enjoy music!'
        ],
        'focus|focusing|what.*working|what.*learning': [
            'Currently I\'m focusing on:\n• Building data visualization dashboards\n• Strengthening SQL and modern C++ skills\n• Exploring advanced AWS services\n• Contributing to open-source projects',
            'I\'m working on improving my backend and database skills with SQL, advancing my modern C++ knowledge, and exploring more AWS services.',
            'My current focus areas are data dashboard development, backend optimization with SQL, and deepening my AWS expertise.'
        ],
        'contact|email|phone|reach|connect|message': [
            'You can reach me at:\n📧 Email: nandyalapavankumar15@gmail.com\n📱 Phone: +91 9182346991\n💼 LinkedIn: https://www.linkedin.com/in/pavan-kumar-nandyala-787a71355/\n📍 Location: Ananthavaram, Guntur, India',
            'Email me at nandyalapavankumar15@gmail.com or call +91 9182346991. I\'m also on LinkedIn!',
            'Feel free to connect via email (nandyalapavankumar15@gmail.com) or call me at +91 9182346991'
        ],
        'help|what.*ask|how.*use|what.*questions': [
            'You can ask me about:\n✓ My skills and expertise\n✓ Education and certifications\n✓ Cloud computing experience\n✓ Projects and achievements\n✓ How to contact me\n✓ My interests and what I\'m working on',
            'Try asking about my skills, education, experience, certifications, achievements, or how to contact me!',
            'I can help with questions about my technical skills, education, work experience, certifications, or contact information!'
        ],
        'project|work|portfolio|built|created': [
            'I\'ve worked on multiple projects including data visualization dashboards, cloud infrastructure implementations, and various technical solutions using Python and AWS.',
            'My projects span data visualization, cloud computing, and backend development. I focus on practical, real-world solutions.',
            'I have experience building projects in data analytics, cloud infrastructure, and full-stack development.'
        ],
        'sql|database|backend|server': [
            'I have knowledge of SQL for database management and am actively strengthening my backend skills with modern databases and server-side optimization.',
            'I work with SQL for database operations and am learning advanced backend technologies for scalable applications.'
        ],
        'web|html|css|responsive': [
            'I have skills in HTML, CSS, and responsive web design. I create websites that work seamlessly across all devices.',
            'My web development skills include HTML, CSS, and creating responsive designs that adapt to any screen size.'
        ],
        'excel|spreadsheet|data': [
            'I use Excel for data analysis, preprocessing, and creating professional reports. Combined with Power BI, I deliver comprehensive data insights.',
            'Excel is one of my tools for data manipulation and analysis. I leverage it alongside Power BI for complete data solutions.'
        ],
        'thanks|thank.*you|appreciate|grateful': [
            'You\'re welcome! 😊 Feel free to explore my portfolio or reach out if you have any questions!',
            'Happy to help! Let me know if you need any other information about my skills or experience!',
            'Thanks for your interest! Don\'t hesitate to ask more questions or visit the different sections of my portfolio!'
        ],
        'bye|goodbye|see.*you|exit|close': [
            'Thanks for visiting! Feel free to reach out anytime. Goodbye! 👋',
            'Goodbye! Hope to connect with you soon!',
            'Take care! Feel free to contact me anytime!'
        ]
    };

    function getRandomResponse(category) {
        const options = responses[category];
        return options[Math.floor(Math.random() * options.length)];
    }

    function addMessage(message, isUser = false) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chatbot-message ${isUser ? 'user' : 'bot'}`;
        messageDiv.innerHTML = `<p>${message.replace(/\n/g, '<br>')}</p>`;
        chatbotMessages.appendChild(messageDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    function processMessage(message) {
        const lowerMessage = message.toLowerCase().trim();

        // Direct keyword matching approach - more reliable
        
        // Greetings - Check first
        if (/hello|hi|hey|greetings|welcome/.test(lowerMessage)) {
            return getRandomResponse('hello|hi|hey|greetings');
        }
        
        // Achievements - Check EARLY before other patterns
        if (/achievement|award|prize|trophy|vibe|winner|won|competition|stepcone/.test(lowerMessage)) {
            return getRandomResponse('achievement|award|prize|trophy|vibe.*data');
        }
        
        // Name/Who
        if (/who|name|yourself|tell.*me.*about/.test(lowerMessage)) {
            return getRandomResponse('name|who.*you');
        }
        
        // Location
        if (/location|where|address|from|city/.test(lowerMessage)) {
            return getRandomResponse('location|where|address');
        }
        
        // Skills & Technology
        if (/skill|expertise|technology|proficient|capable|languages|programming/.test(lowerMessage)) {
            return getRandomResponse('skills|expertise|technology|what.*can|what.*know');
        }
        
        // Specific Languages
        if (/python|java|c\+\+|cpp|programming|language/.test(lowerMessage)) {
            return getRandomResponse('python|java|c\\+\\+|programming.*language');
        }
        
        // Data Visualization
        if (/data|visual|power.*bi|dashboard|excel|analytics|analysis/.test(lowerMessage)) {
            return getRandomResponse('data.*visual|power.*bi|excel|dashboard|analytics');
        }
        
        // Cloud & AWS
        if (/cloud|aws|ec2|s3|infrastructure|server/.test(lowerMessage)) {
            return getRandomResponse('cloud|aws|ec2|s3|infrastructure');
        }
        
        // Education
        if (/education|study|college|university|b\.tech|degree|school|institute/.test(lowerMessage)) {
            return getRandomResponse('education|study|college|university|b.tech|degree');
        }
        
        // Experience & Internship
        if (/experience|internship|work|hastek|intern|job/.test(lowerMessage)) {
            return getRandomResponse('experience|internship|work|hastek');
        }
        
        // Certifications
        if (/certification|certificate|course|training|certified/.test(lowerMessage)) {
            return getRandomResponse('certifications|certificate|courses|training');
        }
        
        // NSS & Volunteering
        if (/nss|volunteer|community|social|service/.test(lowerMessage)) {
            return getRandomResponse('nss|volunteer|community|social');
        }
        
        // Interests & Hobbies
        if (/interest|hobby|passion|like|love|enjoy/.test(lowerMessage)) {
            return getRandomResponse('interests|hobby|passion|like|love');
        }
        
        // Current Focus
        if (/focus|focusing|working|learning|learn|improve/.test(lowerMessage)) {
            return getRandomResponse('focus|focusing|what.*working|what.*learning');
        }
        
        // Contact
        if (/contact|email|phone|reach|connect|message|call/.test(lowerMessage)) {
            return getRandomResponse('contact|email|phone|reach|connect|message');
        }
        
        // Help
        if (/help|question|ask|how|guide|what.*can.*ask|what.*questions/.test(lowerMessage)) {
            return getRandomResponse('help|what.*ask|how.*use|what.*questions');
        }
        
        // Projects & Work
        if (/project|work|portfolio|built|created|develop|build/.test(lowerMessage)) {
            return getRandomResponse('project|work|portfolio|built|created');
        }
        
        // SQL & Database
        if (/sql|database|backend|server|db|data.*base/.test(lowerMessage)) {
            return getRandomResponse('sql|database|backend|server');
        }
        
        // Web Technologies
        if (/web|html|css|responsive|design|frontend/.test(lowerMessage)) {
            return getRandomResponse('web|html|css|responsive');
        }
        
        // Excel
        if (/excel|spreadsheet/.test(lowerMessage)) {
            return getRandomResponse('excel|spreadsheet|data');
        }
        
        // Thanks
        if (/thank|thanks|appreciate|grateful/.test(lowerMessage)) {
            return getRandomResponse('thanks|thank.*you|appreciate|grateful');
        }
        
        // Goodbye
        if (/bye|goodbye|see.*you|exit|close|quit/.test(lowerMessage)) {
            return getRandomResponse('bye|goodbye|see.*you|exit|close');
        }

        // Default fallback
        return 'That\'s an interesting question! 😊 I can help with questions about:\n✓ My name and background\n✓ Skills (Python, C++, AWS, Power BI)\n✓ Education & Certifications\n✓ Cloud Computing & AWS\n✓ Data Visualization\n✓ Achievements & Awards\n✓ Contact information\n✓ Experience & Internships\n✓ Projects & Work\n✓ Hobbies & Interests\n\nFeel free to ask me anything about these topics!';
    }

    // Send message function
    function sendMessage() {
        const message = chatbotInput.value.trim();
        if (!message) return;

        addMessage(message, true);
        chatbotInput.value = '';

        setTimeout(() => {
            const response = processMessage(message);
            addMessage(response);
        }, 500 + Math.random() * 500);
    }

    // Event listeners
    chatbotSendBtn?.addEventListener('click', sendMessage);
    chatbotInput?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    // Auto-show chatbot after 3 seconds
    setTimeout(() => {
        if (chatbotWidget && !chatbotWidget.classList.contains('active')) {
            chatbotWidget.classList.add('active');
        }
    }, 3000);
}

// ============================================
// FORM ENHANCEMENTS
// ============================================

function setupFormEnhancements() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const inputs = form.querySelectorAll('input, textarea');

    inputs.forEach(input => {
        // Real-time validation
        input.addEventListener('blur', function() {
            validateField(this);
        });

        // Enhanced focus effects
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });

        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });
    });

    function validateField(field) {
        const errorElement = field.parentElement.querySelector('.error-message');
        let isValid = true;
        let message = '';

        if (field.hasAttribute('required') && !field.value.trim()) {
            isValid = false;
            message = 'This field is required';
        } else if (field.type === 'email' && field.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(field.value)) {
                isValid = false;
                message = 'Please enter a valid email address';
            }
        }

        field.parentElement.classList.toggle('error', !isValid);
        if (errorElement) {
            errorElement.textContent = message;
        }

        return isValid;
    }
}

// ============================================
// MOBILE OPTIMIZATIONS
// ============================================

function setupMobileOptimizations() {
    // Enhanced mobile menu with smooth animations
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');

            // Prevent body scroll when menu is open
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });
    }

    // Touch-friendly interactions
    document.querySelectorAll('.floating-card[role="button"]').forEach(card => {
        card.addEventListener('touchstart', function() {
            this.classList.add('touch-active');
        });

        card.addEventListener('touchend', function() {
            setTimeout(() => {
                this.classList.remove('touch-active');
            }, 150);
        });
    });
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }

    @keyframes float {
        0%, 100% { transform: translateY(0px) rotate(0deg); }
        50% { transform: translateY(-20px) rotate(180deg); }
    }

    .animate-in {
        animation: fadeInUp 0.8s ease-out forwards;
    }

    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Close mobile menu when clicking on a link
  document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Navbar background change on scroll + scroll-top button visibility
const navbar = document.querySelector('.navbar');
const scrollTopBtn = document.getElementById('scrollTopBtn');

function applyNavbarTheme() {
  if (!navbar) return;
  const isDark = document.body.classList.contains('dark-theme');
  navbar.style.background = isDark ? 'rgba(2, 6, 23, 0.92)' : 'rgba(255, 255, 255, 0.96)';
  navbar.style.backdropFilter = 'blur(10px)';
  navbar.style.boxShadow = isDark ? '0 2px 10px rgba(0,0,0,0.4)' : '0 2px 10px rgba(0,0,0,0.06)';
}

window.addEventListener('scroll', () => {
  applyNavbarTheme();

  if (scrollTopBtn) {
    if (window.scrollY > 300) {
      scrollTopBtn.classList.add('show');
    } else {
      scrollTopBtn.classList.remove('show');
    }
  }
});

// clicking the logo should display full name (per user request)
const logoLink = document.querySelector('.logo a');
if (logoLink) {
  logoLink.addEventListener('click', (e) => {
    // show a professional name display instead of alert
    showNameDisplay('Nandyala Pavan Kumar');
  });
}                     

// Professional name display function
function showNameDisplay(name) {
  // Create or reuse existing name display modal
  let nameModal = document.getElementById('nameDisplayModal');
  
  if (!nameModal) {
    nameModal = document.createElement('div');
    nameModal.id = 'nameDisplayModal';
    nameModal.className = 'name-display-modal';
    nameModal.setAttribute('aria-hidden', 'true');
    nameModal.innerHTML = `
      <div class="name-display-backdrop"></div>
      <div class="name-display-content">
        <div class="name-display-icon">
          <i class="fas fa-user-circle"></i>
        </div>
        <h2 id="displayNameText"></h2>
        <p>Portfolio Owner</p>
        <button class="btn-primary" onclick="closeNameDisplay()">Close</button>
      </div>
    `;
    document.body.appendChild(nameModal);
    
    // Add close event listeners
    nameModal.querySelector('.name-display-backdrop').addEventListener('click', closeNameDisplay);
  }
  
  // Set the name and show modal
  document.getElementById('displayNameText').textContent = name;
  nameModal.classList.add('open');
  nameModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeNameDisplay() {
  const nameModal = document.getElementById('nameDisplayModal');
  if (nameModal) {
    nameModal.classList.remove('open');
    nameModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
}

// Close name modal with Escape key
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    const nameModal = document.getElementById('nameDisplayModal');
    if (nameModal && nameModal.classList.contains('open')) {
      closeNameDisplay();
    }
  }
});

// Scroll-to-top button
if (scrollTopBtn) {
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Theme toggle (light / dark) with localStorage
const themeToggleBtn = document.getElementById('themeToggle');

if (themeToggleBtn) {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-theme');
    themeToggleBtn.textContent = '☀️';
  }
  applyNavbarTheme();

  themeToggleBtn.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark-theme');
    themeToggleBtn.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    applyNavbarTheme();
  });
}

// Scroll progress bar
const progressBar = document.createElement('div');
progressBar.style.position = 'fixed';
progressBar.style.top = '0';
progressBar.style.left = '0';
progressBar.style.height = '3px';
progressBar.style.width = '0';
progressBar.style.zIndex = '999';
progressBar.style.background = 'linear-gradient(to right, #3b82f6, #22c55e)';
progressBar.style.transition = 'width 0.1s linear';
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = `${progress}%`;
});

// Form submission with inline feedback
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const formData = new FormData(this);
    const fields = ['name', 'email', 'subject', 'message'];
    let valid = true;

    fields.forEach(field => {
      const input = this.querySelector(`[name="${field}"]`);
      const group = input.closest('.form-group');
      const errorEl = this.querySelector(`.error-message[data-for="${field}"]`);
      group.classList.remove('invalid');
      if (errorEl) errorEl.textContent = '';

      if (!input.value.trim()) {
        group.classList.add('invalid');
        if (errorEl) errorEl.textContent = 'This field is required.';
        valid = false;
      } else if (field === 'email' && !/^\S+@\S+\.\S+$/.test(input.value.trim())) {
        group.classList.add('invalid');
        if (errorEl) errorEl.textContent = 'Please enter a valid email.';
        valid = false;
      }
    });

    if (!valid) {
      return;
    }

    const name = formData.get('name');
    // Show success modal with personalized message
    const successModal = document.getElementById('successModal');
    const successMessage = document.getElementById('successMessage');
    if (successModal && successMessage) {
      successMessage.textContent = `Thank you, ${name}! I've received your message and will get back to you soon.`;
      successModal.classList.add('open');
      successModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
    this.reset();
  });
}

// Close success modal function
function closeSuccessModal() {
  const successModal = document.getElementById('successModal');
  if (successModal) {
    successModal.classList.remove('open');
    successModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
}

// Close modal when clicking backdrop
const successBackdrop = document.querySelector('.success-modal-backdrop');
if (successBackdrop) {
  successBackdrop.addEventListener('click', closeSuccessModal);
}

// Close modal with Escape key
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    const successModal = document.getElementById('successModal');
    if (successModal && successModal.classList.contains('open')) {
      closeSuccessModal();
    }
  }
});

// Download resume function
function downloadResume() {
  // Instead of forcing a download, open the resume in a new tab/window so it can be viewed
  // and optionally downloaded by the user. Update the href to your actual resume file.
  const resumePath = 'D:\\certificates\\updated resume.pdf'; // <-- change this to the real path
  window.open(resumePath, '_blank');
}

// Reveal sections on scroll
const revealObserverOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, revealObserverOptions);

// Observe all reveal-on-scroll sections
document.querySelectorAll('.reveal-on-scroll').forEach(section => {
  section.style.opacity = '0';
  section.style.transform = 'translateY(30px)';
  revealObserver.observe(section);
});

// Skill chips animation
const skillItems = document.querySelectorAll('.skill-item');
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
      skillObserver.unobserve(entry.target);
    }
  });
}, revealObserverOptions);

skillItems.forEach(item => {
  skillObserver.observe(item);
});

// Typing effect for hero role line
const heroRoles = [
  'Computer Science Student',
  'Python Developer',
  'Data Visualization Enthusiast',
  'Cloud & AWS Learner'
];

const heroRoleEl = document.getElementById('heroRole');
let roleIndex = 0;
let roleCharIndex = 0;
let deleting = false;

function typeHeroRole() {
  if (!heroRoleEl) return;
  const current = heroRoles[roleIndex];

  if (deleting) {
    heroRoleEl.textContent = current.substring(0, roleCharIndex - 1);
    roleCharIndex--;
  } else {
    heroRoleEl.textContent = current.substring(0, roleCharIndex + 1);
    roleCharIndex++;
  }

  if (!deleting && roleCharIndex === current.length) {
    deleting = true;
    setTimeout(typeHeroRole, 1500);
  } else if (deleting && roleCharIndex === 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % heroRoles.length;
    setTimeout(typeHeroRole, 400);
  } else {
    setTimeout(typeHeroRole, deleting ? 50 : 100);
  }
}

window.addEventListener('load', () => {
  typeHeroRole();
});

// Hero name typing on load
function typeWriter(element, text, speed = 50) {
  let i = 0;
  element.innerHTML = '';

  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }

  type();
}

window.addEventListener('load', () => {
  const heroTitle = document.querySelector('.hero h1 .hero-name');
  if (heroTitle) {
    const originalText = heroTitle.textContent;
    typeWriter(heroTitle, originalText, 90);
  }
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const hero = document.querySelector('.hero');
  if (hero) {
    hero.style.transform = `translateY(${scrolled * 0.2}px)`;
  }
});

// 3D parallax on profile image
const profileImage = document.querySelector('.profile-image');
if (profileImage) {
  profileImage.addEventListener('mousemove', (e) => {
    const rect = profileImage.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    profileImage.style.transform = `rotateX(${y * -6}deg) rotateY(${x * 6}deg) scale(1.02)`;
  });

  profileImage.addEventListener('mouseleave', () => {
    profileImage.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
  });
}

// Dynamic nav link highlighting (scroll spy)
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-menu a');

window.addEventListener('scroll', () => {
  let currentId = '';

  sections.forEach(section => {
    const rect = section.getBoundingClientRect();
    const offsetTop = rect.top + window.scrollY;
    if (window.scrollY >= offsetTop - 120) {
      currentId = section.id;
    }
  });

  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
  });
});

// Add keyboard support to clickable cards (skills, achievements, timeline items)
document.querySelectorAll('.skill-category, .achievement-item, .timeline-item, .exp-item').forEach(card => {
  card.setAttribute('role', 'button');
  card.setAttribute('tabindex', '0');
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      card.click();
    }
  });
});

// Animated counters for hero stats and certifications
function animateCounters(selector) {
  document.querySelectorAll(selector).forEach(el => {
    if (el.dataset.animated === 'true') return;
    const target = parseInt(el.dataset.count, 10);
    if (isNaN(target)) return;
    el.dataset.animated = 'true';
    let current = 0;
    const step = Math.max(1, Math.floor(target / 40));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = target;
        clearInterval(timer);
      } else {
        el.textContent = current;
      }
    }, 30);
  });
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      if (entry.target.id === 'home') {
        animateCounters('.hero-stat-number');
      }
      if (entry.target.id === 'certifications') {
        animateCounters('.stat-number');
      }
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const homeSection = document.getElementById('home');
const certSection = document.getElementById('certifications');
if (homeSection) counterObserver.observe(homeSection);
if (certSection) counterObserver.observe(certSection);

// Certificate viewer: click a certification to show the certificate
const certViewerModal = document.getElementById('certViewerModal');
const certViewerTitle = document.getElementById('certViewerTitle');
const certViewerBody = document.getElementById('certViewerBody');
const certViewerClose = document.getElementById('certViewerClose');
const certViewerBackdrop = document.querySelector('.cert-viewer-backdrop');
const certViewerDownload = document.getElementById('certViewerDownload');

function openCertViewer(src, title) {
  if (!certViewerModal || !certViewerTitle || !certViewerBody) return;
  certViewerTitle.textContent = title;
  certViewerBody.innerHTML = '';
  certViewerDownload.style.display = 'none';
  certViewerDownload.href = '';

  const isPdf = /\.pdf$/i.test(src);
  if (isPdf) {
    const iframe = document.createElement('iframe');
    iframe.src = src;
    certViewerBody.appendChild(iframe);
    certViewerDownload.href = src;
    certViewerDownload.download = src.split('/').pop() || 'certificate.pdf';
    certViewerDownload.style.display = 'inline-flex';
  } else {
    const img = document.createElement('img');
    img.src = src;
    img.alt = title;
    img.onerror = function () {
      certViewerBody.innerHTML = '<p style="padding:2rem;color:var(--gray);">Certificate image not found. Add your file to the <strong>certificates</strong> folder and set the correct path in data-cert-src.</p>';
    };
    certViewerBody.appendChild(img);
    certViewerDownload.href = src;
    certViewerDownload.download = src.split('/').pop() || 'certificate.jpg';
    certViewerDownload.style.display = 'inline-flex';
  }

  certViewerModal.classList.add('open');
  certViewerModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeCertViewer() {
  if (!certViewerModal) return;
  certViewerModal.classList.remove('open');
  certViewerModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

if (certViewerClose) certViewerClose.addEventListener('click', closeCertViewer);
if (certViewerBackdrop) certViewerBackdrop.addEventListener('click', closeCertViewer);

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && certViewerModal && certViewerModal.classList.contains('open')) {
    closeCertViewer();
  }
});

// generic click/keyboard handler for any element that provides a data-cert-src
// this covers .cert-item elements as well as internship/achievement cards
document.querySelectorAll('[data-cert-src]').forEach(function (item) {
  item.addEventListener('click', function () {
    const src = this.getAttribute('data-cert-src');
    const title = this.getAttribute('data-cert-title') || 'Certificate';
    if (src) openCertViewer(src, title);
  });
  item.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const src = this.getAttribute('data-cert-src');
      const title = this.getAttribute('data-cert-title') || 'Certificate';
      if (src) openCertViewer(src, title);
    }
  });
});

// Report viewer: open Power BI or other report URLs in an iframe with fallback
const reportViewerModal = document.getElementById('reportViewerModal');
const reportViewerTitle = document.getElementById('reportViewerTitle');
const reportViewerBody = document.getElementById('reportViewerBody');
const reportViewerClose = document.getElementById('reportViewerClose');
const reportViewerBackdrop = reportViewerModal ? reportViewerModal.querySelector('.cert-viewer-backdrop') : null;
const reportViewerOpen = document.getElementById('reportViewerOpen');

function openReportViewer(src, title) {
  if (!reportViewerModal || !reportViewerBody) {
    // If modal not present, open in new tab
    window.open(src, '_blank');
    return;
  }

  reportViewerTitle.textContent = title || 'Report';
  reportViewerBody.innerHTML = '';
  reportViewerOpen.style.display = 'none';
  reportViewerOpen.href = '';

  // Create iframe and attempt to load src
  const iframe = document.createElement('iframe');
  iframe.src = src;
  iframe.setAttribute('loading', 'lazy');
  iframe.style.width = '100%';
  iframe.style.minHeight = '70vh';
  iframe.allowFullscreen = true;

  // Add a simple loading indicator
  const loader = document.createElement('div');
  loader.style.padding = '2rem';
  loader.style.color = 'var(--gray)';
  loader.textContent = 'Loading report... If the report does not display, click "Open in new tab".';

  reportViewerBody.appendChild(loader);
  reportViewerBody.appendChild(iframe);

  // If the iframe fails to load due to X-Frame-Options, show the fallback
  iframe.addEventListener('error', () => {
    reportViewerBody.innerHTML = '<p style="padding:2rem;color:var(--gray);">Unable to embed this report due to browser or server restrictions. You can open it in a new tab.</p>';
    reportViewerOpen.href = src;
    reportViewerOpen.style.display = 'inline-flex';
  });

  // Also show the open-in-new-tab link by default (some embeds require authentication)
  reportViewerOpen.href = src;
  reportViewerOpen.style.display = 'inline-flex';

  reportViewerModal.classList.add('open');
  reportViewerModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeReportViewer() {
  if (!reportViewerModal) return;
  reportViewerModal.classList.remove('open');
  reportViewerModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (reportViewerBody) reportViewerBody.innerHTML = '';
}

if (reportViewerClose) reportViewerClose.addEventListener('click', closeReportViewer);
if (reportViewerBackdrop) reportViewerBackdrop.addEventListener('click', closeReportViewer);

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && reportViewerModal && reportViewerModal.classList.contains('open')) {
    closeReportViewer();
  }
});

// Attach handlers to any element with data-report-src
document.querySelectorAll('[data-report-src]').forEach(function (item) {
  item.addEventListener('click', function () {
    const src = this.getAttribute('data-report-src');
    const title = this.getAttribute('data-report-title') || 'Report';
    if (src) openReportViewer(src, title);
  });
  item.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const src = this.getAttribute('data-report-src');
      const title = this.getAttribute('data-report-title') || 'Report';
      if (src) openReportViewer(src, title);
    }
  });
});

// Dynamic copyright year
document.addEventListener('DOMContentLoaded', () => {
  const currentYear = new Date().getFullYear();
  const footerYearEl = document.querySelector('.footer p:first-child');
  if (footerYearEl) {
    footerYearEl.innerHTML = `&copy; ${currentYear} Pavan Kumar Nandyala. All Rights Reserved.`;
  }
});

// ----- simple chatbot for portfolio questions -----
const chatbotToggle = document.getElementById('chatbotToggle');
const chatbotWidget = document.getElementById('chatbotWidget');
const chatbotClose = document.getElementById('chatbotClose');
const chatbotSend = document.getElementById('chatbotSend');
const chatbotInput = document.getElementById('chatbotInput');
const chatbotMessages = document.getElementById('chatbotMessages');

const faqAnswers = {
  'name': 'My name is Pavan Kumar Nandyala, a Computer Science student and developer.',
  'skills': 'I am proficient in Python, C, C++, Java, SQL, and have experience with data visualization and AWS.',
  'education': 'I am pursuing a B.Tech in Computer Science & Engineering at GMR Institute of Technology.',
  'internship': 'I completed a cloud computing internship at HashTek Solutions focusing on AWS EC2 and S3.',
  'email': 'You can reach me at nandyalapavankumar15@gmail.com.',
  'phone': '+91 9182346991',
  'location': 'I am based in Ananthavaram, Guntur, India.',
  'resume': 'You can download my resume using the button on the hero section.',
  'interests': 'I enjoy continuous learning, music, technology, and data visualization.'
};

function appendChatMessage(text, sender) {
  const div = document.createElement('div');
  div.className = 'chatbot-message ' + sender;
  div.textContent = text;
  chatbotMessages.appendChild(div);
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function processChatQuestion(question) {
  const key = question.toLowerCase().trim();
  for (const k in faqAnswers) {
    if (key.includes(k)) {
      return faqAnswers[k];
    }
  }
  return "Sorry, I don't have an answer for that yet. Try asking about my skills, education, or contact info.";
}

function sendChat() {
  const text = chatbotInput.value.trim();
  if (!text) return;
  appendChatMessage(text, 'user');
  const response = processChatQuestion(text);
  setTimeout(() => appendChatMessage(response, 'bot'), 500);
  chatbotInput.value = '';
}

if (chatbotToggle && chatbotWidget) {
  chatbotToggle.addEventListener('click', () => {
    chatbotWidget.style.display = 'flex';
    chatbotInput.focus();
  });
}
if (chatbotClose) {
  chatbotClose.addEventListener('click', () => {
    chatbotWidget.style.display = 'none';
  });
}
if (chatbotSend) {
  chatbotSend.addEventListener('click', sendChat);
}
if (chatbotInput) {
  chatbotInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      sendChat();
    }
  });
}

// end chatbot