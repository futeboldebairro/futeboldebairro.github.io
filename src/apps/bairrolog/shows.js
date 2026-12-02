/*
 * Bairrolog's content: the band's shows, read straight from the
 * src/assets/fotos folder. Each show is a numbered folder with its
 * photos and an info.json:
 *
 *   fotos/3/info.json   { "title", "place", "date": "dd-mm-yy", "desc" }
 *   fotos/3/1.jpg, 2.jpg, ...
 *
 * info.json can also have "comments", the guestbook under the show's first
 * photo: [{ "name": "fulano", "date": "dd-mm-yy", "text": "..." }].
 *
 * A new show is just a new folder with the next number. Shows are listed
 * newest first (highest folder number first), photos in their number order.
 *
 * The originals can be huge, so the site never shows them directly: when it's
 * built, Vite (with vite-imagetools) makes light .webp copies of every photo,
 * a 200px square for the mosaics and sidebars and up to 1000px for the big
 * photo. Nothing has to be run by hand; just drop the photos in the folder.
 */

const infos = import.meta.glob('/src/assets/fotos/*/info.json', { eager: true, import: 'default' })

// Same pattern in both, so each photo has a key in each (the glob's options must be written out literally)
const thumbs = import.meta.glob('/src/assets/fotos/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
  eager: true,
  import: 'default',
  query: { w: 200, h: 200, fit: 'cover', format: 'webp', quality: 80 },
})
const webSized = import.meta.glob('/src/assets/fotos/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
  eager: true,
  import: 'default',
  query: { w: 1000, h: 1000, fit: 'inside', withoutEnlargement: true, format: 'webp', quality: 82 },
})

// ".../fotos/12/3.jpg" -> { folder: 12, number: 3 }
function parsePath(path) {
  const [, folder, file] = path.match(/\/fotos\/([^/]+)\/([^/]+)$/)
  return { folder, number: parseInt(file, 10) }
}

// "7-11-26" -> a Date (the folders use day-month-two-digit-year)
function parseDate(text) {
  const [day, month, year] = text.split('-').map(Number)
  return new Date(2000 + year, month - 1, day)
}

function photosOf(folder) {
  return Object.keys(webSized)
    .map((path) => ({ ...parsePath(path), src: webSized[path], thumb: thumbs[path] }))
    .filter((picture) => picture.folder === folder)
    .sort((a, b) => a.number - b.number)
}

/** Every show, newest first: { id, title, place, date, desc, comments, photos: [{ id, src, thumb }] } */
export const SHOWS = Object.entries(infos)
  .map(([path, info]) => {
    const { folder } = parsePath(path)
    return {
      id: folder,
      title: info.title,
      place: info.place,
      date: parseDate(info.date),
      desc: info.desc,
      comments: (info.comments ?? []).map((comment) => ({
        ...comment,
        date: comment.date ? parseDate(comment.date) : null,
      })),
      photos: photosOf(folder).map((photo) => ({ id: `${folder}-${photo.number}`, src: photo.src, thumb: photo.thumb })),
    }
  })
  .filter((show) => show.photos.length > 0)
  .sort((a, b) => Number(b.id) - Number(a.id))

/** The show with this id, or null */
export function findShow(id) {
  return SHOWS.find((show) => show.id === id) ?? null
}
