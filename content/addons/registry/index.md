---
title: Registry
weight: 90
---

The [registry](https://github.com/monbooru/registry) is where users share contributions for monbooru: rule sets, site profiles,
themes, auto-tagger models, plugins and apps. monloader's **Registry**
page lists what's there and lets you install what you want, into monloader
itself or into the monbooru it's paired with.

![The monloader Registry page, on its themes tab](registry.webp)

monloader reads the list from the registry repository when you open the page or press
**Refresh**. [Rule sets](../monloader/guides/rules/index.md#rule-sets),
site profiles and themes for monloader go straight into monloader. A
theme, a model or a plugin for monbooru goes through monbooru: a model
onto the worker you pick, a plugin switched off until you
[enable it there](../plugins.md#installing-one). Apps are links to
third party apps that work with monbooru; nothing is installed.

## Installing into monbooru

Before monloader can install anything into monbooru, monbooru has to
allow it: in monbooru, open monloader's row under
**Settings -> Plugins**, tick **can install plugins, themes and models
from the monbooru registry** and press **Save**.

monbooru still never goes online: monloader does the downloading, from
GitHub and, for models, from Hugging Face, and sends the files over.

## Without monloader

Everything in the registry is a file or a folder, so you can also put
it in place by hand. The registry's
[README](https://github.com/monbooru/registry#downloading-from-the-registry)
says where each kind goes.

## Sharing your own

monloader prepares two kinds for you: your rules, with **Share your
rules** on the Rules page, and a site profile, on the **share** tab of
the site's dialog. It builds the file and opens GitHub with it. For
the rest, the registry's
[CONTRIBUTING](https://github.com/monbooru/registry/blob/main/CONTRIBUTING.md)
says what a pull request needs.
