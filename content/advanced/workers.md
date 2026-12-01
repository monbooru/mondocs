---
title: Workers
weight: 35
---

The auto-tagger runs in monworker, a separate program. monbooru can run one
on its own machine (the `local` worker) and can send the work to others: a
desktop with a GPU, a server, a machine you rent. The
[auto-tagger guide](../guides/auto-tagger/index.md#workers) covers adding
and using them; this page is about running one.

## Getting monworker

monbooru comes with it, the lite downloads and image aside. For another
machine, take an archive from the
[monworker releases](https://github.com/monbooru/monworker/releases), for
Linux (x86-64 or ARM) or Windows: the program, the ONNX Runtime library it
loads and an empty `models` folder. Run it from that folder. Or use its
image:

| Image | Tags on |
|---|---|
| `ghcr.io/monbooru/monworker:latest` | the CPU |
| `ghcr.io/monbooru/monworker:latest-cuda` | an NVIDIA GPU |
| `ghcr.io/monbooru/monworker:latest-openvino` | an Intel GPU |

To tag on a GPU, follow [Running on a GPU](auto-tagger.md#running-on-a-gpu)
on the worker's machine.

## A worker on your network

Start it with monbooru's address:

    MONWORKER_MONBOORU_URL=http://192.168.1.10:8455 MONWORKER_NAME=gpu-box ./monworker

**Add a worker -> The worker reaches monbooru** gives you that line with
your own address in it. Then approve the request in the Workers table.

With Docker:

    services:
      monworker:
        image: ghcr.io/monbooru/monworker:latest-cuda
        environment:
          MONWORKER_MONBOORU_URL: http://nas:8455
          MONWORKER_NAME: gpu-box
        ports: ["8457:8457"]
        volumes: ["./models:/models", "./config:/config"]
        deploy:
          resources:
            reservations:
              devices: [{driver: nvidia, count: all, capabilities: [gpu]}]

When two workers hold the same model, monbooru shares the work between
them. If one worker's copy has other files under the same name, its row
shows `differs` and it gets none of that model's work until they match.

Remove a worker in monbooru and it forgets the pairing; it asks again
only when you restart it.

## A remote machine

When the worker can't reach monbooru, monbooru reaches the worker instead. Start it with a token you make up:

    MONWORKER_TOKEN=a-long-random-secret ./monworker

Then, in **Add a worker -> monbooru reaches the worker**, give it a name,
the worker's address and that token. The worker shows up once it answers.
The token is all that keeps others off the worker, so make it long and
random, and use an `https` address when the platform gives you one. Leave
**Gateway token** empty unless the platform's gateway asks for a key of
its own.

The worker never downloads models itself: put them in its models folder
before it starts, or run the commands **Install** shows for that worker.

Only pictures leave your network, each still, video frame or page shrunk
to the size the model reads, and only the scores come back.

## monworker's settings

monworker reads these environment variables. For the local worker,
monbooru sets them from **Settings -> Auto-Tagger -> Local worker**
instead.

By default it keeps its pairings, its caches and the models folder
where it is started. If you run it as a service from a folder it can't write to,
give it `MONWORKER_CONFIG` and `MONWORKER_MODELS`.

| Variable | Default | What it does |
|---|---|---|
| `MONWORKER_MONBOORU_URL` | | monbooru's address, to pair with |
| `MONWORKER_NAME` | the host name | the name monbooru shows: letters, digits, `-` and `_` |
| `MONWORKER_TOKEN` | | a secret that opens the worker without a pairing |
| `MONWORKER_LISTEN` | `0.0.0.0:8457` | the address it listens on |
| `MONWORKER_ADVERTISE` | | the address monbooru should call it at, when it can't use the one the request came from |
| `MONWORKER_MODELS` | `./models` (`/models` in the images) | the models folder |
| `MONWORKER_CONFIG` | `./monworker.toml` (`/config/monworker.toml` in the images) | where its pairings are kept |
| `MONWORKER_CACHE` | the config file's folder | the GPU compile caches and the file checksums |
| `MONWORKER_PROVIDER` | `cpu`; `cuda` and `openvino` in those images | the execution provider |
| `MONWORKER_THREADS` | every core | threads the models may use |
| `MONWORKER_PARALLEL` | `4` | images tagged at once |
| `MONWORKER_IDLE_MINUTES` | `15` | minutes unused before the models unload; `0` is half a minute |
| `MONWORKER_LOG` | `info` | log level |
| `MONWORKER_DIRECTML_DEVICE_ID` | `0` | which GPU DirectML uses |
| `ORT_LIB_PATH` | | the ONNX Runtime library, when it isn't next to the program or on the system library path |
