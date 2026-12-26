document.addEventListener("DOMContentLoaded", () => {

    /* =================================
        TSHENGI'S CREATIVES ACTIVE NAVIGATION
    ================================= */

    const navigationLinks =
        document.querySelectorAll(".nav-link");

    /* Normalise page paths */

    const normalizePath = (path) => {

        return path
            .replace(/\/index\.html$/, "/")
            .replace(/\/+$/, "") || "/";

    };

    const currentPath = normalizePath(
        window.location.pathname
    );


    /* Determine the active navigation link */

    navigationLinks.forEach(link => {

        const linkUrl = new URL(
            link.href,
            window.location.href
        );

        const linkPath = normalizePath(
            linkUrl.pathname
        );

        const isActive =
            linkUrl.origin === window.location.origin &&
            currentPath === linkPath;

        link.classList.toggle("active", isActive);

        if (isActive) {

            link.setAttribute(
                "aria-current",
                "page"
            );

        } else {

            link.removeAttribute("aria-current");

        }

    });

    /* =================================
        TSHENGI'S CREATIVES MOBILE NAVIGATION
    ================================= */

    const menuToggle =
        document.getElementById("menu-toggle");

    const mobileMenu =
        document.getElementById("mobile-menu");

    const openIcon =
        document.getElementById("menu-open-icon");

    const closeIcon =
        document.getElementById("menu-close-icon");

    if (!menuToggle || !mobileMenu) {
        return;
    }

    /* =================================
        SET MENU STATE
    ================================= */

    function setMenuState(isOpen) {

        mobileMenu.classList.toggle(
            "hidden",
            !isOpen
        );

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen
                ? "Close navigation menu"
                : "Open navigation menu"
        );

        openIcon?.classList.toggle(
            "hidden",
            isOpen
        );

        closeIcon?.classList.toggle(
            "hidden",
            !isOpen
        );

    }


    /* =================================
        TOGGLE MENU
    ================================= */

    menuToggle.addEventListener("click", () => {

        const isOpen =
            menuToggle.getAttribute("aria-expanded")
            === "true";

        setMenuState(!isOpen);

    });


    /* =================================
        CLOSE AFTER SELECTING A LINK
    ================================= */

    mobileMenu.querySelectorAll("a")
        .forEach(link => {

            link.addEventListener("click", () => {

                setMenuState(false);

            });

        });


    /* =================================
        CLOSE WHEN PRESSING ESCAPE
    ================================= */

    document.addEventListener("keydown", event => {

        const isOpen =
            menuToggle.getAttribute("aria-expanded")
            === "true";

        if (event.key === "Escape" && isOpen) {

            setMenuState(false);

            menuToggle.focus();

        }

    });


    /* =================================
        CLOSE WHEN CLICKING OUTSIDE
    ================================= */

    document.addEventListener("click", event => {

        const isOpen =
            menuToggle.getAttribute("aria-expanded")
            === "true";

        if (
            isOpen &&
            !mobileMenu.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {

            setMenuState(false);

        }

    });


    /* =================================
        RESPONSIVE MENU RESET
    ================================= */

    const desktopBreakpoint =
        window.matchMedia("(min-width: 1024px)");

    desktopBreakpoint.addEventListener(
        "change",
        event => {

            if (event.matches) {

                setMenuState(false);

            }

        }
    );

});
