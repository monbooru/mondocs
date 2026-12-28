---
title: Auto-tagger models
weight: 35
---

The [auto-tagger guide](../guides/auto-tagger/index.md) covers
installing and running taggers. This page is about putting a model in
place by hand, bringing your own, and the files behind a tagger's
mappings. Tagging on a GPU is on
[Workers](workers.md#running-on-a-gpu).

## Installing a model by hand

The [registry](https://github.com/monbooru/registry) holds every
tagger monbooru supports, each one a folder under
[`taggers/`](https://github.com/monbooru/registry/tree/main/taggers).
monloader's [Registry](../addons/registry/index.md) page installs one
on the worker you pick. Without monloader, copy a tagger's folder into
the models folder: it shows up in **Settings -> Models** with an
**Install** button that says how to fetch the weights, which the
folder does not hold.

A registry folder holds a `model.json` (the description, the default
thresholds and the files to download), and when the model needs them
a `profile_default.json` and a `dispatch_default.json`. Leave those
two alone, a newer copy of the folder replaces them. Your own changes
to how the model is fed go in a `tagger.json` beside them; your label
rules are kept in the data folder.

## Your own models

Other ONNX tagging models may work too. Give each one its own
subfolder in the models folder, holding the `.onnx` weights (and the
`.onnx.data` file next to them, when the model ships one) and one
label file:

- `tags.csv`: a header row, then `index,name,category` per row. The
  category is a WD14 category number (`0` general, `4` character, ...)
  or a category name.
- `tags.txt`: one label per line, all `general`.
- a `.json` label file, described by the `tagger.json` below.

The new tagger shows up in **Settings -> Models** on the next
page load.

monbooru works out how to feed `.csv` (WD14-style) and `.txt`
(JoyTag-style) models on its own. For anything else, add a
`tagger.json` next to the model saying how its authors feed it. Every
field is optional and only restates what differs from that guess:

| Field | Values |
|---|---|
| `input_size` | the square side in pixels; leave it out to read it from the model |
| `layout` | `nhwc` or `nchw` |
| `channels` | `rgb` or `bgr` |
| `normalize` | `none`, `div255`, `imagenet`, `clip`, or `mean_std` with `norm_scale`, `norm_mean` and `norm_std`: each pixel becomes `(value / norm_scale - norm_mean) / norm_std` |
| `pad` | `white_square`, `mean_color_aspect` or `fill` with `fill_color` as `[r, g, b]` |
| `activation` | `logits` when the model's scores still need a sigmoid, `sigmoid_in_model` when they don't |
| `label_format` | `csv`, `txt` or `json` |
| `label_json` | where a `.json` label file keeps its labels: `shape` is `index_map` (`{"0": "tag", ...}`), `list` (`["tag", ...]`) or `blocks` (`[{"name": category, "offset": n, "tags": [...]}]`), `path` the dotted way to it, and `category_path` the dotted way to a tag-to-category object |
| `category_scheme` | `wd14_numeric`, `name_string` (the label file names the categories) or `single_general` |
| `category_map` | renames the label file's categories, `{"style": "artist"}` |
| `output_index` | which of the model's outputs holds the scores, when it has several |

Here's the one for PixAI's tagger. Its runner pads to a black square,
maps pixels to `-1..1`, applies a sigmoid, and keeps its labels in
`tags.json` as one block per category, the `style` block being
artists:

```json
{
  "version": 1,
  "profile": {
    "layout": "nchw", "channels": "rgb",
    "normalize": "mean_std", "norm_scale": 255,
    "norm_mean": [0.5, 0.5, 0.5], "norm_std": [0.5, 0.5, 0.5],
    "pad": "fill", "fill_color": [0, 0, 0],
    "activation": "logits",
    "label_format": "json",
    "label_json": {"shape": "blocks", "path": "categories"},
    "category_scheme": "name_string",
    "category_map": {"style": "artist"}
  }
}
```

Its ratings are labelled `rating:g`, `rating:s`, `rating:q` and
`rating:e`, so it also needs four
[label rules](#label-rules-dispatchjson) that rename them to
`general`, `sensitive`, `questionable` and `explicit`. The
`profile_default.json` files in the registry's folders are more
examples.

## Label rules (dispatch.json)

The mappings tab of a tagger's **Configure** dialog is the easy way to
change where a label goes. It saves your rules in the data folder as
`<tagger>.dispatch.json` (`wd-swinv2.dispatch.json`, say). You can
also write or share that file by hand:

```json
{
  "version": 1,
  "rules": [
    { "source": "monochrome",       "category": "medium" },
    { "source": "ugly_label",       "category": ""       },
    { "source": "twitter_username", "category": "meta", "name": "twitter" }
  ]
}
```

- `source` is the label the model emits.
- `category` is where it goes. An empty string drops the label.
- `name`, if set, renames the tag. A rule into `rating` has to end on
  one of the four ratings.

A model from the registry brings rules of its own, as
`dispatch_default.json`. Your file goes on top: a rule for the same
label replaces the shipped one, a new label is added. With monloader
paired, the label rules of the
[rule sets](../addons/monloader/guides/rules/index.md#rule-sets) you
added in monloader come in between: they replace the model's own, and
yours replace them.

**Import rules**, in the mappings tab, adds the rules a
[rule set](https://github.com/monbooru/registry/tree/main/rules) has for
that tagger to yours. A label you already have a rule for keeps it. The
rules are copied once: a newer version of the set is imported again by
hand.
