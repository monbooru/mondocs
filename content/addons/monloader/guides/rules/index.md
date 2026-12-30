---
title: Rules
weight: 35
---

Rules allows you to drop the tags you don't want, rename them, or skip a post that include them, for any site or tagger. They apply before anything
reaches monbooru.

They're all on the **Rules** page, in one list, and nothing applies
until you press **Save**:

![The Rules page with a group, four rules outside it, one of them a tagger's, and a rule set](rules.webp)

## Which rule to use

| To... | Use | Applies to |
|---|---|---|
| skip posts, drop a category or every category, or drop, rename or move single tags | a rule on the **Rules** page | the site you pick, or all of them |
| fix the category a site's tags arrive in | the site's [category map](../mapping/index.md#editing-a-sites-profile) | that site |
| drop a label one auto-tagger keeps getting wrong | **Configure -> rules** on the tagger, in monbooru | that tagger |
| keep a name out of the gallery, whatever brings it | **Reject tags** on monbooru's Tags page | the gallery |
| rename a tag for everyone, whatever brings it | an **alias** on monbooru's Tags page | the gallery |

When several rules match the same tag, a site's rule wins over one for
all sites, an exact tag over one with a `*`, and your rules over a
rule set's. Your tagger rules are listed too: monbooru keeps them, so
you edit them there.
[Cleaning up tags](../../../../guides/tag-cleanup/index.md) covers the
monbooru side.

## Skipping posts by tag

A **skip post** rule skips every post that has all its tags, before
anything downloads: `guro` skips any post with that tag,
`furry -rating:general` skips furry posts unless they're rated
general, and `*_(cosplay)` uses a wildcard. It reads every tag the
post lists, including the ones you drop, so a post can be skipped for
a tag you'd never have kept.

## Changing single tags

A **rename to** rule renames a misspelled tag, or moves it to another
category, your own included, with a `category:` prefix. One `*` in the
tag matches any text, and a `*` in the new name puts it back: `*_(va)`
-> `va:*` turns `soandso_(va)` into `soandso` in your `va` category.

A rule that names a category keeps its tag when you drop that
category, so `va:*` still works with `va` dropped. A category dropped
for one site also drops what a rule for all sites would keep.

## Groups

A group gathers some of your rules under a name and a description,
say `noise` for the tags you never want. To put a rule in one, pick
the group in the rule's **Group** column. A group you switch off keeps
its rules without applying them, tagger rules included, and
**[share]** on a group shares it as a rule set.

## Rule sets

A rule set is a list of rules someone shared in the
[registry](../../../registry/index.md). Add one from the **rules** tab of the **Registry** page and
it shows under your rules. Click its name to see its rules, and to
switch off or change single ones. A set can also hold rules for an auto-tagger's
labels; monbooru applies those.

To share your own, press **Share your rules**: monloader builds a set
from the rules you tick and opens the registry repository with it.

## Trying your rules

**Try your rules**, at the bottom of the page, takes a post's URL or a
single tag and shows what each rule does to it and what monbooru would
receive. Nothing is downloaded.
