# Portfolio Assets Folder

Drop your real images into the subfolders below using the **exact filenames** listed (`.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`, or `.svg` are all supported).

Then run this command from the project root to activate every image automatically:

```powershell
npm run sync-assets
```

Refresh your browser — every image you added will appear immediately across the website, replacing the built-in vector placeholder artwork. Any slot left empty continues to display a crisp, matching architectural illustration with **zero broken-image icons and zero 404 console errors**.

## Recommended Image Slots

| Slot Key | Subfolder & Filename | Recommended Size | Aspect Ratio | Where It Appears |
| :--- | :--- | :--- | :--- | :--- |
| `profile` | `assets/profile/om-portrait.jpg` | 800 × 1000 px | 4:5 (or 1:1) | Home Hero & About profile card |
| `pashuarogya` | `assets/projects/pashuarogya.jpg` | 1280 × 800 px | 16:10 | Home, Projects card & modal |
| `curopilot` | `assets/projects/curopilot.jpg` | 1280 × 800 px | 16:10 | Home, Projects card & modal |
| `vortex` | `assets/projects/vortex.jpg` | 1280 × 800 px | 16:10 | Home, Projects card & modal |
| `sahyog-setu` | `assets/projects/sahyog-setu.jpg` | 1280 × 800 px | 16:10 | Home, Projects card & modal |
| `arde-drdo` | `assets/experience/arde-drdo.png` | 256 × 256 px | 1:1 | Experience card emblem |
| `incubators-systems` | `assets/experience/incubators-systems.png` | 256 × 256 px | 1:1 | Experience card emblem |
| `publication` | `assets/publication/pashuarogya-paper.jpg` | 900 × 1160 px | ~3:4 | Recognition featured paper |
| `zeal-avishkar` | `assets/achievements/zeal-avishkar.jpg` | 1000 × 625 px | 16:10 | Recognition achievement card |
| `sih-2025` | `assets/achievements/sih-2025.jpg` | 1000 × 625 px | 16:10 | Recognition achievement card |
| `prompt-engineering` | `assets/achievements/prompt-engineering.jpg` | 1000 × 625 px | 16:10 | Recognition achievement card |

## Tips

- Keep file sizes under **500 KB** each (WebP or compressed JPG works best for fast loading).
- Use clean, well-lit photos with minimal clutter near the edges so `object-fit: cover` frames them nicely.
- You can re-run `npm run sync-assets` anytime you add, replace, or remove an image.
