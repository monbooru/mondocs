---
title: Booru clients
weight: 85
---

Third-party booru clients such as Boorusama, LoliSnatcher or Grabber
browse sites like Danbooru from your phone or computer. monbooru can
answer them the way a Danbooru site does, so you can scroll and search
your own gallery in the client you already use, with its tags, ratings
and notes.

## Turning it on

Under **Settings -> Authentication**, press
**[+ create danbooru compatible endpoint]**. It lists your galleries,
all of them off. Tick the ones you want to share: each gets an address
of its own, which you click to copy.

The address is built from the one your browser reached monbooru at,
so open Settings from the address your phone would use, such as
`http://192.168.1.20:8455`, rather than `localhost`. With the compose
file, monbooru only answers on its own machine until you change that
(see [Running it on a server](../../advanced/configuration.md#running-it-on-a-server)).

## Adding it to a client

In the client, add a site of the Danbooru type and paste the address as
its URL. Leave the login and the API key empty (the address carries
its own key). Add one site per gallery you shared.

## What the clients can do

The clients can browse, search and download, and nothing they do changes
your gallery. Anyone who has an address can browse that gallery, even
with a password set on monbooru, so be careful. Renaming a gallery
changes its address.

## Turning it off

Untick a gallery and its address stops answering. **Remove endpoint**
turns every gallery off and removes the endpoint. If you create it
again, the galleries get new addresses.
