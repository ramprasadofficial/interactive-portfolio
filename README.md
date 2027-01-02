# Ram Prasad Satpathy · Interactive portfolio

Open `dist/index.html` in a recent browser, or serve the `dist` folder from a static web server. The Vercel configuration at the repository root selects this folder. There is no build step. The standalone preview is for offline review and does not belong in the website folder.

## Explore

- Select **Play ride** to take the full 5 minute 20 second tour with ambient music. Pause with Space or the bottom play control. Moving the wheel, dragging the timeline or swiping vertically takes over from autoplay.
- Travel forward and back with up and down, and use Page Up and Page Down to travel between stops. Use Home or End to go to the opening or contact form.
- Steer with left and right or a sideways drag on the scooter. Swipe sideways or use the arrow buttons in the project gallery. The compass opens a map of 25 destinations.
- The rider takes off over the foothills, flies under the river bridge and lands by the cherry tree. Use the sun control to switch between **Follow the rider** and **Scenery only** after takeoff. The choice is saved on this device.
- Choose **My story** from the menu to visit the four personal stops before the valley. The chess puzzle appears in **Hobbies** and again by the studio coffee table. **My home** and the contact section link to the full address.
- Open a plus sign to explore projects, education, experience and interactive examples. The examples run locally. Opening a panel pauses the ride.
- Press M for the menu and S for sound. The sun control changes lighting, weather, motion, speed and volume. Reduced motion is available. Devices without WebGL see a sequence of 44 still views of the same route with the rider.
- The last scene includes a contact form. It validates the visitor’s details and opens a draft for the visitor to send through their email app. The copy option is an alternative. There is no email service or storage of submissions.

## Editing

- `dist/index.html` contains the introduction, contact links, résumé, controls and form.
- `dist/portfolio.js` contains the route timing, scroll response, skills, experience, projects and examples.
- `dist/road.js` contains the Three.js world, camera keyframes, lighting, scooter, rider, city, river gorge and flight.
- `dist/valley.js` contains the statue detailing, balloon fleet, birds, cherry tree, bridge, garden and studio.
- `dist/style.css` controls the layout. All assets including the fonts, audio, Three.js, fallback views and licenses are local.
- Links can start the ride at `#about`, `#programming`, `#education`, `#data-science`, `#statue`, `#sky`, `#projects`, `#flight`, `#atomium`, `#aspiration`, `#location`, `#tree`, `#bridge`, `#garden`, `#cottage`, `#studio` or `#contact`.

## Credits and privacy

The illustrated journey takes inspiration from Sébastien Lempens’ portfolio. The locations, rider and studio are imaginary and do not represent the physical locations of Ram’s education or internships. The sky and project illustrations use OpenAI image generation. The ambient track was made using Sound. The software includes Three.js under the MIT license and Outfit and Unbounded under the SIL Open Font License.

The portfolio includes a personal phone number, email, résumé and full home address with landmark and PIN. Anyone with the site, source or offline preview can read these details. External project links require an internet connection.
