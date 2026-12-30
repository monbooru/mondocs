---
title: Building from source
weight: 50
---

monbooru is a Go program that builds with cgo, so it needs a C
compiler. From a checkout of the
[repository](https://github.com/monbooru/monbooru):

```bash
make build

./monbooru -config /path/to/monbooru.toml
```

`make build` passes the build tags a bare `go build` leaves out.

With no config file, the first run writes `monbooru.toml` in the
working directory (or wherever `-config` points), with its data and
gallery folders next to it. Edit the paths there if you want them
somewhere else; the keys are on [Configuration](configuration.md).

The auto-tagger runs in monworker, a separate program monbooru finds
next to itself or on the `PATH`, or on another machine (see
[Workers](workers.md)). Building it from its
[repository](https://github.com/monbooru/monworker) needs cgo too, and it
runs with the ONNX Runtime library next to it or where `ORT_LIB_PATH`
points. Video, AVIF and JPEG XL thumbnails
and the animated previews need `ffmpeg` and `ffprobe`, on the `PATH`
or next to the program.

`main` is one snapshot per release and what a clone builds. Work and
pull requests go to `dev`;
[CONTRIBUTING](https://github.com/monbooru/monbooru/blob/main/CONTRIBUTING.md)
has the details.
