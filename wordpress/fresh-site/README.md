# Fresh Site (WordPress plugin)

Keeps returning visitors on the current version of a site. Installed on citypulsekiosks.com and aeroassist.us (Dec 2026); landmarkdigi.com is next.

Every page carries one number: when the site last changed (last edit to a page or post, last theme or plugin upload, last WordPress update).
A browser remembers the number it last saw. When a page shows a newer one, the browser is told to drop everything it saved from the site
(its cache only; sign-ins stay) and the page loads again, once. On hosts that let browsers keep whole pages for weeks (GoDaddy Managed
WordPress keeps them 31 days), a page that came out of the browser's own saved copy also asks the server for its number and does the same
if the server's is newer.

Install: Plugins, Add Plugin, Upload Plugin, `fresh-site.zip`, activate. On a host with a page cache, flush the cache afterwards so every
page is rebuilt with the number in it. There are no settings.

Pages that do not print the standard WordPress head (custom app shells) are not covered.
