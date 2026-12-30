---
title: Troubleshooting
weight: 60
---

The problems people run into most, by what you see on screen or in the
log.

## A "degraded mode" banner

monbooru can't read the gallery folder. What's already indexed stays
browsable, but syncing and the watcher are off. Fix the path or its
permissions and restart.

## "Library too old to upgrade directly"

The gallery was last opened by a monbooru too old for this one to
upgrade. The message names a release that still can: run that release
once against the same folders, then start the current one again.

## Thumbnails are missing

Run **Settings -> Maintenance -> Rebuild thumbnails**. Videos, AVIF,
JPEG XL and the animated preview of a GIF need ffmpeg, which comes
with every download and Docker image. If you installed your own,
restart monbooru so it finds it (JPEG XL needs a build with libjxl).

The bundled ffmpeg is a small build that only covers the formats
monbooru supports. If one of your videos uses a codec it refuses and
you have a full ffmpeg installed, delete `ffmpeg` and `ffprobe` from
the monbooru folder and it uses yours instead.

## A GPU provider won't turn on

**Settings -> Workers** greys out a provider the local worker has no
ONNX Runtime library for, and hovering it says what's missing. The
runtime that comes with the downloads has no `cuda` or `tensorrt`
provider: follow [Running on a GPU](workers.md#running-on-a-gpu).

A provider you can pick can still fail once tagging starts, and a
worker on another machine only fails then. The worker's log has ONNX
Runtime's own message; for the local worker, that's in monbooru's log,
on the lines that start with `local worker:`.

The message means a library the provider needs is missing. On Linux
it names the library. On Windows it only says *LoadLibrary failed with
error 126*: open the provider's DLL in
[Dependencies](https://github.com/lucasg/Dependencies) to see which
DLL it can't find, copy that one next to `monworker` and restart.

If the log has `child terminated` instead, a library ended the worker's
inference process, and the line above is that library's. cuDNN does
this on Windows: it is several DLLs, Dependencies only shows the first,
and it ends the process when it can't find another. Copy every DLL of
cuDNN's folder next to `monworker`.

## Settings -> Models says "No worker to tag with."

No worker is on: press **Enable** on the `local` row under
**Settings -> Workers**. No `local` row there, or one reading
`not found`, means no monworker sits next to monbooru or on the
`PATH`, as with the lite downloads and `latest-lite`: put one there,
or pair a worker on another machine. See [Workers](workers.md).

## New files don't show up

Check that they're inside the gallery folder, under the size limit
in **Settings -> Files**, and in a supported format, then press the
sync button. A file the watcher missed is always picked up by a sync.

## The watcher stops with "no space left on device"

That's Linux's limit on watched folders (`inotify limit hit` in the
log). Raise `fs.inotify.max_user_watches` on the host, not inside the
container, and restart. If raising it changes nothing, raise
`fs.inotify.max_user_instances` too. Or turn the watcher off in
**Settings -> Files** and sync by hand.

## Moving or deleting a file fails with a permission error

The file belongs to another user. Make it writable for the user
monbooru runs as. On Docker, check that the `CHOWN` and `DAC_OVERRIDE`
capabilities are still there; see
[Docker details](server.md#docker-details).

## An image's page has no Copy image button

A browser only lets a page use the clipboard over https or on
`localhost`, so the button is left out at a plain `http://` address on
your network. The browser's own **Copy image**, on a right click, does
the same.

## Locked out of the login

After a few wrong passwords the login makes you wait before trying
again. Wait a few minutes, or restart monbooru. If you forgot the
password, set a new one in the file; see
[Password](configuration.md#password).

## The API answers 503 api_disabled

No API token exists yet. Create one under
**Settings -> Authentication**; see [API](api.md).
