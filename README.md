# Ram Prasad Satpathy · Interactive portfolio

Open **dist/index.html** in a modern browser or serve **dist** from a static web server. All graphics, fonts, code, music and the résumé are included. No build step is required.

## Controls

- Choose **Play ride** for a continuous three-minute tour at normal speed. Use the bottom play button or Space to pause and resume. Selecting a project or opening a panel pauses the journey until you close it.
- Scroll, swipe vertically or use Up and Down to move along the route. Manual navigation takes over from autoplay. Drag the bottom slider to seek. Page Up and Page Down travel between landmarks. Home and End travel to the beginning and end.
- During the scooter sequence use Left and Right, the on-screen controls or a sideways drag to steer. The gallery accepts horizontal drags and arrow keys.
- Open the gold plus signs for more details, a time calculator, a binary search walkthrough, a classification threshold example and a word overlap calculator. The last two are educational demonstrations using examples in the browser. They do not send data to external services.
- Press M for the landmark menu and S for ambient sound. The sun control opens lighting, weather, motion, volume and speed preferences. The music starts on Play ride unless muted. Manual scrolling is silent until you enable audio.
- Direct links include `#about`, `#programming`, `#analytics`, `#machine-learning`, `#deployment`, `#collaboration`, `#education`, `#analytics-internship`, `#algorithms`, `#data-science`, `#publication`, `#projects` and `#contact`.

## Editing

- **dist/index.html** contains contact details, navigation, icons and the main sections.
- **dist/portfolio.js** contains the journey timeline, project and skill data, profile, demos and interactivity. Update the email in the avatar project and contact links together.
- **dist/road.js** builds the rider, road, landmarks, flight and camera tracks in Three.js. WebGL is required for the full 3D experience. Devices without it receive a simplified illustrated fallback.
- **dist/style.css** controls typography and responsive layouts. Replace **dist/Ram-Prasad-Satpathy.pdf** to update the résumé.
- **dist/assets** includes the original ambient loop, generated illustrations, the locally hosted Three.js library and fonts with their licenses.

## Sharing

The PDF and contact panel include a phone number, email address and location. Review them before making the portfolio public. External project and social links require an internet connection.

The route is inspired by Sébastien Lempens’ interactive portfolio. The journey, locations, rider and project covers are illustrative. Locations in the scenery do not represent the physical locations of Ram’s internships or university. The sky and cover illustrations were made with OpenAI image generation and the soundtrack with Sound. Three.js uses the MIT license. Outfit and Unbounded use the SIL Open Font License.
