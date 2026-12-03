const CACHE_NAME = "smartshop-v1";

const STATIC_FILES = [
    "./",
    "./index.html",
    "./css/style.css",
    "./js/app.js",
    "./manifest.json",
    "./icons/icon-192.png",
    "./icons/icon-512.png"
];
self.addEventListener("fetch", function (event) {

    if (event.request.method !== "GET") {
        return;
    }

    const url = new URL(event.request.url);

    if (
        url.origin === "https://dummyjson.com"
        && url.pathname.startsWith("/products")
    ) {

        event.respondWith(networkFirst(event.request));

    } else if (event.request.mode === "navigate") {

        event.respondWith(networkFirst(event.request));

    } else {

        event.respondWith(cacheFirst(event.request));

    }

});
if ("serviceWorker" in navigator) {

    window.addEventListener("load", async function () {

        try {

            const registration =
                await navigator.serviceWorker.register("./sw.js");

            console.log(
                "Service Worker kaydedildi:",
                registration.scope
            );

        } catch (error) {

            console.error(
                "Service Worker kayıt hatası:",
                error
            );

        }

    });

}
