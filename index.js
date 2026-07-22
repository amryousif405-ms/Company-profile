/* ==========================================================================
   Riyadah Al-Amaken Website Core Logic
   Includes: Language Toggle, Slider, Stats Count-Up, Scroll Reveal, Modals
   ========================================================================== */

// 1. Team Members Data Dictionary
const teamData = {
    gm: {
        nameAr: "الأستاذ / يزيد بن حمد الفارس",
        nameEn: "Mr. Yazeed Bin Hamad Al-Faris",
        roleAr: "المدير العام ورئيس مجلس الإدارة",
        roleEn: "General Manager & Board Chairman",
        bioAr: "يمتلك الأستاذ يزيد خبرة عشرون عاماً في مجال إدارة الفنادق والضيافة الفندقية في المملكة العربية السعودية، حيث قاد العديد من المشاريع الاستثمارية والتشغيلية الكبرى بخطى استراتيجية واثقة نحو تحقيق الريادة والتميز، والارتقاء بأسلوب الضيافة وخدمة ضيوف الرحمن بأعلى معايير الجودة العالمية.",
        bioEn: "Mr. Yazeed holds twenty years of experience in hotel management and hospitality in the Kingdom of Saudi Arabia. He has led major investment and operational projects with steady strategic steps toward achieving leadership, distinction, and elevating hospitality standards for the Guests of Allah.",
        email: "yazed1500@gmail.com",
        img: "assets/general_manager.jpg"
    },
    cfo: {
        nameAr: "الأستاذ / عمرو محمد يوسف",
        nameEn: "Mr. Amr Mohammed Yousif",
        roleAr: "المدير المالي التنفيذي",
        roleEn: "Chief Financial Officer (CFO)",
        bioAr: "المدير المالي التنفيذي، مستشار وخبير مالي معتمد يمتلك خبرة استراتيجية تتجاوز 15 عاماً في قيادة الإدارة المالية والتخطيط الاستثماري بالقطاع الفندقي والعقاري بالمملكة. يتولى إدارة التدفقات النقدية والهياكل التمويلية الكبرى، وتحسين كفاءة التكاليف التشغيلية، وصياغة استراتيجيات التحوط والتحليل المالي المتقدم وتقييم الجدوى الاستثمارية لفرص التوسع. يشرف برؤية ثاقبة على تعزيز الملاءة المالية وضمان النمو المستدام وتعظيم العائد على الاستثمار لمساهمي وشركاء الشركة.",
        bioEn: "Chief Financial Officer (CFO), a certified financial consultant with over 15 years of strategic leadership in corporate finance, investment planning, and treasury management across the Kingdom's hospitality and real estate sectors. He directs large-scale capital structuring, cash flow optimization, operational cost efficiencies, and advanced feasibility assessments for portfolio expansion. With sharp strategic acumen, he oversees the company's financial solvency, long-term sustainable growth, and ROI maximization for partners and stakeholders.",
        email: "amryousif405@gmail.com",
        img: "assets/financial_manager.jpg"
    },
    dev_manager: {
        nameAr: "الأستاذ / أحمد جمال خليل",
        nameEn: "Mr. Ahmed Gamal Khalil",
        roleAr: "مدير إدارة التطوير",
        roleEn: "Director of Development",
        bioAr: "يقود الأستاذ أحمد جمال خليل إدارة التطوير والاستثمار بالشركة، حيث يمتلك خبرة واسعة ومتقدمة في دراسة واقتناص الفرص الاستثمارية الفندقية والعقارية، والتخطيط الاستراتيجي لتوسيع المحفظة التشغيلية في مكة المكرمة والمدينة المنورة، وتأسيس شراكات تجارية مستدامة.",
        bioEn: "Mr. Ahmed Gamal Khalil leads the company's Development & Investment Department. He holds advanced expertise in evaluating hotel and real estate investment opportunities, strategic planning for operational expansion in Makkah and Madinah, and establishing sustainable high-value partnerships.",
        email: "masa_agg@yahoo.com",
        img: "assets/development_manager.jpg"
    },
    chief_accountant: {
        nameAr: "الأستاذ / جعفر محمد الحسن",
        nameEn: "Mr. Jafar Mohammed Al-Hassan",
        roleAr: "رئيس حسابات",
        roleEn: "Chief Accountant",
        bioAr: "رئيس الحسابات، يمتلك خبرة تتجاوز 12 عاماً في إدارة ومراجعة الحسابات الفندقية والمالية، وإعداد القوائم والتقارير المالية الدورية، ومراقبة التدفقات النقدية والالتزامات والضرائب بالتنسيق مع الإدارة المالية.",
        bioEn: "Chief Accountant with over 12 years of experience in managing and auditing hotel and financial accounts, preparing periodic financial statements, and monitoring cash flows, liabilities, and tax compliance.",
        email: "dbdobdbdob@gmail.com",
        img: "assets/accountant_1.jpg"
    },
    cost_accountant: {
        nameAr: "الأستاذ / محمد علي عبد الحليم",
        nameEn: "Mr. Mohammed Ali Abdel-Halim",
        roleAr: "محاسب مالي تكاليف",
        roleEn: "Cost & Financial Accountant",
        bioAr: "محاسب مالي وتكاليف، يمتلك خبرة تتجاوز 7 سنوات في المحاسبة المالية ومحاسبة التكاليف الفندقية وإعداد التقارير والتحليلات المشتريات التشغيلية والرواتب، لضمان أعلى مستويات كفاءة الإنفاق والتحكم المالي.",
        bioEn: "Cost & Financial Accountant with over 7 years of experience in corporate financial accounting, hotel cost control, operational procurement reporting, and payroll auditing to ensure maximum spending efficiency.",
        email: "mohamedali@gmail.com",
        img: "assets/accountant_2.jpg"
    },
    hotel_manager: {
        nameAr: "الأستاذ / خادم حسين",
        nameEn: "Mr. Khadim Hussain",
        roleAr: "مدير إدارة الفنادق",
        roleEn: "Director of Hotel Management",
        bioAr: "يمتلك الأستاذ خادم حسين خبرة واسعة تزيد عن 15 عاماً في قيادة وإدارة الفنادق وتطوير الأداء التشغيلي والجودة الفندقية، حيث يتولى الإشراف المباشر على التميز التشغيلي والارتقاء بخدمات الضيافة وتجربة النزلاء وضيوف الرحمن بكافة فنادق الشركة.",
        bioEn: "Mr. Khadim Hussain brings over 15 years of extensive experience in hotel management, operational optimization, and hospitality quality control. He directly oversees operational excellence and elevates guest experience across all company hotels.",
        email: "khadim@riyadahalamaken.com",
        img: "assets/hotel_manager.jpg"
    }
};

