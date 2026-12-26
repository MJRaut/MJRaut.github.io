# Fennimore Row

Website for a small estate agency. A self-initiated concept project; the agency, homes and prices are invented.

**Idea:** the search results are a street. Every home on it can be clicked, and homes that don't match your search fade out.

**Built with** plain HTML, CSS and JavaScript. No framework and no build step. Open `index.html` to run it.

**Pages**
- `index.html`: search, sort, saved homes, and a details window with layout and monthly cost estimate
- `selling.html`: how selling works and a take-home calculator
- `contact.html`: about, office hours and an enquiry form that fills itself in from the home you were viewing

**Code**
- `homes.js`: listing data. Each home needs a photo in `images/` named after its id, and a `plot` marking where it stands in `street.webp`
- `search.js`, `selling.js`, `contact.js`: one file per page

**Before using it for a real business:** replace the listings and connect the form to a form service (see the comment in `contact.js`).

Pictures: photo-style 3D renders made for this project, not photographs of real homes.

Font: Archivo, SIL Open Font License.
