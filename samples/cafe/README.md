# Pocket Weather

Website for a neighbourhood cafe. A self-initiated concept project; the cafe is not a real business.

**Idea:** the hero asks what the weather is doing and suggests a drink. The scene, colours and highlighted menu item all follow the answer.

**Built with** plain HTML, CSS and JavaScript. No framework and no build step. Open `index.html` to run it.

**Features**
- Weather picker that changes the picture, colours and suggestion
- Menu filters by type and vegan option
- Live open or closed status from the opening hours
- Booking form that checks the chosen time against that day's hours
- Gift cards with a demo checkout: successful, declined and cancelled payments
- Keyboard friendly, responsive and respects reduced motion

**Before using it for a real business:** connect the form to a form service (see the comment in `script.js`) and add the business number to the WhatsApp link.

**Taking real payments:** add the business's own payment links to `paymentLinks` in `script.js`. The demo checkout is skipped for any amount that has a link. Never put a secret key in the site.

Pictures: photo-style 3D renders made for this project, not photographs of a real cafe. Swap the files in `images/` for the business's own photos.

Fonts: Caprasimo and Figtree, both under the SIL Open Font License.
