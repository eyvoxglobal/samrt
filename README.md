# Editable real-estate website — GitHub Pages + Cloudinary

This is a responsive, multi-section website starter inspired by the broad editorial layout and project-led presentation of Conwest's public website. It is **not a pixel-perfect or legally authorized copy** of Conwest's proprietary site, branding, photographs, videos or text. Replace the demo brand and placeholder content with assets and copy you own or are licensed to use.

## Included
- Responsive landing page with hero, about, team, project cards, featured project, CTA and contact/footer.
- `content.json` stores all editable website text, navigation, contacts, links and image URLs.
- `/admin/` is a browser-based content manager.
- Admin can add/remove project cards, navigation links and social links.
- Admin image upload sends images directly to Cloudinary and stores the returned secure URL in `content.json`.
- Publish commits `content.json` to your GitHub repository using the GitHub Contents API.
- No server/database required; hosting works on GitHub Pages.

## 1. Create your GitHub repository
1. Create a new repository on GitHub, for example `company-website`.
2. Upload the **contents** of this package (not the enclosing folder) to the repository root.
3. Keep the default branch name as `main` (or change it in Admin settings).
4. In repository **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/ (root)`, then Save.
5. Wait for GitHub Pages to publish. Your website URL will look like `https://YOUR-USERNAME.github.io/company-website/`.

## 2. Configure Cloudinary image uploads
1. Create/sign in to a Cloudinary account: https://cloudinary.com/
2. From the Cloudinary Console, copy your **Cloud name**.
3. Go to **Settings → Upload → Upload presets → Add upload preset**.
4. Set **Signing Mode** to **Unsigned**, save, and copy the preset name.
5. Optional but recommended: restrict allowed formats to `jpg,jpeg,png,webp,avif`, set a reasonable max file size, and use a dedicated folder such as `website`.
6. In your website, open `/admin/`, enter Cloud name and unsigned preset. Image uploads are then stored in your Cloudinary account.

> An unsigned preset is public by design. Restrict its formats, size and folder in Cloudinary. Never put your Cloudinary API secret in frontend code.

## 3. Configure the admin publisher
1. Create a GitHub fine-grained personal access token: https://github.com/settings/personal-access-tokens
2. Select **Only select repositories** and choose this website repository.
3. Grant **Contents: Read and write** permission. Metadata read access is normally included.
4. Open your deployed `/admin/` page.
5. Enter your GitHub username/organisation, repository name, branch (`main`), and token.
6. Enter Cloudinary cloud name and unsigned upload preset.
7. Click **Save settings in this browser**, then **Test GitHub connection**.
8. Click **Reload from GitHub** to load current website content.
9. Edit fields, upload images, then click **Publish changes**.

### Token safety
- The GitHub token is held in `sessionStorage` for the current browser tab; it is not saved in `content.json` or committed to Git.
- Do not use this admin on a shared/public computer. Sign out by closing the tab.
- Use a dedicated fine-grained token scoped to this one repository and revoke it if exposed.
- GitHub Pages is a static host: the admin interface itself is not protected by a server-side login. Anyone who knows `/admin/` can see the editor, but cannot publish without a valid token. Keep the repository private if your plan permits private Pages, or use a server-side authentication layer for stricter admin access.

## 4. Editing content
All site content is in `content.json`. You can also edit it directly in GitHub. The admin supports:
- Brand name, logo image and tagline
- Hero title, description, image and buttons
- About copy, statistic and images
- Team section
- Project heading and project cards (add/remove)
- Featured project banner
- CTA copy and links
- Address, phone, email, map link
- Navigation, social media and footer links

The hero title field supports simple inline HTML such as `<em>highlighted words</em>`. Only enter trusted markup there.

## 5. Notes / limitations
- This is a static site. Contact links use `tel:`, `mailto:` and an external map link; no server-side enquiry form is included.
- The initial imagery is demo imagery hosted by Unsplash so the site has a working visual preview. Replace every demo image with your own licensed imagery using the Cloudinary upload button.
- GitHub Pages deployment may take a minute or two after publishing.
- The first page load requires `content.json` to be served from the same repository root. Keep the folder structure intact.
- For a business-critical production admin, consider a server-side CMS/authentication service. Never embed a GitHub token in JavaScript or commit it to the repository.

## File structure
```
index.html
styles.css
app.js
content.json
admin/
  index.html
  admin.css
  admin.js
README.md
.nojekyll
```
