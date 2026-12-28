---
title: API
weight: 40
---

monbooru has a REST API under `/api/v1/`, which is what monloader,
plugins and your own scripts use. The full endpoint reference comes
with the app and always matches the version you run:

- `/api/v1/docs` for the HTML reference (also linked in the footer),
- `/api/v1/openapi.json` for the OpenAPI spec.

This page covers what that reference doesn't: tokens and calling it
from a browser. Plugins have a page of their own,
[Writing a plugin](writing-plugins.md).

## Tokens

The API stays off until you create a token under
**Settings -> Authentication**. Each token has a name, can be revoked
on its own, and carries the permissions you give it:

- `read`: every `GET` (search, fetch, tags...)
- `write`: `POST`, `PUT` and `PATCH` (upload, edit, tag, relate...)
- `delete`: `DELETE`

The secret is shown once, when you create it. Send it as a bearer
token:

```bash
curl -H "Authorization: Bearer <token>" \
     "http://localhost:8455/api/v1/images/search?q=1girl"
```

Requests go to the active gallery. Add `?gallery=<name>` or an
`X-Monbooru-Gallery` header to talk to another one.

Tokens for monloader and workers are made by
[pairing](../addons/pairing.md) rather than by hand, and revoking one
removes its pairing. A plugin gets its token when you enable it, and
revoking that one turns the plugin off. The
[Danbooru compatible endpoint](../guides/booru-clients/index.md) makes a
read-only token of its own; revoking it removes the endpoint.

## Calling it from a web page

A page monbooru serves can call the API right away when you reach
monbooru at its IP address, at `localhost`, or at the address in
`server.base_url`. A page served from anywhere else, like your own
tool on another port or a browser extension, is blocked by the browser
until you add its address to `server.cors_origins` in
[the config file](configuration.md), for example
`http://192.168.1.50:5173`. `*` allows any page. Scripts, curl and
monloader aren't browsers and don't need this. `/api/v1/docs` shows
the addresses currently allowed.
