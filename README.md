# Jerald & Regine wedding website

A single-page wedding invitation: it opens like a letter, then reads top to bottom through the photos, the map, the schedule, the entourage, what to wear, the gift guide and the RSVP form.

Built with React, TypeScript, Vite and Tailwind CSS. There is no database; everything the page says comes from JSON files.

## Run it

```bash
npm install
npm run dev      # local preview
npm run build    # production build in dist/
npm run preview  # serve the production build
npm run format   # format every file to match .editorconfig
```

Needs Node 20 or newer.

## Change the details

Edit the files in `src/content/`. Text in `[SQUARE BRACKETS]` is a placeholder waiting for the real detail.

| File             | What it holds                                                                                                 |
| ---------------- | ------------------------------------------------------------------------------------------------------------- |
| `site.json`      | Names, monogram, hero wording, date, venue, when the wedding starts and ends, the music, letter, menu, footer |
| `photos.json`    | Prenup photos, captions and the notes on the back                                                             |
| `location.json`  | Church and reception: names, addresses, times, Google Maps links, travel time                                 |
| `schedule.json`  | Time and title of each part of the day                                                                        |
| `entourage.json` | The couple's full names, every entourage group and the drawing above it                                       |
| `attire.json`    | Colour palette, outfit photos and dress notes                                                                 |
| `gifts.json`     | Gift guide wording and optional bank or e-wallet details                                                      |
| `rsvp.json`      | Reply deadline, where replies are sent, the thank-you and the ticket                                          |
| `guests.json`    | Invited guests and how many seats each may reserve                                                            |

### The opening screen

Guests write their name on the envelope, and the site looks it up in `guests.json`. When the name is there, a stamp and a postmark land on the envelope and it says how many seats are saved. It counts down three seconds (`COUNT_FROM` in `src/hooks/useAddress.ts`), then turns over to its seal. The RSVP further down already greets them by name. When it is not, the page never says they are not invited, only that it can't find the name yet; they can try again or just look around. Guests may also open the envelope without a name.

The words for this are under `"loader"` in `site.json`, those about the name under `"address"`. In `"found"`, `{seats}` becomes "a seat" or "4 seats". `"postmark"` is the text around the postmark.

The handwritten lines below the envelope are there too: the `"waiting"` lines take turns while the site loads, `"ready"` asks guests to press the seal once it has loaded (the envelope waits for that press), `"caption"` shows as the envelope opens, and `"nudge"` invites guests to plant flowers while they wait. Those flowers bloom again at the end of the page, under the words in `"garden"`, where `{count}` becomes how many there are.

### Music

`"music"` in `site.json` names the song and how loud it plays, from 0 to 1. It starts on the opening screen and goes on through the whole site. Most browsers keep a page silent until the guest presses, taps or types something; there, the music starts with that. It rests while the site is out of sight.

The round button at the top right mutes it and brings it back, and guests who muted it find it muted on their next visit. Without a `"src"` there is no music and no button.

