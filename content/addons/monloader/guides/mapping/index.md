---
title: Metadata mapping
weight: 30
---

Each site has its own tag categories and rating letters. monloader
translates them into monbooru's, so a site's `circle` tags land in
`artist` and its `parody` tags in `copyright`. It uses a profile per
site (the shipped ones, with your edits on top) and a generic fallback
for the rest. To drop tags or skip posts, see [Rules](../rules/index.md).

## Tags

A booru's tag categories land in the monbooru category with the same
name (general, artist, character, copyright, meta, species). The rest
go to the closest match:

| Site category | monbooru category |
|---|---|
| metadata, lore, faults | meta |
| contributor, circle, group | artist |
| parody, series, studio | copyright |
| model | person |
| invalid, deprecated | dropped |
| anything else | general |

## Ratings

The full words (general, sensitive, questionable, explicit, and safe,
which becomes general) mean the same everywhere. The trap is the letter
`s`: on Danbooru it means "sensitive", everywhere else it means
"safe". monloader knows which kind of site each one is and reads it
accordingly. A rating it doesn't recognize leaves the image unrated.

Manga sites rarely rate their galleries, so the profiles of
adult-only sites (nhentai, hitomi, exhentai and the like) rate their
downloads explicit unless the site says otherwise.

## Sources

Each image gets its post's page as its source, labelled with the
site's name, so `source:danbooru` finds everything from danbooru.

Booru posts also bring the artist's commentary, the original upload
they point to (a pixiv or twitter page, say), and any note boxes drawn
on the image; see [Sources and notes](../../../../guides/provenance/index.md).
A post that names a parent post is linked to it in monbooru once both
are there.

## One label per site

The same site can show up under several names: `danbooru` from its
posts, `cdn.donmai.us` from a direct link to one of its files. To keep
them under one source in monbooru, set the site's **Source label** and
list its file servers and mirrors under **Extra hosts**:

![The source label and extra hosts on a site's general tab](source-label.webp)

For a host gallery-dl doesn't know (a wiki you save images from, say),
give it a label under **Host labels**, at the bottom of the **Sites**
page. Labels only apply to new downloads.

## Editing a site's profile

![The profile tab of a site's edit dialog](site-profile.webp)

When a site's tags or ratings come out wrong, fix them on the
**profile** tab of its settings. Changes apply to the next download.

- The **Rating map** fixes a site whose letters read wrong: a site that
  uses `e` for "everyone" would otherwise come out explicit.
- The **Category map** sends one of the site's tag categories to a
  different monbooru category, your own included.
- Setting the **MD5 search template** lets the site take part in
  [reverse lookup](../lookup/index.md).

To drop a category, or to rename, move or drop single tags, add a
[rule](../rules/index.md#which-rule-to-use) for that site.

If a fix is worth having for everyone, the **share** tab checks your
profile and proposes it to the
[registry](../../../registry/index.md#sharing-your-own).
