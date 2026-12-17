# Portfolio of Alfred Robin Mathew

## Folder structure
    portfolio/
      index.html
      css/style.css
      js/script.js
      images/     placeholder pictures
      assets/     create this for resume.pdf

To build it by hand: make the folder, then css, js and images inside it, and save each file in its place.

## Run it
Unzip, then double-click index.html. No installation or server needed.

## Customise (all in index.html unless noted)
- Name, intro, About text: edit the text directly.
- Photo: put me.jpg in images/ and change images/profile.svg to images/me.jpg.
- Resume: save assets/resume.pdf, then set hasResume = true in js/script.js.
- Email: search index.html for alfred.rmk@gmail.com and replace every match.
- Skills: delete any <li> you have not learned; change the "Learning" labels.
- Achievements: copy one <article>, edit it, set data-category to academic, programming,
  project, event, learning or leadership. Put a proof URL in data-link="". Remove the
  "Sample" span once the entry is real.
- Projects: put your repository and demo URLs in data-link="". Update the status label.
  Change images/project.svg to a screenshot.
- Certificates: change the title, issuer, date and image (View certificate shows that image).
- Activities and Education: replace everything in [square brackets].
- Typing phrases: the phrases list in js/script.js.
- Colours: the variables at the top of css/style.css.

## Before you publish
Search index.html for "[" and "Sample" and fix or delete every match.

## Theme
Web-themed midnight navy, red and blue. Fonts (Bebas Neue, Inter, JetBrains Mono) load from Google Fonts;
offline, the page falls back to system fonts.
