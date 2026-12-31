# Toolbox 50

A compact set of 50 useful tools that run in your browser. The site is a static project with no runtime dependencies, server, account, analytics, third-party scripts, external API calls, or paid service.

## Run locally

Open `index.html` in a current browser, or serve this folder with any static file server. There is no build step or package install. Run `node scripts/verify.mjs` for the local checks. Tool code is in `app.js`, translations are in `i18n.js`, and styling and markup are in `styles.css`, `language.css`, and `index.html`.

## Tool catalog and limits

| # | Tool | What it does | Limits |
|---:|---|---|---|
| 1 | Case converter | Converts text to upper, lower, title, sentence, or alternating case. | Title and sentence casing use Unicode-aware browser rules; acronyms are not preserved. |
| 2 | Trim & clean lines | Trims each line and drops empty lines. | Does not preserve blank-line spacing. |
| 3 | Normalize whitespace | Collapses spaces and tabs within each line. | Keeps line breaks; does not normalize all Unicode whitespace. |
| 4 | Sort lines | Sorts alphabetically, reverse alphabetically, or numerically. | Numeric mode expects each line to parse as a number; invalid numbers sort according to JS sort behavior. |
| 5 | Remove duplicate lines | Keeps the first exact occurrence of each line. | Matching is case-sensitive and whitespace-sensitive. |
| 6 | Reverse text | Reverses characters, words, or lines. | Character mode reverses Unicode code points, not combined emoji grapheme clusters. |
| 7 | Word & character count | Counts characters, non-whitespace characters, words, lines, and sentence punctuation. | Word and sentence counts are practical estimates, not a language-aware proofing engine. |
| 8 | Slug generator | Makes lowercase, hyphen-separated URL-friendly text. | Removes punctuation and non-Latin characters that do not transliterate to ASCII. |
| 9 | URL component encoder | Percent-encodes one UTF-8 URL component. | For a component, not a full URL. |
| 10 | URL component decoder | Decodes percent-encoded UTF-8 component text. | Invalid percent sequences produce an error. |
| 11 | Base64 encoder | Encodes UTF-8 text as standard Base64. | Text only; not a file encoder. |
| 12 | Base64 decoder | Decodes standard Base64 into UTF-8 text. | Invalid Base64 or invalid UTF-8 produces an error. |
| 13 | JSON formatter | Validates JSON and formats it with two spaces. | Input must fit browser memory and be valid JSON. |
| 14 | JSON minifier | Validates JSON and removes formatting whitespace. | Input must fit browser memory and be valid JSON. |
| 15 | Percentage calculator | Finds a percentage of a number. | Floating-point arithmetic can show normal decimal precision artifacts. |
| 16 | Percentage change | Calculates relative change between two values. | Original value cannot be zero; uses absolute original magnitude as denominator. |
| 17 | Average calculator | Reports count, sum, mean, median, and range. | Accepts comma, semicolon, whitespace, or line-separated finite numbers. |
| 18 | Round a number | Rounds to 0–100 decimal places. | Uses JavaScript `toFixed` rounding behavior. |
| 19 | Length converter | Converts meters, kilometers, centimeters, millimeters, miles, yards, feet, and inches. | Standard conversion factors; no locale formatting. |
| 20 | Weight converter | Converts kilograms, grams, pounds, and ounces. | Standard avoirdupois pound/ounce factors. |
| 21 | Temperature converter | Converts Celsius, Fahrenheit, and Kelvin. | Rejects below absolute zero when converting to Kelvin. |
| 22 | Tip & split calculator | Computes tip, total, and equal share per person. | No tax, rounding allocation, or per-person custom split. |
| 23 | HTML entity encoder | Encodes HTML-sensitive characters in text. | Intended for text nodes; context-specific HTML escaping may differ. |
| 24 | HTML entity decoder | Decodes common named entities and numeric references. | Supports amp, lt, gt, quot, apos, nbsp, decimal and hexadecimal numeric references. |
| 25 | Regex tester | Lists JavaScript regular expression matches, indexes, and capture groups. | Pattern max 128 characters; input max 4,096 characters; at most one quantifier; rejects groups, alternation, backreferences, and lookarounds. These limits reduce runtime risk; they do not prove away every browser regex risk. |
| 26 | UUID generator | Generates version 4 UUIDs with browser cryptographic randomness. | Requires browser `crypto.randomUUID`; maximum 100 per run. |
| 27 | Password generator | Generates random passwords from letters/digits and optional symbols. | 8–128 characters, up to 20 outputs; modulo selection has tiny bias. Protect the device and clipboard. |
| 28 | Unix timestamp | Converts seconds/milliseconds to dates or a date to Unix time. | Short numeric input (10 digits or less) is interpreted as seconds; output date uses UTC and local display. |
| 29 | Query string parser | Shows decoded query parameter pairs from a query or absolute URL. | Syntax parsing only; repeated keys are listed separately. |
| 30 | Query string builder | Encodes one key=value pair per input line. | One pair per line; embedded newlines are not supported in a value. |
| 31 | HTML to text | Extracts text from an HTML snippet using `DOMParser`. | It only extracts text; it is not a sanitizer for later HTML insertion. |
| 32 | JSON key lookup | Looks up a value in JSON using dot-separated keys and numeric indexes. | Keys containing dots cannot be addressed; path syntax is intentionally simple. |
| 33 | CSV to JSON | Converts comma-separated values with a header row to JSON objects. | Basic CSV, first row headers, no type inference; duplicate headers are rejected. |
| 34 | JSON to CSV | Converts an array of objects to CSV using first-seen keys. | Nested values become JSON strings; CSV has no native nesting or type support. |
| 35 | Date difference | Counts calendar days between two dates. | UTC calendar days; no time-of-day or business calendar. |
| 36 | Age calculator | Calculates elapsed years, months, and days from birth date. | Uses the device local date/timezone; informational only. |
| 37 | Date countdown | Counts local calendar days to or from a date. | Uses this device's local timezone. |
| 38 | Day of week | Shows weekday and leap-year status for a date. | Uses the device's local date interpretation. |
| 39 | Add time | Adds or subtracts hours from a local date and time. | Local timezone rules apply; fractional hours are accepted. |
| 40 | Business day count | Counts weekdays excluding start and including end. | Does not exclude public holidays or account for local work schedules. |
| 41 | Color format converter | Converts 3- or 6-digit hex to RGB and HSL. | Opaque sRGB hex only. |
| 42 | Contrast checker | Calculates WCAG contrast ratios and AA/AAA text thresholds. | Hex colors only; does not assess font weight, antialiasing, or translucency. |
| 43 | Palette generator | Produces evenly spaced HSL hues from a base hex color. | 2–12 colors; lightness and saturation remain fixed. |
| 44 | Random color | Generates an RGB hex color using browser cryptographic randomness. | No specific palette or contrast target. |
| 45 | CSS gradient | Builds a two-color linear CSS gradient declaration. | Two opaque hex colors and one angle only. |
| 46 | Number base converter | Converts an integer among bases 2, 8, 10, and 16. | Uses browser `BigInt`; decimal input may begin with a minus sign. |
| 47 | Text to binary | Shows UTF-8 bytes as 8-bit groups. | Text only; output length grows eight bits per UTF-8 byte. |
| 48 | Binary to text | Decodes separated binary byte groups as UTF-8. | Requires 1–8 bit groups; invalid UTF-8 is rejected. |
| 49 | Data URI decoder | Decodes text content and shows MIME type from a data URI. | Text-oriented; binary content and very large values are not supported. |
| 50 | File SHA-256 | Computes a selected file's SHA-256 digest locally. | Files up to 100 MiB; browser memory limits apply. |

