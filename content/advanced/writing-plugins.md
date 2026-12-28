---
title: Writing a plugin
weight: 45
---

A [plugin](../addons/plugins.md) is a program in a folder, with a
`plugin.toml` that says what it asks for and where it shows. monbooru
starts it, hands it an API token, and calls it over HTTP when someone
presses one of its buttons.

The example on this page is in Go and uses the registry's helper,
[`sdk/go`](https://github.com/monbooru/registry/tree/main/sdk/go).
Once the registry has built it, a Go plugin installs from monloader in
one click. In another language,
[Without the helper](#without-the-helper) lists what you need to do to
have it running.

The quickest start is to copy one of the registry's
[examples](https://github.com/monbooru/registry/tree/main/examples).

## plugin.toml

```toml
contract        = 2
version         = "1.0.0"
description     = "Rotates and crops images."
command         = "./rotate"
command_windows = "./rotate.exe"

grants = ["read", "write"]

[[slot]]
id    = "rotate"
slot  = "detail-actions"
label = "rotate 90"
mode  = "relay"
media = "image"
path  = "/rotate"

[[slot]]
id    = "crop"
slot  = "detail-actions"
label = "crop"
mode  = "open"
path  = "/crop/{gallery}/{image_id}?back={back_url}"

[settings.quality]
type    = "int"
label   = "JPEG quality"
default = 90
min     = 1
max     = 100
```

The folder's name is the plugin's name. `command` is what monbooru
starts, with the folder as working directory; `args` holds its
arguments, and `command_windows` and `args_windows` replace both on
Windows. monbooru installs nothing, so ship a self-contained program.

`grants` is what the user approves before the plugin first runs:
`read`, `write`, `delete`, and `infer` to run the models you name
under `models` on their workers. `events` names the changes you want
to follow, such as `image.added`. A later version that asks for more
grants, models or events, or that adds its first page of its own (an
open button, a panel, a `nav` page), needs a new approval; every
other change applies at once.

## Slots

Each `[[slot]]` is one place the plugin shows.

| `slot` | Where | `path` can use |
|---|---|---|
| `detail-actions` | a button on an image's page | `{gallery}`, `{image_id}`, `{sha256}`, `{back_url}` |
| `detail-panel` | a panel on an image's page | `{gallery}`, `{image_id}`, `{sha256}` |
| `batch-bar` | a button in the batch bar | `{gallery}` |
| `viewer-actions` | a button in the viewer | `{gallery}`, `{image_id}` |
| `viewer-variant` | another version of the picture in the viewer | `{gallery}`, `{image_id}`, `{sha256}` |
| `tag-actions` | a button on a tag's page | `{gallery}`, `{tag}` |
| `tag-panel` | a panel on a tag's page | `{gallery}`, `{tag}` |
| `collection-actions` | a button on a collection | `{gallery}`, `{collection}` |
| `relations-actions` | a button in a relations session | `{gallery}`, `{a}`, `{b}` |
| `relations-panel` | a panel in a relations session | `{gallery}`, `{a}`, `{b}` |
| `nav` | a page in the top menu | `{gallery}` |
| `sort` | a sort order, by the value you store under the slot's `key` | |
| `schedule` | a step of the nightly schedule | |
| `status` | a line in the footer | |

A button's `mode` is `relay` or `open`. A relay button posts what the
user is looking at to `path` and shows your answer; monbooru waits 10
seconds for it. An open button, on `detail-actions` only, shows your
page at `path` in a pop-in, and redirecting to `{back_url}` closes it.
monbooru serves your pages through itself under `/plugins/<name>/`, so
use relative links inside them.

`media` limits a slot to some kinds of file: any of `image`, `archive`
and `animated`, comma-separated.

## The program

```go
package main

import (
	"context"
	"log"

	monplug "github.com/monbooru/registry/sdk/go"
)

func main() {
	p := monplug.New()
	p.Relay("/rotate", func(ctx context.Context, click monplug.Click) (monplug.Reply, error) {
		for _, id := range click.Scope.ImageIDs {
			if err := p.AddTags(ctx, click.Gallery, id, "rotated"); err != nil {
				return monplug.Reply{}, err
			}
		}
		return monplug.Reply{Message: "Done.", Refresh: true}, nil
	})
	if err := p.Run(); err != nil {
		log.Fatal(err)
	}
}
```

The paths are the ones in `plugin.toml`. `Relay` answers a button,
`Panel` a panel, `Variant` a `viewer-variant` slot, `Schedule` and
`Status` the slots of the same name, and `Handle` serves a page of
your own. `Run` tells monbooru where the plugin listens and returns
when monbooru stops it.

Everything else goes through the REST API with the plugin's token:
`p.Call` for any route, and shortcuts such as `p.Images`, `p.Picture`
and `p.AddTags`. `/api/v1/docs` on your monbooru has the routes, and
under **Calls to a plugin** every call monbooru makes to you.

- For work longer than a button waits, open a `p.Task`: it shows
  beside monbooru's own jobs, with a cancel button.
- `p.SetData` stores a value of yours on images. A search then finds
  and sorts them with `data:<plugin>.<key>`.
- `p.Follow` reads the events you named, picking up where it left
  off.
- `p.Infer` runs one of your `models` on a worker.
- `p.Settings()` has the values of your `[settings.KEY]` blocks, which
  the user edits with **Settings** on the plugin's row. A setting's
  `type` is `text`, `secret`, `int`, `bool`, `choice`, `tags`,
  `search`, `folder`, `gallery` or `collection`.
- Files of your own go in `p.DataDir`, which outlives an update.

The tags a plugin adds are kept under its name, apart from the user's
own.

## Without the helper

A plugin monbooru starts finds five variables in its environment:

| Variable | What it holds |
|---|---|
| `MONBOORU_URL` | monbooru's address |
| `MONBOORU_TOKEN` | the API token for this run |
| `MONBOORU_PLUGIN` | the plugin's name |
| `MONBOORU_PLUGIN_DATA` | its data folder |
| `MONBOORU_CONTRACT` | the contract monbooru speaks |

Listen on a loopback address, answer `GET /health` with 200, then
`POST /api/v1/plugin/hello` with `{"base", "peer_token", "version"}`.
`base` is where you listen, and `peer_token` a secret of yours that
monbooru sends back as a bearer token on every call it makes to you.
monbooru stops a plugin by closing its stdin, so exit when stdin
closes.

A plugin that runs on its own, in Docker say, pairs instead: it sends
its `plugin.toml` as `manifest` in `POST /api/v1/pair/request`, with
`"contract": 2`, and the user approves the request.

## Before you share it

`monbooru plugin check <folder>` returns what monbooru refuses in the
folder, what it leaves out and what the user will be asked to approve.
On Windows the answer is written to `plugin-check.txt` in the folder.

The registry's
[CONTRIBUTING](https://github.com/monbooru/registry/blob/main/CONTRIBUTING.md#listing-a-plugin)
shows how to get the plugin listed.

## What stays stable

The contract has a number, `2` today, and `contract` in `plugin.toml`
says which one the plugin was written for. A monbooru that only knows an
older contract won't start it. What the contract covers: the `/api/v1`
API, `plugin.toml`'s keys, the slots and their variables, the calls
monbooru makes to a plugin, the `/plugins/<name>/` mount, and the
theme variables. Templates, `/internal/` URLs and the database are not
part of it and can change in any release.
