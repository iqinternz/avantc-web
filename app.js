// AvantCert Enhanced WhatsApp Integration - Professional Website JavaScript
// Advanced animations, multiple conversion points, personalized messaging

(function() {
    'use strict';
    
    console.log('AvantCert Enhanced WhatsApp Website Loading...');
    
    // Enhanced Configuration with Advanced WhatsApp Integration
    const config = {
        whatsappNumber: '+919880442758',
        pages: {
            'home': 'AvantCert - Leading Certification & Consulting Services',
            'about': 'About AvantCert - 10+ Years of Certification Excellence',
            'services': 'Our Services - ISO Certifications & Compliance Solutions',
            'services-showcase': 'Complete Services Portfolio - AvantCert Certification Solutions',
            'quality': 'Quality Management System Certifications - ISO 9001 & ISO 13485',
            'safety': 'Safety & Environmental Management - ISO 45001 & ISO 14001',
            'food-safety': 'Food Safety Management System - ISO 22000 & HACCP',
            'cybersecurity': 'Cybersecurity Certifications - ISO 27001, SOC2, PCI DSS',
            'training': 'Professional Training & Certification Programs',
            'contact': 'Contact AvantCert - Get Your Free Consultation'
        },
        whatsappMessages: {
            home: "Hello! I found AvantCert through your website and I'm interested in learning more about your certification services. Could you please provide information about how you can help my organization achieve international quality certification?",
            about: "Hello! I've been reading about AvantCert's experience and expertise. I'm impressed with your 10+ years in the industry and would like to know more about your certification approach and how you work with clients.",
            services: "Hello! I'm exploring ISO certification services for my organization. Could you provide more details about your comprehensive certification solutions and help me understand which standards would be most suitable for our business?",
            'services-showcase': "Hello! I just explored your comprehensive services showcase and I'm impressed with your expertise across all certification areas. I'd like to discuss certification requirements for my business. Can you provide specific guidance and a detailed consultation?",
            quality: "Hello! I'm interested in ISO 9001 Quality Management System certification for my organization. Could you please share details about your implementation process, timeline, and how you ensure 100% success rate?",
            safety: "Hello! I'm looking into ISO 45001 Occupational Health & Safety and ISO 14001 Environmental Management certifications for my workplace. Please provide information about your implementation methodology and ongoing support.",
            'food-safety': "Hello! I need ISO 22000 Food Safety Management System and HACCP certification for my food business. Could you explain your process and provide information about ensuring compliance throughout our food chain?",
            cybersecurity: "Hello! I'm interested in ISO 27001 Information Security Management certification. Our organization needs to strengthen our cybersecurity posture and ensure compliance. Please provide more details about your approach.",
            training: "Hello! I'm looking for professional training programs related to ISO standards and certification processes. Could you share information about your training offerings, schedules, and certification programs available?",
            contact: "Hello! I submitted an inquiry through your contact form on the website. I'm interested in certification services for my organization and would like to discuss our specific requirements and get a consultation."
        },
        // Industry-specific WhatsApp messages
        industryMessages: {
            manufacturing: "Hello! I work in the manufacturing sector and I'm interested in ISO 9001, ISO 14001, and ISO 45001 certifications. I saw that you have extensive experience with manufacturing companies. Can you provide specific guidance for our industry requirements?",
            healthcare: "Hello! I represent a healthcare organization and we need ISO 13485 and ISO 27001 certifications. I noticed your success stories in the healthcare sector. Can you help us achieve compliance while maintaining our operational efficiency?",
            it: "Hello! I'm from an IT services company and we're looking for ISO 27001 and SOC 2 certifications. I saw your impressive results with cloud service providers achieving 99.9% uptime. Can you help us build similar trust with our enterprise clients?",
            food: "Hello! I work in the food and beverage industry and need ISO 22000 and HACCP certifications. I read about your success helping food companies expand to 15 new markets. Can you provide detailed guidance for our food safety compliance?"
        },
        // Certification-specific messages
        certificationMessages: {
            'iso9001': "Hello! I'm specifically interested in ISO 9001:2015 Quality Management System certification. I saw the 15-25% operational efficiency improvement statistics on your showcase. Can you provide a detailed quote and implementation timeline for our organization?",
            'iso13485': "Hello! I need ISO 13485:2016 Medical Devices Quality Management certification. The 20-30% reduction in regulatory compliance costs mentioned on your site caught my attention. Can you provide specific details for our medical device company?",
            'iso45001': "Hello! I'm looking for ISO 45001:2018 Occupational Health & Safety certification. The 25-40% reduction in workplace incidents is exactly what we need. Can you provide a comprehensive implementation plan for our organization?",
            'iso14001': "Hello! I'm interested in ISO 14001:2015 Environmental Management System certification. The 15-30% reduction in environmental costs would be significant for us. Can you share your approach and provide a detailed quote?",
            'iso22000': "Hello! I need ISO 22000:2018 Food Safety Management System certification. The 20-35% reduction in food safety incidents is crucial for our business. Can you provide specific guidance for our food chain operations?",
            'iso27001': "Hello! I'm interested in ISO 27001:2013 Information Security Management certification. The 30-50% reduction in security incidents would be game-changing for us. Can you provide detailed information about your cybersecurity implementation process?"
        },
        messageTemplates: {
            short: {
                title: "Quick Inquiry",
                generate: (serviceName) => `Hello! I'm interested in ${serviceName} certification services. Please provide basic information about your approach, timeline, and how to get started with the certification process. Looking forward to your guidance.`
            },
            detailed: {
                title: "Detailed Inquiry", 
                generate: (serviceName) => `Hello! I'm interested in ${serviceName} certification for my organization.

Company Details:
- Company Name: [Your Company Name]
- Industry: [Your Industry Sector]
- Employee Count: [Number of employees]
- Current Status: [Brief description of current compliance status]
- Expected Timeline: [Your preferred timeline]
- Budget Range: [If applicable]

Please provide detailed information about:
- Implementation methodology and process
- Timeline and key milestones
- Pricing structure and payment options
- Post-certification support and maintenance
- Training requirements for our team
- Success stories in our industry

Looking forward to your comprehensive response and expert guidance. Thank you!`
            },
            quote: {
                title: "Request Quote",
                generate: (serviceName) => `Hello! I need a detailed quotation for ${serviceName} certification services.

Organization Information:
- Company size: [Number of employees]
- Industry sector: [Industry type]
- Current compliance status: [Brief description]
- Certification scope: [Specific departments/areas]
- Target completion date: [Expected timeline]
- Geographic locations: [Number of sites]
- Previous certifications: [If any]

Please provide a comprehensive proposal including:
- Detailed implementation phases and activities
- Complete pricing breakdown with all costs
- Timeline with milestones and deliverables
- Training and support services included
- Post-certification maintenance costs
- ROI projections and business benefits
- References from similar organizations

I'm ready to proceed quickly with the right partner. Thank you for your expertise!`
            }
        }
    };

    let currentPage = 'home';
    let formData = {};
    let selectedTemplate = 'short';
    let scrollPosition = 0;
    let isScrolling = false;
    
    // Enhanced WhatsApp integration with advanced features
    function openWhatsApp(customMessage = null) {
        const message = customMessage || getContextualMessage();
        const encodedMessage = encodeURIComponent(message);
        const phoneNumber = config.whatsappNumber.replace(/[^0-9]/g, '');
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
        
        console.log('Opening WhatsApp for page:', currentPage);
        console.log('Message preview:', message.substring(0, 100) + '...');
        
        // Add analytics tracking
        trackWhatsAppConversion(currentPage, 'direct_open');
        
        window.open(whatsappUrl, '_blank');
    }
    
    function getContextualMessage() {
        // Time-based greeting
        const hour = new Date().getHours();
        let greeting = "Hello!";
        if (hour < 12) greeting = "Good morning!";
        else if (hour < 17) greeting = "Good afternoon!";
        else greeting = "Good evening!";
        
        // Get appropriate message based on context
        const baseMessage = config.whatsappMessages[currentPage] || config.whatsappMessages.home;
        return baseMessage.replace("Hello!", greeting);
    }
    
    function openWhatsAppModal() {
        const modal = document.getElementById('whatsapp-modal');
        if (modal) {
            modal.classList.remove('hidden');
            setupModalTemplates();
            
            // Add smooth modal animation
            const modalContent = modal.querySelector('.modal-content');
            if (modalContent) {
                modalContent.style.transform = 'scale(0.9) translateY(-20px)';
                modalContent.style.opacity = '0';
                
                requestAnimationFrame(() => {
                    modalContent.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
                    modalContent.style.transform = 'scale(1) translateY(0)';
                    modalContent.style.opacity = '1';
                });
            }
            
            // Track modal opening
            trackWhatsAppConversion(currentPage, 'modal_open');
        } else {
            // Fallback to direct WhatsApp
            openWhatsApp();
        }
    }
    
    function closeWhatsAppModal() {
        const modal = document.getElementById('whatsapp-modal');
        if (modal) {
            const modalContent = modal.querySelector('.modal-content');
            if (modalContent) {
                modalContent.style.transition = 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)';
                modalContent.style.transform = 'scale(0.9) translateY(-20px)';
                modalContent.style.opacity = '0';
                
                setTimeout(() => {
                    modal.classList.add('hidden');
                }, 200);
            } else {
                modal.classList.add('hidden');
            }
        }
    }
    
    function setupModalTemplates() {
        const serviceName = getServiceName(currentPage);
        const templates = document.querySelectorAll('.template-card');
        
        templates.forEach(template => {
            const type = template.dataset.template;
            if (config.messageTemplates[type]) {
                const templateData = config.messageTemplates[type];
                const message = templateData.generate(serviceName);
                template.dataset.message = message;
            }
        });
        
        // Select default template
        const defaultTemplate = document.querySelector('.template-card[data-template="short"]');
        if (defaultTemplate) {
            selectTemplate(defaultTemplate);
        }
    }
    
    function selectTemplate(templateElement) {
        // Remove previous selection
        document.querySelectorAll('.template-card').forEach(t => t.classList.remove('selected'));
        
        // Select new template
        templateElement.classList.add('selected');
        selectedTemplate = templateElement.dataset.template;
        
        // Update custom text area
        const customText = document.getElementById('custom-text');
        const message = templateElement.dataset.message || '';
        
        if (customText) {
            customText.value = message;
        }
    }
    
    function getServiceName(page) {
        const serviceNames = {
            quality: 'ISO 9001 Quality Management System',
            safety: 'ISO 45001 Occupational Health & Safety and ISO 14001 Environmental Management',
            'food-safety': 'ISO 22000 Food Safety Management System and HACCP',
            cybersecurity: 'ISO 27001 Information Security Management',
            training: 'Professional Training and Certification Programs',
            services: 'comprehensive certification services',
            'services-showcase': 'comprehensive certification services',
            home: 'certification services',
            about: 'certification services',
            contact: 'certification services'
        };
        return serviceNames[page] || 'certification services';
    }
    
    // Enhanced WhatsApp button animations based on user behavior
    function initializeAdvancedWhatsAppAnimations() {
        const whatsappFloat = document.getElementById('whatsapp-float');
        const whatsappButton = whatsappFloat?.querySelector('.whatsapp-button');
        
        if (!whatsappButton) return;
        
        // Scroll-triggered intensity
        let scrollTimeout;
        window.addEventListener('scroll', () => {
            const currentScroll = window.scrollY;
            const scrollDelta = Math.abs(currentScroll - scrollPosition);
            scrollPosition = currentScroll;
            
            // Intensify animations on scroll
            if (scrollDelta > 50) {
                whatsappFloat.classList.add('scroll-active');
                
                clearTimeout(scrollTimeout);
                scrollTimeout = setTimeout(() => {
                    whatsappFloat.classList.remove('scroll-active');
                }, 3000);
            }
        });
        
        // Time-based attention grabber
        setTimeout(() => {
            whatsappButton.style.animation += ', attention-blink 2s ease-in-out 3';
        }, 10000);
        
        // Idle detection for enhanced animation
        let idleTimer;
        function resetIdleTimer() {
            clearTimeout(idleTimer);
            idleTimer = setTimeout(() => {
                whatsappButton.style.animation += ', gentle-shake 1s ease-in-out 2';
                
                // Show tooltip briefly
                const tooltip = whatsappFloat.querySelector('.whatsapp-tooltip');
                if (tooltip) {
                    tooltip.style.opacity = '1';
                    tooltip.style.transform = 'translateX(0)';
                    setTimeout(() => {
                        tooltip.style.opacity = '0';
                        tooltip.style.transform = 'translateX(10px)';
                    }, 3000);
                }
            }, 30000); // 30 seconds of inactivity
        }
        
        // Reset idle timer on user interaction
        ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'].forEach(event => {
            document.addEventListener(event, resetIdleTimer, true);
        });
        
        resetIdleTimer();
    }
    
    // Industry and certification-specific WhatsApp handlers
    function setupSpecificWhatsAppHandlers() {
        // Industry-specific WhatsApp buttons
        const industryButtons = {
            'whatsapp-manufacturing': 'manufacturing',
            'whatsapp-healthcare': 'healthcare',
            'whatsapp-it': 'it',
            'whatsapp-food': 'food'
        };
        
        Object.entries(industryButtons).forEach(([buttonId, industry]) => {
            const button = document.getElementById(buttonId);
            if (button) {
                button.addEventListener('click', (e) => {
                    e.preventDefault();
                    const message = config.industryMessages[industry];
                    openWhatsApp(message);
                    trackWhatsAppConversion(currentPage, `industry_${industry}`);
                });
            }
        });
        
        // Certification-specific WhatsApp buttons
        const certificationButtons = {
            'whatsapp-iso9001': 'iso9001',
            'whatsapp-iso13485': 'iso13485',
            'whatsapp-iso45001': 'iso45001',
            'whatsapp-iso14001': 'iso14001',
            'whatsapp-iso22000': 'iso22000',
            'whatsapp-iso27001': 'iso27001'
        };
        
        Object.entries(certificationButtons).forEach(([buttonId, certification]) => {
            const button = document.getElementById(buttonId);
            if (button) {
                button.addEventListener('click', (e) => {
                    e.preventDefault();
                    const message = config.certificationMessages[certification];
                    openWhatsApp(message);
                    trackWhatsAppConversion(currentPage, `cert_${certification}`);
                });
            }
        });
        
        // Services showcase CTA
        const showcaseCTA = document.getElementById('whatsapp-showcase-cta');
        if (showcaseCTA) {
            showcaseCTA.addEventListener('click', (e) => {
                e.preventDefault();
                const message = config.whatsappMessages['services-showcase'];
                openWhatsApp(message);
                trackWhatsAppConversion('services-showcase', 'showcase_cta');
            });
        }
        
        // Navbar WhatsApp button
        const navWhatsApp = document.getElementById('nav-whatsapp');
        if (navWhatsApp) {
            navWhatsApp.addEventListener('click', (e) => {
                e.preventDefault();
                openWhatsAppModal();
                trackWhatsAppConversion(currentPage, 'navbar_whatsapp');
            });
        }
    }
    
    // Analytics tracking for conversion optimization
    function trackWhatsAppConversion(page, source) {
        console.log(`WhatsApp Conversion: ${page} -> ${source}`);
        
        // Here you would integrate with your analytics platform
        // Example: Google Analytics, Mixpanel, etc.
        if (typeof gtag !== 'undefined') {
            gtag('event', 'whatsapp_click', {
                'page': page,
                'source': source,
                'timestamp': new Date().toISOString()
            });
        }
    }
    
    // Core navigation function (enhanced)
    function navigateToPage(page) {
        console.log('Navigating to page:', page);
        
        if (!config.pages[page]) {
            console.warn('Page not found:', page, 'defaulting to home');
            page = 'home';
        }

        // Prevent navigation if already on the same page
        if (currentPage === page) {
            console.log('Already on page:', page);
            return;
        }

        const previousPage = currentPage;
        currentPage = page;
        
        // Hide all pages with fade out
        const allPages = document.querySelectorAll('.page');
        allPages.forEach(p => {
            p.classList.remove('active');
            p.style.display = 'none';
        });

        // Show target page with fade in
        const targetPage = document.getElementById(page);
        if (targetPage) {
            targetPage.classList.add('active');
            targetPage.style.display = 'block';
            
            // Add smooth entrance animation
            targetPage.style.opacity = '0';
            targetPage.style.transform = 'translateY(20px)';
            
            requestAnimationFrame(() => {
                targetPage.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
                targetPage.style.opacity = '1';
                targetPage.style.transform = 'translateY(0)';
            });
            
            console.log('Successfully navigated from', previousPage, 'to', page);
        } else {
            console.error('Page element not found:', page);
            currentPage = previousPage;
            return;
        }

        // Update navigation active states
        updateActiveNav(page);
        
        // Update document title
        document.title = config.pages[page];
        
        // Update URL hash
        if (window.location.hash.slice(1) !== page) {
            history.pushState({page}, config.pages[page], `#${page}`);
        }
        
        // Scroll to top smoothly
        window.scrollTo({top: 0, behavior: 'smooth'});
        
        // Close mobile menu
        closeMobileMenu();
        
        // Initialize page-specific features
        initializePageFeatures(page);
        
        // Re-setup WhatsApp handlers for new page
        setTimeout(setupSpecificWhatsAppHandlers, 100);
    }
    
    function updateActiveNav(page) {
        // Remove all active states
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        
        // Add active state to current page or parent page
        const navLink = document.querySelector(`.nav-link[data-page="${page}"]`);
        if (navLink) {
            navLink.classList.add('active');
        } else {
            // Handle service subpages by activating Services menu
            const servicePages = ['quality', 'safety', 'food-safety', 'cybersecurity', 'services-showcase'];
            if (servicePages.includes(page)) {
                const servicesLink = document.querySelector('.nav-link[data-page="services"], .dropdown-trigger');
                if (servicesLink) {
                    servicesLink.classList.add('active');
                }
            }
        }
    }
    
    function closeMobileMenu() {
        const navMenu = document.getElementById('nav-menu');
        const navToggle = document.getElementById('nav-toggle');
        
        if (navMenu) navMenu.classList.remove('active');
        if (navToggle) navToggle.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    function initializePageFeatures(page) {
        // Initialize FAQ accordion for service pages
        if (['quality', 'safety', 'food-safety', 'cybersecurity'].includes(page)) {
            setTimeout(() => initializeFAQ(), 100);
        }
        
        // Initialize services showcase scroll behavior
        if (page === 'services-showcase') {
            setTimeout(() => initializeServicesShowcase(), 100);
        }
        
        // Add entrance animations for cards and elements
        setTimeout(() => {
            const animatedElements = document.querySelectorAll('.service-card, .feature-card, .process-step, .stat-card, .benefit-item, .certification-card, .industry-card, .success-story');
            animatedElements.forEach((element, index) => {
                if (element.style) {
                    element.style.animationDelay = `${index * 0.1}s`;
                    element.style.opacity = '0';
                    element.style.transform = 'translateY(20px)';
                    
                    setTimeout(() => {
                        element.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
                        element.style.opacity = '1';
                        element.style.transform = 'translateY(0)';
                    }, index * 100);
                }
            });
        }, 200);
    }
    
    // Services showcase specific functionality
    function initializeServicesShowcase() {
        // Smooth scroll for navigation items
        const navItems = document.querySelectorAll('.services-nav .nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const href = item.getAttribute('href');
                if (href && href.startsWith('#')) {
                    const targetId = href.substring(1);
                    const targetElement = document.getElementById(targetId);
                    if (targetElement) {
                        targetElement.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                }
            });
        });
        
        // Update active nav item on scroll
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.id;
                    navItems.forEach(item => item.classList.remove('active'));
                    const activeItem = document.querySelector(`.services-nav .nav-item[href="#${id}"]`);
                    if (activeItem) {
                        activeItem.classList.add('active');
                    }
                }
            });
        }, {
            threshold: 0.3,
            rootMargin: '-100px 0px -100px 0px'
        });
        
        // Observe showcase sections
        const showcaseSections = document.querySelectorAll('.service-showcase-section');
        showcaseSections.forEach(section => observer.observe(section));
    }
    
    // FAQ Accordion functionality (enhanced)
    function initializeFAQ() {
        const faqItems = document.querySelectorAll('.faq-item');
        
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            const answer = item.querySelector('.faq-answer');
            
            if (question && answer) {
                // Remove existing event listeners by cloning
                const newQuestion = question.cloneNode(true);
                question.parentNode.replaceChild(newQuestion, question);
                
                newQuestion.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    
                    const isActive = item.classList.contains('active');
                    
                    // Close all FAQ items first
                    faqItems.forEach(faq => {
                        faq.classList.remove('active');
                        const faqAnswer = faq.querySelector('.faq-answer');
                        if (faqAnswer) {
                            faqAnswer.style.maxHeight = '0';
                        }
                    });
                    
                    // Open clicked item if it wasn't active
                    if (!isActive) {
                        item.classList.add('active');
                        answer.style.maxHeight = answer.scrollHeight + 'px';
                    }
                });
            }
        });
    }
    
    // Form handling with enhanced UX and WhatsApp integration
    function handleFormSubmit(e) {
        e.preventDefault();
        console.log('Contact form submitted');
        
        const form = e.target;
        const formDataObj = new FormData(form);
        
        // Store form data
        formData = {};
        for (let [key, value] of formDataObj.entries()) {
            formData[key] = value;
        }
        
        // Validate required fields
        const requiredFields = form.querySelectorAll('[required]');
        let isValid = true;
        
        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                field.style.borderColor = '#ef4444';
                isValid = false;
                
                // Add shake animation to invalid field
                field.style.animation = 'gentle-shake 0.5s ease-in-out';
                setTimeout(() => {
                    field.style.animation = '';
                }, 500);
            } else {
                field.style.borderColor = '';
            }
        });
        
        if (!isValid) {
            console.log('Form validation failed');
            return;
        }
        
        // Show loading state with enhanced animation
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" style="animation: spin 1s linear infinite;">
                <circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="2" fill="none" stroke-dasharray="37.7" stroke-dashoffset="37.7" opacity="0.3"/>
                <path d="M8 2v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
            Sending Message...
        `;
        submitBtn.disabled = true;
        
        // Add CSS for spin animation
        if (!document.getElementById('spin-animation')) {
            const style = document.createElement('style');
            style.id = 'spin-animation';
            style.textContent = '@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }';
            document.head.appendChild(style);
        }
        
        // Simulate form submission with realistic delay
        setTimeout(() => {
            form.style.transition = 'opacity 0.4s ease-out, transform 0.4s ease-out';
            form.style.opacity = '0';
            form.style.transform = 'translateY(-20px)';
            
            setTimeout(() => {
                form.style.display = 'none';
                const successDiv = document.getElementById('form-success');
                if (successDiv) {
                    successDiv.classList.remove('hidden');
                    successDiv.style.opacity = '0';
                    successDiv.style.transform = 'translateY(20px)';
                    
                    requestAnimationFrame(() => {
                        successDiv.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
                        successDiv.style.opacity = '1';
                        successDiv.style.transform = 'translateY(0)';
                    });
                }
            }, 400);
            
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Track form submission
            trackWhatsAppConversion('contact', 'form_submit');
            
            console.log('Form submitted successfully');
        }, 2500);
    }
    
    function sendFormToWhatsApp() {
        const name = formData.name || '';
        const company = formData.company || '';
        const email = formData.email || '';
        const phone = formData.phone || '';
        const service = formData.service || '';
        const message = formData.message || '';
        
        // Map service codes to readable names
        const serviceNames = {
            'iso-9001': 'ISO 9001 - Quality Management',
            'iso-27001': 'ISO 27001 - Information Security',
            'iso-45001': 'ISO 45001 - Occupational Health & Safety',
            'iso-22000': 'ISO 22000 - Food Safety Management',
            'iso-14001': 'ISO 14001 - Environmental Management',
            'soc2': 'SOC2 Certification',
            'pci-dss': 'PCI DSS Compliance',
            'vapt': 'VAPT Services',
            'training': 'Training Programs',
            'other': 'Other Services'
        };

        const whatsappMessage = `Hello! I submitted a contact form on your AvantCert website. Here are my details:

