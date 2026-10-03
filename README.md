# Zachary Stallings Portfolio

Static portfolio site. Plain HTML, CSS, and JavaScript with no build step, made for GitHub Pages.

## Structure

```
index.html          Page structure and static copy (hero, about, contact)
css/styles.css      All styling. Design tokens live at the top in :root
js/data.js          All content: projects, experience, skills, links
js/main.js          Behavior: 3D project carousel, media viewer, nav, motion
assets/img/         Personal photos
assets/projects/    One folder per project for screenshots and covers
```

## Editing content

Almost everything you will want to change is in `js/data.js`.

### Add or change a project

Each entry in the `projects` array looks like this:

```js
{
  slug: 'my-project',
  title: 'My Project',
  short: 'My Project',            // label used in the index row under the carousel
  org: 'Company or context',
  role: 'What you did',
  year: '2026',
  description: ['Paragraph one.', 'Paragraph two.'],
  stack: ['React', 'Express'],
  links: [{ label: 'Live site', url: 'https://example.com' }],
  media: [
    { type: 'image', src: 'assets/projects/my-project/01.jpg', alt: 'Describe the image' },
    { type: 'youtube', id: 'VIDEO_ID', title: 'Video title' }
  ]
}
```

Projects appear in the carousel in array order. The first media item is used as the card cover.

### Adding photos

1. Drop images into `assets/projects/<slug>/`.
2. Add an `{ type: 'image', ... }` entry to that project's `media` array.

Images are shown at a 16:10 ratio and cropped to fill. Add `fit: 'contain'` to an entry if it should never be cropped, for example a logo or a tall phone screenshot.

Recommended image specs for the carousel:

- Aspect ratio 16:10. Other ratios are center-cropped unless you add `fit: 'contain'`.
- 2880 x 1800 pixels is ideal. That is 2x the display size, so cards stay sharp on Retina screens. 2560 x 1600 also works. Under 1600 pixels wide will look soft.
- JPG at quality 80 to 85, or WebP. Aim for under 500KB per image.
- For browser screenshots, capture at 1440 x 900 with the device pixel ratio set to 2, or use a full-page capture tool at 2x.

### Adding a YouTube video

Add `{ type: 'youtube', id: 'VIDEO_ID', title: 'Title' }` to a project's `media`. The video ID is the part after `v=` in a YouTube URL. A thumbnail loads automatically and the player only loads when someone presses play.

### Experience and skills

Edit the `experience` and `skills` arrays in `js/data.js`. Each job can have multiple roles, and each role can have bullet points and chips.

### Social links

Fill in the `url` for LinkedIn and GitHub in the `socials` array. Entries with an empty URL are hidden.

## Running locally

Open `index.html` directly in a browser, or serve the folder:

```bash
python3 -m http.server 8080
```

## Deploying to GitHub Pages

1. Push this folder to a GitHub repository.
2. In the repository settings, open Pages and set the source to the `main` branch, root folder.
3. For a custom domain, add a `CNAME` file containing the domain and point DNS at GitHub Pages.
