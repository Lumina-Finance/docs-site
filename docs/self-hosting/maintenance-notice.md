---
title: Showing a maintenance notice
description: Tell people the app is down for maintenance, instead of leaving them with a "Couldn't reach the server" message.
---

While the app restarts or is being updated, anyone with it open sees requests fail. Without a notice, the page says it couldn't reach the server. You can have it say the app is down for maintenance instead, by serving a small file next to the page.

## Serving the file

Create a file named `maintenance.json` with this content, and serve it at the same address as the page, so that `https://lumina-finance.example.com/maintenance.json` returns it:

```json
{ "maintenance": true }
```

The page reads the file only after a request to the app fails with no answer, or with a 502, 503 or 504 error page from something in front of the app. If the file says `"maintenance": true`, the page says "Lumina Finance is down for maintenance. Please try again in a few minutes." in place of the unreachable-server message:

- Someone signed in sees a "We'll be back soon" screen covering the whole app, with a Reload button. The page stays underneath, so anything they were typing is still there afterwards.
- Someone signed out sees the sentence above the sign-in or sign-up form, and its buttons are greyed out until the app is back.

If there is no file, or it holds anything else, nothing changes.

When the maintenance is over, delete the file. An open page tries the app again about every minute, and the screen or the sign-in message goes away as soon as the app answers anything at all. A screen shown on opening the app stays until the person reloads. A file left in place brings the notice back after the next request that fails.

The file has to be served by something that keeps running while the app is down. The app can't serve it itself, since it's the app that isn't answering. The image's own web server stops with the app, so the file belongs on a web server or proxy in front of the app. That server can keep serving it while the app restarts.

:::warning[Don't let the file be cached]
Serve it with a `Cache-Control: no-store` header. The page reads it past the browser's own cache, but a cache between the page and your server, such as a content delivery network, can keep serving the old copy and the notice with it after you've removed the file.
:::

## Answering the app's requests instead

A proxy in front of the app can instead answer each request to the app's API with status 503 and this JSON body:

```json
{ "maintenance": true }
```

Answer only the API's requests this way. With the image's own web server, those are the paths under `/api/`. The page itself and its scripts must still load, or there's no page to show the notice. The page then shows the same notice and screens as for the file, and needs no file to be served.

## What the page can't know

- A page that was already open learns of the maintenance when its next request fails, so a tab left idle shows nothing until then.
- If the web server holding the file is down too, nothing can tell the page, and it says it couldn't reach the server.
- The page asks for the file at most once every 15 seconds, however many requests fail. It waits up to 3 seconds for the file before it shows the failure.