*Contact Information:*
👤 Name: ${name}
🏢 Company: ${company || 'Not specified'}
📧 Email: ${email}
📱 Phone: ${phone || 'Not specified'}

*Service Interest:* ${serviceNames[service] || service || 'General inquiry'}

*Message:*
${message || 'No additional message provided'}

I'm interested in learning more about your certification services and would appreciate a detailed consultation to discuss our specific requirements. 

Could you please provide:
- Implementation timeline and process
- Pricing and payment options
- Training requirements
- Post-certification support
- Success stories in our industry

Looking forward to your expert guidance and starting our certification journey with AvantCert!

Thank you for your time and expertise.`;

        openWhatsApp(whatsappMessage);
        trackWhatsAppConversion('contact', 'form_to_whatsapp');
    }
    
    // Scroll effects and navbar behavior (enhanced)
    function initializeScrollEffects() {
        const navbar = document.querySelector('.navbar');
        let lastScrollY = window.scrollY;
        
        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;
            
            // Add/remove scrolled class for styling
            if (currentScrollY > 50) {
                navbar?.classList.add('scrolled');
            } else {
                navbar?.classList.remove('scrolled');
            }
            
            lastScrollY = currentScrollY;
        });
        
        // Smooth scroll for anchor links
        document.addEventListener('click', (e) => {
            const target = e.target;
            if (target.matches('a[href^="#"]') && target.getAttribute('href').length > 1) {
                const href = target.getAttribute('href');
                if (href.startsWith('#') && !target.hasAttribute('data-page')) {
                    e.preventDefault();
                    const targetId = href.substring(1);
                    const targetElement = document.getElementById(targetId);
                    
                    if (targetElement) {
                        targetElement.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                }
            }
        });
    }
    
    // Enhanced event handler setup with advanced WhatsApp integration
    function setupEventHandlers() {
        console.log('Setting up enhanced event handlers with WhatsApp integration...');
        
        // Global click handler with improved delegation
        document.addEventListener('click', function(e) {
            e.stopPropagation();
            
            const target = e.target;
            const closest = target.closest ? target.closest.bind(target) : () => null;
            
            // Handle navigation links with data-page attribute
            const pageElement = target.hasAttribute('data-page') ? target : closest('[data-page]');
            if (pageElement && pageElement.dataset.page) {
                e.preventDefault();
                const page = pageElement.dataset.page;
                console.log('Navigation via data-page:', page);
                navigateToPage(page);
                return;
            }
            
            // Handle anchor hash links
            const anchorElement = target.matches('a[href^="#"]') ? target : closest('a[href^="#"]');
            if (anchorElement && anchorElement.href && anchorElement.hasAttribute('data-page')) {
                e.preventDefault();
                const href = anchorElement.getAttribute('href');
                if (href && href.length > 1) {
                    const page = href.slice(1);
                    console.log('Navigation via href:', page);
                    navigateToPage(page);
                }
                return;
            }
            
            // Enhanced WhatsApp floating button
            if (target.matches('.whatsapp-button') || closest('.whatsapp-button') || 
                target.matches('.whatsapp-float') || closest('.whatsapp-float')) {
                e.preventDefault();
                console.log('WhatsApp floating button clicked');
                openWhatsAppModal();
                return;
            }
            
            // Modal interactions
            if (target.matches('.modal-close, .modal-cancel') || closest('.modal-close, .modal-cancel')) {
                e.preventDefault();
                closeWhatsAppModal();
                return;
            }
            
            if (target.matches('.modal-backdrop')) {
                e.preventDefault();
                closeWhatsAppModal();
                return;
            }
            
            // Template selection in WhatsApp modal
            const templateCard = target.matches('.template-card') ? target : closest('.template-card');
            if (templateCard) {
                e.preventDefault();
                selectTemplate(templateCard);
                return;
            }
            
            // WhatsApp modal send button
            if (target.matches('#open-whatsapp') || target.id === 'open-whatsapp') {
                e.preventDefault();
                const customText = document.getElementById('custom-text');
                const message = (customText && customText.value.trim()) || 
                              document.querySelector('.template-card.selected')?.dataset.message ||
                              config.whatsappMessages[currentPage];
                
                openWhatsApp(message);
                closeWhatsAppModal();
                trackWhatsAppConversion(currentPage, 'modal_send');
                return;
            }
            
            // Form success WhatsApp button
            if (target.matches('#send-to-whatsapp') || target.id === 'send-to-whatsapp') {
                e.preventDefault();
                sendFormToWhatsApp();
                return;
            }
            
            // Service cards navigation
            const serviceCard = target.matches('.service-card') ? target : closest('.service-card');
            if (serviceCard && serviceCard.dataset.page) {
                e.preventDefault();
                console.log('Service card clicked:', serviceCard.dataset.page);
                navigateToPage(serviceCard.dataset.page);
                return;
            }
            
            // CTA buttons (excluding form submit buttons and WhatsApp buttons)
            const ctaButton = target.matches('.btn-primary, .btn-secondary') ? target : 
                             closest('.btn-primary, .btn-secondary');
            if (ctaButton && ctaButton.type !== 'submit' && 
                !ctaButton.matches('#open-whatsapp, #send-to-whatsapp, #nav-whatsapp') &&
                !ctaButton.id.startsWith('whatsapp-')) {
                
                e.preventDefault();
                const text = ctaButton.textContent.toLowerCase();
                console.log('CTA button clicked:', text);
                
                if (text.includes('get started') || text.includes('start') || text.includes('quote') || 
                    text.includes('consultation')) {
                    navigateToPage('contact');
                } else if (text.includes('explore') || text.includes('services')) {
                    navigateToPage('services-showcase');
                } else {
                    navigateToPage('contact');
                }
                return;
            }
        });
        
        // Mobile menu toggle
        const navToggle = document.getElementById('nav-toggle');
        if (navToggle) {
            navToggle.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                const navMenu = document.getElementById('nav-menu');
                if (navMenu) {
                    const isActive = navMenu.classList.contains('active');
                    
                    if (isActive) {
                        navMenu.classList.remove('active');
                        navToggle.classList.remove('active');
                        document.body.style.overflow = '';
                    } else {
                        navMenu.classList.add('active');
                        navToggle.classList.add('active');
                        document.body.style.overflow = 'hidden';
                    }
                }
            });
        }
        
        // Contact form submission
        const contactForm = document.getElementById('contact-form');
        if (contactForm) {
            contactForm.addEventListener('submit', handleFormSubmit);
        }
        
        // Hash change handling for browser back/forward
        window.addEventListener('hashchange', function() {
            const hash = window.location.hash.slice(1) || 'home';
            if (hash !== currentPage) {
                navigateToPage(hash);
            }
        });
        
        // Keyboard accessibility
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeWhatsAppModal();
                closeMobileMenu();
            }
        });
        
        // Form field validation on blur with enhanced UX
        document.addEventListener('blur', function(e) {
            if (e.target.matches('.form-control[required]')) {
                if (!e.target.value.trim()) {
                    e.target.style.borderColor = '#ef4444';
                    e.target.style.boxShadow = '0 0 0 3px rgba(239, 68, 68, 0.1)';
                } else {
                    e.target.style.borderColor = '#10b981';
                    e.target.style.boxShadow = '0 0 0 3px rgba(16, 185, 129, 0.1)';
                    setTimeout(() => {
                        e.target.style.borderColor = '';
                        e.target.style.boxShadow = '';
                    }, 2000);
                }
            }
        }, true);
        
        console.log('Enhanced event handlers with WhatsApp integration setup complete');
    }
    
    // Exit intent detection for WhatsApp modal
    function initializeExitIntent() {
        let hasShownExitIntent = false;
        
        document.addEventListener('mouseleave', function(e) {
            if (e.clientY <= 0 && !hasShownExitIntent && currentPage !== 'contact') {
                hasShownExitIntent = true;
                
                setTimeout(() => {
                    const exitMessage = config.whatsappMessages.contact.replace(
                        "I submitted an inquiry through your contact form",
                        "I was browsing your website and have some questions about certification services. Before I leave, could you quickly tell me about your process and how you can help my organization?"
                    );
                    
                    // Show exit intent modal or direct WhatsApp
                    if (confirm("Wait! Have questions about ISO certification? Let's chat on WhatsApp for instant answers!")) {
                        openWhatsApp(exitMessage);
                        trackWhatsAppConversion(currentPage, 'exit_intent');
                    }
                }, 1000);
            }
        });
    }
    
    // Initialize application with enhanced WhatsApp features
    function init() {
        console.log('Initializing AvantCert Enhanced WhatsApp Website...');
        
        // Setup event handlers
        setupEventHandlers();
        
        // Initialize scroll effects
        initializeScrollEffects();
        
        // Initialize advanced WhatsApp animations
        initializeAdvancedWhatsAppAnimations();
        
        // Setup specific WhatsApp handlers
        setupSpecificWhatsAppHandlers();
        
        // Initialize exit intent detection
        initializeExitIntent();
        
        // Set initial page based on URL hash
        const initialPage = window.location.hash.slice(1) || 'home';
        navigateToPage(initialPage);
        
        // Add loaded class to body for entrance animations
        setTimeout(() => {
            document.body.classList.add('loaded');
        }, 100);
        
        // Initialize hero animations if on home page
        if (initialPage === 'home') {
            setTimeout(() => {
                const heroElements = document.querySelectorAll('.hero-badge, .hero-title, .hero-subtitle, .hero-actions, .hero-stats');
                heroElements.forEach((element, index) => {
                    element.style.animationDelay = `${index * 0.2}s`;
                });
            }, 200);
        }
        
        console.log('AvantCert Enhanced WhatsApp Website initialized successfully');
        console.log('Available pages:', Object.keys(config.pages));
        console.log('WhatsApp integrations: Floating button, Navbar, Industry-specific, Certification-specific, Form integration');
        console.log('Current page:', currentPage);
    }
    
    // Global functions for debugging and external access
    window.navigateToPage = navigateToPage;
    window.openWhatsApp = openWhatsApp;
    window.openWhatsAppModal = openWhatsAppModal;
    window.trackWhatsAppConversion = trackWhatsAppConversion;
    
    // Start the application
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
    // Export for debugging and external access
    window.AvantCert = {
        navigateToPage,
        openWhatsApp,
        openWhatsAppModal,
        closeWhatsAppModal,
        trackWhatsAppConversion,
        config,
        getCurrentPage: () => currentPage,
        getFormData: () => formData,
        init,
        version: '4.0 - Enhanced WhatsApp Integration & Services Showcase'
    };

    // Services Dropdown – unified controller (single source of truth)
document.addEventListener('DOMContentLoaded', function () {
    const navDropdown = document.querySelector('.nav-dropdown');
    const dropdownMenu = document.querySelector('.dropdown-menu');
    const dropdownTrigger = document.querySelector('.dropdown-trigger');
    
    if (!navDropdown || !dropdownMenu || !dropdownTrigger) return;
  
    let hoverTimeout;
    let isOpen = false;
  
    const open = () => {
      if (isOpen) return;
      isOpen = true;
      navDropdown.classList.add('dropdown-active');
      
      if (window.matchMedia('(max-width: 768px)').matches) {
        document.body.classList.add('body-lock');
      }
      
      dropdownMenu.querySelectorAll('.dropdown-item').forEach((item, i) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(8px)';
        setTimeout(() => {
          item.style.opacity = '1';
          item.style.transform = 'translateY(0)';
        }, i * 30);
      });
    };
  
    const close = () => {
      if (!isOpen) return;
      isOpen = false;
      navDropdown.classList.remove('dropdown-active');
      document.body.classList.remove('body-lock');
      
      dropdownMenu.querySelectorAll('.dropdown-item').forEach(item => {
        item.style.opacity = '';
        item.style.transform = '';
      });
    };
  
    const isDesktop = () => window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  
    // Hover intent on desktop
    navDropdown.addEventListener('mouseenter', () => {
      if (!isDesktop()) return;
      clearTimeout(hoverTimeout);
      hoverTimeout = setTimeout(open, 100);
    });
  
    navDropdown.addEventListener('mouseleave', () => {
      if (!isDesktop()) return;
      clearTimeout(hoverTimeout);
      hoverTimeout = setTimeout(close, 150);
    });
  
    // Click toggle (works everywhere)
    dropdownTrigger.addEventListener('click', (e) => {
      e.preventDefault();
      isOpen ? close() : open();
    });
  
    // Keyboard support
    dropdownTrigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        isOpen ? close() : open();
      }
      if (e.key === 'Escape') {
        close();
        dropdownTrigger.focus();
      }
    });
  
    // Click outside to close
    document.addEventListener('click', (e) => {
      if (!navDropdown.contains(e.target)) close();
    });
  
    // Cleanup on resize breakpoint changes
    window.addEventListener('resize', () => {
      if (!isOpen) document.body.classList.remove('body-lock');
    });
  
    // Optional micro-interactions
    dropdownMenu.querySelectorAll('.dropdown-item').forEach(item => {
      item.addEventListener('mouseenter', function () {
        this.style.transform = 'translateX(6px) scale(1.02)';
        if ('vibrate' in navigator) navigator.vibrate(1);
      });
  
      item.addEventListener('mouseleave', function () {
        this.style.transform = '';
      });
  
      item.addEventListener('click', function (e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        
        ripple.style.cssText = `
          position: absolute;
          width: ${size}px;
          height: ${size}px;
          left: ${e.clientX - rect.left - size / 2}px;
          top: ${e.clientY - rect.top - size / 2}px;
          background: rgba(30, 58, 138, 0.1);
          border-radius: 50%;
          transform: scale(0);
          animation: ripple 0.5s ease-out;
          pointer-events: none;
          z-index: 10;
        `;
        
        this.style.position = 'relative';
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 500);
      });
    });
  
    // Add the ripple animation CSS if not already present
    if (!document.querySelector('#ripple-animation')) {
      const style = document.createElement('style');
      style.id = 'ripple-animation';
      style.textContent = `
        @keyframes ripple {
          to {
            transform: scale(2);
            opacity: 0;
          }
        }
      `;
      document.head.appendChild(style);
    }
  });
    
    console.log('AvantCert Enhanced JavaScript loaded successfully');
    console.log('WhatsApp Features: Advanced animations, Multiple conversion points, Industry-specific messaging, Exit-intent detection');
    
})();