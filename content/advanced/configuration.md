---
title: Configuration
weight: 10
---

monbooru keeps its settings in one file, `monbooru.toml`, and writes
it with defaults the first time it starts. Where it lives depends on
how you installed:

- Docker: `/config/monbooru.toml`.
- Portable folder: next to the program.
- Installed copy: the settings folder listed in
  [Install](../getting-started/install.md#where-an-installed-copy-keeps-your-files).
- Anything else (a build you ran yourself): the working directory, or
  wherever `-config` points.

Almost everything in it can be changed from the Settings page, which
writes the file back for you. A few things can only be changed here,
followed by a restart: the paths, the bind address, `base_url`,
`cors_origins`, `name`, `theme_color`, the log level, how long a login
lasts and where each gallery lives on disk. A save from the Settings
page rewrites the whole file, so comments and your own ordering don't
survive it.

## monbooru.toml

The sample below shows the Docker defaults. The downloads seed their
own paths, `log.level = "info"` and
`schedule.mode = "at_time_catchup"`.

```toml
default_gallery = "default"      # the gallery loaded on startup
setup_done      = false          # first-run setup page, desktop installs only
```

### `[[galleries]]`

```toml
[[galleries]]                    # one block per gallery
name         = "default"
gallery_path = "/gallery"        # the folder holding your images
# booru = true is written by Settings -> Authentication, Danbooru compatible endpoint
```

### `[server]`

```toml
[server]
bind_address  = "127.0.0.1:8455"          # the containers set 0.0.0.0:8455 instead
base_url      = "http://localhost:8455"   # links back to monbooru and CORS; set it to a public domain you reach monbooru by
cors_origins  = []               # other pages allowed to call the API; "*" for any
name          = ""               # rename the UI; empty = monbooru
theme         = ""               # see Themes
theme_color   = ""               # see Themes
monloader_url = ""               # monloader's address as your browser sees it,
                                 # for the footer link; empty = no link
```

### `[monloader]`

```toml
[monloader]
api_url = ""                     # the monloader address monbooru calls;
                                 # empty = the one learned at pairing
# api_token, paused and installs_off are written by pairing, the
# footer light and Settings -> Plugins and themes
```

### `[paths]`

```toml
[paths]
data_path  = "/data"             # databases, thumbnails, caches
model_path = "/models"           # auto-tagger models, one subfolder each
```

### `[gallery]`

```toml
[gallery]
watch_enabled         = true     # watch gallery folders for changes
max_file_size_mb      = 2048     # larger files are skipped; 0 = no limit
default_upload_folder = ""       # where received files land; empty = gallery root
default_upload_name   = ""       # what they are renamed to; empty = keep the name
rename_on_ingest      = false    # apply the two above to files found on disk too
auto_meta_tags        = true     # tag new files with what they are (highres, video...)
ignore                = ["@eaDir", "#recycle", "#snapshot", "@Recycle", ".@__thumb",
                         "$RECYCLE.BIN", ".Trash-*", ".Trashes", ".zfs", ".snapshots",
                         ".stversions", ".thumbnails", "._*"]   # never indexed
```

### `[tagger]`

```toml
[tagger]
local_worker               = false   # run the monworker next to monbooru or on the PATH
execution_provider         = "cpu"   # the local worker's; see Workers
parallel                   = 4       # images the local worker tags at once
cpu_threads                = 0       # cores the local worker's models use; 0 = every core
prepare_parallel           = 0       # images monbooru prepares at once; 0 = auto
idle_release_after_minutes = 15      # the local worker unloads idle models; 0 = half a minute

[tagger.aggregation]
min_hit_fraction = 0.05          # share of a video's frames or an archive's pages a tag
                                 # has to show up on to stick; 0 = one is enough

[[tagger.taggers]]               # one block per tagger, managed from
name                 = "wd-swinv2"   # Settings -> Models
enabled              = true
confidence_threshold = 0.40
category_thresholds  = { character = 0.85 }  # optional threshold per category
per_category_top_k   = { general = 25 }      # optional cap on tags per category; 0 = no cap
disabled_categories  = ["meta"]              # optional, categories it never tags
galleries            = ["default"]           # optional; missing = every gallery, [] = none

# [[worker]] blocks are written by pairing and by Add a worker, see Workers
```

### `[auth]`

```toml
[auth]
enable_password       = false    # see Password below
password_hash         = ""
session_lifetime_days = 7
# [[auth.tokens]] blocks are managed by Settings -> Authentication

# [[plugin]] blocks are written by pairing and by Settings -> Plugins and themes
```

### `[ui]`

```toml
[ui]
page_size     = 40               # images per gallery page
thumbnail_fit = "natural"        # "natural" (real shape) or "square" (cropped)
skip_confirm_remove_tags  = false # true = no question before removing tags, aliases or implications
skip_confirm_delete_image = false # true = no question before deleting an image from its page
```

### `[log]`

```toml
[log]
level = "warn"                   # warn / info / debug
```

### `[schedule]`

```toml
[schedule]                       # the nightly run, see Maintenance
time                = "01:00"    # 24h, in the TZ timezone
mode                = "at_time"  # at_time / at_time_catchup / on_start / off
sync_gallery        = true
remove_orphans      = true
run_auto_taggers    = false
find_relation_pairs = false
lookup_ptr          = false
lookup_booru        = false
# plugins holds the plugin steps you ticked in Settings -> Schedule

[schedule.galleries]             # optional: limit an action to some galleries
lookup_booru        = ["anime"]  # unlisted actions run on every gallery; [] = none

[schedule.autotag]               # optional: narrow the nightly auto-tag
workers    = ["gpu-box"]         # only these workers; absent = any
taggers    = ["wd-swinv2"]       # only these taggers; absent = every enabled one
max_images = 500                 # at most this many images per gallery a run; absent = no limit
```

### `[relations]`

```toml
[relations]
default_distance      = 4        # how alike two pictures must be to pair (0-12)
default_session_order = "smallest_distance_first"  # or largest_file_first / random
incremental_on_ingest = true     # check each new image for near-duplicates; saving
                                 # Settings -> Relations turns this back on
tag_pairs             = true     # also pair images that share rare tags
tag_pair_threshold    = 0.85     # how strong that tag match must be (0.7-1)
```

### `[desktop]`

```toml
[desktop]
tray = true                      # tray icon, on Windows
```

## Environment variables

Each of these overrides its key in the file. The file keeps its own
value, and Settings shows the key greyed out with the variable's name.

| Variable | Overrides |
|---|---|
| `MONBOORU_SERVER_BIND_ADDRESS` | `server.bind_address` |
| `MONBOORU_SERVER_BASE_URL` | `server.base_url` |
| `MONBOORU_SERVER_CORS_ORIGINS` | `server.cors_origins` (comma-separated) |
| `MONBOORU_SERVER_MONLOADER_URL` | `server.monloader_url` |
| `MONBOORU_MONLOADER_API_URL` | `monloader.api_url` |
| `MONBOORU_MONLOADER_API_TOKEN` | `monloader.api_token` |
| `MONBOORU_PATHS_DATA_PATH` | `paths.data_path` |
| `MONBOORU_PATHS_MODEL_PATH` | `paths.model_path` |
| `MONBOORU_GALLERY_WATCH_ENABLED` | `gallery.watch_enabled` |
| `MONBOORU_GALLERY_MAX_FILE_SIZE_MB` | `gallery.max_file_size_mb` |
| `MONBOORU_GALLERY_AUTO_META_TAGS` | `gallery.auto_meta_tags` |
| `MONBOORU_TAGGER_EXECUTION_PROVIDER` | `tagger.execution_provider` |
| `MONBOORU_TAGGER_LOCAL_WORKER` | `tagger.local_worker` |
| `MONBOORU_AUTH_ENABLE_PASSWORD` | `auth.enable_password` |
| `MONBOORU_AUTH_PASSWORD_HASH` | `auth.password_hash` |
| `MONBOORU_AUTH_SESSION_LIFETIME_DAYS` | `auth.session_lifetime_days` |
| `MONBOORU_LOG_LEVEL` | `log.level` |

Two more aren't tied to a key:

- `TZ` is the timezone for displayed times and the nightly schedule,
  for example `Europe/Paris`. Without it monbooru uses the system's
  timezone, which is UTC in the Docker images.
- `MONBOORU_CONTAINER` is set by the official images. It only decides
  where a brand-new config puts its folders: the `/data`, `/models`
  and `/gallery` mounts with it, next to the config file without it.
  Set it if you build your own image around those paths.

The local worker's variables and monworker's are on
[Workers](workers.md#monworkers-settings).

## Log levels

- `warn` (the Docker default; the downloads start at `info`):
  warnings, errors and failed logins.
- `info`: adds a line per request, startup messages, logins and
  settings changes.
- `debug`: adds everything else, thumbnails and status polls included.

## Password

There's no login by default. To add one, turn it on under
**Settings -> Authentication**, or set `auth.enable_password = true`
and a `password_hash` in the file. To make the hash:

```bash
./monbooru -hash-password 'your-password'
```

With Docker:

```bash
docker exec -it monbooru monbooru -hash-password 'your-password'
```

A login lasts `session_lifetime_days` or until monbooru restarts. Changing the password logs out every other browser.

## ComfyUI nodes

monbooru fills an image's prompt, model, sampler, seed and the rest
from the ComfyUI nodes it knows: KSampler, the checkpoint loaders, the
LoRA loaders and a few more. A workflow built from other nodes keeps
those fields empty. To teach monbooru a node, put a
`comfyui_nodes.json` next to `monbooru.toml` naming, for each node
type, the input that holds each field:

```json
{
  "version": 1,
  "nodes": {
    "RandomNoise": {"seed": "noise_seed"},
    "Efficient Loader": {"model": "ckpt_name", "lora": "lora_name"}
  }
}
```

The fields are `prompt`, `seed`, `steps`, `cfg`, `sampler`,
`scheduler`, `model`, `lora`, `lora_count`, and `positive` (the
sampler input that points at the prompt node). An entry replaces
monbooru's own for the same node type. New images pick the file up as
they arrive; run **Settings -> Maintenance -> Re-extract metadata**
for the ones already in the gallery.

## Command-line flags

- `-config <path>`: the config file to use.
- `-hash-password <password>`: print a password hash and exit.
- `-desktop`: the desktop profile (OS folders or a portable folder, a
  log file, a browser at startup, the setup page). The downloads have
  it on; `-desktop=false` turns it off.
- `-no-browser`: with `-desktop`, don't open a browser at startup.
- `-version`: print the version and exit.
- `healthcheck`: probe the local `/health` endpoint and exit 0 when
  monbooru answers.
- `plugin check <folder>`: say what monbooru makes of a plugin's
  folder, for [plugin authors](writing-plugins.md#before-you-share-it).