## Privacy and security

Tool inputs are processed in the page in your browser. The app has no upload, analytics, or API path and does not store tool inputs. GitHub Pages and its delivery infrastructure can still observe ordinary page request metadata, such as IP address and timing. File hashing reads the selected local file. Clipboard use and downloads are browser/OS features that happen only when you request them. The page includes a restrictive Content Security Policy with `connect-src 'none'` and no remote assets.

Client-side processing lowers exposure but does not guarantee zero security risk. Browser extensions, a compromised device or hosting account, malicious changes to the served site, someone viewing your screen, or unsafe handling after copying/downloading can expose information. The host also sees routine request metadata. Keep your browser and hosting credentials updated and protected. Do not enter secrets that must never be present on this device.

## Language and state

The fresh-load default is Traditional Chinese. Use the top-right toggle to switch between Traditional Chinese and English while the page is open. The selection is held in memory for the current page only and resets to Traditional Chinese after reload. Switching languages keeps the active tool, entered form values, selected file, search text, and current result in place.

## Free GitHub Pages deployment

1. Create a public GitHub repository named `toolbox50` under the intended account. GitHub Pages is free for public repositories.
2. Push the contents of this folder to the repository's `main` branch.
3. In repository **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/(root)`, and save.
4. Wait for Pages to publish. The project site URL is `https://<owner>.github.io/toolbox50/`.
5. Check the Pages status and open the URL. No build or package install is required.

The app has no remote runtime dependencies. GitHub and its hosting infrastructure necessarily serve the static files; hosting account, repository, and deployment access remain security boundaries.
