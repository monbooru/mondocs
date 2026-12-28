---
title: Plugins
weight: 100
---

A plugin is a small program that adds to monbooru's interface: say, a
crop button on an image's page, a quality score in a panel there, or a
page of its own in the top menu. Anyone can write one, in any
language.

A plugin works on your library through monbooru's API, and it can
show its own pages. Those pages open inside monbooru and can do
anything you can do there. Only run plugins you trust.

## What a plugin adds

Mostly buttons. A button either sends the plugin what you're looking
at and shows you its answer, or opens one of the plugin's own pages in
a pop-in over monbooru, for anything that needs a real interface: a
crop tool, an artist database, a tag editor of your own design.

A plugin can also add a panel to a page, a page in the top menu, a
sort order, or a step to the
[nightly schedule](../guides/maintenance.md#nightly-schedule), which
stays off until you tick it.

A plugin can say which files it handles. One that only edits pictures
won't show its buttons on videos or comic archives, and leaves them
out of a batch.

Some plugins may need a model of their own, an upscaler for instance. The
model runs on one of your [workers](../advanced/workers.md): the
plugin's row on the Registry page installs it on the one you pick.

## Where to find them

The [registry](https://github.com/monbooru/registry) lists the plugins
people have published. The ones monloader installs are built by the
registry itself and get a review first; the others are links to their
author's repository, which can change at any time. Bugs go to the
plugin's own tracker.

To write your own, see [Writing a plugin](../advanced/writing-plugins.md).

## Installing one

monloader's [Registry](registry/index.md) page installs a plugin in
one click. Without monloader, the registry's
[README](https://github.com/monbooru/registry#downloading-from-the-registry)
says how to get a plugin's folder: drop it into `plugins/`, next to
`monbooru.toml`.

Either way it shows up under **Settings -> Plugins** switched off, and
nothing runs until you press **Enable**. monbooru first shows you what
the plugin may do with your library, where it will appear and the
exact command monbooru will run.

A plugin that runs on its own (in Docker, say) pairs the way monloader
does and lands in the same list.

## Removing one

**Disable** stops a plugin and keeps everything it made. **Remove**
takes its tags, its data and its models with it, unless you untick
them.
