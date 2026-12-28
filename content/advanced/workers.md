---
title: Workers
weight: 30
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
| `ghcr.io/monbooru/monworker:latest-webgpu` | an AMD or Intel GPU |

## Running on a GPU

Tagging runs on the CPU by default. To use a GPU, pick it under
**Settings -> Workers -> Local worker -> Execution provider** (or
set `tagger.execution_provider`). A worker on another machine takes
`MONWORKER_PROVIDER` instead:

| Provider | For |
|---|---|
| `webgpu` | AMD, Intel and NVIDIA GPUs, on Linux and Windows |
| `cuda` | NVIDIA |
| `tensorrt` | NVIDIA, with TensorRT |
| `coreml`, `coremlv2` | Apple hardware |

The bundled downloads already carry the ONNX Runtime files `webgpu`
needs. The rest comes from your system: on Windows, a recent
[Microsoft Visual C++ Redistributable](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist)
(x64); on Linux, your GPU's Vulkan driver.

`cuda` and `tensorrt` need two things that don't come with monbooru or
monworker.

The first is an ONNX Runtime built for them: take an archive with
`gpu` in its name, the one for your CUDA version, from the latest
[ONNX Runtime release](https://github.com/microsoft/onnxruntime/releases)
and copy the libraries in its `lib` folder next to
monworker (in a bundled download, the monbooru folder), over the
`onnxruntime.dll` or `libonnxruntime.so` that came with it. Or leave
them where they are and point `ORT_LIB_PATH` at that one file.

The second is NVIDIA's own libraries: CUDA and cuDNN for `cuda`,
TensorRT on top of them for `tensorrt`. Which versions depends on the
ONNX Runtime release you took; the
[CUDA](https://onnxruntime.ai/docs/execution-providers/CUDA-ExecutionProvider.html#requirements)
and
[TensorRT](https://onnxruntime.ai/docs/execution-providers/TensorRT-ExecutionProvider.html#requirements)
pages have the table. On Windows their DLLs go next to monworker too,
every one of them: cuDNN loads most of its own only once tagging
starts. On Linux they have to be on the library path. Restart the
worker afterwards (for the local one, restart monbooru).

On Docker, the default image is CPU-only. Use the `-cuda` image tag
for NVIDIA or `-webgpu` for an AMD or Intel GPU, and pass the GPU into
the container the usual way; the compose file has a commented example
for each. An AMD or Intel GPU also needs `/dev/dri` passed in and the
container added to the host's render group. Both tags are amd64 only,
and neither carries TensorRT.

The first CUDA run compiles the model and caches the result under the
data folder (`.nv-cache/`), so keep that folder on a persistent volume.

On a GPU, raise **Parallel images** under
**Settings -> Workers -> Local worker** (`tagger.parallel`,
default 4) if the GPU sits idle during a job; **CPU threads** beside it
(`tagger.cpu_threads`) caps the cores its models use. If
**Settings -> Stats** shows slots waiting for a call during a job,
monbooru isn't preparing images fast enough: raise **Images prepared
at once** under **Settings -> Models** (`tagger.prepare_parallel`,
`auto` at 0).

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

The image runs as user 1000, which has to own both folders: create
them before the first start, or Docker makes them as root.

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

For a remote "serverless" worker, tick **On demand**. monbooru
then leaves it alone until a job names it: tick it in the Auto-tag
dialog, from the gallery or from an image's page, or pick it under
**These workers**, in **Settings -> Schedule** or on a plugin's row.

The worker never downloads models itself. monloader's
[Registry](../addons/registry/index.md) page sends them to it through
monbooru; by hand, put them in its models folder, as
[Installing a model by hand](auto-tagger.md#installing-a-model-by-hand)
says.

Only pictures leave your network. For tagging, each still, video frame
or page is shrunk to the size the model reads and only the scores come
back; a [plugin](../addons/plugins.md) that upscales sends the picture
whole and gets a larger one back.

## monworker's settings

monworker reads these environment variables. For the local worker,
monbooru sets them from **Settings -> Workers -> Local worker**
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
| `MONWORKER_CACHE` | the config file's folder | CUDA's compile cache and the file checksums |
| `MONWORKER_PROVIDER` | `cpu`; `cuda` and `webgpu` in those images | the execution provider |
| `MONWORKER_THREADS` | every core | threads the models may use |
| `MONWORKER_PARALLEL` | `4` | images tagged at once |
| `MONWORKER_IDLE_MINUTES` | `15` | minutes unused before the models unload; `0` is half a minute |
| `MONWORKER_LOG` | `info` | log level |
| `MONWORKER_WEBGPU_DEVICE_ID` | the fastest one | which GPU `webgpu` uses, by its number in WebGPU's list |
| `ORT_LIB_PATH` | | the ONNX Runtime library, when it isn't next to the program or on the system library path |

The local worker also reads these, from monbooru's environment:

| Variable | What it does |
|---|---|
| `MONBOORU_TAGGER_WORKER_LOG` | Log level (`warn` / `info` / `debug`) for the local worker only. Unset, it follows monbooru's own level. |
| `MONBOORU_TAGGER_WEBGPU_DEVICE_ID` | Which GPU `webgpu` uses, by its number in WebGPU's list. Defaults to the fastest one. |
| `CUDA_CACHE_PATH` | Where CUDA keeps its compiled cache. Defaults to `.nv-cache/` in the data folder. |
