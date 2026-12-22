# The opening film

The walk through the clinic was made from the clinic's own photos of the storefront, lobby, laser room and SculpSure room. Higgsfield cleaned up the photos and filmed the camera moves between them.

It is stored as 213 still pictures, not a video, so nothing buffers on a phone:

- `public/film/wide`: 1920 x 1080, for computers
- `public/film/tall`: 720 x 1280, for phones. The opening shows more sky and pavement so the whole sign fits.

Only one of the two sets is downloaded.

Each folder also has `motion.webp`, small maps of how the picture moves from one frame to the next. The site uses them to draw the steps in between, so scrolling is smooth at any speed. Run `python3 tools/film_motion.py` to make them again after changing any frame.

## Changing it

- Words and when they appear: `BEATS` in `src/pages/Home.jsx`
- Speed at each point: `pace` in `src/content/film.js`
- A new film: export frames as `000.webp`, `001.webp` and so on into both folders, run `tools/film_motion.py`, then update `count` in `src/content/film.js`. For example:

```bash
ffmpeg -i new.mp4 -vf "fps=12,scale=1920:1080" -c:v libwebp -quality 80 -start_number 0 public/film/wide/%03d.webp
```

`src/components/ScrollFilm.jsx` plays any set of frames, so it can be used on another page too.