// Key Aliases
teamData.fm = teamData.cfo;
teamData.dm = teamData.dev_manager;
teamData.hm = teamData.hotel_manager;
teamData.ac1 = teamData.chief_accountant;
teamData.ac2 = teamData.cost_accountant;

// 2. Language Switch Logic
const langSwitchBtn = document.getElementById('langSwitch');

function setLanguage(lang) {
    const htmlElem = document.documentElement;
    if (lang === 'en') {
        htmlElem.setAttribute('lang', 'en');
        htmlElem.setAttribute('dir', 'ltr');
        localStorage.setItem('riyadah-lang', 'en');
    } else {
        htmlElem.setAttribute('lang', 'ar');
        htmlElem.setAttribute('dir', 'rtl');
        localStorage.setItem('riyadah-lang', 'ar');
    }

    // Safely update form input placeholders
    const nameElem = document.getElementById('formName') || document.getElementById('name');
    const emailElem = document.getElementById('formEmail') || document.getElementById('email');
    const phoneElem = document.getElementById('formPhone') || document.getElementById('phone');
    const msgElem = document.getElementById('formMessage') || document.getElementById('message');

    if (nameElem) nameElem.placeholder = lang === 'en' ? "e.g., Abdullah Ahmed" : "مثال: عبد الله أحمد";
    if (emailElem) emailElem.placeholder = "example@domain.com";
    if (phoneElem) phoneElem.placeholder = "+966 50 000 0000";
    if (msgElem) msgElem.placeholder = lang === 'en' ? "Write your inquiry details here..." : "اكتب تفاصيل استفسارك هنا...";
}

langSwitchBtn.addEventListener('click', () => {
    const currentLang = document.documentElement.getAttribute('lang');
    setLanguage(currentLang === 'ar' ? 'en' : 'ar');
});

// Initialize language from localStorage
const savedLang = localStorage.getItem('riyadah-lang') || 'ar';
setLanguage(savedLang);

// 3. Main Header Scroll Shadow effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.main-header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// 4. Hero Slider Autoplay & Controls
let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slider .slide');
const dots = document.querySelectorAll('.slider-dots .dot');
const slideInterval = 6000; // 6 seconds
let sliderTimer;

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    slides[index].classList.add('active');
    dots[index].classList.add('active');
    currentSlide = index;
}

function nextSlide() {
    let next = currentSlide + 1;
    if (next >= slides.length) next = 0;
    showSlide(next);
}

function setSlide(index) {
    showSlide(index);
    resetSliderTimer();
}

function startSliderTimer() {
    sliderTimer = setInterval(nextSlide, slideInterval);
}

function resetSliderTimer() {
    clearInterval(sliderTimer);
    startSliderTimer();
}

startSliderTimer();

// 5. Mobile Menu Toggle Drawer
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    menuToggle.classList.toggle('active');
});

