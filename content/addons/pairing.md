---
title: Pairing
weight: 20
---

The apps talk to each other through their APIs, and each needs a key
to get in. Pairing sets those keys up for you, so you never copy one
between settings pages: one app asks, you approve in the other, and
they exchange keys that allow only what each needs.

There are three links:

- monloader and monbooru: monloader asks, you approve in monbooru.
  monloader can then add images and tags to monbooru and update them
  (it can't delete any), and monbooru can ask monloader for lookups.
  [Step by step](monloader/getting-started/pairing/index.md).
- monsender and monloader: the extension asks, you approve in
  monloader. The extension can then add URLs to monloader's queue.
  [Step by step](monsender/getting-started/setup/index.md).
- a worker and monbooru: a monworker on another machine asks, you
  approve in monbooru under **Settings -> Auto-Tagger**. monbooru can
  then send it images to tag; the worker can't read or change
  anything in monbooru. [Workers](../advanced/workers.md).

[Plugins](plugins.md) pair with monbooru the same way and show up in
the same list.

## Pairing without a click

monloader and workers can be approved as they ask. Under
**Settings -> Plugins**, press **Accept pairings for 10 minutes**,
then start or connect them: each one asking from your own network is
approved on arrival and listed under **Paired automatically**. A new
install does this by itself for its first ten minutes, and the desktop
app always approves a monloader or worker running on the same
computer. Plugins always wait for your click.

## Good to know

- You approve a pairing once and it stays. Removing it on either
  side, or revoking its token under **Settings -> Authentication**,
  withdraws the keys on both.
- A request waits a few minutes for your approval. If it runs out,
  connect again.
- If a link stops working, press **Pair again** in monloader and
  approve the new request; the old pairing keeps working until you
  do. For the extension, click **connect to monloader** again. If
  monloader still lists the old pairing, revoke the **monsender
  (paired)** token under **Settings -> Authentication** there first.

For scripts of your own, see [API and plugins](../advanced/api.md) and
[monloader's API](monloader/development.md).
