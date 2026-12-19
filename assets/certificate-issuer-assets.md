# Certificate issuer assets

Optional files loaded by student.js, with registration text fallback:
- assets/msme-authorized.png: original MSME mark authorized for this use.
- assets/iso-certifier-authorized.png: authorized certification-body mark, not a recreated ISO trademark.

Only publish supplied marks when authorization permits their use on these private training certificates. A missing image leaves the issuer's existing registration text visible. No database records are changed.

After reviewing the authorization, add this configuration before student.js in student.html: `window.STS_CERTIFICATE_ISSUER_MARKS = { msme: 'assets/msme-authorized.png', iso: 'assets/iso-certifier-authorized.png' };` Include only approved files. No marks are enabled by default.
