/**
 * PILL FLOATING NAVBAR - MAGNETIC HIGHLIGHT
 */
document.addEventListener("DOMContentLoaded", function() {
    const navTabs = document.querySelector(".pill-nav-tabs");
    if (!navTabs) return;

    const navTabsList = navTabs.querySelectorAll(".pill-nav-tab");
    const highlight = document.createElement("div");
    highlight.classList.add("nav-highlight");
    navTabs.appendChild(highlight);

    const moveHighlight = (tab) => {
        const tabRect = tab.getBoundingClientRect();
        const tabsRect = navTabs.getBoundingClientRect();
        const leftOffset = tabRect.left - tabsRect.left;
        
        highlight.style.width = `${tabRect.width}px`;
        highlight.style.height = `${tabRect.height}px`;
        highlight.style.transform = `translateX(${leftOffset}px)`;
        highlight.style.top = `${tabRect.top - tabsRect.top}px`;
    };

    // Initial position for active tab
    const activeTab = navTabs.querySelector(".pill-nav-tab.active");
    if (activeTab) {
        setTimeout(() => moveHighlight(activeTab), 100);
    }

    // Hover movement
    navTabsList.forEach(tab => {
        tab.addEventListener("mouseenter", () => {
            moveHighlight(tab);
        });
    });

    // Reset to active on mouse leave
    navTabs.addEventListener("mouseleave", () => {
        const currentActive = navTabs.querySelector(".pill-nav-tab.active");
        if (currentActive) {
            moveHighlight(currentActive);
        } else {
            highlight.style.width = '0';
        }
    });

    // Window resize handling
    window.addEventListener("resize", () => {
        const currentActive = navTabs.querySelector(".pill-nav-tab.active");
        if (currentActive) {
            moveHighlight(currentActive);
        }
    });

    /**
     * PREMIUM ACCORDION (FAQ)
     */
    const accordions = document.querySelectorAll(".premium-accordion");
    accordions.forEach(accordion => {
        const header = accordion.querySelector(".accordion-header");
        header.addEventListener("click", () => {
            // Close other accordions
            accordions.forEach(other => {
                if (other !== accordion) other.classList.remove("active");
            });
            // Toggle current
            accordion.classList.toggle("active");
        });
    });
});
