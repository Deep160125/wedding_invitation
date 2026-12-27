# Wedding Invitation

A responsive static wedding invitation. It has no backend, guest database, or RSVP form. Guest names are carried in the generated invitation URL.

## Wedding details

Edit `index.html` to replace the sample couple names, dates, schedule, family message, and venue. The images are Unsplash URLs in `style.css`; replace them with your own photos if desired.

## Add songs and map them to sections

1. Add your audio files to `public/music/` (create the folder if needed). Example: `public/music/mehendi.mp3`.
2. In `script.js`, edit the `TRACKS` array. The seven positions are, in order: hero, personal welcome, wedding date, family invitation, event schedule, venue, closing.
3. Use the site path in each slot, such as `"/music/mehendi.mp3"`. Example:

```js
const TRACKS = [
  "/music/hero.mp3",
  "/music/family.mp3",
  "/music/sangeet.mp3",
  "/music/venue.mp3",
  "/music/closing.mp3"
];
```

Each distinct section track starts from the beginning when its section becomes active. A blank slot (`""`) means keep playing the most recent track. The current track loops until a different section track takes over. Guests must tap **Open invitation** (or **Play music**) before the browser allows audio. After that, scrolling to a section with a configured track switches to that song. If they pause and scroll to another section, pressing Play chooses the currently visible section's configured track. Keep audio files reasonably small and use music you have permission to share.

The `music/` folder at the project root is not used. Put audio in `public/music/` so the URL `/music/filename.mp3` resolves correctly.

## Two invitation links

- **Common invitation:** after deployment, share the site's root URL, such as `https://your-project.vercel.app/`.
- **Guest link maker:** open `https://your-project.vercel.app/create.html` on the host's device. Enter the recipient name and create/copy their link. It will look like `https://your-project.vercel.app/?to=Priya%20and%20Rohan`; the invite greets that recipient by name.

This static host page does not store guest names, and the generated link is not private. Anyone who has the creator URL can make a link. Do not put confidential information in the recipient name.

## Preview locally

Open `index.html` directly, or run `npx serve .` in this folder and open the local URL it prints. The creator page works best through a local server because clipboard access requires a secure context; if copy is unavailable, select and copy the shown URL.

## Deploy on Vercel (free static hosting)

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import that repository.
3. Keep the framework preset as **Other**. Leave build command and output directory empty; the site is at the repository root.
4. Deploy. Share the root URL for the common invitation and add `/create.html` for the host's link maker. Later pushes to the connected branch deploy updates.

The same static files can also be hosted on GitHub Pages or Netlify.



