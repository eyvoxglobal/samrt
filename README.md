# Website package

Files: index.html (site), admin.html (editor), content.json (all text, links, image URLs).

## 1. Cloudinary
1. Sign up at cloudinary.com. Copy your Cloud name from the dashboard.
2. Settings > Upload > Upload presets > Add preset. Set Signing mode to "Unsigned". Save and copy the preset name.

## 2. GitHub
1. Create a new repository (e.g. mysite). Upload index.html, admin.html, content.json to the root.
2. Settings > Pages > Source: "Deploy from a branch", branch main, folder / (root). Save.
3. Site: https://USERNAME.github.io/mysite/   Admin: https://USERNAME.github.io/mysite/admin.html

## 3. Admin access token
GitHub > Settings > Developer settings > Fine-grained tokens > Generate.
Select only your repository, permission "Contents: Read and write". Copy the token.

## 4. Using the admin
Open admin.html, enter GitHub username, repo, branch (main), token, Cloudinary cloud name and preset, then
"Save settings & load content". Edit any text, link or contact. Use the file picker beside Logo/Image fields
to upload to Cloudinary. Click "Save & publish"; GitHub Pages updates in about a minute.
Only people who hold a token with write access can publish. Never share the token.
