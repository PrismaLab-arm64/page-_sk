/* SK SOLUCIONES - PREMIUM WEB INTERACTION ENGINE V11.0 */
document.addEventListener('DOMContentLoaded', () => {
    
    /* 1. ADVANCED REVEAL ENGINE */
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .contact-glass, .stat-item, .animate-in');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // If it's the old 'animate-in' class, also add active
                if (entry.target.classList.contains('animate-in')) {
                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";
                }
                revealObserver.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        // Initial state for legacy classes if they don't have CSS defaults
        if (el.classList.contains('animate-in')) {
            el.style.opacity = "0";
            el.style.transform = "translateY(30px)";
            el.style.transition = "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)";
        }
        revealObserver.observe(el);
    });

    /* 2. HEADER SCROLL DYNAMICS */
    const header = document.querySelector('.main-header, .pill-header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.style.padding = '10px 0';
                if (header.classList.contains('main-header')) {
                    header.style.background = 'rgba(5, 11, 22, 0.98)';
                } else {
                    header.style.background = 'rgba(5, 11, 22, 0.95)';
                    header.style.backdropFilter = 'blur(20px)';
                }
                header.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
            } else {
                header.style.padding = header.classList.contains('pill-header') ? '15px 0' : '20px 0';
                header.style.background = header.classList.contains('main-header') ? 'rgba(5, 11, 22, 0.8)' : 'rgba(5, 11, 22, 0.4)';
                header.style.boxShadow = 'none';
            }
        });
    }

    /* 3. MOBILE MENU SYSTEM */
    const navTabs = document.querySelector('.nav-tabs, .pill-nav-tabs');
    const existingToggle = document.querySelector('.mobile-toggle');
    const navContainer = document.querySelector('.nav-container, .pill-nav-container');
    
    if (!existingToggle) {
        const mobileBtn = document.createElement('div');
        mobileBtn.className = 'mobile-toggle';
        mobileBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
        const navContainer = document.querySelector('.nav-container');
        if (navContainer) navContainer.appendChild(mobileBtn);

        mobileBtn.addEventListener('click', () => {
            navTabs.classList.toggle('mobile-active');
            mobileBtn.innerHTML = navTabs.classList.contains('mobile-active') 
                ? '<i class="fa-solid fa-xmark"></i>' 
                : '<i class="fa-solid fa-bars"></i>';
        });

        // Close menu on link click
        navTabs.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navTabs.classList.remove('mobile-active');
                mobileBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
            });
        });
    }

    /* 4. FAQ ACCORDION PRO */
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                faqItems.forEach(other => other.classList.remove('active'));
                if (!isActive) item.classList.add('active');
            });
        }
    });

    /* 5. SMOOTH SCROLL */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if(href !== "#") {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    window.scrollTo({
                        top: target.offsetTop - 100,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    /* 6. ADVANCED CONTACT FORM HANDLER (AJAX + PHP) */
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        // Security: Dynamic Math Captcha
        const captchaVal1 = document.getElementById('captcha-val-1');
        const captchaVal2 = document.getElementById('captcha-val-2');
        const captchaInput = document.getElementById('security_captcha');
        
        let num1 = Math.floor(Math.random() * 10) + 1;
        let num2 = Math.floor(Math.random() * 10) + 1;
        
        if (captchaVal1 && captchaVal2) {
            captchaVal1.innerText = num1;
            captchaVal2.innerText = num2;
        }

        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalHTML = btn.innerHTML;
            
            // Client-Side Captcha Validation
            if (parseInt(captchaInput.value) !== (num1 + num2)) {
                btn.innerHTML = '<span>ERROR ANTI-BOT</span> <i class="fa-solid fa-robot"></i>';
                btn.style.background = '#ff4444';
                btn.style.color = '#fff';
                // Regenerate Captcha
                num1 = Math.floor(Math.random() * 10) + 1;
                num2 = Math.floor(Math.random() * 10) + 1;
                captchaVal1.innerText = num1;
                captchaVal2.innerText = num2;
                captchaInput.value = '';
                
                setTimeout(() => {
                    btn.innerHTML = originalHTML;
                    btn.style.background = 'var(--primary)';
                    btn.style.color = '#000';
                    btn.style.opacity = '1';
                    btn.style.pointerEvents = 'auto';
                }, 3000);
                return;
            }
            
            // UI Feedback: Loading state
            btn.innerHTML = '<span>PROCESANDO RADICACIÓN...</span> <i class="fa-solid fa-sync fa-spin"></i>';
            btn.style.opacity = '0.7';
            btn.style.pointerEvents = 'none';

            // 1. Security Check (Honeypot)
            const hpValue = document.getElementById('hp_system_check').value;
            if (hpValue) {
                console.warn("Security Alert: Robotic activity detected.");
                return; // Silently fail to bots
            }

            // 2. Data Collection & Sanitization
            const rawMessage = contactForm.querySelector('textarea').value;
            const cleanMessage = rawMessage.replace(/<[^>]*>?/gm, ''); // Remove any HTML tags

            const formData = {
                name: contactForm.querySelector('input[type="text"]').value.trim(),
                email: contactForm.querySelector('input[type="email"]').value.trim(),
                subject: contactForm.querySelector('select').value,
                message: cleanMessage,
                hp_check: hpValue, // Honeypot cross-check
                captcha_challenge: `${num1}+${num2}`, // Pass for server audit
                captcha_response: captchaInput.value,
                security_token: "SK_FORENSIC_V11"
            };

            try {
                const response = await fetch('core/php/contact-handler.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });

                const result = await response.json();

                if (response.ok) {
                    // Success State
                    btn.innerHTML = '<span>RADICADO EXITOSAMENTE!</span> <i class="fa-solid fa-check-circle"></i>';
                    btn.style.background = '#00ff88';
                    btn.style.color = '#000';
                    btn.style.boxShadow = '0 0 30px rgba(0, 255, 136, 0.5)';
                    contactForm.reset();
                    
                    setTimeout(() => {
                        btn.innerHTML = originalHTML;
                        btn.style.background = 'var(--primary)';
                        btn.style.boxShadow = 'none';
                        btn.style.opacity = '1';
                        btn.style.pointerEvents = 'auto';
                    }, 5000);

                } else {
                    throw new Error(result.message);
                }

            } catch (error) {
                // Error State
                btn.innerHTML = '<span>ERROR AL ENVIAR</span> <i class="fa-solid fa-triangle-exclamation"></i>';
                btn.style.background = '#ff4444';
                btn.style.color = '#fff';
                
                setTimeout(() => {
                    btn.innerHTML = originalHTML;
                    btn.style.background = 'var(--primary)';
                    btn.style.opacity = '1';
                    btn.style.pointerEvents = 'auto';
                }, 3000);
            }
        });
    }

    /* 7. TECHNICAL BRANDING */
    console.log('%c SK SOLUCIONES PRÁCTICAS | V11.0 DEPLOYED ', 'background: #050b16; color: #00e5ff; font-weight: 900; font-size: 14px; padding: 10px; border: 1px solid #00e5ff; border-radius: 4px;');

    /* ═══════════════════════════════════════
       8. BROCHURE CAPTCHA DOWNLOAD SYSTEM
    ═══════════════════════════════════════ */
    const captchaOverlay = document.getElementById('captcha-overlay');
    if (captchaOverlay) {
        const captchaModal = captchaOverlay.querySelector('.captcha-modal');
        const captchaCanvas = document.getElementById('captcha-canvas');
        const captchaInputs = captchaOverlay.querySelectorAll('.captcha-otp-input');
        const captchaSubmit = document.getElementById('captcha-submit-btn');
        const captchaError = document.getElementById('captcha-error');
        const captchaRefresh = document.getElementById('captcha-refresh-btn');
        const captchaClose = captchaOverlay.querySelector('.captcha-modal-close');

        let currentCode = '';
        let attempts = 0;
        let locked = false;
        const MAX_ATTEMPTS = 5;
        const LOCKOUT_TIME = 30000;

        // Generate random 5-digit code
        function generateCode() {
            currentCode = '';
            for (let i = 0; i < 5; i++) {
                currentCode += Math.floor(Math.random() * 10).toString();
            }
            drawCaptcha();
        }

        // Draw captcha on canvas with noise
        function drawCaptcha() {
            if (!captchaCanvas) return;
            const ctx = captchaCanvas.getContext('2d');
            const w = captchaCanvas.width = 260;
            const h = captchaCanvas.height = 70;

            // Background
            ctx.fillStyle = '#050a14';
            ctx.fillRect(0, 0, w, h);

            // Noise dots
            for (let i = 0; i < 120; i++) {
                ctx.fillStyle = `rgba(0,229,255,${Math.random() * 0.15})`;
                ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
            }

            // Noise lines
            for (let i = 0; i < 4; i++) {
                ctx.strokeStyle = `rgba(0,229,255,${Math.random() * 0.12 + 0.03})`;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(Math.random() * w, Math.random() * h);
                ctx.lineTo(Math.random() * w, Math.random() * h);
                ctx.stroke();
            }

            // Draw each digit with randomized position & rotation
            const charWidth = w / 6;
            currentCode.split('').forEach((char, i) => {
                ctx.save();
                const x = charWidth * (i + 0.7);
                const y = h / 2 + (Math.random() * 10 - 5);
                const rotation = (Math.random() - 0.5) * 0.4;

                ctx.translate(x, y);
                ctx.rotate(rotation);
                ctx.font = `${Math.floor(Math.random() * 8 + 28)}px 'Roboto Mono', monospace`;
                ctx.fillStyle = `rgba(0,229,255,${Math.random() * 0.3 + 0.7})`;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(char, 0, 0);
                ctx.restore();
            });

            // Extra distortion circles
            for (let i = 0; i < 3; i++) {
                ctx.strokeStyle = `rgba(0,255,136,${Math.random() * 0.08})`;
                ctx.beginPath();
                ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 30 + 10, 0, Math.PI * 2);
                ctx.stroke();
            }
        }

        // OTP input handling - auto advance
        captchaInputs.forEach((input, idx) => {
            input.addEventListener('input', (e) => {
                const val = e.target.value;
                if (val.length > 1) e.target.value = val.slice(-1);
                if (val && idx < captchaInputs.length - 1) {
                    captchaInputs[idx + 1].focus();
                }
                checkSubmitReady();
            });
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Backspace' && !e.target.value && idx > 0) {
                    captchaInputs[idx - 1].focus();
                }
                if (e.key === 'Enter') {
                    captchaSubmit.click();
                }
            });
            // Only allow digits
            input.addEventListener('keypress', (e) => {
                if (!/[0-9]/.test(e.key)) e.preventDefault();
            });
        });

        function checkSubmitReady() {
            const filled = Array.from(captchaInputs).every(i => i.value.length === 1);
            captchaSubmit.disabled = !filled || locked;
        }

        function clearInputs() {
            captchaInputs.forEach(i => {
                i.value = '';
                i.classList.remove('error', 'success');
            });
            captchaSubmit.disabled = true;
            captchaError.textContent = '';
        }

        function openModal() {
            if (locked) return;
            captchaOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
            generateCode();
            clearInputs();
            setTimeout(() => captchaInputs[0].focus(), 350);
        }

        function closeModal() {
            captchaOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }

        // Open modal from any brochure CTA
        document.querySelectorAll('[data-brochure-trigger]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                openModal();
            });
        });

        // Close
        captchaClose.addEventListener('click', closeModal);
        captchaOverlay.addEventListener('click', (e) => {
            if (e.target === captchaOverlay) closeModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && captchaOverlay.classList.contains('active')) closeModal();
        });

        // Refresh code
        captchaRefresh.addEventListener('click', () => {
            generateCode();
            clearInputs();
            captchaInputs[0].focus();
        });

        // Submit verification
        captchaSubmit.addEventListener('click', () => {
            if (locked) return;
            const userCode = Array.from(captchaInputs).map(i => i.value).join('');

            if (userCode === currentCode) {
                // SUCCESS
                captchaInputs.forEach(i => i.classList.add('success'));
                captchaModal.classList.add('success');
                captchaError.style.color = 'var(--secondary)';
                captchaError.textContent = '✓ VERIFICACIÓN EXITOSA — DESCARGANDO...';

                setTimeout(() => {
                    const link = document.createElement('a');
                    link.href = 'brochure-sk-soluciones.pdf';
                    link.download = 'SK_Soluciones_Practicas_Brochure_2025.pdf';
                    link.click();
                    setTimeout(closeModal, 800);
                    captchaModal.classList.remove('success');
                    attempts = 0;
                }, 600);
            } else {
                // FAIL
                attempts++;
                captchaInputs.forEach(i => i.classList.add('error'));
                captchaModal.classList.add('shake');
                setTimeout(() => captchaModal.classList.remove('shake'), 500);

                if (attempts >= MAX_ATTEMPTS) {
                    locked = true;
                    captchaError.textContent = `⚠ BLOQUEADO — Demasiados intentos. Espere 30 segundos.`;
                    captchaSubmit.disabled = true;
                    setTimeout(() => {
                        locked = false;
                        attempts = 0;
                        generateCode();
                        clearInputs();
                        captchaError.textContent = '';
                    }, LOCKOUT_TIME);
                } else {
                    captchaError.textContent = `✗ CÓDIGO INCORRECTO — Intento ${attempts}/${MAX_ATTEMPTS}`;
                    setTimeout(() => {
                        generateCode();
                        clearInputs();
                        captchaInputs[0].focus();
                    }, 1200);
                }
            }
        });
    }
});
