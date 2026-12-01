---
title: Auto-tagger
weight: 50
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
row under **Settings -> Auto-Tagger -> Workers** and monbooru runs it
for you; the taggers list shows up once a worker is on.

## Installing a model

Open **Settings -> Auto-Tagger** and press **Install** on one of the
suggested models. The dialog tells you which files to download and
where to put them, or gives you a command that fetches them. Reload
the page once the files are in place: the model is switched on as soon
as monbooru finds them.

![The taggers list with one model installed and enabled](taggers-table.webp)

More models are listed in the monbooru-plugins registry: copy a
model's folder into the worker's models folder. Other ONNX tagging
models can work as well; see
[Auto-tagger: GPU and models](../../advanced/auto-tagger.md).

## Tuning it

**Configure** on a model's row opens its settings.

**Galleries.** Which galleries the model runs on. Handy when one
gallery holds anime art and another your photos: an anime-trained
model has nothing useful to say about your holiday pictures.

**Thresholds.** A model gives each tag a confidence score, and tags
below the threshold are dropped. You can set it per category: raise
`character` to 0.85 and you get fewer wrong character guesses while
`general` stays generous. **Max tags** caps how many tags of a
category one image can get, and unticking a category stops the model
from producing it at all.

**Mappings.** Every label the model knows, and the tag it turns into.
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
- **Every night:** tick **Run enabled auto-taggers** in
  **Settings -> Schedule** (see [Maintenance](../maintenance.md#nightly-schedule)).
  Each tagger takes the images it hasn't read yet, so one you turn on
  later catches up on the whole library.

If you cancel a batch run, whatever it already tagged stays tagged.

## Workers

Besides the `local` worker, you can add others, such as a desktop with
a GPU or a server, and monbooru sends them the work. While another
worker that holds the model is up, the local one stands by and only
takes what no other worker can.

To add one, press **Add a worker** under **Settings -> Auto-Tagger**;
[Workers](../../advanced/workers.md) shows the steps from getting
monworker to a remote machine. Each worker has its own models folder,
so install a model on every worker that should run it: **Install**
asks which one.

What you set under **Configure** holds for every worker: a worker only
runs the model, and monbooru decides which tags it keeps.

## Videos and archives

A video is tagged from a handful of frames and a comic archive from
its pages, and the results are merged into one set of tags for the
whole thing. A tag has to show up on several frames or pages to
stick, so one odd page doesn't tag the whole book.