// Close mobile menu on clicking any navigation link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
        
        // Add active class to clicked link
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

// 6. Interactive Stats Counter Count-up Animation
const statsSection = document.querySelector('.stats-section');
const statNums = document.querySelectorAll('.stat-num');
let statsAnimated = false;

function animateStats() {
    statNums.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-val'));
        const isYear = target === 2017;
        const duration = isYear ? 1500 : 2000; // shorter for year to feel snappy
        const stepTime = Math.abs(Math.floor(duration / (isYear ? 100 : target)));
        let current = isYear ? 1900 : 0;
        
        const timer = setInterval(() => {
            current += isYear ? 3 : 1;
            if (isYear ? current >= target : current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            // Format output string
            if (isYear) {
                stat.textContent = current;
            } else if (target === 12) {
                stat.textContent = current + "+";
            } else if (target === 20) {
                stat.textContent = current + "+";
            } else if (target === 150) {
                stat.textContent = current + "K+";
            }
        }, stepTime);
    });
}

// Observe stats section
if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsAnimated) {
                animateStats();
                statsAnimated = true;
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    statsObserver.observe(statsSection);
}

// 7. Intersection Observer for Scroll Reveals
const revealElements = document.querySelectorAll('.scroll-reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

revealElements.forEach(el => revealObserver.observe(el));

// 8. Team Detail Modal Popup
const teamModal = document.getElementById('teamModal');

function openTeamModal(memberId) {
    const data = teamData[memberId];
    if (!data) return;
    
    document.getElementById('modalMemberImg').src = data.img;
    document.getElementById('modalMemberName').innerHTML = `
        <span class="ar">${data.nameAr}</span>
        <span class="en">${data.nameEn}</span>
    `;
    document.getElementById('modalMemberRole').innerHTML = `
        <span class="ar">${data.roleAr}</span>
        <span class="en">${data.roleEn}</span>
    `;
    document.getElementById('modalMemberBioAr').textContent = data.bioAr;
    document.getElementById('modalMemberBioEn').textContent = data.bioEn;
    document.getElementById('modalMemberEmail').textContent = data.email;
    
    teamModal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Lock body scroll
}

function closeTeamModal(event) {
    // If called with event, check if it's trigger or clicking on backdrop
    if (event && event.target !== teamModal && event.target.className !== 'modal-close') {
        return;
    }
    teamModal.classList.remove('active');
    document.body.style.overflow = ''; // Unlock body scroll
}

// 9. Contact Form Simulation Submission
function handleFormSubmit(event) {
    event.preventDefault();
    const btn = event.target.querySelector('button[type="submit"]');
    const feedback = document.getElementById('formFeedback');
    const lang = document.documentElement.getAttribute('lang');
    
    const originalText = btn.innerHTML;
    btn.disabled = true;
    
    // Show spinner/sending
    if (lang === 'en') {
        btn.textContent = "Sending inquiry...";
    } else {
        btn.textContent = "جاري إرسال طلبكم...";
    }
    
    // Simulate API delay
    setTimeout(() => {
        btn.disabled = false;
        btn.innerHTML = originalText;
        feedback.className = "form-feedback success";
        
        if (lang === 'en') {
            feedback.textContent = "Thank you! Your message has been sent successfully. We will get back to you shortly.";
        } else {
            feedback.textContent = "شكرًا لك! تم إرسال رسالتك بنجاح. سيتواصل معك فريقنا في أقرب وقت ممكن.";
        }
        
        event.target.reset(); // clear input
        
        // Hide feedback after 5 seconds
        setTimeout(() => {
            feedback.className = "form-feedback";
            feedback.textContent = "";
        }, 5000);
    }, 1500);
}

/* ==========================================================================
   Hotels Showcase Modal Logic
   ========================================================================== */

function openHotelsModal() {
    const modal = document.getElementById('hotelsModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeHotelsModal(e) {
    const modal = document.getElementById('hotelsModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function inquireHotel(hotelName) {
    closeHotelsModal();
    
    // Smooth scroll to contact section
    const contactSec = document.getElementById('contact');
    if (contactSec) {
        contactSec.scrollIntoView({ behavior: 'smooth' });
    }
    
    const lang = document.documentElement.getAttribute('lang');
    
    // Fill message field with pre-populated inquiry text
    setTimeout(() => {
        const msgField = document.getElementById('formMessage');
        const nameField = document.getElementById('formName');
        
        if (msgField) {
            if (lang === 'en') {
                msgField.value = `Hello, I would like to inquire about booking and services at ${hotelName}.`;
            } else {
                msgField.value = `السلام عليكم ورحمة الله وبركاته، أود الاستفسار والحجز في ${hotelName}.`;
            }
            msgField.focus();
        } else if (nameField) {
            nameField.focus();
        }
    }, 600);
}
