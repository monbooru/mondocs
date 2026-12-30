---
title: Install
weight: 10
aliases:
  - /addons/monloader/getting-started/index.html
  - /addons/monloader/getting-started/install.html
  - /addons/monloader/getting-started/pairing.html
---

monloader needs a monbooru to send downloads to, and nothing else. It
comes the same three ways as monbooru.

## Docker

monbooru's `docker/docker-compose.yml` already has a monloader
service on the same network, so there's nothing to wire up:

```bash
docker compose up -d monloader
```

Open `http://localhost:8456`. The compose file only publishes the port
on the machine itself; change its `ports:` line to reach monloader
from elsewhere on your network.

| Mount | What goes there |
|---|---|
| `/config` | `monloader.toml`, gallery-dl's config, cookies, and your site profiles |
| `/ptr` | optional: the Hydrus PTR copy, only if you turn it on (about 80 GB, see [Hydrus PTR](../guides/ptr/index.md)) |

## Portable

Download a **portable** build from the
[releases page](https://github.com/monbooru/monloader/releases),
unpack it and run it. Everything it keeps goes in a `data` folder next
to the program. The **lite** build expects gallery-dl to be installed
already; the **bundled** one brings its own.

## Installed

On Windows there's an installer; on Linux, an AppImage and a Flatpak.
They keep their files here:

| | Linux (AppImage) | Windows |
|---|---|---|
| Settings and site profiles | `~/.config/monloader` | `%AppData%\monloader` |
| Queue, cookies and gallery-dl's files | `~/.local/share/monloader` | `%LocalAppData%\monloader` |
| Log file | `logs` in that same folder | same |
| PTR copy | `ptr` in that same folder | same |

A Flatpak keeps all of it under
`~/.var/app/io.github.monbooru.Monloader/` instead.

## First run

The portable and installed builds open a browser on a short setup page
the first time they start. Under **Connect to monbooru**, check the
**monbooru API URL**; the default fits a monbooru on the same computer,
and **Pair with monbooru** is ticked when one answers there.
Under **Who can open monloader?**, pick **Other devices on the LAN
too** if monsender will send from a browser on another device; **Only
this computer** keeps monloader to this machine.

## Pair it with monbooru

1. If the setup page didn't ask already, check the **API URL** under
   **Settings -> Monbooru**, then click **Connect to monbooru** under
   **Pairing**. The default address is right with monbooru's compose
   file, or on the same computer.
2. In monbooru, approve the request under
   **Settings -> Plugins and themes**,
   unless it's
   [approved automatically](../../pairing.md#pairing-without-a-click).

   ![The pairing request waiting for approval in monbooru](approve-request.webp)

3. Back in monloader, downloads go to monbooru's active gallery. To send
   them elsewhere, pick a **Default gallery** and click **Save**.

   ![monloader's monbooru and pairing sections once paired](settings-monbooru.webp)

Then paste a URL into the add bar on the home page; the
[downloading guide](../guides/downloading/index.md) explains what
happens next. To send pages from your browser, add
[monsender](../../monsender/install/index.md).
