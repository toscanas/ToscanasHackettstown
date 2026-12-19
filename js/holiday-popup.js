/*[ Holiday menu popup ]
===========================================================
Shows the holiday menu every time the home page is opened. Seasonal: see
the note in css/holiday-popup.css for how to retire it. */
(function () {
    "use strict";

    var OPEN_CLASS = "holiday-popup-open";

    function init() {
        var popup = document.getElementById("holidayPopup");

        // Skip quietly on pages without the popup and on browsers without <dialog>.
        if (!popup || typeof popup.showModal !== "function") {
            return;
        }

        function open() {
            if (popup.open) {
                return;
            }
            document.documentElement.classList.add(OPEN_CLASS);
            popup.showModal();
            popup.scrollTop = 0;
        }

        // Fires for the buttons, a click outside the menu and the Esc key.
        popup.addEventListener("close", function () {
            document.documentElement.classList.remove(OPEN_CLASS);
        });

        // The close buttons, or a click on the dark area around the menu, close it.
        popup.addEventListener("click", function (event) {
            var target = event.target;
            var onCloseControl = target.closest("[data-holiday-close]");
            var onContent = target.closest("img, .holiday-popup__header");

            if (onCloseControl || !onContent) {
                popup.close();
            }
        });

        open();

        // Coming back with the browser's Back button can restore the page
        // without reloading it, so show the popup again in that case too.
        window.addEventListener("pageshow", function (event) {
            if (event.persisted) {
                open();
            }
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
