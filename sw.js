/* Offline edition 4cebc9da8a02cda05179efc5f8f1247906556c81e733b52ac03670a8c2f7807f. Generated from the complete build. */
const CACHE = "syngraphe-4cebc9da8a02cda05179efc5f8f1247906556c81e733b52ac03670a8c2f7807f";
const EDITION = "4cebc9da8a02cda05179efc5f8f1247906556c81e733b52ac03670a8c2f7807f";
const BASE = "/syngraphe/";
const FILES = ["/syngraphe/LICENSE.txt","/syngraphe/assets/index-DYuuYy6y.js","/syngraphe/assets/seeing-Dv2QTpZg.js","/syngraphe/assets/seeing-xll1RZI1.css","/syngraphe/assets/source-view-Cy7XrlA8.css","/syngraphe/assets/source-view-DA7jz58W.js","/syngraphe/fonts/NotoSerif-Regular.ttf","/syngraphe/fonts/OFL.txt","/syngraphe/icon.svg","/syngraphe/index.html","/syngraphe/manifest.webmanifest","/syngraphe/seeing.html","/syngraphe/sources/choisy-015.jpg","/syngraphe/sources/choisy-033.jpg","/syngraphe/sources/choisy-034.jpg","/syngraphe/sources/choisy-035.jpg","/syngraphe/sources/choisy-036.jpg","/syngraphe/sources/choisy-037.jpg","/syngraphe/sources/choisy-040.jpg","/syngraphe/sources/choisy-041.jpg","/syngraphe/sources/choisy-046.jpg","/syngraphe/sources/choisy-047.jpg","/syngraphe/sources/choisy-073.jpg","/syngraphe/sources/choisy-075.jpg","/syngraphe/sources/manifest.json"];
const INTEGRITY = {"/syngraphe/LICENSE.txt":"sha256-4GmNw4/Nuqa6tE87bojMdjgQAvFFU+FqoXwqnPVpmTo=","/syngraphe/assets/index-DYuuYy6y.js":"sha256-BG2JUk3TAZg6hcU+zRsLFCX7Uc9mehTTXxom/P6GrSM=","/syngraphe/assets/seeing-Dv2QTpZg.js":"sha256-/oJTyjq6fAE04xUI7fkM3GRx82AyDNb2WgTft/MMOcc=","/syngraphe/assets/seeing-xll1RZI1.css":"sha256-Gf0L0xDcYO4s5VKt3XqwRI8EYwHXoA8csPUJXhLa2w8=","/syngraphe/assets/source-view-Cy7XrlA8.css":"sha256-pv+r4WyAxJTTeo9nBiDYwqFlBhi6Ie9tu4rT/fghVmk=","/syngraphe/assets/source-view-DA7jz58W.js":"sha256-HQ7ZJTffFyGg3nN0uP8GGRr74UluDIpzn4pAEmgsrQk=","/syngraphe/fonts/NotoSerif-Regular.ttf":"sha256-VHPS5DvdAY7hJKSt26gJH9CimJSxIcu3QQI69lSWYrY=","/syngraphe/fonts/OFL.txt":"sha256-zumJL58MyP6ILJ6VN+5qiWIdhu586vcLAuKyscJcBho=","/syngraphe/icon.svg":"sha256-wMIH1bH3wTR1hIECDlL3ATTXgFDq9JbeJnDKax6lHfg=","/syngraphe/index.html":"sha256-rbODZD2nikO69ig1C8c0U8W7Bi4tad0nMZwbE3hqYxg=","/syngraphe/manifest.webmanifest":"sha256-uKURYd7OPfqLG7rh4H2o2rvasNn+tJh0OK/K3sj0SVc=","/syngraphe/seeing.html":"sha256-Ba9Fql0vhBYAbjTNWCdelbssFmn26BAUMBenAKHZrGU=","/syngraphe/sources/choisy-015.jpg":"sha256-6+9I+kTaDBXLjq6ABogoH2C+vv9BI9RsjStZIOYmJxc=","/syngraphe/sources/choisy-033.jpg":"sha256-6YX5SAaXYvTvILkJLFXbUGKAYNKlu5r/FIpuczlNAFk=","/syngraphe/sources/choisy-034.jpg":"sha256-ox5uFTF5CvX5grNbrjvINiB4IpAPXi6AjiCC3Jx3W8E=","/syngraphe/sources/choisy-035.jpg":"sha256-FslZIiDspmo9gzXsV7Meru3hfOrZIeXOV8y8QzY237I=","/syngraphe/sources/choisy-036.jpg":"sha256-zP8D3PXj/gQXVWktvH36QJMl42BdWmzWrQxWTJvBoAE=","/syngraphe/sources/choisy-037.jpg":"sha256-CKP1fehOfVA6ccVcSxjmbLL+WbrKqOHsJ9fvEqRS4R8=","/syngraphe/sources/choisy-040.jpg":"sha256-1Y/wxOk49cq3oZ6lFXmYC0FVNpBgnFxAseQ6PQV9RTg=","/syngraphe/sources/choisy-041.jpg":"sha256-WSyPTyRuDXfjfPrtuVSECoYXheM2DbdvmsvNPEaKnE8=","/syngraphe/sources/choisy-046.jpg":"sha256-Qz1MjLG87xDtmFMUf892fpGdnwKZIIySgxceTCNaqmA=","/syngraphe/sources/choisy-047.jpg":"sha256-/p7wlhrb7lwHVDput46dd6zKivoWF4k6L5jd5aFc6E4=","/syngraphe/sources/choisy-073.jpg":"sha256-yfJlWeX7pm/6ez3Cej3fUgzHM5g9ySXKly5Dckppcog=","/syngraphe/sources/choisy-075.jpg":"sha256-6qOmFFO88Av3fZIdQdnQb10T/oqts9pmCw2SCaxh2O4=","/syngraphe/sources/manifest.json":"sha256-TVLVxi3PrPEf4+WTfGWAgMxQ+fzajhXcZvAxr5ErUgQ="};
let repair;
async function complete() {
  // Presence alone cannot establish that a retained scan belongs to this edition.
  return (await Promise.all(FILES.map(async file => {
    const saved = await caches.match(file, { cacheName: CACHE });
    if (!saved?.ok) return false;
    const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", await saved.arrayBuffer()));
    return "sha256-" + btoa(String.fromCharCode(...digest)) === INTEGRITY[file];
  }))).every(Boolean);
}
async function save() {
  const controller = new AbortController();
  // Whole scans make this a multi-megabyte edition. Allow a slow connection
  // to finish its complete batch, while bounding an unresponsive repair.
  const timeout = setTimeout(() => controller.abort(), 180000);
  try {
    const cache = await caches.open(CACHE);
    const requests = FILES.map(url => new Request(url, { cache: "reload", integrity: INTEGRITY[url], signal: controller.signal }));
    // addAll commits the complete batch only when every response passes integrity.
    await cache.addAll(requests);
  } finally { clearTimeout(timeout); }
}
self.addEventListener("install", event => {
  // HTTP success does not establish edition identity. A stale entry page or
  // substituted scan must fail the complete install before this worker activates.
  event.waitUntil(save().then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith("syngraphe-") && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("message", event => {
  if (event.data?.type === "SYNGRAPHE_CLAIM_EDITION" && event.data.edition === EDITION) {
    event.waitUntil(self.clients.claim());
    return;
  }
  const type = event.data?.type;
  if (!["SYNGRAPHE_INSPECT_EDITION", "SYNGRAPHE_REPAIR_EDITION"].includes(type) || !event.ports[0]) return;
  const reply = () => complete().then(saved => event.ports[0].postMessage({ type: "SYNGRAPHE_EDITION", edition: EDITION, complete: saved }));
  // Repairs coalesce across tabs and never silently repair a different page edition.
  if (type === "SYNGRAPHE_REPAIR_EDITION" && event.data.edition === EDITION) {
    if (!repair) repair = save().catch(() => {}).finally(() => { repair = null; });
    event.waitUntil(repair.then(reply).catch(() => event.ports[0].postMessage({ type: "SYNGRAPHE_EDITION", edition: EDITION, complete: false })));
  } else {
    // Inspection must not recreate a deleted or retired edition cache.
    event.waitUntil(reply().catch(() => event.ports[0].postMessage({ type: "SYNGRAPHE_EDITION", edition: EDITION, complete: false })));
  }
});
self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return;
  if (event.request.mode === "navigate") {
    const page = url.pathname === BASE ? BASE + "index.html" : url.pathname;
    event.respondWith(fetch(event.request).then(async response => {
      // A reachable host can still fail. Keep a retained room readable during
      // an HTTP error, as well as when the connection itself is unavailable.
      return response.ok ? response : (await caches.match(page, { cacheName: CACHE })) || response;
    }).catch(() => caches.match(page, { cacheName: CACHE }).then(saved => saved || Response.error())));
  } else if (FILES.includes(url.pathname)) {
    event.respondWith(caches.match(url.pathname, { cacheName: CACHE }).then(cached => cached || fetch(event.request)));
  }
});
