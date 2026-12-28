---
title: Galleries
weight: 110
group: Your library
---

A gallery is a folder of images with its own database: its own tags
(except the [global ones](#global-tags)), saved
searches, collections and relations. Use more than one to keep things
fully apart, say art in one and family photos in another, and switch
between them from the footer.

![Gallery management in Settings](settings-galleries.webp)

Galleries are managed under **Settings -> Galleries**. Adding one
takes a name and a folder (on Docker, a folder you mounted into the
container). You can also start a gallery from an export file. An
export `.zip` carries the images too, so point it at an empty folder.

Switching galleries switches for everyone using this monbooru, not
only your browser, and the default gallery comes back after a restart.

**Delete** removes the gallery's database and thumbnails and leaves
your files alone, unless you tick **Also delete the gallery folder and
everything in it**.

## What a gallery indexes

Everything under the gallery's folder, subfolders included.
Symlinked folders are followed too, so a gallery can pull in folders
from another drive without moving anything.

A gallery inside another gallery's folder keeps that folder to
itself: the outer gallery stops indexing it.

**Settings -> General -> Ignored files and folders** lists what no
gallery should index. It starts with the clutter NAS boxes, trash bins
and snapshot tools leave behind (`@eaDir`, `#recycle`, `.Trash-*`...).
Images the list newly covers are marked missing on the next sync,
never deleted.

## Global tags

Each gallery keeps its own tags, so an alias or an implication declared
in one does nothing in the others. A global tag is the same tag in
every gallery: same name, category, aliases, implied tags and note,
while its images and counts stay per gallery. Make `hakurei_reimu`
global and its alias `reimu_hakurei` and the implied `touhou` hold in
every gallery; a rename or a new alias made in one reaches the others a
moment later.

Select tags on the Tags page and use **Make global...**.

**Make local** on a global tag's page stops sharing it: every gallery
keeps the tag as it is, and you edit them apart from then on.

A gallery you add later starts with every global tag.

## Export

Each gallery can be exported in three formats:

- **Database (.db)**: a snapshot of the gallery's database. The one to pick for a
  backup.
- **JSON (.json)**: the same content as one readable JSON file.
- **Light (.json)**: each image's hash, path and tags, for a
  tags-only backup or to feed other software.

Tick **Include image files** to get a `.zip` holding the export and
every file in the gallery. Thumbnails are left out; they're rebuilt on import.

## Import

**Import** takes anything Export made, or an export from another
application (see [Migrating](../migrating.md)). There are two modes:

- **Merge** adds what the upload has to the gallery. Images are
  matched by their content, so tags from the upload land on the images
  you already have. A `.db` or `.json` on its own brings tags only; new
  images come from a `.zip` that includes files.
- **Replace** wipes the gallery and loads the upload in its place,
  files included when the upload has them. It isn't offered for the
  gallery you're in or for the default one: switch to another gallery,
  or make another one the default, first.

Entries whose file isn't on disk still come in, tagged and marked
missing; `missing:true` finds them.

A big export doesn't have to go through the browser. Put the file in
the `import` folder inside monbooru's data folder (on Docker,
`/data/import`) and pick it under **Or a file in the import folder**
in the dialog: it's read from there, with nothing to upload.

## Transfer

To send a few images to another gallery without exporting anything,
use **Transfer**, on an image's page or in the batch bar. The image is
copied over with its tags, rating, sources, notes and favorite, and
lands in the other gallery's inbox. If that gallery already has the
same file, the two are merged instead. Relations and collections stay
behind, since they point at images the other gallery may not have.
Tick **Remove from this gallery after transfer** to move rather than
copy.

## Download

To hand a set of images to someone, select them (or take the whole
search) and use **Download** in the batch bar, or press `d`. Your
browser saves one `.zip` of the original files, exactly as they are.

**Include tags** adds the tags, in the light export's format. Another
monbooru that already has the same files picks the tags up when you
import the zip.
