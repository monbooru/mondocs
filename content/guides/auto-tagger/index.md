---
title: Auto-tagger
weight: 40
group: Find and tag
---

The auto-tagger runs an image-tagging model on your own CPU or GPU. It
looks at each picture and adds the tags it recognizes: `1girl`,
`red_hair`, `outdoors`, a character it knows, a rating. Nothing leaves
your machine unless you add a worker on another one. It's off until
you turn on a worker and install a model.

Auto-tags are kept apart from yours. They remember which model added
them, and you can strip one model's tags later without touching
anything you typed.

## Turning it on

The model runs in monworker, a small program that comes with every
download and image but the lite ones. Press **Enable** on the `local`
row under **Settings -> Workers** and monbooru runs it for you; the
taggers list under **Settings -> Models** shows up once a worker is on.

To run it on your GPU, see
[Running on a GPU](../../advanced/workers.md#running-on-a-gpu).

## Installing a model

Models come from the [registry](../../addons/registry/index.md). With
monloader paired, follow **Get models in monloader's Registry** under
**Settings -> Models**, pick a model there and the worker to put it
on. It's switched on as soon as it arrives.

![The taggers list with one model installed and enabled](taggers-table.webp)

Without monloader, or for a model of your own, you put the files in
place yourself: see
[Auto-tagger models](../../advanced/auto-tagger.md#installing-a-model-by-hand).

## Tuning it

**Configure** on a model's row opens its settings.

### Galleries

Which galleries the model runs on. Handy when one
gallery holds anime art and another your photos: an anime-trained
model has nothing useful to say about your holiday pictures.

### Thresholds

A model gives each tag a confidence score, and tags
below the threshold are dropped. You can set it per category: raise
`character` to 0.85 and you get fewer wrong character guesses while
`general` stays generous. **Max tags** caps how many tags of a
category one image can get, and unticking a category stops the model
from producing it at all.

### Mappings

Every label the model knows, and the tag it turns into.
Change a label's category, rename it, or drop it when the model keeps
getting it wrong. Changes apply from the next run.

![The mappings tab, with one label dropped by a custom rule](configure-mappings.webp)

When several models are enabled, they all run and their results are
merged, so a tag two models agree on is added once.

## Running it

- **One image:** the **Auto-tag** button next to the tag editor.
- **A selection or a whole search:** pick **Auto-tag** in the gallery's
  batch bar. To catch up on everything no model has seen yet, search
  `autotagged:false` first. With two workers or more, tick the ones
  that share the images.
- **Every night:** tick **Run enabled taggers** in
  **Settings -> Schedule** (see [Maintenance](../maintenance.md#nightly-schedule)).
  Each tagger takes the images it hasn't read yet, so one you turn on
  later catches up on the whole library.

If you cancel a batch run, whatever it already tagged stays tagged.

## Workers

Besides the `local` worker, you can add others, such as a desktop with
a GPU or a server, and monbooru sends them the work. While another
worker that holds the model is up, the local one stands by and only
takes what no other worker can.

To add one, press **Add a worker** under **Settings -> Workers**;
[Workers](../../advanced/workers.md) shows the steps from getting
monworker to a remote machine. Each worker has its own models folder,
so install a model on every worker that should run it.

What you set under **Configure** holds for every worker: a worker only
runs the model, and monbooru decides which tags it keeps.

## Videos and archives

A video is tagged from a handful of frames and a comic archive from
its pages, and the results are merged into one set of tags for the
whole thing. A tag has to show up on several frames or pages to
stick, so one odd page doesn't tag the whole book.
