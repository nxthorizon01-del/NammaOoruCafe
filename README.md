# Namma Ooru Café
Static website, no dependencies or build step. Open index.html in a browser or run `python -m http.server 8000` in this directory.

Edit menu.js to enter confirmed menu categories, items and prices. Set sample to false only after verification. Logo and favicon are in assets/. The logo is the recreated artwork from the conversation.

Deploy: upload these files to the root of a GitHub repository, import into Vercel, choose Other as framework preset, leave build command empty and use the project root as output (default). No environment variables. Use a commercial-appropriate hosting plan. Once the production URL is known, set og:image in index.html to the absolute production URL of assets/logo.webp for reliable social previews.
