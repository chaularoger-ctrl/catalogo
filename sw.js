/* Il service worker che spegne quello del vecchio catalogo su GitHub Pages.
 *
 * Chi ha aperto o installato il catalogo ha un service worker che, senza rete,
 * gli mostra la copia salvata. Il browser riscarica sw.js a ogni visita: trova
 * questo, lo installa subito, butta via tutte le copie (app e immagini), si
 * cancella e ricarica le finestre aperte, che cosi' prendono il redirect.
 * Da li' in poi il vecchio indirizzo non ha piu' nessun service worker.
 *
 * Non ha un gestore «fetch»: finche' e' vivo, ogni richiesta va in rete.
 */
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) await caches.delete(k);
    await self.registration.unregister();
    const finestre = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const f of finestre) { try { await f.navigate(f.url); } catch (err) { /* non controllata: ci pensa il redirect */ } }
  })());
});
