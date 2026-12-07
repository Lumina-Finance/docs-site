---
title: Showing a maintenance notice
description: Tell people the app is down for maintenance, instead of leaving them with a "Couldn't reach the server" message.
---

While the app restarts or updates, anyone with a tab open sees failing requests and a message saying the server couldn't be reached. You can show a maintenance screen instead by serving a small file alongside the app.

## Serving the file

Create a file named `maintenance.json` with this content, and serve it at the same address as the page, so that `https://lumina-finance.example.com/maintenance.json` returns it:

```json
{ "maintenance": true }
```

The browser checks this file only after a request to the app gets no answer or returns a 502, 503 or 504 error from a proxy in front of the app. When the file contains `"maintenance": true`, a "We'll be back soon" screen covers the app for everyone, signed in or not, reading "Lumina Finance is currently undergoing maintenance. We will be back online very soon." It has no buttons, and the underlying page stays intact so nobody loses what they were typing.

If there is no file, or it holds anything else, nothing changes.

Once the maintenance screen appears, the tab stops sending requests to the app until the person reloads it. Delete the file when maintenance is over, or the screen will reappear the next time a request fails.

Serve the file from a web server or proxy in front of the app, because the image's own web server stops whenever the app goes down.

:::warning[Don't let the file be cached]
Serve it with a `Cache-Control: no-store` header. The page reads it past the browser's own cache, but a cache between the page and your server, such as a content delivery network, can keep serving the old copy and the notice with it after you've removed the file.
:::

## Answering the app's requests instead

A proxy in front of the app can instead answer each request to the app's API with status 503 and this JSON body:

```json
{ "maintenance": true }
```

Return this response only for API requests (under `/api/` with the bundled web server). The HTML page and its scripts must still load so the browser can render the maintenance screen, and you don't need to serve `maintenance.json`.

## What the page can't know

- A page that was already open learns of the maintenance when its next request fails, so a tab left idle shows nothing until then.
- If the web server holding the file is also down, the browser falls back to saying it couldn't reach the server.
- No matter how many requests fail, the browser checks the file at most once every 15 seconds and waits up to 3 seconds before showing the failure.

## After an update

A signed-in page that was open before you updated the app notices that the app runs another version. It then shows "A new version of Lumina Finance is available. Please save your work and reload to update." at the top of the page, with a <UiElement>Reload</UiElement> button. The page never reloads by itself, so nothing anyone was typing is lost.
