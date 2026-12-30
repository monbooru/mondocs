---
title: Running on a server
weight: 15
---

monbooru can run on a NAS or a home server while you browse from your
other devices. Docker is the simplest way to get started.

## Reaching it from other devices

The compose file only publishes the port on the machine itself, so
change its `ports:` line to `"8455:8455"` for other machines to reach
it.

## Without Docker

There's no separate server download: take a portable archive, and before
starting it as a service,

- write a `monbooru.toml` next to the program with the settings you
  want, at least `bind_address` under `[server]` if other machines
  need to reach it (a file you wrote skips the setup page);
- add `-no-browser` to the launch line.

Everything monbooru makes still lands in that folder, so backing up
is copying one directory.

A `monbooru.portable` file next to the program is what makes a copy
portable, and every archive has one. The AppImage behaves like an
installed app; put an empty `monbooru.portable` next to the
`.AppImage` and it keeps everything beside it instead.

## Where to put the data folder

The data folder (`data_path`) holds every gallery's database and
thumbnails, the files monbooru reads most while you browse. Put it on
the fastest local disk you have; it stays at a few tens of GB even for
a very large library. The images can live anywhere, on another disk or
a network share, so monbooru can run on a different machine from the
one that holds them. The watcher doesn't see files added from the
other side of a network share: those come in with the next sync, which
the nightly run does by default. Files sent by monloader or the API
come in right away.

## Docker details

The bundled compose file runs monbooru as `user: "1000:1000"`, drops
every container capability and adds back only `CHOWN` and
`DAC_OVERRIDE`. monbooru uses those two to take ownership of new
files so it can move or delete them later. If every file in your
gallery is already owned by the user the container runs as, you can
drop them too. Files behind a symlinked folder are never taken over;
make them writable by that user yourself if you want monbooru to move
or delete them.

The image has a healthcheck built in (`monbooru healthcheck`, which
probes `/health`), so `docker ps` shows the container as healthy once
it's up.
