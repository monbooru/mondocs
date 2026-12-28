---
title: Install
weight: 10
---

monbooru comes three ways: a Docker image, a portable folder you
unpack anywhere, or a normal installed app. They all run the same
program and end up in the same place, a web page at
`http://localhost:8455`.

## Docker

1. Grab [`docker/docker-compose.yml`](https://github.com/monbooru/monbooru/blob/main/docker/docker-compose.yml)
   from the monbooru repository and edit the volume paths so they
   point at your folders.
2. Start it:

   ```bash
   docker compose up -d
   ```

3. Open `http://localhost:8455`.

| Mount | What goes there |
|---|---|
| `/gallery` | your images |
| `/data` | the database and thumbnails |
| `/config` | `monbooru.toml`, themes and plugins |
| `/models` | the local worker's auto-tagger models |

> [!WARNING]
> Keep `/data` on a persistent volume: it holds everything monbooru
> knows about your files.

The compose file uses `ghcr.io/monbooru/monbooru:latest`. Change the
tag to choose where auto-tagging runs: `latest` on the CPU,
`latest-cuda` on an NVIDIA GPU, `latest-webgpu` on an AMD or Intel GPU,
`latest-lite` with no worker, for no auto-tagging or a worker on
another machine.
See [Running on a GPU](../advanced/workers.md#running-on-a-gpu) for the setup, and [Auto-tagger](../guides/auto-tagger/index.md#turning-it-on)
for how to turn it on.

The compose file only answers on the machine it runs on. To open
monbooru from another device, see
[Running on a server](../advanced/server.md).

To update, pull the new image and start it again:

```bash
docker compose pull
docker compose up -d
```

The container runs as user `1000:1000`, the usual first user on a
Linux machine. Change `user:` in the compose file to your own uid:gid
so the files monbooru writes belong to you.

The compose file also starts [monloader](../addons/monloader/_index.md),
the optional companion for downloading and reverse lookup. Delete its
block if you don't want it.

On Podman, you can run it as a Quadlet instead: copy
[`monbooru.container`](https://github.com/monbooru/monbooru/blob/main/docker/monbooru.container)
and the
[`monbooru.network`](https://github.com/monbooru/monbooru/blob/main/docker/monbooru.network)
it joins into `~/.config/containers/systemd/`.

## Portable

Download a **portable** build for your system from the
[releases page](https://github.com/monbooru/monbooru/releases),
unpack it and run the program. A browser opens on a short setup page.

A portable folder keeps everything inside itself:

```
monbooru/            the folder you unpacked
  monbooru           the program (monbooru.exe on Windows)
  monbooru.toml      settings
  data/              database, thumbnails, logs
  gallery/           your images
```

Move the folder or copy it to a USB stick and it keeps working. Delete
it and monbooru is gone. To upgrade, replace the program and any tools
next to it, and leave the rest alone.

Each build comes in two flavours:

- **lite** is the program and ffmpeg. It has no auto-tagger.
- **bundled** adds the auto-tagger, so everything works out of the
  box.

## Installed

If you'd rather have monbooru in your applications menu and
uninstall it the normal way, take one of these instead. Each opens the
same setup page on first run.

- Windows: the installer, lite or bundled like the portable builds.
- Linux: an AppImage, or a Flatpak (x86-64 only). Both carry
  monworker.

Every release also has a `SHA256SUMS` file if you want to check your
download.

### Where an installed copy keeps your files

| | Linux | Windows |
|---|---|---|
| Settings, plugins, themes | `~/.config/monbooru` | `%AppData%\monbooru` |
| Database and thumbnails | `~/.local/share/monbooru` | `%LocalAppData%\monbooru` |
| Log file | `logs` in the database folder | same |

A Flatpak keeps all three under
`~/.var/app/io.github.monbooru.Monbooru/` instead.

## Next

[First steps](first-steps/index.md) walks you through adding and
tagging your first images.
