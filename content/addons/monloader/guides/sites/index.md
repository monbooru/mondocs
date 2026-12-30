---
title: Sites and credentials
weight: 20
---

monloader works with every site gallery-dl supports
(see [gallery-dl's list](https://github.com/mikf/gallery-dl/blob/master/docs/supportedsites.md)).
It has tuned profiles for the popular boorus and falls back to a
generic one for everything else. You only need to set a site up when
it wants a login, when you want its downloads in a particular gallery,
or when its tags need fixing.

The profiles come from the [registry](../../../registry/index.md).
monloader fetches them the first time it starts, and downloads wait
until they're in. If it can't reach the registry, **Download without them**
starts the queue on the generic profile.

## The Sites page

![The Sites page with a search open above the table](settings-sites.webp)

The **Sites** page lists the sites you've set up, plus the ones
reverse lookup asks. It isn't the list of sites that work, so it
starts short. Add a site with the search box above the table.

The **Lookup** column and the numbers under the table belong to
[reverse lookup](../lookup/index.md#the-lookup-chain), the `ptr` row
to the [Hydrus PTR](../ptr/index.md), and **Host labels** to
[Metadata mapping](../mapping/index.md#one-label-per-site).

The **Login** column says what a site needs, and flags a site that's
missing it:

| Login | Means | For example |
|---|---|---|
| `none` | nothing needed | most boorus and manga sites |
| `API key (optional)` | works without a key, faster with one | danbooru |
| `API key` | won't work without an API key | gelbooru, rule34 |
| `username + password` | your account name and password | newgrounds |
| `cookies` | a logged-in browser session (see below) | twitter, sankaku, exhentai |
| `OAuth` | gallery-dl's own login flow, run once | pixiv, reddit, deviantart |

Danbooru also wants your **User ID**, the number on your profile page:
monloader names your account with it in every request, and Danbooru can
block requests that don't.

For a site monloader has no profile for, the login type is a guess
from gallery-dl's data. If it's wrong, fix it on the site's
**login** tab.

## Setting up a site

![A site's edit dialog](site-edit.webp)

**Edit** on a site's row opens its settings. Besides its login, you can:

- send the site's downloads to a
  [gallery and folder of their own](#where-downloads-go);
- fix how its tags and ratings are read (see
  [Metadata mapping](../mapping/index.md#editing-a-sites-profile));
- set its user agent, or any
  [gallery-dl option](https://gdl-org.github.io/docs/configuration.html)
  monloader has no field for, on the **advanced** tab.

**Test** tries the site with your credentials and tells you whether it
works, needs a login, or is blocked by a captcha.

## Where downloads go

Downloads land in the **Default gallery** under **Settings ->
Monbooru** and the **Default folder** under **Settings -> Downloads**.
Left empty, those are monbooru's active gallery and its default upload folder. A site's **Gallery** and **Folder**, on its
**general** tab, override them for a given site.

## Cookies

Some sites only work with a logged-in session. Log in with your
browser, export the site's cookies in the `cookies.txt` format (a
browser extension can do it), and paste them into **Paste cookies** on
the site's **login** tab. When the session expires, export and paste
again.

The same settings can be written in `monloader.toml`; see
[Configuration](../../configuration.md).
