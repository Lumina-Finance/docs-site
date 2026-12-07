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

The page reads the file only after a request to the app fails with no answer, or with a 502, 503 or 504 error page from something in front of the app. If the file says `"maintenance": true`, the page covers the whole app with a "We'll be back soon" screen, for anyone signed in or not. The screen says "Lumina Finance is currently undergoing maintenance. We will be back online very soon." in place of the unreachable-server message. It has no button, and the page stays underneath, so anything someone was typing is still there afterwards.

If there is no file, or it holds anything else, nothing changes.

Once the screen shows, that page sends no more requests to the app. It stays until the person reloads the page, and the reload asks the app again. To keep repeated reloads off the app, a browser that last saw the screen asks the app on at most 10 page loads a minute. A load past that shows the screen without asking, until the minute is up.

When the maintenance is over, delete the file. A file left in place brings the screen back after the next request that fails.

The file has to be served by something that keeps running while the app is down. The app can't serve it itself, since it's the app that isn't answering. The image's own web server stops with the app, so the file belongs on a web server or proxy in front of the app. That server can keep serving it while the app restarts.

:::warning[Don't let the file be cached]
Serve it with a `Cache-Control: no-store` header. The page reads it past the browser's own cache, but a cache between the page and your server, such as a content delivery network, can keep serving the old copy and the notice with it after you've removed the file.
:::

## Answering the app's requests instead

A proxy in front of the app can instead answer each request to the app's API with status 503 and this JSON body:

```json
{ "maintenance": true }
```

Answer only the API's requests this way. With the image's own web server, those are the paths under `/api/`. The page itself and its scripts must still load, or there's no page to show the notice. The page then shows the same screen as for the file, and needs no file to be served.

## What the page can't know

- A page that was already open learns of the maintenance when its next request fails, so a tab left idle shows nothing until then.
- If the web server holding the file is down too, nothing can tell the page, and it says it couldn't reach the server.
- The page asks for the file at most once every 15 seconds, however many requests fail. It waits up to 3 seconds for the file before it shows the failure.

## After an update

A signed-in page that was open before you updated the app notices that the app runs another version. It then shows "A new version of Lumina Finance is available. Please save your work and reload to update." at the top of the page, with a Reload button. The page never reloads by itself, so nothing anyone was typing is lost.
