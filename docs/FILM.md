# The opening film

The walk through the clinic was made from the clinic's own photos of the storefront, lobby, laser room and SculpSure room. Higgsfield cleaned up the photos and filmed the camera moves between them.

It is stored as 213 still pictures, not a video, so nothing buffers on a phone:

- `public/film/wide`: 1600 x 900, for computers
- `public/film/tall`: 720 x 1280, for phones. The opening shows more sky and pavement so the whole sign fits.

Only one of the two sets is downloaded.

## Changing it

- Words and when they appear: `BEATS` in `src/pages/Home.jsx`
- Speed at each point: `pace` in `src/content/film.js`
- A new film: export frames as `000.webp`, `001.webp` and so on into both folders, then update `count` in `src/content/film.js`. For example:

```bash
ffmpeg -i new.mp4 -vf "fps=12,scale=1600:900" -c:v libwebp -quality 64 -start_number 0 public/film/wide/%03d.webp
```

`src/components/ScrollFilm.jsx` plays any set of frames, so it can be used on another page too.
