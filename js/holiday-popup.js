/*[ Holiday menu popup ]
===========================================================
Shows the holiday menu once per browser session. Seasonal: see the note
in css/holiday-popup.css for how to retire it. */
(function () {
    "use strict";

    var STORAGE_KEY = "holidayMenuSeen";
    var OPEN_CLASS = "holiday-popup-open";

    function alreadySeen() {
        try {
            return sessionStorage.getItem(STORAGE_KEY) === "true";
        } catch (e) {
            // Storage can be blocked (private browsing, strict settings).
            return false;
        }
    }

    function markSeen() {
        try {
            sessionStorage.setItem(STORAGE_KEY, "true");
        } catch (e) {
            // Nothing to do: the popup will simply show again next page load.
        }
    }

    function init() {
        var popup = document.getElementById("holidayPopup");

        // Skip quietly on pages without the popup and on browsers without <dialog>.
        if (!popup || typeof popup.showModal !== "function") {
            return;
        }

        // Fires for the close button, a click outside the menus and the Esc key.
        popup.addEventListener("close", function () {
            document.documentElement.classList.remove(OPEN_CLASS);
            markSeen();
        });

        // Any click that is not on a menu page closes the popup.
        popup.addEventListener("click", function (event) {
            if (!event.target.closest("img")) {
                popup.close();
            }
        });

        if (!alreadySeen()) {
            document.documentElement.classList.add(OPEN_CLASS);
            popup.showModal();
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
