---
title: Install
weight: 10
aliases:
  - /addons/monsender/getting-started/index.html
  - /addons/monsender/getting-started/install.html
  - /addons/monsender/getting-started/setup.html
  - /addons/monsender/settings.html
---

monsender runs in Firefox and Chrome. It needs a running monloader to
send to; if you don't have one yet, start with the
[quick start](../../quick-start.md).

Get it from
[Mozilla Add-ons](https://addons.mozilla.org/en-US/firefox/addon/monsender/)
or the
[Chrome Web Store](https://chromewebstore.google.com/detail/monsender/jhiaelblkhpfbmaijnlbmhpcjhghnack).
Your browser keeps it up to date.

The extension only asks to read the page you use it on, store its
settings, and add an entry to the right-click menu. It can't see your
history, your downloads or your other tabs.

## Connect it to monloader

1. Click the extension's toolbar button, then **options**, and enter the
   address your browser reaches monloader at: `http://localhost:8456` on
   the same machine, or something like `http://192.168.1.20:8456` on your
   network.
2. Click **connect to monloader**.
3. Open monloader in another tab, go to **Settings -> Pairing**, and
   approve the request in the **Apps** block.

   ![The pairing request waiting in monloader](approve-request.webp)

Once you approve, a green dot with the monloader and gallery-dl
versions shows under the buttons. If not see [troubleshooting](../troubleshooting.md).

![The extension's monloader section once paired](options-paired.webp)

Saving a different URL later forgets the extension's key, so it's never
sent to another server. Click **connect to monloader** again to pair
with the new address.

Next: [sending pages and images](../guides/sending.md).
