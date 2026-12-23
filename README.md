# Dynamed Equipments – Product Resource Centre
A static, responsive website with five partners and 23 brochure records. It uses the requested unified blue palette, a global search, partner folders, sorting, PDF preview and download. No backend, build process, or external assets are required.

## 1. Prepare your public copy (Windows)
1. Make a backup of your original **Dynamed_Official_brochures** folder. Work only on a separate copy containing company-approved public material.
2. Extract the ZIP. Copy its contents (not an extra enclosing folder) into the copied Dynamed_Official_brochures folder. Merge the five partner folders, keeping your original PDFs.
3. In File Explorer, turn on **View > Show > File name extensions** (Windows 11; Windows 10: View > File name extensions).
4. Check the filenames against products.json. The 20 Inomed/Mitaka base names were transcribed from screenshots; the hidden extension is assumed to be .pdf. Exact case, spaces and punctuation matter on GitHub.

Your folder must look like this:
```
Dynamed_Official_brochures/
  index.html
  style.css
  script.js
  products.json
  .nojekyll
  .gitignore
  README.md
  preview-windows.bat
  Claronav brochure/    (Navient PDF)
  Inomed brochures/     (13 PDFs)
  Medex brochure/       (Laserpro 980 PDF)
  Mitaka brochures/     (7 PDFs)
  Sonicmed brochure/    (CUSA PDF)
```
No PDFs are included in this ZIP. The five folders are empty before you add your approved brochures.

### Three unconfirmed filenames
| Folder | Product display name | Configured example filename |
| --- | --- | --- |
| Claronav brochure | Navient | Navient.pdf |
| Medex brochure | Laserpro 980 | Laserpro 980.pdf |
| Sonicmed brochure | CUSA | CUSA.pdf |

If the actual filename differs, edit the relevant "file" field in products.json to match it exactly. Do not change the display name unless desired. The three names above are guesses, not verified files.

## 2. Preview on your PC
Opening index.html by double-click alone may block JSON loading because of browser local-file security rules. Use a local HTTP server:
- If Python 3 is installed: double-click preview-windows.bat; leave its console open. It starts a server bound to 127.0.0.1; open http://127.0.0.1:8000/ in your browser. If that port is busy use another port manually, e.g. `py -m http.server 8001 --bind 127.0.0.1` from the project directory, and browse to the matching URL.
- Alternatively open the folder in VS Code, install a trusted local preview extension such as Live Server, and open index.html with that extension. No Python is needed for this option.
- For manual preview from PowerShell in the project folder: `py -m http.server 8000 --bind 127.0.0.1`. Visit http://127.0.0.1:8000/. Ctrl+C stops the server.
- Check all five folders, search for C2 Xplore and Navient, and test every PDF. The website checks for missing PDF files before enabling actions. After adding a PDF, refresh to rerun availability checks. Mobile browsers may open a PDF instead of saving it, depending on browser settings.

## 3. Edit products and colours
Open products.json in VS Code or another UTF-8 text editor. Each partner has an id, name, category, folder, and ordered products list. Each product has two fields:
```json
{"name": "Your preferred product name", "file": "Exact existing filename.pdf"}
```
To add a product, copy an entry into the same products array, separate entries with a comma and place the actual PDF in the correct partner folder. Remove an entry to hide it (delete the PDF from the public repo too if it must not be accessible). Move entries to change default order. JSON requires double quotes, with no trailing comma. Do not use absolute Windows paths. Keep the existing partner IDs for bookmarked links. To change the whole site's theme, edit the CSS variables at the top of style.css. The current colours are #005B96, #004575, #EDF5FB, #D5E5F0, #16354D and #FFFFFF. The design uses a simple typographic brand mark instead of unprovided official logos.

## 4. Create and publish your GitHub repository (GitHub Desktop)
Before uploading anything, obtain company permission for public distribution and verify that this use complies with the GitHub Pages terms. GitHub Pages has restrictions on commercial hosting; it is not a free host for running an online business or sites primarily facilitating commercial transactions. If your intended corporate use is ineligible, use a company-approved static host instead; this website is portable. A public repository exposes files and Git history, not just links shown on the website. Never commit prices, quotations, internal benchmarking, tenders, or confidential brochures.

1. Install [GitHub Desktop](https://desktop.github.com/) and sign in to an authorised GitHub account. A company-owned organisation is preferable.
2. In GitHub Desktop choose File > New repository. Name it dynamed-product-library, select a parent folder (not your existing brochure folder itself), choose no licence unless company policy says otherwise, and create it. This creates a new subfolder named dynamed-product-library.
3. Copy the prepared public folder's **contents** into the new repository root. Confirm index.html and products.json sit beside the five partner folders. Include .nojekyll. Do not copy an old .git folder.
4. In Desktop, review the Changes list. Enter a commit message such as "Initial product library" and commit to the main branch (or your actual default branch).
5. Click Publish repository, pick the authorised organisation if applicable, and publish. Use a public repository only with explicit company approval. Free public GitHub Pages is available for public repositories; private-repository Pages eligibility depends on the plan and sites are generally public.
6. Open the repository on GitHub.com. Under Settings > Pages, set the source to branch deployment, select main (or the actual default branch) and the root folder, then save.
7. Wait for deployment to finish; see Actions or Settings > Pages. Use the actual link displayed there.
8. Example only: https://YOUR-GITHUB-NAME.github.io/dynamed-product-library/ . No repository or site has been created by ChatGPT.

## 5. Maintain and share
- Update approved PDFs in your local repository, keeping the filename or changing products.json to match.
- Review changes in GitHub Desktop; commit and Push origin. Wait for Pages deployment and refresh.
- The published website URL stays the same if the repository and account names stay the same. Single-partner links use #inomed, #mitaka, #claronav, #medex or #sonicmed.
- Test the site on mobile data and another phone, confirm every brochure, and share the actual site URL with the team.
- Published Pages sites have a 1 GB limit; monitor brochure sizes and traffic.

## Official documentation
- https://docs.github.com/en/desktop/adding-and-cloning-repositories/adding-an-existing-project-to-github-using-github-desktop
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits

## Troubleshooting
- Page works but says PDF not available: confirm exact capitalization and extension, folder names, and that the PDF was committed and pushed. Reload after fixing.
- Site shows 404: check deployment, branch, root and index.html placement.
- Product list unavailable: check that products.json is valid JSON and hosted over HTTP(S).
- Changes not visible: check Actions and refresh after deployment.