Songs are in `public/audio/`, with a small, soft copy for the site in `public/audio/web/`. The copy has to be soft by itself, as iPhones ignore `"volume"`. Ours also fades in and leaves out the silence at the end of the video it came from. With [ffmpeg](https://ffmpeg.org), this makes a soft copy of another song:

```sh
ffmpeg -i song.mp3 -vn -af loudnorm=I=-18 -ar 44100 -c:a aac -b:a 96k -movflags +faststart web/song.m4a
```

### Logo

The pictures for browser tabs and for the home screens of phones are in `public/logo/`; `index.html` and `public/site.webmanifest` point to them. On the page itself, `src/components/atoms/Monogram.tsx` draws the logo.

### Date and time

`"wedding"` in `site.json` says when the wedding starts and ends. The tear-off calendar counts down to it, and the ticket and "Add to my calendar" use it. The `+08:00` at the end of both is Manila's time zone; keep it.

The times guests read are written out separately: `"date"` and `"time"` under `"hero"`, `"date"` under `"calendar"` and `"footer"`, the two times in `location.json`, and `schedule.json`. If the wedding moves, change those too.

In `schedule.json`, write times like `02:15 PM`. The view from the window follows them: the sun sets around 6 PM, and from 6:45 PM it is night, with fireworks.

### Photos

Put image files in `public/photos/`, `public/venues/` and `public/attire/`, then set the matching `"src"` in the JSON, for example `"src": "/photos/01.jpg"`. An empty `"src"` shows a tinted placeholder. The opening envelope waits until every listed picture has loaded, so list small web copies rather than camera originals. The prenup copies in `public/photos/prenup/web/` were made with:

```sh
cwebp -q 80 -resize 840 0 photo.jpg -o web/photo.webp    # portrait
cwebp -q 80 -resize 0 1050 photo.jpg -o web/photo.webp   # landscape
```

Guests can turn a prenup photo over once they have opened it. `"when"` and `"note"` are what they read on the back; a note of up to 200 letters or so looks best. A photo without a `"note"` cannot be turned over.

Photos are cropped to 4:5. Add `"focus": "50% 0%"` to a prenup photo to choose which part stays in view (left to right, then top to bottom).

### Entourage

Each entry in `rows` is one row on the page. `columns` is 2 or 3, `divider` draws a hand-drawn line under the row, and each group has a `role` and a list of `names`. Add or remove names and groups freely.

`"drawing"` puts a small moving drawing above a group: `groom-nest`, `bride-nest`, `quill`, `candle`, `veil`, `cord`, `rings`, `coins`, `bible`, `jacket` or `bouquet`. Leave it out for none. With `jacket` and `bouquet`, everyone in the group has a flower of their own, which stands out in the drawing when a guest points at their name. There, `"titles"` writes something beside a name, for example `"titles": { "Jane Doe": "maid of honor" }`. Spell the name as it is in `names`.

### What to wear

The photos in `"inspo"` hang from a rope, three to a row. On a phone they hang on one long line, with `"swipe"` as the hint below it. Any number of photos works. They are cropped to 3:4, and `"focus"` works here as well.

Pressing a colour from `"palette"` gives it to the photos' paper, the pegs and the flags. Pressing it again takes it off.

### Guest list

Only names in `guests.json` can reply. Each guest has a full `name` and the most `seats` they may reserve, counting themselves.

Replying takes two steps. First the guest writes their name and presses "Find my invitation"; a guest who was found on the opening screen skips this. Once the name is found, the form greets them by the name as it is written in `guests.json`, says how many seats are saved, and offers "Not you?" to go back. Then it asks the rest. When a guest who has more than one seat accepts, the form shows a seat counter and a full-name field for each extra person.

Names match loosely: case, accents, punctuation, middle initials and suffixes such as "Jr." are ignored, and two names count as the same person when the surname matches and at least one given name does. So "John Doe" on the list accepts "John D. Doe", "john allan doe" and "Allan John Doe". Surnames with "de", "dela", "van" and similar stay whole, so "Jose Dela Cruz" also accepts "Jose DelaCruz" but not "Jose Cruz".

The list ships with the page, so anyone who looks at the site's code can read it. Keep it to names and seat counts.

### RSVP replies

The form does not send anywhere until `rsvp.json` says where:

- `pretend`: while `true`, every reply looks sent but goes nowhere, on the live site too, whatever the two settings below say. It is for previewing only. **Set it to `false` before sharing the site, or guests' replies are lost.**
- `endpoint`: a form service URL that accepts a JSON `POST` (Formspree, Getform and similar). Each reply is sent as `name` (as written in `guests.json`), `email`, `guestOf`, `attending`, `seats` (how many are coming), `seatsSaved` (the guest's seats in `guests.json`), `companions` (the other names) and `note`. Anything in `extraFields` is added to every reply, for services that need a key.
- `fallbackEmail`: used when `endpoint` is empty. The guest's email app opens with the reply written out, addressed here.

With `pretend` off and both empty, the form tells the guest it is not connected yet. On your own copy (`npm run dev`) it pretends to send instead, so you can watch the card fly off, the fireworks and the ticket. Nothing leaves your computer, and the browser's console shows what would have been sent.

Once `endpoint` has taken a reply, the card flies off. For guests who are coming the sun then sets over the page (`EVENING` in `src/hooks/useEvening.ts` says when), and their ticket comes out of a heart of fireworks. More fireworks go up for as long as they stay there. Guests who decline only see the words in `"thanksAnyway"` instead of `"thanks"`.

A reply can't be changed once it is sent. A guest who reloads the page can send a new one, so if a name comes in twice, go by the later reply. With `fallbackEmail` the card stays where it is, as the guest still has to press send in their email app, and they can go back to their reply.

"Add to my calendar" links to Google Calendar and to `wedding.ics`, a file for Apple Calendar and Outlook. Vite makes that file from the content files, so there is nothing to update by hand.

## Code layout

```
src/
  content/      JSON config files
  components/
    atoms/      smallest pieces: tape, flowers, lines, buttons, drawings
    molecules/  small combinations: paper sheet, photo card, form fields, map pins
    organisms/  whole sections of the page
    templates/  the page frame
  pages/        the home page
  context/      state shared across the page
  hooks/        behaviour: opening sequence, dragging, the RSVP form
  lib/          helpers with no UI
```

Conventions: semantic HTML, one short component per file, and a JSDoc comment on every function.
