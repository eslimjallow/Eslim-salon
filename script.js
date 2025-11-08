/**
 * Eslim Salon - JavaScript Functionality
 * 
 * This file handles:
 * - Smooth scrolling navigation
 * - Mobile menu toggle functionality
 * - Header scroll behavior
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // Mobile Menu Toggle Functionality
    // ============================================
    
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    const closeIcon = document.getElementById('close-icon');
    const mobileMenuLinks = document.querySelectorAll('.mobile-menu-link');
    
    /**
     * Toggle mobile menu visibility
     * Switches between hamburger and close icon
     * Adds/removes hidden class from menu overlay
     */
    function toggleMobileMenu() {
        const isHidden = mobileMenu.classList.contains('hidden');
        
        if (isHidden) {
            // Show menu
            mobileMenu.classList.remove('hidden');
            menuIcon.classList.add('hidden');
            closeIcon.classList.remove('hidden');
            // Prevent body scroll when menu is open
            document.body.style.overflow = 'hidden';
        } else {
            // Hide menu
            mobileMenu.classList.add('hidden');
            menuIcon.classList.remove('hidden');
            closeIcon.classList.add('hidden');
            // Restore body scroll
            document.body.style.overflow = '';
        }
    }
    
    /**
     * Close mobile menu when a link is clicked
     * Ensures menu closes after navigation
     */
    function closeMobileMenu() {
        mobileMenu.classList.add('hidden');
        menuIcon.classList.remove('hidden');
        closeIcon.classList.add('hidden');
        document.body.style.overflow = '';
    }
    
    // Event listeners for mobile menu
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }
    
    // Close menu when clicking on any mobile menu link
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', function() {
            closeMobileMenu();
        });
    });
    
    // Close menu when clicking outside (on the overlay)
    if (mobileMenu) {
        mobileMenu.addEventListener('click', function(e) {
            // Only close if clicking directly on the overlay, not on links
            if (e.target === mobileMenu) {
                closeMobileMenu();
            }
        });
    }
    
    // ============================================
    // Smooth Scrolling for Navigation Links
    // ============================================
    
    /**
     * Handle smooth scrolling for all anchor links
     * Supports both desktop and mobile navigation
     */
    function initSmoothScrolling() {
        // Get all anchor links that point to sections
        const links = document.querySelectorAll('a[href^="#"]');
        
        links.forEach(link => {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                
                // Skip if href is just "#" or empty
                if (href === '#' || href === '') {
                    return;
                }
                
                // Find target element
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    e.preventDefault();
                    
                    // Calculate offset for fixed header
                    const headerHeight = document.getElementById('header')?.offsetHeight || 0;
                    const targetPosition = targetElement.offsetTop - headerHeight;
                    
                    // Smooth scroll to target
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
    
    // Initialize smooth scrolling
    initSmoothScrolling();
    
    // ============================================
    // Header Scroll Behavior (Optional Enhancement)
    // ============================================
    
    /**
     * Add shadow effect to header on scroll
     * Provides visual feedback when user scrolls
     */
    function handleHeaderScroll() {
        const header = document.getElementById('header');
        let lastScroll = 0;
        
        window.addEventListener('scroll', function() {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > 50) {
                // Add more prominent shadow when scrolled
                header.classList.add('shadow-lg');
            } else {
                // Remove shadow when at top
                header.classList.remove('shadow-lg');
            }
            
            lastScroll = currentScroll;
        });
    }
    
    // Initialize header scroll behavior
    handleHeaderScroll();
    
    // ============================================
    // Close Mobile Menu on Window Resize
    // ============================================
    
    /**
     * Close mobile menu when window is resized to desktop size
     * Prevents menu from staying open when switching to desktop view
     */
    window.addEventListener('resize', function() {
        if (window.innerWidth >= 768) { // md breakpoint in Tailwind
            closeMobileMenu();
        }
    });
    
    // ============================================
    // Keyboard Accessibility
    // ============================================
    
    /**
     * Close mobile menu on Escape key press
     * Improves accessibility and user experience
     */
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
            closeMobileMenu();
        }
    });
    
});

