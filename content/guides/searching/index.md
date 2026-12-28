---
title: Searching
weight: 10
group: Find and tag
---

Type a tag in the search bar and you get every image that has it. Type two, `red_hair beach`,
and you get only the images that have both. Every extra term narrows
the results down.

## The basics

| Search | Finds |
|---|---|
| `red_hair beach` | images with both tags |
| `red_hair -sketch` | `red_hair`, but not `sketch` |
| `cat OR dog` | images with either tag |
| `red*` | any tag starting with "red": `red_hair`, `red_eyes`... |
| `*hair*` | any tag with "hair" in it |
| `"re:zero"` | a tag with a colon in its name; quotes keep it a tag |

Case doesn't matter.

Tags live in categories (`character`, `artist`, `copyright` and so on,
see [Tags](../tags/index.md)). Put the category in front to be
specific: `character:saber` finds the character, not the general tag.
`cat:artist` finds any image with an artist tag at all.

Ratings search like tags: `rating:general` finds the images rated
general. Add `-rating:explicit` to keep a search safe.

## Grouping with parentheses

AND comes before OR, so `cat OR dog beach` finds cats, plus dogs at
the beach. To get cats and dogs at the beach, group the OR:
`( cat OR dog ) beach`. A minus in front of a group leaves out
everything in it, `-( sketch OR lineart )`, and groups can sit inside
each other. Put a space on both sides of each parenthesis:
`(cat OR dog)` looks for the tags `(cat` and `dog)`.

## Filters

A filter looks like `key:value` and searches something other than
tags: the file, where it came from, when you added it. Mix filters
with tags and with each other.

Numbers can be compared (`width:>=1920`, `duration:<30`) or given as
a range (`width:1000..2000`, `pages:100..`). Dates work the same, in
your own timezone: `date:2024-03-15` is that day, `date:2024-01..2024-06`
the first half of the year.

A few you're likely to use:

| Search | Finds |
|---|---|
| `inbox:true` | images you haven't reviewed yet |
| `fav:true` | your favorites |
| `tagged:false` | images nobody has tagged |
| `tagcount:<5` | images with fewer than five tags |
| `folder:2024/trip` | a folder and everything under it |
| `name:vacation` | files with "vacation" in their name |
| `type:animated` | videos and animated GIFs |
| `width:>=3840 ratio:>1` | large landscape images, wallpapers maybe |
| `date:>2024-06-01` | images added since June 2024 |

Files that have gone missing from disk are left out of every search.
Add `missing:true` to see them.

## Images with similar tags

`similar:1042` finds images that share tags with image 1042, closest
first. It catches what a pixel comparison can't: a redraw, a recolour,
another picture from the same set. `similar:1042~0.7` keeps only the
ones at 70% or better. The **[more like this]** link on an image's
page runs this search for you.

## Everything else: the system: list

There are many more filters: file hashes, how an image arrived,
generation settings, relation types, lookup states and so on. Type
`system:` in the search bar and a dropdown lists every filter with a
hint for each, and the values it takes once you pick one.

![The system: dropdown in the search bar](search-system.webp)

The [AI metadata](../ai-metadata.md) page covers the filters for
generation data, including searching inside ComfyUI workflows.

## Sorting and saving

The menu and the arrow after the search bar set the order. The shuffle
button next to them (`R`) puts the results in random order and keeps
the same shuffle as you turn pages.

To keep a search around, run it and press **Save search** beside the
search bar. Saved searches show in the sidebar, one list per gallery.

## Viewer and slideshow

The play button at the end of the search controls (`v`) opens the
viewer on the search, or only on the images you've ticked: scroll or
pinch to zoom, drag to pan, and the arrows step through. Its slideshow
button, or `s`, plays them one after the other. On an image's page,
the same button, or a click on the picture, opens the viewer there,
with the search you came from behind the arrows.
