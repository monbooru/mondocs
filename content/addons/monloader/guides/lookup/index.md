---
title: Reverse lookup
weight: 40
---

Reverse lookup starts from a file instead of a URL and finds the post
it came from, with its tags. monloader asks a list of sources in turn,
the lookup chain, and brings back the first answer.

![The lookup chain in the Lookup column of the Sites page](lookup-chain.webp)

Most lookups come from monbooru, when you look up an image you already
have (see [monbooru's lookup guide](../../../../guides/lookup/index.md)).
You can also paste a file's md5 into monloader's add bar to import the
post that has it, through the md5 searches only. Either way, each lookup shows up on the queue page
like a download.

## The lookup chain

The chain is asked top to bottom, and the first source with an answer
wins. There are two kinds of source:

- **An md5 search on a booru.** Exact, but it only finds the original
  file: a resized or re-saved copy has a different hash and misses.
- **A similarity service**, IQDB or SauceNAO. These compare what the
  picture looks like, so they find re-saved copies too, and answer
  with candidates and a match score. The best candidate at or above
  **Min similarity** (80% by default) is then downloaded like any
  post.

The **Lookup** column of the **Sites** page is where you choose which
sources are asked and in what order; the minimum similarity is under
the table. A source that's down or refuses is skipped and the chain
carries on.

## Credentials

A source that's missing its credentials is skipped, so it costs
nothing until you set it up.

- **IQDB** uses your danbooru login (username and API key, from the
  danbooru row in [sites](../sites/index.md)). Danbooru only lets
  accounts of Member level or above, with a verified email, use it.
- **SauceNAO** needs its own API key, free from saucenao.com. Enter it
  with **Edit** on the `saucenao` row.
- The md5 searches use each site's usual login: gelbooru and rule34,
  for instance, need their API key.

## When a lookup finds nothing, or only half

Sometimes a similarity service points at a post that can't be
downloaded, because it was deleted or needs a login you haven't set
up. The match is still recorded as the image's source, without tags,
and the queue marks it `source only`. The same goes for a confident
match on a site monloader can't download from, like a pixiv page.

When nothing has the file, the item fails with "no match found" and
lists every source it asked and why each missed, including the closest
similarity candidates and their scores. If good matches keep falling
just short, lower the minimum similarity.

## The PTR

With the [Hydrus PTR](../ptr/index.md) turned on, monloader can also
answer from its local copy of the PTR, which knows files that were
never on a booru or were deleted since. monbooru asks it separately
from the chain.

## Nightly lookups from monbooru

monbooru can
[look up a library overnight](../../../../guides/lookup/index.md#looking-up-a-library-overnight),
a few images at a time: **Nightly lookups**, under the table on the
**Sites** page, says how many a day, 25 by default. Lookups you start
by hand don't count.
