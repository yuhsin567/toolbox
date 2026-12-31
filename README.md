# Toolbox 1000

A collection of 1000 useful tools that run in your browser. The site is a static project with no runtime dependencies, server, account, analytics, third-party scripts, external API calls, or paid service.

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
| 51 | Lines to comma list | Join nonempty lines with comma-space separators. | 每行轉逗號清單 / 以逗號與空格連接非空白行。 |
| 52 | Comma list to lines | Split comma-separated items into trimmed lines. | 逗號清單轉行 / 將逗號分隔項目分行並清除空格。 |
| 53 | Tabs to spaces | Replace tabs with four spaces. | 定位字元轉空格 / 將定位字元取代為四個空格。 |
| 54 | Spaces to tabs | Replace each four-space group with a tab. | 空格轉定位字元 / 將每四個連續空格取代為定位字元。 |
| 55 | Remove digits | Remove ASCII digits. | 移除數字 / 移除 ASCII 數字。 |
| 56 | Extract digits | Keep only ASCII digits. | 擷取數字 / 只保留 ASCII 數字。 |
| 57 | Remove Latin letters | Remove A-Z and a-z letters. | 移除拉丁字母 / 移除 A-Z 與 a-z 字母。 |
| 58 | Extract words | List Latin words and numbers one per line. | 擷取英文單字 / 擷取英文單字與數字，每個一行。 |
| 59 | Extract email addresses | Find email-shaped strings and remove duplicates. | 擷取電子郵件 / 找出郵件格式字串並去重。 |
| 60 | Extract URLs | Find HTTP and HTTPS URLs. | 擷取網址 / 找出 HTTP 與 HTTPS 網址。 |
| 61 | Strip punctuation | Remove Unicode punctuation and symbols. | 移除標點 / 移除 Unicode 標點與符號。 |
| 62 | Keep punctuation only | Extract punctuation and symbol characters. | 只保留標點 / 只擷取標點與符號字元。 |
| 63 | Unique words | Deduplicate words without case sensitivity. | 單字去重 / 不區分大小寫去除重複單字。 |
| 64 | Sort words | Sort whitespace-separated words alphabetically. | 單字排序 / 依字母順序排列單字。 |
| 65 | Rotate words left | Move the first word to the end. | 單字左移 / 將第一個單字移到末尾。 |
| 66 | Rotate words right | Move the last word to the beginning. | 單字右移 / 將最後一個單字移到開頭。 |
| 67 | Reverse each line | Reverse characters independently on each line. | 反轉每行 / 分別反轉每行字元順序。 |
| 68 | Make initials | Take the first character from every word. | 產生首字元 / 擷取每個單字的第一個字元。 |
| 69 | Add dots after letters | Add a period after every Latin letter. | 字母後加點 / 在每個拉丁字母後加句點。 |
| 70 | Remove blank lines | Remove empty and whitespace-only lines. | 移除空白行 / 移除空行與空白行。 |
| 71 | Add blank separators | Insert a blank line between every line. | 行間插入空行 / 在每行之間插入空白行。 |
| 72 | Add bullet markers | Prefix each line with a dash bullet. | 加項目符號 / 在每行前加連字號項目符號。 |
| 73 | Quote every line | Prefix each line with a Markdown quote marker. | 每行加引言符 / 在每行前加上 Markdown 引言符號。 |
| 74 | Convert to camelCase | Convert words to lower camelCase. | 轉為 camelCase / 將詞語轉為小駝峰命名法。 |
| 75 | Convert to snake_case | Convert words to lowercase snake_case. | 轉為 snake_case / 將詞語轉為小寫底線命名法。 |
| 76 | Convert to kebab-case | Convert words to lowercase hyphen-separated text. | 轉為 kebab-case / 將詞語轉為小寫連字號命名法。 |
| 77 | Convert to PascalCase | Convert words to PascalCase. | 轉為 PascalCase / 將詞語轉為 PascalCase 命名法。 |
| 78 | Email format check | Check whether the trimmed input resembles an email address. | 電子郵件格式檢查 / 檢查清除空格後的輸入是否符合郵件格式。 |
| 79 | Absolute URL check | Parse an absolute URL and report its protocol and host. | 完整網址檢查 / 解析完整網址並顯示協定與主機。 |
| 80 | Number format check | Check whether input is a finite decimal number. | 數值格式檢查 / 檢查輸入是否為有限小數。 |
| 81 | Integer format check | Check whether input is a safe integer. | 整數格式檢查 / 檢查輸入是否為安全整數。 |
| 82 | IPv4 address check | Validate four decimal IPv4 octets from 0 to 255. | IPv4 位址檢查 / 檢查四組 0 至 255 的 IPv4 十進位數值。 |
| 83 | Hex color check | Validate a 3, 4, 6, or 8 digit CSS hex color. | 十六進位色碼檢查 / 檢查 3、4、6 或 8 位 CSS 十六進位色碼。 |
| 84 | UUID format check | Check canonical UUID text structure. | UUID 格式檢查 / 檢查標準 UUID 文字結構。 |
| 85 | ISO date check | Validate a real YYYY-MM-DD calendar date. | ISO 日期檢查 / 檢查 YYYY-MM-DD 是否是真實日曆日期。 |
| 86 | JSON syntax check | Parse JSON and report its top-level type. | JSON 語法檢查 / 解析 JSON 並顯示最外層類型。 |
| 87 | JSON array check | Check JSON syntax and require an array at the top level. | JSON 陣列檢查 / 檢查 JSON 語法並確認最外層為陣列。 |
| 88 | CSV row-width check | Check that nonempty CSV lines have the same comma-separated field count. | CSV 欄數檢查 / 檢查非空 CSV 行的逗號分隔欄數是否一致。 |
| 89 | Base64 syntax check | Check standard padded Base64 character and length rules. | Base64 語法檢查 / 檢查標準填補式 Base64 字元與長度規則。 |
| 90 | Binary byte check | Check space-separated binary groups contain one to eight bits. | 二進位位元組檢查 / 檢查空格分隔二進位組是否為 1 至 8 位。 |
| 91 | Password composition check | Report length and character classes present; this is not a security guarantee. | 密碼組成檢查 / 顯示長度與字元類型，不代表安全保證。 |
| 92 | Palindrome check | Compare normalized letters and digits from both ends. | 回文檢查 / 正規化字母與數字後比對正反順序。 |
| 93 | Anagram check | Compare the first two lines as normalized character multisets. | 重組字母檢查 / 比對前兩行正規化後的字元多重集。 |
| 94 | ISBN-10 check | Validate ISBN-10 digits and X checksum. | ISBN-10 校驗 / 依校驗和檢查 ISBN-10 數字與 X 檢查碼。 |
| 95 | Luhn number check | Validate a digit string with the Luhn checksum algorithm. | Luhn 數字校驗 / 使用 Luhn 校查和演算法驗證數字串。 |
| 96 | Normalize Unicode NFC | Normalize text to canonical composed Unicode form. | 正規化 Unicode NFC / 將文字轉為正規組合形 Unicode 格式。 |
| 97 | Normalize Unicode NFD | Normalize text to canonical decomposed Unicode form. | 正規化 Unicode NFD / 將文字轉為正規分解形 Unicode 格式。 |
| 98 | Normalize Unicode NFKC | Normalize compatibility characters to composed form. | 正規化 Unicode NFKC / 將相容性字元正規化為組合形。 |
| 99 | Normalize Unicode NFKD | Normalize compatibility characters to decomposed form. | 正規化 Unicode NFKD / 將相容性字元正規化為分解形。 |
| 100 | Remove diacritic marks | Decompose text and remove combining diacritic marks. | 移除變音符號 / 分解文字後移除結合變音符號。 |
| 101 | ROT13 encoder | Rotate Latin letters by 13 places. | ROT13 編碼 / 將拉丁字母循環位移 13 位。 |
| 102 | Morse code encoder | Encode supported Latin letters and digits as International Morse code. | 摩斯密碼編碼 / 將拉丁字母與數字轉為國際摩斯密碼。 |
| 103 | Compact JSON whitespace | Parse JSON and serialize it without formatting whitespace. | 精簡 JSON 空白 / 解析 JSON 後重新序列化並移除格式空白。 |
| 104 | Sort JSON object keys | Recursively sort object keys and pretty-print JSON. | 排序 JSON 鍵 / 遞迴排序物件鍵後美化 JSON。 |
| 105 | Base64 URL-safe encoder | Encode UTF-8 text using URL-safe Base64 characters without padding. | Base64 URL 安全編碼 / 使用 URL 安全 Base64 字元編碼 UTF-8 文字並移除填補。 |
| 106 | Base64 URL-safe decoder | Decode unpadded URL-safe Base64 into UTF-8 text. | Base64 URL 安全解碼 / 解碼無填補 URL 安全 Base64 為 UTF-8 文字。 |
| 107 | Text to hexadecimal | Encode UTF-8 bytes as lowercase hexadecimal pairs. | 文字轉十六進位 / 將 UTF-8 位元編碼為小寫十六進位位元組。 |
| 108 | Hexadecimal to text | Decode whitespace-separated hexadecimal bytes as UTF-8. | 十六進位轉文字 / 將空格分隔的十六進位位元解碼為 UTF-8。 |
| 109 | Text to binary bytes | Encode UTF-8 bytes as eight-bit binary groups. | 文字轉二進位 / 將 UTF-8 位元編碼為八位二進位組。 |
| 110 | Binary bytes to UTF-8 | Decode space-separated eight-bit groups as UTF-8 bytes. | 二進位位元轉 UTF-8 / 將空格分隔的八位組解為 UTF-8 位元。 |
| 111 | UTF-8 byte count | Count encoded UTF-8 bytes and Unicode code points. | UTF-8 位元長度 / 計算 UTF-8 編碼位元與 Unicode 字元數。 |
| 112 | Full URL encoder | Percent-encode a full URL string while preserving URL separators. | 完整 URL 編碼 / 百分編碼完整 URL 內容並保留分隔符號。 |
| 113 | Full URL decoder | Decode percent escapes in a full URL string. | 完整 URL 解碼 / 解碼完整 URL 中的百分編碼。 |
| 114 | Transpose CSV rows | Transpose a simple comma-separated grid. | 轉置 CSV 列資料 / 轉置簡易逗號分隔的表格資料。 |
| 115 | CSV comma to semicolon | Replace commas outside quoted CSV fields with semicolons. | CSV 逗號轉分號 / 將 CSV 引號外的逗號轉為分號。 |
| 116 | CSV semicolon to comma | Replace semicolons outside quoted fields with commas. | CSV 分號轉逗號 / 將 CSV 引號外的分號轉為逗號。 |
| 117 | List top-level JSON keys | List keys when the JSON root is an object. | 列出 JSON 頂層鍵 / 當 JSON 最外層為物件時列出鍵名。 |
| 118 | List top-level JSON values | List serialized values from a top-level object. | 列出 JSON 頂層值 / 列出 JSON 頂層物件的序列化值。 |
| 119 | Sort URL query parameters | Sort URL query key/value pairs by key. | 排序 URL 查詢參數 / 依鍵名排序 URL 查詢鍵值。 |
| 120 | Extract query values | Parse query parameters and return values in order. | 擷取查詢值 / 解析查詢參數並依序列出值。 |
| 121 | Extract query keys | Parse query parameters and return decoded keys. | 擷取查詢鍵 / 解析查詢參數並列出解碼鍵名。 |
| 122 | Percent to decimal | Convert a percentage number to its decimal ratio. | 百分比轉小數 / 將百分比數值轉為小數比率。 |
| 123 | Decimal to percent | Convert a decimal ratio to a percentage. | 小數轉百分比 / 將小數比率轉為百分比。 |
| 124 | RGB to hex color | Convert three comma-separated 0-255 channels to a hex color. | RGB 轉十六進位色碼 / 將三個以逗號分隔的 0-255 色彩通道轉為十六進位色碼。 |
| 125 | Hex color to RGB | Convert a 3 or 6 digit hex color to RGB channels. | 十六進位色碼轉 RGB / 將 3 或 6 位十六進位色碼轉為 RGB 通道。 |
| 126 | Count HTML tags | Count opening and closing-looking HTML tag tokens. | 統計 HTML 標籤 / 統計開啟與關閉形式 HTML 標籤數。 |
| 127 | Extract Markdown links | List destination URLs from Markdown links. | 擷取 Markdown 連結 / 列出 Markdown 連結中的目標網址。 |
| 128 | Extract Markdown headings | List heading text from Markdown lines beginning with hashes. | 擷取 Markdown 標題 / 擷取 Markdown 中以井字號開頭的標題文字。 |
| 129 | Measure line lengths | Report Unicode code-point length of each line. | 計算每行長度 / 顯示每行 Unicode 字元長度。 |
| 130 | Measure word lengths | List each whitespace-separated word with its code-point length. | 計算單字長度 / 列出空白分隔單字及其 Unicode 字元長度。 |
| 131 | Remove control characters | Remove C0 and C1 control code points except line breaks and tabs. | 移除控制字元 / 移除 C0 與 C1 控制字元，保留換行與定位字元。 |
| 132 | Keep non-ASCII characters | Remove ASCII characters and keep non-ASCII code points. | 只保留非 ASCII 字元 / 移除 ASCII 字元，只保留非 ASCII 字元。 |
| 133 | Email local part validator | Check whether input matches the Email local part format. | 格式檢查: Email local part / 檢查輸入是否符合 Email local part 格式。 |
| 134 | DNS label validator | Check whether input matches the DNS label format. | 格式檢查: DNS label / 檢查輸入是否符合 DNS label 格式。 |
| 135 | Hostname validator | Check whether input matches the Hostname format. | 格式檢查: Hostname / 檢查輸入是否符合 Hostname 格式。 |
| 136 | TCP/UDP port validator | Check whether input matches the TCP/UDP port format. | 格式檢查: TCP/UDP port / 檢查輸入是否符合 TCP/UDP port 格式。 |
| 137 | MAC address validator | Check whether input matches the MAC address format. | 格式檢查: MAC address / 檢查輸入是否符合 MAC address 格式。 |
| 138 | IPv6 address validator | Check whether input matches the IPv6 address format. | 格式檢查: IPv6 address / 檢查輸入是否符合 IPv6 address 格式。 |
| 139 | IPv4 CIDR validator | Check whether input matches the IPv4 CIDR format. | 格式檢查: IPv4 CIDR / 檢查輸入是否符合 IPv4 CIDR 格式。 |
| 140 | Hex byte validator | Check whether input matches the Hex byte format. | 格式檢查: Hex byte / 檢查輸入是否符合 Hex byte 格式。 |
| 141 | Hex word validator | Check whether input matches the Hex word format. | 格式檢查: Hex word / 檢查輸入是否符合 Hex word 格式。 |
| 142 | Alpha hex color validator | Check whether input matches the Alpha hex color format. | 格式檢查: Alpha hex color / 檢查輸入是否符合 Alpha hex color 格式。 |
| 143 | RGB triplet validator | Check whether input matches the RGB triplet format. | 格式檢查: RGB triplet / 檢查輸入是否符合 RGB triplet 格式。 |
| 144 | HSL triplet validator | Check whether input matches the HSL triplet format. | 格式檢查: HSL triplet / 檢查輸入是否符合 HSL triplet 格式。 |
| 145 | CSS length validator | Check whether input matches the CSS length format. | 格式檢查: CSS length / 檢查輸入是否符合 CSS length 格式。 |
| 146 | CSS hex literal validator | Check whether input matches the CSS hex literal format. | 格式檢查: CSS hex literal / 檢查輸入是否符合 CSS hex literal 格式。 |
| 147 | CSS custom property validator | Check whether input matches the CSS custom property format. | 格式檢查: CSS custom property / 檢查輸入是否符合 CSS custom property 格式。 |
| 148 | CSS class selector validator | Check whether input matches the CSS class selector format. | 格式檢查: CSS class selector / 檢查輸入是否符合 CSS class selector 格式。 |
| 149 | CSS id selector validator | Check whether input matches the CSS id selector format. | 格式檢查: CSS id selector / 檢查輸入是否符合 CSS id selector 格式。 |
| 150 | JavaScript identifier validator | Check whether input matches the JavaScript identifier format. | 格式檢查: JavaScript identifier / 檢查輸入是否符合 JavaScript identifier 格式。 |
| 151 | Environment variable key validator | Check whether input matches the Environment variable key format. | 格式檢查: Environment variable key / 檢查輸入是否符合 Environment variable key 格式。 |
| 152 | Shell variable name validator | Check whether input matches the Shell variable name format. | 格式檢查: Shell variable name / 檢查輸入是否符合 Shell variable name 格式。 |
| 153 | Semantic version validator | Check whether input matches the Semantic version format. | 格式檢查: Semantic version / 檢查輸入是否符合 Semantic version 格式。 |
| 154 | Git SHA-1 validator | Check whether input matches the Git SHA-1 format. | 格式檢查: Git SHA-1 / 檢查輸入是否符合 Git SHA-1 格式。 |
| 155 | Git SHA-256 validator | Check whether input matches the Git SHA-256 format. | 格式檢查: Git SHA-256 / 檢查輸入是否符合 Git SHA-256 格式。 |
| 156 | ISBN-13 shape validator | Check whether input matches the ISBN-13 shape format. | 格式檢查: ISBN-13 shape / 檢查輸入是否符合 ISBN-13 shape 格式。 |
| 157 | ISSN shape validator | Check whether input matches the ISSN shape format. | 格式檢查: ISSN shape / 檢查輸入是否符合 ISSN shape 格式。 |
| 158 | EAN-13 shape validator | Check whether input matches the EAN-13 shape format. | 格式檢查: EAN-13 shape / 檢查輸入是否符合 EAN-13 shape 格式。 |
| 159 | UPC-A shape validator | Check whether input matches the UPC-A shape format. | 格式檢查: UPC-A shape / 檢查輸入是否符合 UPC-A shape 格式。 |
| 160 | Payment number digits validator | Check whether input matches the Payment number digits format. | 格式檢查: Payment number digits / 檢查輸入是否符合 Payment number digits 格式。 |
| 161 | IBAN shape validator | Check whether input matches the IBAN shape format. | 格式檢查: IBAN shape / 檢查輸入是否符合 IBAN shape 格式。 |
| 162 | SWIFT/BIC code validator | Check whether input matches the SWIFT/BIC code format. | 格式檢查: SWIFT/BIC code / 檢查輸入是否符合 SWIFT/BIC code 格式。 |
| 163 | ISO currency code validator | Check whether input matches the ISO currency code format. | 格式檢查: ISO currency code / 檢查輸入是否符合 ISO currency code 格式。 |
| 164 | ISO country code validator | Check whether input matches the ISO country code format. | 格式檢查: ISO country code / 檢查輸入是否符合 ISO country code 格式。 |
| 165 | Language tag validator | Check whether input matches the Language tag format. | 格式檢查: Language tag / 檢查輸入是否符合 Language tag 格式。 |
| 166 | US ZIP code validator | Check whether input matches the US ZIP code format. | 格式檢查: US ZIP code / 檢查輸入是否符合 US ZIP code 格式。 |
| 167 | Canadian postal code validator | Check whether input matches the Canadian postal code format. | 格式檢查: Canadian postal code / 檢查輸入是否符合 Canadian postal code 格式。 |
| 168 | UK postcode shape validator | Check whether input matches the UK postcode shape format. | 格式檢查: UK postcode shape / 檢查輸入是否符合 UK postcode shape 格式。 |
| 169 | International phone shape validator | Check whether input matches the International phone shape format. | 格式檢查: International phone shape / 檢查輸入是否符合 International phone shape 格式。 |
| 170 | North American phone validator | Check whether input matches the North American phone format. | 格式檢查: North American phone / 檢查輸入是否符合 North American phone 格式。 |
| 171 | ISO date shape validator | Check whether input matches the ISO date shape format. | 格式檢查: ISO date shape / 檢查輸入是否符合 ISO date shape 格式。 |
| 172 | 24-hour time validator | Check whether input matches the 24-hour time format. | 格式檢查: 24-hour time / 檢查輸入是否符合 24-hour time 格式。 |
| 173 | 12-hour time validator | Check whether input matches the 12-hour time format. | 格式檢查: 12-hour time / 檢查輸入是否符合 12-hour time 格式。 |
| 174 | Local date-time shape validator | Check whether input matches the Local date-time shape format. | 格式檢查: Local date-time shape / 檢查輸入是否符合 Local date-time shape 格式。 |
| 175 | ISO duration shape validator | Check whether input matches the ISO duration shape format. | 格式檢查: ISO duration shape / 檢查輸入是否符合 ISO duration shape 格式。 |
| 176 | Year-month shape validator | Check whether input matches the Year-month shape format. | 格式檢查: Year-month shape / 檢查輸入是否符合 Year-month shape 格式。 |
| 177 | UTC offset validator | Check whether input matches the UTC offset format. | 格式檢查: UTC offset / 檢查輸入是否符合 UTC offset 格式。 |
| 178 | UUID v4 validator | Check whether input matches the UUID v4 format. | 格式檢查: UUID v4 / 檢查輸入是否符合 UUID v4 格式。 |
| 179 | ULID shape validator | Check whether input matches the ULID shape format. | 格式檢查: ULID shape / 檢查輸入是否符合 ULID shape 格式。 |
| 180 | Base32 text validator | Check whether input matches the Base32 text format. | 格式檢查: Base32 text / 檢查輸入是否符合 Base32 text 格式。 |
| 181 | Base58 text validator | Check whether input matches the Base58 text format. | 格式檢查: Base58 text / 檢查輸入是否符合 Base58 text 格式。 |
| 182 | Base36 integer validator | Check whether input matches the Base36 integer format. | 格式檢查: Base36 integer / 檢查輸入是否符合 Base36 integer 格式。 |
| 183 | Binary byte validator | Check whether input matches the Binary byte format. | 格式檢查: Binary byte / 檢查輸入是否符合 Binary byte 格式。 |
| 184 | Octal byte validator | Check whether input matches the Octal byte format. | 格式檢查: Octal byte / 檢查輸入是否符合 Octal byte 格式。 |
| 185 | Decimal byte validator | Check whether input matches the Decimal byte format. | 格式檢查: Decimal byte / 檢查輸入是否符合 Decimal byte 格式。 |
| 186 | Roman numeral validator | Check whether input matches the Roman numeral format. | 格式檢查: Roman numeral / 檢查輸入是否符合 Roman numeral 格式。 |
| 187 | Markdown heading validator | Check whether input matches the Markdown heading format. | 格式檢查: Markdown heading / 檢查輸入是否符合 Markdown heading 格式。 |
| 188 | Markdown checkbox validator | Check whether input matches the Markdown checkbox format. | 格式檢查: Markdown checkbox / 檢查輸入是否符合 Markdown checkbox 格式。 |
| 189 | Markdown fence validator | Check whether input matches the Markdown fence format. | 格式檢查: Markdown fence / 檢查輸入是否符合 Markdown fence 格式。 |
| 190 | HTML entity validator | Check whether input matches the HTML entity format. | 格式檢查: HTML entity / 檢查輸入是否符合 HTML entity 格式。 |
| 191 | XML name shape validator | Check whether input matches the XML name shape format. | 格式檢查: XML name shape / 檢查輸入是否符合 XML name shape 格式。 |
| 192 | JSON Pointer shape validator | Check whether input matches the JSON Pointer shape format. | 格式檢查: JSON Pointer shape / 檢查輸入是否符合 JSON Pointer shape 格式。 |
| 193 | JSON number validator | Check whether input matches the JSON number format. | 格式檢查: JSON number / 檢查輸入是否符合 JSON number 格式。 |
| 194 | CSV field quoting validator | Check whether input matches the CSV field quoting format. | 格式檢查: CSV field quoting / 檢查輸入是否符合 CSV field quoting 格式。 |
| 195 | URL query key validator | Check whether input matches the URL query key format. | 格式檢查: URL query key / 檢查輸入是否符合 URL query key 格式。 |
| 196 | URL fragment shape validator | Check whether input matches the URL fragment shape format. | 格式檢查: URL fragment shape / 檢查輸入是否符合 URL fragment shape 格式。 |
| 197 | URL slug validator | Check whether input matches the URL slug format. | 格式檢查: URL slug / 檢查輸入是否符合 URL slug 格式。 |
| 198 | Alphanumeric tracking code validator | Check whether input matches the Alphanumeric tracking code format. | 格式檢查: Alphanumeric tracking code / 檢查輸入是否符合 Alphanumeric tracking code 格式。 |
| 199 | CSS named color token validator | Check whether input matches the CSS named color token format. | 格式檢查: CSS named color token / 檢查輸入是否符合 CSS named color token 格式。 |
| 200 | Five-field cron validator | Check five whitespace-separated numeric cron fields. | 五欄 cron 格式檢查 / 檢查以空白分隔的五個 cron 數字欄位。 |
| 201 | Weekday name | Calculate weekday name from a date or timestamp. | 日期工具：Weekday name / 輸入日期或時間戳，計算此日期與時間結果。 |
| 202 | Weekday number | Calculate weekday number from a date or timestamp. | 日期工具：Weekday number / 輸入日期或時間戳，計算此日期與時間結果。 |
| 203 | Day of year | Calculate day of year from a date or timestamp. | 日期工具：Day of year / 輸入日期或時間戳，計算此日期與時間結果。 |
| 204 | Days in month | Calculate days in month from a date or timestamp. | 日期工具：Days in month / 輸入日期或時間戳，計算此日期與時間結果。 |
| 205 | First day of month | Calculate first day of month from a date or timestamp. | 日期工具：First day of month / 輸入日期或時間戳，計算此日期與時間結果。 |
| 206 | Last day of month | Calculate last day of month from a date or timestamp. | 日期工具：Last day of month / 輸入日期或時間戳，計算此日期與時間結果。 |
| 207 | Quarter number | Calculate quarter number from a date or timestamp. | 日期工具：Quarter number / 輸入日期或時間戳，計算此日期與時間結果。 |
| 208 | First day of quarter | Calculate first day of quarter from a date or timestamp. | 日期工具：First day of quarter / 輸入日期或時間戳，計算此日期與時間結果。 |
| 209 | Last day of quarter | Calculate last day of quarter from a date or timestamp. | 日期工具：Last day of quarter / 輸入日期或時間戳，計算此日期與時間結果。 |
| 210 | First day of year | Calculate first day of year from a date or timestamp. | 日期工具：First day of year / 輸入日期或時間戳，計算此日期與時間結果。 |
| 211 | Last day of year | Calculate last day of year from a date or timestamp. | 日期工具：Last day of year / 輸入日期或時間戳，計算此日期與時間結果。 |
| 212 | Leap year test | Calculate leap year test from a date or timestamp. | 日期工具：Leap year test / 輸入日期或時間戳，計算此日期與時間結果。 |
| 213 | Days in year | Calculate days in year from a date or timestamp. | 日期工具：Days in year / 輸入日期或時間戳，計算此日期與時間結果。 |
| 214 | Unix seconds | Calculate unix seconds from a date or timestamp. | 日期工具：Unix seconds / 輸入日期或時間戳，計算此日期與時間結果。 |
| 215 | Unix milliseconds | Calculate unix milliseconds from a date or timestamp. | 日期工具：Unix milliseconds / 輸入日期或時間戳，計算此日期與時間結果。 |
| 216 | Normalize ISO date | Calculate normalize iso date from a date or timestamp. | 日期工具：Normalize ISO date / 輸入日期或時間戳，計算此日期與時間結果。 |
| 217 | UTC ISO timestamp | Calculate utc iso timestamp from a date or timestamp. | 日期工具：UTC ISO timestamp / 輸入日期或時間戳，計算此日期與時間結果。 |
| 218 | Month number | Calculate month number from a date or timestamp. | 日期工具：Month number / 輸入日期或時間戳，計算此日期與時間結果。 |
| 219 | Month name | Calculate month name from a date or timestamp. | 日期工具：Month name / 輸入日期或時間戳，計算此日期與時間結果。 |
| 220 | Year number | Calculate year number from a date or timestamp. | 日期工具：Year number / 輸入日期或時間戳，計算此日期與時間結果。 |
| 221 | Day of month | Calculate day of month from a date or timestamp. | 日期工具：Day of month / 輸入日期或時間戳，計算此日期與時間結果。 |
| 222 | Monday of week | Calculate monday of week from a date or timestamp. | 日期工具：Monday of week / 輸入日期或時間戳，計算此日期與時間結果。 |
| 223 | Sunday of week | Calculate sunday of week from a date or timestamp. | 日期工具：Sunday of week / 輸入日期或時間戳，計算此日期與時間結果。 |
| 224 | Next Monday | Calculate next monday from a date or timestamp. | 日期工具：Next Monday / 輸入日期或時間戳，計算此日期與時間結果。 |
| 225 | Next Friday | Calculate next friday from a date or timestamp. | 日期工具：Next Friday / 輸入日期或時間戳，計算此日期與時間結果。 |
| 226 | Previous Monday | Calculate previous monday from a date or timestamp. | 日期工具：Previous Monday / 輸入日期或時間戳，計算此日期與時間結果。 |
| 227 | Previous Friday | Calculate previous friday from a date or timestamp. | 日期工具：Previous Friday / 輸入日期或時間戳，計算此日期與時間結果。 |
| 228 | Tomorrow | Calculate tomorrow from a date or timestamp. | 日期工具：Tomorrow / 輸入日期或時間戳，計算此日期與時間結果。 |
| 229 | Yesterday | Calculate yesterday from a date or timestamp. | 日期工具：Yesterday / 輸入日期或時間戳，計算此日期與時間結果。 |
| 230 | Add seven days | Calculate add seven days from a date or timestamp. | 日期工具：Add seven days / 輸入日期或時間戳，計算此日期與時間結果。 |
| 231 | Subtract seven days | Calculate subtract seven days from a date or timestamp. | 日期工具：Subtract seven days / 輸入日期或時間戳，計算此日期與時間結果。 |
| 232 | Add one month clamped | Calculate add one month clamped from a date or timestamp. | 日期工具：Add one month clamped / 輸入日期或時間戳，計算此日期與時間結果。 |
| 233 | Subtract one month clamped | Calculate subtract one month clamped from a date or timestamp. | 日期工具：Subtract one month clamped / 輸入日期或時間戳，計算此日期與時間結果。 |
| 234 | Add one year clamped | Calculate add one year clamped from a date or timestamp. | 日期工具：Add one year clamped / 輸入日期或時間戳，計算此日期與時間結果。 |
| 235 | Subtract one year clamped | Calculate subtract one year clamped from a date or timestamp. | 日期工具：Subtract one year clamped / 輸入日期或時間戳，計算此日期與時間結果。 |
| 236 | Weekend check | Calculate weekend check from a date or timestamp. | 日期工具：Weekend check / 輸入日期或時間戳，計算此日期與時間結果。 |
| 237 | Weekday check | Calculate weekday check from a date or timestamp. | 日期工具：Weekday check / 輸入日期或時間戳，計算此日期與時間結果。 |
| 238 | Days until year end | Calculate days until year end from a date or timestamp. | 日期工具：Days until year end / 輸入日期或時間戳，計算此日期與時間結果。 |
| 239 | Days since year start | Calculate days since year start from a date or timestamp. | 日期工具：Days since year start / 輸入日期或時間戳，計算此日期與時間結果。 |
| 240 | Date components | Calculate date components from a date or timestamp. | 日期工具：Date components / 輸入日期或時間戳，計算此日期與時間結果。 |
| 241 | Compact YYYYMMDD | Calculate compact yyyymmdd from a date or timestamp. | 日期工具：Compact YYYYMMDD / 輸入日期或時間戳，計算此日期與時間結果。 |
| 242 | Slash YYYY/MM/DD | Calculate slash yyyy/mm/dd from a date or timestamp. | 日期工具：Slash YYYY/MM/DD / 輸入日期或時間戳，計算此日期與時間結果。 |
| 243 | Dotted YYYY.MM.DD | Calculate dotted yyyy.mm.dd from a date or timestamp. | 日期工具：Dotted YYYY.MM.DD / 輸入日期或時間戳，計算此日期與時間結果。 |
| 244 | US MM/DD/YYYY | Calculate us mm/dd/yyyy from a date or timestamp. | 日期工具：US MM/DD/YYYY / 輸入日期或時間戳，計算此日期與時間結果。 |
| 245 | European DD/MM/YYYY | Calculate european dd/mm/yyyy from a date or timestamp. | 日期工具：European DD/MM/YYYY / 輸入日期或時間戳，計算此日期與時間結果。 |
| 246 | Month and year | Calculate month and year from a date or timestamp. | 日期工具：Month and year / 輸入日期或時間戳，計算此日期與時間結果。 |
| 247 | Long date | Calculate long date from a date or timestamp. | 日期工具：Long date / 輸入日期或時間戳，計算此日期與時間結果。 |
| 248 | UTC day start | Calculate utc day start from a date or timestamp. | 日期工具：UTC day start / 輸入日期或時間戳，計算此日期與時間結果。 |
| 249 | UTC day end | Calculate utc day end from a date or timestamp. | 日期工具：UTC day end / 輸入日期或時間戳，計算此日期與時間結果。 |
| 250 | UTC noon | Calculate utc noon from a date or timestamp. | 日期工具：UTC noon / 輸入日期或時間戳，計算此日期與時間結果。 |
| 251 | CSV row count | Perform this distinct CSV operation: CSV row count. | 資料檔案：CSV row count / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 252 | CSV maximum column count | Perform this distinct CSV operation: CSV maximum column count. | 資料檔案：CSV maximum column count / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 253 | CSV minimum column count | Perform this distinct CSV operation: CSV minimum column count. | 資料檔案：CSV minimum column count / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 254 | CSV header list | Perform this distinct CSV operation: CSV header list. | 資料檔案：CSV header list / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 255 | CSV first row | Perform this distinct CSV operation: CSV first row. | 資料檔案：CSV first row / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 256 | CSV last row | Perform this distinct CSV operation: CSV last row. | 資料檔案：CSV last row / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 257 | CSV data rows without header | Perform this distinct CSV operation: CSV data rows without header. | 資料檔案：CSV data rows without header / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 258 | Transpose CSV table | Perform this distinct CSV operation: Transpose CSV table. | 資料檔案：Transpose CSV table / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 259 | Trim CSV cells | Perform this distinct CSV operation: Trim CSV cells. | 資料檔案：Trim CSV cells / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 260 | Remove blank CSV rows | Perform this distinct CSV operation: Remove blank CSV rows. | 資料檔案：Remove blank CSV rows / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 261 | Remove duplicate CSV rows | Perform this distinct CSV operation: Remove duplicate CSV rows. | 資料檔案：Remove duplicate CSV rows / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 262 | Sort CSV data rows | Perform this distinct CSV operation: Sort CSV data rows. | 資料檔案：Sort CSV data rows / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 263 | Reverse CSV data row order | Perform this distinct CSV operation: Reverse CSV data row order. | 資料檔案：Reverse CSV data row order / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 264 | Quote every CSV field | Perform this distinct CSV operation: Quote every CSV field. | 資料檔案：Quote every CSV field / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 265 | Convert CSV to TSV | Perform this distinct CSV operation: Convert CSV to TSV. | 資料檔案：Convert CSV to TSV / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 266 | Normalize CSV line endings | Perform this distinct CSV operation: Normalize CSV line endings. | 資料檔案：Normalize CSV line endings / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 267 | Extract first CSV column | Perform this distinct CSV operation: Extract first CSV column. | 資料檔案：Extract first CSV column / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 268 | Extract last CSV column | Perform this distinct CSV operation: Extract last CSV column. | 資料檔案：Extract last CSV column / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 269 | Unique values in first column | Perform this distinct CSV operation: Unique values in first column. | 資料檔案：Unique values in first column / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 270 | Show empty cells as [EMPTY] | Perform this distinct CSV operation: Show empty cells as [EMPTY]. | 資料檔案：Show empty cells as [EMPTY] / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 271 | Fill empty cells with NA | Perform this distinct CSV operation: Fill empty cells with NA. | 資料檔案：Fill empty cells with NA / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 272 | Uppercase CSV header | Perform this distinct CSV operation: Uppercase CSV header. | 資料檔案：Uppercase CSV header / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 273 | Lowercase CSV header | Perform this distinct CSV operation: Lowercase CSV header. | 資料檔案：Lowercase CSV header / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 274 | Slugify CSV header | Perform this distinct CSV operation: Slugify CSV header. | 資料檔案：Slugify CSV header / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 275 | Add row number column | Perform this distinct CSV operation: Add row number column. | 資料檔案：Add row number column / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 276 | List CSV row widths | Perform this distinct CSV operation: List CSV row widths. | 資料檔案：List CSV row widths / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 277 | List CSV row character counts | Perform this distinct CSV operation: List CSV row character counts. | 資料檔案：List CSV row character counts / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 278 | Pad rows to equal width | Perform this distinct CSV operation: Pad rows to equal width. | 資料檔案：Pad rows to equal width / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 279 | Check rectangular CSV shape | Perform this distinct CSV operation: Check rectangular CSV shape. | 資料檔案：Check rectangular CSV shape / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 280 | List each CSV cell length | Perform this distinct CSV operation: List each CSV cell length. | 資料檔案：List each CSV cell length / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 281 | Maximum CSV cell length | Perform this distinct CSV operation: Maximum CSV cell length. | 資料檔案：Maximum CSV cell length / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 282 | Minimum CSV cell length | Perform this distinct CSV operation: Minimum CSV cell length. | 資料檔案：Minimum CSV cell length / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 283 | Find longest CSV cell | Perform this distinct CSV operation: Find longest CSV cell. | 資料檔案：Find longest CSV cell / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 284 | Find shortest nonempty CSV cell | Perform this distinct CSV operation: Find shortest nonempty CSV cell. | 資料檔案：Find shortest nonempty CSV cell / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 285 | Find duplicate first-column values | Perform this distinct CSV operation: Find duplicate first-column values. | 資料檔案：Find duplicate first-column values / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 286 | Count first-column values | Perform this distinct CSV operation: Count first-column values. | 資料檔案：Count first-column values / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 287 | Convert CSV rows to JSON arrays | Perform this distinct CSV operation: Convert CSV rows to JSON arrays. | 資料檔案：Convert CSV rows to JSON arrays / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 288 | Convert CSV with header to JSON objects | Perform this distinct CSV operation: Convert CSV with header to JSON objects. | 資料檔案：Convert CSV with header to JSON objects / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 289 | Render CSV as Markdown table | Perform this distinct CSV operation: Render CSV as Markdown table. | 資料檔案：Render CSV as Markdown table / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 290 | Number CSV columns | Perform this distinct CSV operation: Number CSV columns. | 資料檔案：Number CSV columns / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 291 | List values by column | Perform this distinct CSV operation: List values by column. | 資料檔案：List values by column / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 292 | Remove first CSV row | Perform this distinct CSV operation: Remove first CSV row. | 資料檔案：Remove first CSV row / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 293 | Keep only CSV header | Perform this distinct CSV operation: Keep only CSV header. | 資料檔案：Keep only CSV header / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 294 | Sort CSV by first column | Perform this distinct CSV operation: Sort CSV by first column. | 資料檔案：Sort CSV by first column / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 295 | Sort CSV by last column | Perform this distinct CSV operation: Sort CSV by last column. | 資料檔案：Sort CSV by last column / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 296 | Count unique CSV rows | Perform this distinct CSV operation: Count unique CSV rows. | 資料檔案：Count unique CSV rows / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 297 | Count empty CSV cells | Perform this distinct CSV operation: Count empty CSV cells. | 資料檔案：Count empty CSV cells / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 298 | Count quoted-cell markers | Perform this distinct CSV operation: Count quoted-cell markers. | 資料檔案：Count quoted-cell markers / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 299 | Summarize CSV delimiters | Perform this distinct CSV operation: Summarize CSV delimiters. | 資料檔案：Summarize CSV delimiters / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 300 | Validate CSV quoting | Perform this distinct CSV operation: Validate CSV quoting. | 資料檔案：Validate CSV quoting / 在本機處理 CSV 資料，执行此項獨立操作。 |
| 301 | Redact email addresses | Review or transform text locally: Redact email addresses. | 隱私與安全：Redact email addresses / 僅在瀏覽器本機檢視或處理文字，作業：Redact email addresses. |
| 302 | Redact phone-like numbers | Review or transform text locally: Redact phone-like numbers. | 隱私與安全：Redact phone-like numbers / 僅在瀏覽器本機檢視或處理文字，作業：Redact phone-like numbers. |
| 303 | Redact IPv4 addresses | Review or transform text locally: Redact IPv4 addresses. | 隱私與安全：Redact IPv4 addresses / 僅在瀏覽器本機檢視或處理文字，作業：Redact IPv4 addresses. |
| 304 | Redact IPv6-like addresses | Review or transform text locally: Redact IPv6-like addresses. | 隱私與安全：Redact IPv6-like addresses / 僅在瀏覽器本機檢視或處理文字，作業：Redact IPv6-like addresses. |
| 305 | Redact web URLs | Review or transform text locally: Redact web URLs. | 隱私與安全：Redact web URLs / 僅在瀏覽器本機檢視或處理文字，作業：Redact web URLs. |
| 306 | Redact JWT-shaped tokens | Review or transform text locally: Redact JWT-shaped tokens. | 隱私與安全：Redact JWT-shaped tokens / 僅在瀏覽器本機檢視或處理文字，作業：Redact JWT-shaped tokens. |
| 307 | Redact bearer credentials | Review or transform text locally: Redact bearer credentials. | 隱私與安全：Redact bearer credentials / 僅在瀏覽器本機檢視或處理文字，作業：Redact bearer credentials. |
| 308 | Redact API-key assignments | Review or transform text locally: Redact API-key assignments. | 隱私與安全：Redact API-key assignments / 僅在瀏覽器本機檢視或處理文字，作業：Redact API-key assignments. |
| 309 | Redact PEM private-key blocks | Review or transform text locally: Redact PEM private-key blocks. | 隱私與安全：Redact PEM private-key blocks / 僅在瀏覽器本機檢視或處理文字，作業：Redact PEM private-key blocks. |
| 310 | Redact card-like digit sequences | Review or transform text locally: Redact card-like digit sequences. | 隱私與安全：Redact card-like digit sequences / 僅在瀏覽器本機檢視或處理文字，作業：Redact card-like digit sequences. |
| 311 | Redact US SSN-shaped values | Review or transform text locally: Redact US SSN-shaped values. | 隱私與安全：Redact US SSN-shaped values / 僅在瀏覽器本機檢視或處理文字，作業：Redact US SSN-shaped values. |
| 312 | Redact MAC addresses | Review or transform text locally: Redact MAC addresses. | 隱私與安全：Redact MAC addresses / 僅在瀏覽器本機檢視或處理文字，作業：Redact MAC addresses. |
| 313 | Redact common home paths | Review or transform text locally: Redact common home paths. | 隱私與安全：Redact common home paths / 僅在瀏覽器本機檢視或處理文字，作業：Redact common home paths. |
| 314 | Redact URL query values | Review or transform text locally: Redact URL query values. | 隱私與安全：Redact URL query values / 僅在瀏覽器本機檢視或處理文字，作業：Redact URL query values. |
| 315 | Redact cookie assignments | Review or transform text locally: Redact cookie assignments. | 隱私與安全：Redact cookie assignments / 僅在瀏覽器本機檢視或處理文字，作業：Redact cookie assignments. |
| 316 | Redact password assignments | Review or transform text locally: Redact password assignments. | 隱私與安全：Redact password assignments / 僅在瀏覽器本機檢視或處理文字，作業：Redact password assignments. |
| 317 | Redact AWS access key IDs | Review or transform text locally: Redact AWS access key IDs. | 隱私與安全：Redact AWS access key IDs / 僅在瀏覽器本機檢視或處理文字，作業：Redact AWS access key IDs. |
| 318 | Redact GitHub token shapes | Review or transform text locally: Redact GitHub token shapes. | 隱私與安全：Redact GitHub token shapes / 僅在瀏覽器本機檢視或處理文字，作業：Redact GitHub token shapes. |
| 319 | Redact long hex secrets | Review or transform text locally: Redact long hex secrets. | 隱私與安全：Redact long hex secrets / 僅在瀏覽器本機檢視或處理文字，作業：Redact long hex secrets. |
| 320 | Redact Basic auth payloads | Review or transform text locally: Redact Basic auth payloads. | 隱私與安全：Redact Basic auth payloads / 僅在瀏覽器本機檢視或處理文字，作業：Redact Basic auth payloads. |
| 321 | Count email addresses | Review or transform text locally: Count email addresses. | 隱私與安全：Count email addresses / 僅在瀏覽器本機檢視或處理文字，作業：Count email addresses. |
| 322 | Count URLs | Review or transform text locally: Count URLs. | 隱私與安全：Count URLs / 僅在瀏覽器本機檢視或處理文字，作業：Count URLs. |
| 323 | Count secret-like assignments | Review or transform text locally: Count secret-like assignments. | 隱私與安全：Count secret-like assignments / 僅在瀏覽器本機檢視或處理文字，作業：Count secret-like assignments. |
| 324 | Estimate character entropy | Review or transform text locally: Estimate character entropy. | 隱私與安全：Estimate character entropy / 僅在瀏覽器本機檢視或處理文字，作業：Estimate character entropy. |
| 325 | Count password code points | Review or transform text locally: Count password code points. | 隱私與安全：Count password code points / 僅在瀏覽器本機檢視或處理文字，作業：Count password code points. |
| 326 | Report character classes | Review or transform text locally: Report character classes. | 隱私與安全：Report character classes / 僅在瀏覽器本機檢視或處理文字，作業：Report character classes. |
| 327 | Find repeated character runs | Review or transform text locally: Find repeated character runs. | 隱私與安全：Find repeated character runs / 僅在瀏覽器本機檢視或處理文字，作業：Find repeated character runs. |
| 328 | Detect simple ascending sequences | Review or transform text locally: Detect simple ascending sequences. | 隱私與安全：Detect simple ascending sequences / 僅在瀏覽器本機檢視或處理文字，作業：Detect simple ascending sequences. |
| 329 | Check for whitespace | Review or transform text locally: Check for whitespace. | 隱私與安全：Check for whitespace / 僅在瀏覽器本機檢視或處理文字，作業：Check for whitespace. |
| 330 | Check for control characters | Review or transform text locally: Check for control characters. | 隱私與安全：Check for control characters / 僅在瀏覽器本機檢視或處理文字，作業：Check for control characters. |
| 331 | Normalize text to NFC | Review or transform text locally: Normalize text to NFC. | 隱私與安全：Normalize text to NFC / 僅在瀏覽器本機檢視或處理文字，作業：Normalize text to NFC. |
| 332 | Normalize text to NFKC | Review or transform text locally: Normalize text to NFKC. | 隱私與安全：Normalize text to NFKC / 僅在瀏覽器本機檢視或處理文字，作業：Normalize text to NFKC. |
| 333 | Remove zero-width characters | Review or transform text locally: Remove zero-width characters. | 隱私與安全：Remove zero-width characters / 僅在瀏覽器本機檢視或處理文字，作業：Remove zero-width characters. |
| 334 | Remove bidi control characters | Review or transform text locally: Remove bidi control characters. | 隱私與安全：Remove bidi control characters / 僅在瀏覽器本機檢視或處理文字，作業：Remove bidi control characters. |
| 335 | Remove NUL characters | Review or transform text locally: Remove NUL characters. | 隱私與安全：Remove NUL characters / 僅在瀏覽器本機檢視或處理文字，作業：Remove NUL characters. |
| 336 | Show control characters visibly | Review or transform text locally: Show control characters visibly. | 隱私與安全：Show control characters visibly / 僅在瀏覽器本機檢視或處理文字，作業：Show control characters visibly. |
| 337 | Count lines for review | Review or transform text locally: Count lines for review. | 隱私與安全：Count lines for review / 僅在瀏覽器本機檢視或處理文字，作業：Count lines for review. |
| 338 | List duplicate lines | Review or transform text locally: List duplicate lines. | 隱私與安全：List duplicate lines / 僅在瀏覽器本機檢視或處理文字，作業：List duplicate lines. |
| 339 | Check common security headers | Review or transform text locally: Check common security headers. | 隱私與安全：Check common security headers / 僅在瀏覽器本機檢視或處理文字，作業：Check common security headers. |
| 340 | List CSP directives | Review or transform text locally: List CSP directives. | 隱私與安全：List CSP directives / 僅在瀏覽器本機檢視或處理文字，作業：List CSP directives. |
| 341 | Read HSTS max-age | Review or transform text locally: Read HSTS max-age. | 隱私與安全：Read HSTS max-age / 僅在瀏覽器本機檢視或處理文字，作業：Read HSTS max-age. |
| 342 | Read Referrer-Policy value | Review or transform text locally: Read Referrer-Policy value. | 隱私與安全：Read Referrer-Policy value / 僅在瀏覽器本機檢視或處理文字，作業：Read Referrer-Policy value. |
| 343 | Inspect CORS allow-origin | Review or transform text locally: Inspect CORS allow-origin. | 隱私與安全：Inspect CORS allow-origin / 僅在瀏覽器本機檢視或處理文字，作業：Inspect CORS allow-origin. |
| 344 | Remove common tracking parameters | Review or transform text locally: Remove common tracking parameters. | 隱私與安全：Remove common tracking parameters / 僅在瀏覽器本機檢視或處理文字，作業：Remove common tracking parameters. |
| 345 | Remove URL fragment | Review or transform text locally: Remove URL fragment. | 隱私與安全：Remove URL fragment / 僅在瀏覽器本機檢視或處理文字，作業：Remove URL fragment. |
| 346 | Remove URL query string | Review or transform text locally: Remove URL query string. | 隱私與安全：Remove URL query string / 僅在瀏覽器本機檢視或處理文字，作業：Remove URL query string. |
| 347 | Extract URL origin | Review or transform text locally: Extract URL origin. | 隱私與安全：Extract URL origin / 僅在瀏覽器本機檢視或處理文字，作業：Extract URL origin. |
| 348 | Check secure HTTPS scheme | Review or transform text locally: Check secure HTTPS scheme. | 隱私與安全：Check secure HTTPS scheme / 僅在瀏覽器本機檢視或處理文字，作業：Check secure HTTPS scheme. |
| 349 | Extract email domains | Review or transform text locally: Extract email domains. | 隱私與安全：Extract email domains / 僅在瀏覽器本機檢視或處理文字，作業：Extract email domains. |
| 350 | Mask email local parts | Review or transform text locally: Mask email local parts. | 隱私與安全：Mask email local parts / 僅在瀏覽器本機檢視或處理文字，作業：Mask email local parts. |
| 351 | Validate latitude and longitude | Work with coordinates locally: Validate latitude and longitude. | 地理工具：Validate latitude and longitude / 在本機處理座標，工具：Validate latitude and longitude. |
| 352 | Extract latitude | Work with coordinates locally: Extract latitude. | 地理工具：Extract latitude / 在本機處理座標，工具：Extract latitude. |
| 353 | Extract longitude | Work with coordinates locally: Extract longitude. | 地理工具：Extract longitude / 在本機處理座標，工具：Extract longitude. |
| 354 | Swap latitude and longitude | Work with coordinates locally: Swap latitude and longitude. | 地理工具：Swap latitude and longitude / 在本機處理座標，工具：Swap latitude and longitude. |
| 355 | Normalize longitude to -180..180 | Work with coordinates locally: Normalize longitude to -180..180. | 地理工具：Normalize longitude to -180..180 / 在本機處理座標，工具：Normalize longitude to -180..180. |
| 356 | Round coordinates to six decimals | Work with coordinates locally: Round coordinates to six decimals. | 地理工具：Round coordinates to six decimals / 在本機處理座標，工具：Round coordinates to six decimals. |
| 357 | Latitude in DMS | Work with coordinates locally: Latitude in DMS. | 地理工具：Latitude in DMS / 在本機處理座標，工具：Latitude in DMS. |
| 358 | Longitude in DMS | Work with coordinates locally: Longitude in DMS. | 地理工具：Longitude in DMS / 在本機處理座標，工具：Longitude in DMS. |
| 359 | Coordinate pair in DMS | Work with coordinates locally: Coordinate pair in DMS. | 地理工具：Coordinate pair in DMS / 在本機處理座標，工具：Coordinate pair in DMS. |
| 360 | Latitude in radians | Work with coordinates locally: Latitude in radians. | 地理工具：Latitude in radians / 在本機處理座標，工具：Latitude in radians. |
| 361 | Longitude in radians | Work with coordinates locally: Longitude in radians. | 地理工具：Longitude in radians / 在本機處理座標，工具：Longitude in radians. |
| 362 | Latitude hemisphere | Work with coordinates locally: Latitude hemisphere. | 地理工具：Latitude hemisphere / 在本機處理座標，工具：Latitude hemisphere. |
| 363 | Longitude hemisphere | Work with coordinates locally: Longitude hemisphere. | 地理工具：Longitude hemisphere / 在本機處理座標，工具：Longitude hemisphere. |
| 364 | Approximate UTM zone number | Work with coordinates locally: Approximate UTM zone number. | 地理工具：Approximate UTM zone number / 在本機處理座標，工具：Approximate UTM zone number. |
| 365 | Approximate UTM latitude band | Work with coordinates locally: Approximate UTM latitude band. | 地理工具：Approximate UTM latitude band / 在本機處理座標，工具：Approximate UTM latitude band. |
| 366 | Web Mercator X coordinate | Work with coordinates locally: Web Mercator X coordinate. | 地理工具：Web Mercator X coordinate / 在本機處理座標，工具：Web Mercator X coordinate. |
| 367 | Web Mercator Y coordinate | Work with coordinates locally: Web Mercator Y coordinate. | 地理工具：Web Mercator Y coordinate / 在本機處理座標，工具：Web Mercator Y coordinate. |
| 368 | Web Mercator projected coordinate pair | Work with coordinates locally: Web Mercator projected coordinate pair. | 地理工具：Web Mercator projected coordinate pair / 在本機處理座標，工具：Web Mercator projected coordinate pair. |
| 369 | Convert Web Mercator X,Y to lat/lon | Work with coordinates locally: Convert Web Mercator X,Y to lat/lon. | 地理工具：Convert Web Mercator X,Y to lat/lon / 在本機處理座標，工具：Convert Web Mercator X,Y to lat/lon. |
| 370 | Find antipodal coordinates | Work with coordinates locally: Find antipodal coordinates. | 地理工具：Find antipodal coordinates / 在本機處理座標，工具：Find antipodal coordinates. |
| 371 | Check whether point is on equator | Work with coordinates locally: Check whether point is on equator. | 地理工具：Check whether point is on equator / 在本機處理座標，工具：Check whether point is on equator. |
| 372 | Check whether point is on prime meridian | Work with coordinates locally: Check whether point is on prime meridian. | 地理工具：Check whether point is on prime meridian / 在本機處理座標，工具：Check whether point is on prime meridian. |
| 373 | Find coordinate quadrant | Work with coordinates locally: Find coordinate quadrant. | 地理工具：Find coordinate quadrant / 在本機處理座標，工具：Find coordinate quadrant. |
| 374 | Absolute latitude | Work with coordinates locally: Absolute latitude. | 地理工具：Absolute latitude / 在本機處理座標，工具：Absolute latitude. |
| 375 | Absolute longitude | Work with coordinates locally: Absolute longitude. | 地理工具：Absolute longitude / 在本機處理座標，工具：Absolute longitude. |
| 376 | Latitude sign | Work with coordinates locally: Latitude sign. | 地理工具：Latitude sign / 在本機處理座標，工具：Latitude sign. |
| 377 | Longitude sign | Work with coordinates locally: Longitude sign. | 地理工具：Longitude sign / 在本機處理座標，工具：Longitude sign. |
| 378 | Haversine distance in km | Work with coordinates locally: Haversine distance in km. | 地理工具：Haversine distance in km / 在本機處理座標，工具：Haversine distance in km. |
| 379 | Haversine distance in miles | Work with coordinates locally: Haversine distance in miles. | 地理工具：Haversine distance in miles / 在本機處理座標，工具：Haversine distance in miles. |
| 380 | Initial bearing between points | Work with coordinates locally: Initial bearing between points. | 地理工具：Initial bearing between points / 在本機處理座標，工具：Initial bearing between points. |
| 381 | Great-circle midpoint | Work with coordinates locally: Great-circle midpoint. | 地理工具：Great-circle midpoint / 在本機處理座標，工具：Great-circle midpoint. |
| 382 | Check whether two coordinates match | Work with coordinates locally: Check whether two coordinates match. | 地理工具：Check whether two coordinates match / 在本機處理座標，工具：Check whether two coordinates match. |
| 383 | Coordinate delta (lat/lon) | Work with coordinates locally: Coordinate delta (lat/lon). | 地理工具：Coordinate delta (lat/lon) / 在本機處理座標，工具：Coordinate delta (lat/lon). |
| 384 | Bounding box for two points | Work with coordinates locally: Bounding box for two points. | 地理工具：Bounding box for two points / 在本機處理座標，工具：Bounding box for two points. |
| 385 | Shortest wrapped longitude difference | Work with coordinates locally: Shortest wrapped longitude difference. | 地理工具：Shortest wrapped longitude difference / 在本機處理座標，工具：Shortest wrapped longitude difference. |
| 386 | Destination from point, km, bearing | Work with coordinates locally: Destination from point, km, bearing. | 地理工具：Destination from point, km, bearing / 在本機處理座標，工具：Destination from point, km, bearing. |
| 387 | Approximate angular distance | Work with coordinates locally: Approximate angular distance. | 地理工具：Approximate angular distance / 在本機處理座標，工具：Approximate angular distance. |
| 388 | Approximate coordinate radius km | Work with coordinates locally: Approximate coordinate radius km. | 地理工具：Approximate coordinate radius km / 在本機處理座標，工具：Approximate coordinate radius km. |
| 389 | Estimate solar time zone from longitude | Work with coordinates locally: Estimate solar time zone from longitude. | 地理工具：Estimate solar time zone from longitude / 在本機處理座標，工具：Estimate solar time zone from longitude. |
| 390 | Longitude-based UTC offset hours | Work with coordinates locally: Longitude-based UTC offset hours. | 地理工具：Longitude-based UTC offset hours / 在本機處理座標，工具：Longitude-based UTC offset hours. |
| 391 | Distance from equator in km | Work with coordinates locally: Distance from equator in km. | 地理工具：Distance from equator in km / 在本機處理座標，工具：Distance from equator in km. |
| 392 | Approx distance from prime meridian km | Work with coordinates locally: Approx distance from prime meridian km. | 地理工具：Approx distance from prime meridian km / 在本機處理座標，工具：Approx distance from prime meridian km. |
| 393 | Check proximity within 1 degree of pole | Work with coordinates locally: Check proximity within 1 degree of pole. | 地理工具：Check proximity within 1 degree of pole / 在本機處理座標，工具：Check proximity within 1 degree of pole. |
| 394 | Check proximity to antimeridian | Work with coordinates locally: Check proximity to antimeridian. | 地理工具：Check proximity to antimeridian / 在本機處理座標，工具：Check proximity to antimeridian. |
| 395 | Five-degree latitude band index | Work with coordinates locally: Five-degree latitude band index. | 地理工具：Five-degree latitude band index / 在本機處理座標，工具：Five-degree latitude band index. |
| 396 | Five-degree longitude band index | Work with coordinates locally: Five-degree longitude band index. | 地理工具：Five-degree longitude band index / 在本機處理座標，工具：Five-degree longitude band index. |
| 397 | Label coordinate hemispheres | Work with coordinates locally: Label coordinate hemispheres. | 地理工具：Label coordinate hemispheres / 在本機處理座標，工具：Label coordinate hemispheres. |
| 398 | Format coordinates as JSON | Work with coordinates locally: Format coordinates as JSON. | 地理工具：Format coordinates as JSON / 在本機處理座標，工具：Format coordinates as JSON. |
| 399 | Format coordinates as map query text | Work with coordinates locally: Format coordinates as map query text. | 地理工具：Format coordinates as map query text / 在本機處理座標，工具：Format coordinates as map query text. |
| 400 | Round coordinates to 2 decimals | Work with coordinates locally: Round coordinates to 2 decimals. | 地理工具：Round coordinates to 2 decimals / 在本機處理座標，工具：Round coordinates to 2 decimals. |
| 401 | Count checklist tasks | Plan or review work locally: Count checklist tasks. | 工作效率：Count checklist tasks / 僅在瀏覽器本機規劃或檢視工作。操作：Count checklist tasks. |
| 402 | Count completed tasks | Plan or review work locally: Count completed tasks. | 工作效率：Count completed tasks / 僅在瀏覽器本機規劃或檢視工作。操作：Count completed tasks. |
| 403 | Count open tasks | Plan or review work locally: Count open tasks. | 工作效率：Count open tasks / 僅在瀏覽器本機規劃或檢視工作。操作：Count open tasks. |
| 404 | Checklist completion percentage | Plan or review work locally: Checklist completion percentage. | 工作效率：Checklist completion percentage / 僅在瀏覽器本機規劃或檢視工作。操作：Checklist completion percentage. |
| 405 | List open tasks | Plan or review work locally: List open tasks. | 工作效率：List open tasks / 僅在瀏覽器本機規劃或檢視工作。操作：List open tasks. |
| 406 | List completed tasks | Plan or review work locally: List completed tasks. | 工作效率：List completed tasks / 僅在瀏覽器本機規劃或檢視工作。操作：List completed tasks. |
| 407 | Mark all tasks complete | Plan or review work locally: Mark all tasks complete. | 工作效率：Mark all tasks complete / 僅在瀏覽器本機規劃或檢視工作。操作：Mark all tasks complete. |
| 408 | Reopen all tasks | Plan or review work locally: Reopen all tasks. | 工作效率：Reopen all tasks / 僅在瀏覽器本機規劃或檢視工作。操作：Reopen all tasks. |
| 409 | Normalize checklist bullets | Plan or review work locally: Normalize checklist bullets. | 工作效率：Normalize checklist bullets / 僅在瀏覽器本機規劃或檢視工作。操作：Normalize checklist bullets. |
| 410 | Number open tasks | Plan or review work locally: Number open tasks. | 工作效率：Number open tasks / 僅在瀏覽器本機規劃或檢視工作。操作：Number open tasks. |
| 411 | Count priority tags | Plan or review work locally: Count priority tags. | 工作效率：Count priority tags / 僅在瀏覽器本機規劃或檢視工作。操作：Count priority tags. |
| 412 | Extract @mentions | Plan or review work locally: Extract @mentions. | 工作效率：Extract @mentions / 僅在瀏覽器本機規劃或檢視工作。操作：Extract @mentions. |
| 413 | Extract hashtag tags | Plan or review work locally: Extract hashtag tags. | 工作效率：Extract hashtag tags / 僅在瀏覽器本機規劃或檢視工作。操作：Extract hashtag tags. |
| 414 | Remove duplicate planning lines | Plan or review work locally: Remove duplicate planning lines. | 工作效率：Remove duplicate planning lines / 僅在瀏覽器本機規劃或檢視工作。操作：Remove duplicate planning lines. |
| 415 | Sort planning lines alphabetically | Plan or review work locally: Sort planning lines alphabetically. | 工作效率：Sort planning lines alphabetically / 僅在瀏覽器本機規劃或檢視工作。操作：Sort planning lines alphabetically. |
| 416 | Reverse planning line order | Plan or review work locally: Reverse planning line order. | 工作效率：Reverse planning line order / 僅在瀏覽器本機規劃或檢視工作。操作：Reverse planning line order. |
| 417 | Number planning lines | Plan or review work locally: Number planning lines. | 工作效率：Number planning lines / 僅在瀏覽器本機規劃或檢視工作。操作：Number planning lines. |
| 418 | Convert lines to bullets | Plan or review work locally: Convert lines to bullets. | 工作效率：Convert lines to bullets / 僅在瀏覽器本機規劃或檢視工作。操作：Convert lines to bullets. |
| 419 | Convert lines to unchecked tasks | Plan or review work locally: Convert lines to unchecked tasks. | 工作效率：Convert lines to unchecked tasks / 僅在瀏覽器本機規劃或檢視工作。操作：Convert lines to unchecked tasks. |
| 420 | Title-case planning lines | Plan or review work locally: Title-case planning lines. | 工作效率：Title-case planning lines / 僅在瀏覽器本機規劃或檢視工作。操作：Title-case planning lines. |
| 421 | Count agenda items | Plan or review work locally: Count agenda items. | 工作效率：Count agenda items / 僅在瀏覽器本機規劃或檢視工作。操作：Count agenda items. |
| 422 | Number agenda items | Plan or review work locally: Number agenda items. | 工作效率：Number agenda items / 僅在瀏覽器本機規劃或檢視工作。操作：Number agenda items. |
| 423 | Sum agenda minute values | Plan or review work locally: Sum agenda minute values. | 工作效率：Sum agenda minute values / 僅在瀏覽器本機規劃或檢視工作。操作：Sum agenda minute values. |
| 424 | Extract agenda minute estimates | Plan or review work locally: Extract agenda minute estimates. | 工作效率：Extract agenda minute estimates / 僅在瀏覽器本機規劃或檢視工作。操作：Extract agenda minute estimates. |
| 425 | Remove time estimates from agenda lines | Plan or review work locally: Remove time estimates from agenda lines. | 工作效率：Remove time estimates from agenda lines / 僅在瀏覽器本機規劃或檢視工作。操作：Remove time estimates from agenda lines. |
| 426 | Turn lines into meeting note headings | Plan or review work locally: Turn lines into meeting note headings. | 工作效率：Turn lines into meeting note headings / 僅在瀏覽器本機規劃或檢視工作。操作：Turn lines into meeting note headings. |
| 427 | Extract lines mentioning actions | Plan or review work locally: Extract lines mentioning actions. | 工作效率：Extract lines mentioning actions / 僅在瀏覽器本機規劃或檢視工作。操作：Extract lines mentioning actions. |
| 428 | Extract decision lines | Plan or review work locally: Extract decision lines. | 工作效率：Extract decision lines / 僅在瀏覽器本機規劃或檢視工作。操作：Extract decision lines. |
| 429 | Extract question lines | Plan or review work locally: Extract question lines. | 工作效率：Extract question lines / 僅在瀏覽器本機規劃或檢視工作。操作：Extract question lines. |
| 430 | Count meeting note words | Plan or review work locally: Count meeting note words. | 工作效率：Count meeting note words / 僅在瀏覽器本機規劃或檢視工作。操作：Count meeting note words. |
| 431 | Estimate reading time in minutes | Plan or review work locally: Estimate reading time in minutes. | 工作效率：Estimate reading time in minutes / 僅在瀏覽器本機規劃或檢視工作。操作：Estimate reading time in minutes. |
| 432 | Estimate 25-minute focus blocks | Plan or review work locally: Estimate 25-minute focus blocks. | 工作效率：Estimate 25-minute focus blocks / 僅在瀏覽器本機規劃或檢視工作。操作：Estimate 25-minute focus blocks. |
| 433 | Calculate Pomodoro cycles from task count | Plan or review work locally: Calculate Pomodoro cycles from task count. | 工作效率：Calculate Pomodoro cycles from task count / 僅在瀏覽器本機規劃或檢視工作。操作：Calculate Pomodoro cycles from task count. |
| 434 | Sum HH:MM durations | Plan or review work locally: Sum HH:MM durations. | 工作效率：Sum HH:MM durations / 僅在瀏覽器本機規劃或檢視工作。操作：Sum HH:MM durations. |
| 435 | Convert HH:MM values to decimal hours | Plan or review work locally: Convert HH:MM values to decimal hours. | 工作效率：Convert HH:MM values to decimal hours / 僅在瀏覽器本機規劃或檢視工作。操作：Convert HH:MM values to decimal hours. |
| 436 | Round minutes to nearest 15 | Plan or review work locally: Round minutes to nearest 15. | 工作效率：Round minutes to nearest 15 / 僅在瀏覽器本機規劃或檢視工作。操作：Round minutes to nearest 15. |
| 437 | Count Markdown headings | Plan or review work locally: Count Markdown headings. | 工作效率：Count Markdown headings / 僅在瀏覽器本機規劃或檢視工作。操作：Count Markdown headings. |
| 438 | Count Markdown list items | Plan or review work locally: Count Markdown list items. | 工作效率：Count Markdown list items / 僅在瀏覽器本機規劃或檢視工作。操作：Count Markdown list items. |
| 439 | Count Markdown checkboxes | Plan or review work locally: Count Markdown checkboxes. | 工作效率：Count Markdown checkboxes / 僅在瀏覽器本機規劃或檢視工作。操作：Count Markdown checkboxes. |
| 440 | List Markdown link targets | Plan or review work locally: List Markdown link targets. | 工作效率：List Markdown link targets / 僅在瀏覽器本機規劃或檢視工作。操作：List Markdown link targets. |
| 441 | List Markdown image targets | Plan or review work locally: List Markdown image targets. | 工作效率：List Markdown image targets / 僅在瀏覽器本機規劃或檢視工作。操作：List Markdown image targets. |
| 442 | Build Markdown outline | Plan or review work locally: Build Markdown outline. | 工作效率：Build Markdown outline / 僅在瀏覽器本機規劃或檢視工作。操作：Build Markdown outline. |
| 443 | Count sentences | Plan or review work locally: Count sentences. | 工作效率：Count sentences / 僅在瀏覽器本機規劃或檢視工作。操作：Count sentences. |
| 444 | Count paragraphs | Plan or review work locally: Count paragraphs. | 工作效率：Count paragraphs / 僅在瀏覽器本機規劃或檢視工作。操作：Count paragraphs. |
| 445 | List planning line lengths | Plan or review work locally: List planning line lengths. | 工作效率：List planning line lengths / 僅在瀏覽器本機規劃或檢視工作。操作：List planning line lengths. |
| 446 | Find longest planning line | Plan or review work locally: Find longest planning line. | 工作效率：Find longest planning line / 僅在瀏覽器本機規劃或檢視工作。操作：Find longest planning line. |
| 447 | Find shortest planning line | Plan or review work locally: Find shortest planning line. | 工作效率：Find shortest planning line / 僅在瀏覽器本機規劃或檢視工作。操作：Find shortest planning line. |
| 448 | Find common action verbs | Plan or review work locally: Find common action verbs. | 工作效率：Find common action verbs / 僅在瀏覽器本機規劃或檢視工作。操作：Find common action verbs. |
| 449 | Find ISO due dates | Plan or review work locally: Find ISO due dates. | 工作效率：Find ISO due dates / 僅在瀏覽器本機規劃或檢視工作。操作：Find ISO due dates. |
| 450 | Sum hour estimates | Plan or review work locally: Sum hour estimates. | 工作效率：Sum hour estimates / 僅在瀏覽器本機規劃或檢視工作。操作：Sum hour estimates. |
| 451 | Check SVG root element | Inspect or edit vector graphics locally: Check SVG root element. | 圖像與繪圖：Check SVG root element / 僅在本機瀏覽器檢視或編輯向量圖形，操作：Check SVG root element. |
| 452 | Count SVG elements | Inspect or edit vector graphics locally: Count SVG elements. | 圖像與繪圖：Count SVG elements / 僅在本機瀏覽器檢視或編輯向量圖形，操作：Count SVG elements. |
| 453 | Count rectangles | Inspect or edit vector graphics locally: Count rectangles. | 圖像與繪圖：Count rectangles / 僅在本機瀏覽器檢視或編輯向量圖形，操作：Count rectangles. |
| 454 | Count circles | Inspect or edit vector graphics locally: Count circles. | 圖像與繪圖：Count circles / 僅在本機瀏覽器檢視或編輯向量圖形，操作：Count circles. |
| 455 | Count ellipses | Inspect or edit vector graphics locally: Count ellipses. | 圖像與繪圖：Count ellipses / 僅在本機瀏覽器檢視或編輯向量圖形，操作：Count ellipses. |
| 456 | Count lines | Inspect or edit vector graphics locally: Count lines. | 圖像與繪圖：Count lines / 僅在本機瀏覽器檢視或編輯向量圖形，操作：Count lines. |
| 457 | Count polygons | Inspect or edit vector graphics locally: Count polygons. | 圖像與繪圖：Count polygons / 僅在本機瀏覽器檢視或編輯向量圖形，操作：Count polygons. |
| 458 | Count polylines | Inspect or edit vector graphics locally: Count polylines. | 圖像與繪圖：Count polylines / 僅在本機瀏覽器檢視或編輯向量圖形，操作：Count polylines. |
| 459 | Count paths | Inspect or edit vector graphics locally: Count paths. | 圖像與繪圖：Count paths / 僅在本機瀏覽器檢視或編輯向量圖形，操作：Count paths. |
| 460 | Count text elements | Inspect or edit vector graphics locally: Count text elements. | 圖像與繪圖：Count text elements / 僅在本機瀏覽器檢視或編輯向量圖形，操作：Count text elements. |
| 461 | Count groups | Inspect or edit vector graphics locally: Count groups. | 圖像與繪圖：Count groups / 僅在本機瀏覽器檢視或編輯向量圖形，操作：Count groups. |
| 462 | Count gradients | Inspect or edit vector graphics locally: Count gradients. | 圖像與繪圖：Count gradients / 僅在本機瀏覽器檢視或編輯向量圖形，操作：Count gradients. |
| 463 | Count filter elements | Inspect or edit vector graphics locally: Count filter elements. | 圖像與繪圖：Count filter elements / 僅在本機瀏覽器檢視或編輯向量圖形，操作：Count filter elements. |
| 464 | Count embedded image elements | Inspect or edit vector graphics locally: Count embedded image elements. | 圖像與繪圖：Count embedded image elements / 僅在本機瀏覽器檢視或編輯向量圖形，操作：Count embedded image elements. |
| 465 | Read viewBox | Inspect or edit vector graphics locally: Read viewBox. | 圖像與繪圖：Read viewBox / 僅在本機瀏覽器檢視或編輯向量圖形，操作：Read viewBox. |
| 466 | List width attributes | Inspect or edit vector graphics locally: List width attributes. | 圖像與繪圖：List width attributes / 僅在本機瀏覽器檢視或編輯向量圖形，操作：List width attributes. |
| 467 | List height attributes | Inspect or edit vector graphics locally: List height attributes. | 圖像與繪圖：List height attributes / 僅在本機瀏覽器檢視或編輯向量圖形，操作：List height attributes. |
| 468 | Calculate viewBox aspect ratio | Inspect or edit vector graphics locally: Calculate viewBox aspect ratio. | 圖像與繪圖：Calculate viewBox aspect ratio / 僅在本機瀏覽器檢視或編輯向量圖形，操作：Calculate viewBox aspect ratio. |
| 469 | List element IDs | Inspect or edit vector graphics locally: List element IDs. | 圖像與繪圖：List element IDs / 僅在本機瀏覽器檢視或編輯向量圖形，操作：List element IDs. |
| 470 | List class attributes | Inspect or edit vector graphics locally: List class attributes. | 圖像與繪圖：List class attributes / 僅在本機瀏覽器檢視或編輯向量圖形，操作：List class attributes. |
| 471 | List fill values | Inspect or edit vector graphics locally: List fill values. | 圖像與繪圖：List fill values / 僅在本機瀏覽器檢視或編輯向量圖形，操作：List fill values. |
| 472 | List stroke values | Inspect or edit vector graphics locally: List stroke values. | 圖像與繪圖：List stroke values / 僅在本機瀏覽器檢視或編輯向量圖形，操作：List stroke values. |
| 473 | List hex colors | Inspect or edit vector graphics locally: List hex colors. | 圖像與繪圖：List hex colors / 僅在本機瀏覽器檢視或編輯向量圖形，操作：List hex colors. |
| 474 | Extract path data | Inspect or edit vector graphics locally: Extract path data. | 圖像與繪圖：Extract path data / 僅在本機瀏覽器檢視或編輯向量圖形，操作：Extract path data. |
| 475 | Count SVG path commands | Inspect or edit vector graphics locally: Count SVG path commands. | 圖像與繪圖：Count SVG path commands / 僅在本機瀏覽器檢視或編輯向量圖形，操作：Count SVG path commands. |
| 476 | List path data lengths | Inspect or edit vector graphics locally: List path data lengths. | 圖像與繪圖：List path data lengths / 僅在本機瀏覽器檢視或編輯向量圖形，操作：List path data lengths. |
| 477 | Extract SVG text content | Inspect or edit vector graphics locally: Extract SVG text content. | 圖像與繪圖：Extract SVG text content / 僅在本機瀏覽器檢視或編輯向量圖形，操作：Extract SVG text content. |
| 478 | Extract SVG title | Inspect or edit vector graphics locally: Extract SVG title. | 圖像與繪圖：Extract SVG title / 僅在本機瀏覽器檢視或編輯向量圖形，操作：Extract SVG title. |
| 479 | Extract SVG description | Inspect or edit vector graphics locally: Extract SVG description. | 圖像與繪圖：Extract SVG description / 僅在本機瀏覽器檢視或編輯向量圖形，操作：Extract SVG description. |
| 480 | Remove XML comments | Inspect or edit vector graphics locally: Remove XML comments. | 圖像與繪圖：Remove XML comments / 僅在本機瀏覽器檢視或編輯向量圖形，操作：Remove XML comments. |
| 481 | Remove metadata elements | Inspect or edit vector graphics locally: Remove metadata elements. | 圖像與繪圖：Remove metadata elements / 僅在本機瀏覽器檢視或編輯向量圖形，操作：Remove metadata elements. |
| 482 | Remove script elements | Inspect or edit vector graphics locally: Remove script elements. | 圖像與繪圖：Remove script elements / 僅在本機瀏覽器檢視或編輯向量圖形，操作：Remove script elements. |
| 483 | Remove inline event attributes | Inspect or edit vector graphics locally: Remove inline event attributes. | 圖像與繪圖：Remove inline event attributes / 僅在本機瀏覽器檢視或編輯向量圖形，操作：Remove inline event attributes. |
| 484 | Remove external href attributes | Inspect or edit vector graphics locally: Remove external href attributes. | 圖像與繪圖：Remove external href attributes / 僅在本機瀏覽器檢視或編輯向量圖形，操作：Remove external href attributes. |
| 485 | Encode SVG as data URI | Inspect or edit vector graphics locally: Encode SVG as data URI. | 圖像與繪圖：Encode SVG as data URI / 僅在本機瀏覽器檢視或編輯向量圖形，操作：Encode SVG as data URI. |
| 486 | Decode SVG data URI | Inspect or edit vector graphics locally: Decode SVG data URI. | 圖像與繪圖：Decode SVG data URI / 僅在本機瀏覽器檢視或編輯向量圖形，操作：Decode SVG data URI. |
| 487 | Minify SVG whitespace | Inspect or edit vector graphics locally: Minify SVG whitespace. | 圖像與繪圖：Minify SVG whitespace / 僅在本機瀏覽器檢視或編輯向量圖形，操作：Minify SVG whitespace. |
| 488 | Normalize SVG line endings | Inspect or edit vector graphics locally: Normalize SVG line endings. | 圖像與繪圖：Normalize SVG line endings / 僅在本機瀏覽器檢視或編輯向量圖形，操作：Normalize SVG line endings. |
| 489 | Add SVG namespace when missing | Inspect or edit vector graphics locally: Add SVG namespace when missing. | 圖像與繪圖：Add SVG namespace when missing / 僅在本機瀏覽器檢視或編輯向量圖形，操作：Add SVG namespace when missing. |
| 490 | Remove empty group elements | Inspect or edit vector graphics locally: Remove empty group elements. | 圖像與繪圖：Remove empty group elements / 僅在本機瀏覽器檢視或編輯向量圖形，操作：Remove empty group elements. |
| 491 | Remove empty text elements | Inspect or edit vector graphics locally: Remove empty text elements. | 圖像與繪圖：Remove empty text elements / 僅在本機瀏覽器檢視或編輯向量圖形，操作：Remove empty text elements. |
| 492 | Self-close line-break-like empty tags | Inspect or edit vector graphics locally: Self-close line-break-like empty tags. | 圖像與繪圖：Self-close line-break-like empty tags / 僅在本機瀏覽器檢視或編輯向量圖形，操作：Self-close line-break-like empty tags. |
| 493 | Count duplicate IDs | Inspect or edit vector graphics locally: Count duplicate IDs. | 圖像與繪圖：Count duplicate IDs / 僅在本機瀏覽器檢視或編輯向量圖形，操作：Count duplicate IDs. |
| 494 | List all IDs with occurrence counts | Inspect or edit vector graphics locally: List all IDs with occurrence counts. | 圖像與繪圖：List all IDs with occurrence counts / 僅在本機瀏覽器檢視或編輯向量圖形，操作：List all IDs with occurrence counts. |
| 495 | List fragment references | Inspect or edit vector graphics locally: List fragment references. | 圖像與繪圖：List fragment references / 僅在本機瀏覽器檢視或編輯向量圖形，操作：List fragment references. |
| 496 | List accessibility labels | Inspect or edit vector graphics locally: List accessibility labels. | 圖像與繪圖：List accessibility labels / 僅在本機瀏覽器檢視或編輯向量圖形，操作：List accessibility labels. |
| 497 | List ARIA roles | Inspect or edit vector graphics locally: List ARIA roles. | 圖像與繪圖：List ARIA roles / 僅在本機瀏覽器檢視或編輯向量圖形，操作：List ARIA roles. |
| 498 | Check for title element | Inspect or edit vector graphics locally: Check for title element. | 圖像與繪圖：Check for title element / 僅在本機瀏覽器檢視或編輯向量圖形，操作：Check for title element. |
| 499 | Check for description element | Inspect or edit vector graphics locally: Check for description element. | 圖像與繪圖：Check for description element / 僅在本機瀏覽器檢視或編輯向量圖形，操作：Check for description element. |
| 500 | List root SVG attributes | Inspect or edit vector graphics locally: List root SVG attributes. | 圖像與繪圖：List root SVG attributes / 僅在本機瀏覽器檢視或編輯向量圖形，操作：List root SVG attributes. |
| 501 | Count subtitle cues | Inspect or transform subtitle media text locally: Count subtitle cues. | 音訊與媒體：Count subtitle cues / 僅在本機瀏覽器處理字幕與媒體文字，操作：Count subtitle cues. |
| 502 | Extract caption text | Inspect or transform subtitle media text locally: Extract caption text. | 音訊與媒體：Extract caption text / 僅在本機瀏覽器處理字幕與媒體文字，操作：Extract caption text. |
| 503 | Count caption words | Inspect or transform subtitle media text locally: Count caption words. | 音訊與媒體：Count caption words / 僅在本機瀏覽器處理字幕與媒體文字，操作：Count caption words. |
| 504 | Count caption characters | Inspect or transform subtitle media text locally: Count caption characters. | 音訊與媒體：Count caption characters / 僅在本機瀏覽器處理字幕與媒體文字，操作：Count caption characters. |
| 505 | Count caption lines | Inspect or transform subtitle media text locally: Count caption lines. | 音訊與媒體：Count caption lines / 僅在本機瀏覽器處理字幕與媒體文字，操作：Count caption lines. |
| 506 | Show first cue | Inspect or transform subtitle media text locally: Show first cue. | 音訊與媒體：Show first cue / 僅在本機瀏覽器處理字幕與媒體文字，操作：Show first cue. |
| 507 | Show last cue | Inspect or transform subtitle media text locally: Show last cue. | 音訊與媒體：Show last cue / 僅在本機瀏覽器處理字幕與媒體文字，操作：Show last cue. |
| 508 | Sum cue durations in seconds | Inspect or transform subtitle media text locally: Sum cue durations in seconds. | 音訊與媒體：Sum cue durations in seconds / 僅在本機瀏覽器處理字幕與媒體文字，操作：Sum cue durations in seconds. |
| 509 | Average cue duration seconds | Inspect or transform subtitle media text locally: Average cue duration seconds. | 音訊與媒體：Average cue duration seconds / 僅在本機瀏覽器處理字幕與媒體文字，操作：Average cue duration seconds. |
| 510 | Longest cue duration seconds | Inspect or transform subtitle media text locally: Longest cue duration seconds. | 音訊與媒體：Longest cue duration seconds / 僅在本機瀏覽器處理字幕與媒體文字，操作：Longest cue duration seconds. |
| 511 | Shortest cue duration seconds | Inspect or transform subtitle media text locally: Shortest cue duration seconds. | 音訊與媒體：Shortest cue duration seconds / 僅在本機瀏覽器處理字幕與媒體文字，操作：Shortest cue duration seconds. |
| 512 | Convert SRT to WebVTT | Inspect or transform subtitle media text locally: Convert SRT to WebVTT. | 音訊與媒體：Convert SRT to WebVTT / 僅在本機瀏覽器處理字幕與媒體文字，操作：Convert SRT to WebVTT. |
| 513 | Convert WebVTT to SRT | Inspect or transform subtitle media text locally: Convert WebVTT to SRT. | 音訊與媒體：Convert WebVTT to SRT / 僅在本機瀏覽器處理字幕與媒體文字，操作：Convert WebVTT to SRT. |
| 514 | Renumber subtitle cues | Inspect or transform subtitle media text locally: Renumber subtitle cues. | 音訊與媒體：Renumber subtitle cues / 僅在本機瀏覽器處理字幕與媒體文字，操作：Renumber subtitle cues. |
| 515 | Sort cues by start time | Inspect or transform subtitle media text locally: Sort cues by start time. | 音訊與媒體：Sort cues by start time / 僅在本機瀏覽器處理字幕與媒體文字，操作：Sort cues by start time. |
| 516 | Remove consecutive duplicate captions | Inspect or transform subtitle media text locally: Remove consecutive duplicate captions. | 音訊與媒體：Remove consecutive duplicate captions / 僅在本機瀏覽器處理字幕與媒體文字，操作：Remove consecutive duplicate captions. |
| 517 | Remove markup from caption text | Inspect or transform subtitle media text locally: Remove markup from caption text. | 音訊與媒體：Remove markup from caption text / 僅在本機瀏覽器處理字幕與媒體文字，操作：Remove markup from caption text. |
| 518 | Escape HTML characters in captions | Inspect or transform subtitle media text locally: Escape HTML characters in captions. | 音訊與媒體：Escape HTML characters in captions / 僅在本機瀏覽器處理字幕與媒體文字，操作：Escape HTML characters in captions. |
| 519 | Wrap caption lines at 80 chars | Inspect or transform subtitle media text locally: Wrap caption lines at 80 chars. | 音訊與媒體：Wrap caption lines at 80 chars / 僅在本機瀏覽器處理字幕與媒體文字，操作：Wrap caption lines at 80 chars. |
| 520 | Collapse each cue to one line | Inspect or transform subtitle media text locally: Collapse each cue to one line. | 音訊與媒體：Collapse each cue to one line / 僅在本機瀏覽器處理字幕與媒體文字，操作：Collapse each cue to one line. |
| 521 | Uppercase caption text | Inspect or transform subtitle media text locally: Uppercase caption text. | 音訊與媒體：Uppercase caption text / 僅在本機瀏覽器處理字幕與媒體文字，操作：Uppercase caption text. |
| 522 | Lowercase caption text | Inspect or transform subtitle media text locally: Lowercase caption text. | 音訊與媒體：Lowercase caption text / 僅在本機瀏覽器處理字幕與媒體文字，操作：Lowercase caption text. |
| 523 | Sentence-case caption text | Inspect or transform subtitle media text locally: Sentence-case caption text. | 音訊與媒體：Sentence-case caption text / 僅在本機瀏覽器處理字幕與媒體文字，操作：Sentence-case caption text. |
| 524 | Remove empty cues | Inspect or transform subtitle media text locally: Remove empty cues. | 音訊與媒體：Remove empty cues / 僅在本機瀏覽器處理字幕與媒體文字，操作：Remove empty cues. |
| 525 | Remove common sound-effect tags | Inspect or transform subtitle media text locally: Remove common sound-effect tags. | 音訊與媒體：Remove common sound-effect tags / 僅在本機瀏覽器處理字幕與媒體文字，操作：Remove common sound-effect tags. |
| 526 | Remove leading speaker labels | Inspect or transform subtitle media text locally: Remove leading speaker labels. | 音訊與媒體：Remove leading speaker labels / 僅在本機瀏覽器處理字幕與媒體文字，操作：Remove leading speaker labels. |
| 527 | List leading speaker labels | Inspect or transform subtitle media text locally: List leading speaker labels. | 音訊與媒體：List leading speaker labels / 僅在本機瀏覽器處理字幕與媒體文字，操作：List leading speaker labels. |
| 528 | List cues longer than 7 seconds | Inspect or transform subtitle media text locally: List cues longer than 7 seconds. | 音訊與媒體：List cues longer than 7 seconds / 僅在本機瀏覽器處理字幕與媒體文字，操作：List cues longer than 7 seconds. |
| 529 | List cues shorter than 1 second | Inspect or transform subtitle media text locally: List cues shorter than 1 second. | 音訊與媒體：List cues shorter than 1 second / 僅在本機瀏覽器處理字幕與媒體文字，操作：List cues shorter than 1 second. |
| 530 | Find overlapping cues | Inspect or transform subtitle media text locally: Find overlapping cues. | 音訊與媒體：Find overlapping cues / 僅在本機瀏覽器處理字幕與媒體文字，操作：Find overlapping cues. |
| 531 | List gaps between cues | Inspect or transform subtitle media text locally: List gaps between cues. | 音訊與媒體：List gaps between cues / 僅在本機瀏覽器處理字幕與媒體文字，操作：List gaps between cues. |
| 532 | Shift cues forward 1 second | Inspect or transform subtitle media text locally: Shift cues forward 1 second. | 音訊與媒體：Shift cues forward 1 second / 僅在本機瀏覽器處理字幕與媒體文字，操作：Shift cues forward 1 second. |
| 533 | Shift cues backward 1 second | Inspect or transform subtitle media text locally: Shift cues backward 1 second. | 音訊與媒體：Shift cues backward 1 second / 僅在本機瀏覽器處理字幕與媒體文字，操作：Shift cues backward 1 second. |
| 534 | List cue start times | Inspect or transform subtitle media text locally: List cue start times. | 音訊與媒體：List cue start times / 僅在本機瀏覽器處理字幕與媒體文字，操作：List cue start times. |
| 535 | List cue end times | Inspect or transform subtitle media text locally: List cue end times. | 音訊與媒體：List cue end times / 僅在本機瀏覽器處理字幕與媒體文字，操作：List cue end times. |
| 536 | Convert timestamps to SRT comma milliseconds | Inspect or transform subtitle media text locally: Convert timestamps to SRT comma milliseconds. | 音訊與媒體：Convert timestamps to SRT comma milliseconds / 僅在本機瀏覽器處理字幕與媒體文字，操作：Convert timestamps to SRT comma milliseconds. |
| 537 | Convert timestamps to VTT dot milliseconds | Inspect or transform subtitle media text locally: Convert timestamps to VTT dot milliseconds. | 音訊與媒體：Convert timestamps to VTT dot milliseconds / 僅在本機瀏覽器處理字幕與媒體文字，操作：Convert timestamps to VTT dot milliseconds. |
| 538 | Find maximum caption line length | Inspect or transform subtitle media text locally: Find maximum caption line length. | 音訊與媒體：Find maximum caption line length / 僅在本機瀏覽器處理字幕與媒體文字，操作：Find maximum caption line length. |
| 539 | Find caption lines over 42 characters | Inspect or transform subtitle media text locally: Find caption lines over 42 characters. | 音訊與媒體：Find caption lines over 42 characters / 僅在本機瀏覽器處理字幕與媒體文字，操作：Find caption lines over 42 characters. |
| 540 | Estimate characters per second per cue | Inspect or transform subtitle media text locally: Estimate characters per second per cue. | 音訊與媒體：Estimate characters per second per cue / 僅在本機瀏覽器處理字幕與媒體文字，操作：Estimate characters per second per cue. |
| 541 | Estimate caption words per minute | Inspect or transform subtitle media text locally: Estimate caption words per minute. | 音訊與媒體：Estimate caption words per minute / 僅在本機瀏覽器處理字幕與媒體文字，操作：Estimate caption words per minute. |
| 542 | Find final timeline timestamp | Inspect or transform subtitle media text locally: Find final timeline timestamp. | 音訊與媒體：Find final timeline timestamp / 僅在本機瀏覽器處理字幕與媒體文字，操作：Find final timeline timestamp. |
| 543 | Find first timeline timestamp | Inspect or transform subtitle media text locally: Find first timeline timestamp. | 音訊與媒體：Find first timeline timestamp / 僅在本機瀏覽器處理字幕與媒體文字，操作：Find first timeline timestamp. |
| 544 | Report each cue duration | Inspect or transform subtitle media text locally: Report each cue duration. | 音訊與媒體：Report each cue duration / 僅在本機瀏覽器處理字幕與媒體文字，操作：Report each cue duration. |
| 545 | List cue numbers and text previews | Inspect or transform subtitle media text locally: List cue numbers and text previews. | 音訊與媒體：List cue numbers and text previews / 僅在本機瀏覽器處理字幕與媒體文字，操作：List cue numbers and text previews. |
| 546 | Find cues without ending punctuation | Inspect or transform subtitle media text locally: Find cues without ending punctuation. | 音訊與媒體：Find cues without ending punctuation / 僅在本機瀏覽器處理字幕與媒體文字，操作：Find cues without ending punctuation. |
| 547 | List repeated caption texts | Inspect or transform subtitle media text locally: List repeated caption texts. | 音訊與媒體：List repeated caption texts / 僅在本機瀏覽器處理字幕與媒體文字，操作：List repeated caption texts. |
| 548 | Export plain transcript | Inspect or transform subtitle media text locally: Export plain transcript. | 音訊與媒體：Export plain transcript / 僅在本機瀏覽器處理字幕與媒體文字，操作：Export plain transcript. |
| 549 | Check WebVTT header | Inspect or transform subtitle media text locally: Check WebVTT header. | 音訊與媒體：Check WebVTT header / 僅在本機瀏覽器處理字幕與媒體文字，操作：Check WebVTT header. |
| 550 | Detect SRT or WebVTT cues | Inspect or transform subtitle media text locally: Detect SRT or WebVTT cues. | 音訊與媒體：Detect SRT or WebVTT cues / 僅在本機瀏覽器處理字幕與媒體文字，操作：Detect SRT or WebVTT cues. |
| 551 | Celsius to Fahrenheit | Calculate a science quantity locally: Celsius to Fahrenheit. | 科學工具：Celsius to Fahrenheit / 在本機計算科學單位或物理量，操作：Celsius to Fahrenheit. |
| 552 | Fahrenheit to Celsius | Calculate a science quantity locally: Fahrenheit to Celsius. | 科學工具：Fahrenheit to Celsius / 在本機計算科學單位或物理量，操作：Fahrenheit to Celsius. |
| 553 | Celsius to kelvin | Calculate a science quantity locally: Celsius to kelvin. | 科學工具：Celsius to kelvin / 在本機計算科學單位或物理量，操作：Celsius to kelvin. |
| 554 | Kelvin to Celsius | Calculate a science quantity locally: Kelvin to Celsius. | 科學工具：Kelvin to Celsius / 在本機計算科學單位或物理量，操作：Kelvin to Celsius. |
| 555 | Kilograms to pounds | Calculate a science quantity locally: Kilograms to pounds. | 科學工具：Kilograms to pounds / 在本機計算科學單位或物理量，操作：Kilograms to pounds. |
| 556 | Pounds to kilograms | Calculate a science quantity locally: Pounds to kilograms. | 科學工具：Pounds to kilograms / 在本機計算科學單位或物理量，操作：Pounds to kilograms. |
| 557 | Kilometers to miles | Calculate a science quantity locally: Kilometers to miles. | 科學工具：Kilometers to miles / 在本機計算科學單位或物理量，操作：Kilometers to miles. |
| 558 | Miles to kilometers | Calculate a science quantity locally: Miles to kilometers. | 科學工具：Miles to kilometers / 在本機計算科學單位或物理量，操作：Miles to kilometers. |
| 559 | Meters to feet | Calculate a science quantity locally: Meters to feet. | 科學工具：Meters to feet / 在本機計算科學單位或物理量，操作：Meters to feet. |
| 560 | Feet to meters | Calculate a science quantity locally: Feet to meters. | 科學工具：Feet to meters / 在本機計算科學單位或物理量，操作：Feet to meters. |
| 561 | Liters to US gallons | Calculate a science quantity locally: Liters to US gallons. | 科學工具：Liters to US gallons / 在本機計算科學單位或物理量，操作：Liters to US gallons. |
| 562 | US gallons to liters | Calculate a science quantity locally: US gallons to liters. | 科學工具：US gallons to liters / 在本機計算科學單位或物理量，操作：US gallons to liters. |
| 563 | Pascals to bar | Calculate a science quantity locally: Pascals to bar. | 科學工具：Pascals to bar / 在本機計算科學單位或物理量，操作：Pascals to bar. |
| 564 | Bar to pascals | Calculate a science quantity locally: Bar to pascals. | 科學工具：Bar to pascals / 在本機計算科學單位或物理量，操作：Bar to pascals. |
| 565 | Kilopascals to psi | Calculate a science quantity locally: Kilopascals to psi. | 科學工具：Kilopascals to psi / 在本機計算科學單位或物理量，操作：Kilopascals to psi. |
| 566 | Psi to kilopascals | Calculate a science quantity locally: Psi to kilopascals. | 科學工具：Psi to kilopascals / 在本機計算科學單位或物理量，操作：Psi to kilopascals. |
| 567 | Joules to small calories | Calculate a science quantity locally: Joules to small calories. | 科學工具：Joules to small calories / 在本機計算科學單位或物理量，操作：Joules to small calories. |
| 568 | Small calories to joules | Calculate a science quantity locally: Small calories to joules. | 科學工具：Small calories to joules / 在本機計算科學單位或物理量，操作：Small calories to joules. |
| 569 | Kilowatt-hours to megajoules | Calculate a science quantity locally: Kilowatt-hours to megajoules. | 科學工具：Kilowatt-hours to megajoules / 在本機計算科學單位或物理量，操作：Kilowatt-hours to megajoules. |
| 570 | Megajoules to kilowatt-hours | Calculate a science quantity locally: Megajoules to kilowatt-hours. | 科學工具：Megajoules to kilowatt-hours / 在本機計算科學單位或物理量，操作：Megajoules to kilowatt-hours. |
| 571 | Watts to mechanical horsepower | Calculate a science quantity locally: Watts to mechanical horsepower. | 科學工具：Watts to mechanical horsepower / 在本機計算科學單位或物理量，操作：Watts to mechanical horsepower. |
| 572 | Mechanical horsepower to watts | Calculate a science quantity locally: Mechanical horsepower to watts. | 科學工具：Mechanical horsepower to watts / 在本機計算科學單位或物理量，操作：Mechanical horsepower to watts. |
| 573 | Meters per second to km/h | Calculate a science quantity locally: Meters per second to km/h. | 科學工具：Meters per second to km/h / 在本機計算科學單位或物理量，操作：Meters per second to km/h. |
| 574 | Km/h to meters per second | Calculate a science quantity locally: Km/h to meters per second. | 科學工具：Km/h to meters per second / 在本機計算科學單位或物理量，操作：Km/h to meters per second. |
| 575 | Miles per hour to m/s | Calculate a science quantity locally: Miles per hour to m/s. | 科學工具：Miles per hour to m/s / 在本機計算科學單位或物理量，操作：Miles per hour to m/s. |
| 576 | Meters per second to mph | Calculate a science quantity locally: Meters per second to mph. | 科學工具：Meters per second to mph / 在本機計算科學單位或物理量，操作：Meters per second to mph. |
| 577 | Newtons to pound-force | Calculate a science quantity locally: Newtons to pound-force. | 科學工具：Newtons to pound-force / 在本機計算科學單位或物理量，操作：Newtons to pound-force. |
| 578 | Pound-force to newtons | Calculate a science quantity locally: Pound-force to newtons. | 科學工具：Pound-force to newtons / 在本機計算科學單位或物理量，操作：Pound-force to newtons. |
| 579 | Moles to molecule count | Calculate a science quantity locally: Moles to molecule count. | 科學工具：Moles to molecule count / 在本機計算科學單位或物理量，操作：Moles to molecule count. |
| 580 | Molecule count to moles | Calculate a science quantity locally: Molecule count to moles. | 科學工具：Molecule count to moles / 在本機計算科學單位或物理量，操作：Molecule count to moles. |
| 581 | pH to hydrogen ion molarity | Calculate a science quantity locally: pH to hydrogen ion molarity. | 科學工具：pH to hydrogen ion molarity / 在本機計算科學單位或物理量，操作：pH to hydrogen ion molarity. |
| 582 | Hydrogen ion molarity to pH | Calculate a science quantity locally: Hydrogen ion molarity to pH. | 科學工具：Hydrogen ion molarity to pH / 在本機計算科學單位或物理量，操作：Hydrogen ion molarity to pH. |
| 583 | Frequency to period seconds | Calculate a science quantity locally: Frequency to period seconds. | 科學工具：Frequency to period seconds / 在本機計算科學單位或物理量，操作：Frequency to period seconds. |
| 584 | Period seconds to frequency | Calculate a science quantity locally: Period seconds to frequency. | 科學工具：Period seconds to frequency / 在本機計算科學單位或物理量，操作：Period seconds to frequency. |
| 585 | Frequency to wavelength in meters | Calculate a science quantity locally: Frequency to wavelength in meters. | 科學工具：Frequency to wavelength in meters / 在本機計算科學單位或物理量，操作：Frequency to wavelength in meters. |
| 586 | Wavelength to frequency in hertz | Calculate a science quantity locally: Wavelength to frequency in hertz. | 科學工具：Wavelength to frequency in hertz / 在本機計算科學單位或物理量，操作：Wavelength to frequency in hertz. |
| 587 | Remaining fraction after one half-life | Calculate a science quantity locally: Remaining fraction after one half-life. | 科學工具：Remaining fraction after one half-life / 在本機計算科學單位或物理量，操作：Remaining fraction after one half-life. |
| 588 | Decibels to amplitude ratio | Calculate a science quantity locally: Decibels to amplitude ratio. | 科學工具：Decibels to amplitude ratio / 在本機計算科學單位或物理量，操作：Decibels to amplitude ratio. |
| 589 | Amplitude ratio to decibels | Calculate a science quantity locally: Amplitude ratio to decibels. | 科學工具：Amplitude ratio to decibels / 在本機計算科學單位或物理量，操作：Amplitude ratio to decibels. |
| 590 | Decibels to power ratio | Calculate a science quantity locally: Decibels to power ratio. | 科學工具：Decibels to power ratio / 在本機計算科學單位或物理量，操作：Decibels to power ratio. |
| 591 | Power ratio to decibels | Calculate a science quantity locally: Power ratio to decibels. | 科學工具：Power ratio to decibels / 在本機計算科學單位或物理量，操作：Power ratio to decibels. |
| 592 | Photon energy from wavelength nm | Calculate a science quantity locally: Photon energy from wavelength nm. | 科學工具：Photon energy from wavelength nm / 在本機計算科學單位或物理量，操作：Photon energy from wavelength nm. |
| 593 | Mass to Earth weight in newtons | Calculate a science quantity locally: Mass to Earth weight in newtons. | 科學工具：Mass to Earth weight in newtons / 在本機計算科學單位或物理量，操作：Mass to Earth weight in newtons. |
| 594 | Weight in newtons to mass kg | Calculate a science quantity locally: Weight in newtons to mass kg. | 科學工具：Weight in newtons to mass kg / 在本機計算科學單位或物理量，操作：Weight in newtons to mass kg. |
| 595 | Kinetic energy from mass kg and speed m/s | Calculate a science quantity locally: Kinetic energy from mass kg and speed m/s. | 科學工具：Kinetic energy from mass kg and speed m/s / 在本機計算科學單位或物理量，操作：Kinetic energy from mass kg and speed m/s. |
| 596 | Gravitational potential energy m,h | Calculate a science quantity locally: Gravitational potential energy m,h. | 科學工具：Gravitational potential energy m,h / 在本機計算科學單位或物理量，操作：Gravitational potential energy m,h. |
| 597 | Pressure from force N and area m² | Calculate a science quantity locally: Pressure from force N and area m². | 科學工具：Pressure from force N and area m² / 在本機計算科學單位或物理量，操作：Pressure from force N and area m². |
| 598 | Work from force N and distance m | Calculate a science quantity locally: Work from force N and distance m. | 科學工具：Work from force N and distance m / 在本機計算科學單位或物理量，操作：Work from force N and distance m. |
| 599 | Voltage from current and resistance | Calculate a science quantity locally: Voltage from current and resistance. | 科學工具：Voltage from current and resistance / 在本機計算科學單位或物理量，操作：Voltage from current and resistance. |
| 600 | Electric power from voltage and current | Calculate a science quantity locally: Electric power from voltage and current. | 科學工具：Electric power from voltage and current / 在本機計算科學單位或物理量，操作：Electric power from voltage and current. |
| 601 | Count images | Inspect HTML accessibility signals locally: Count images. | 無障礙檢查：Count images / 在本機檢視 HTML 無障礙資訊，操作：Count images. |
| 602 | Count images missing alt | Inspect HTML accessibility signals locally: Count images missing alt. | 無障礙檢查：Count images missing alt / 在本機檢視 HTML 無障礙資訊，操作：Count images missing alt. |
| 603 | Count empty alt attributes | Inspect HTML accessibility signals locally: Count empty alt attributes. | 無障礙檢查：Count empty alt attributes / 在本機檢視 HTML 無障礙資訊，操作：Count empty alt attributes. |
| 604 | List image alt text | Inspect HTML accessibility signals locally: List image alt text. | 無障礙檢查：List image alt text / 在本機檢視 HTML 無障礙資訊，操作：List image alt text. |
| 605 | Count links | Inspect HTML accessibility signals locally: Count links. | 無障礙檢查：Count links / 在本機檢視 HTML 無障礙資訊，操作：Count links. |
| 606 | Find links without text or label | Inspect HTML accessibility signals locally: Find links without text or label. | 無障礙檢查：Find links without text or label / 在本機檢視 HTML 無障礙資訊，操作：Find links without text or label. |
| 607 | List link destinations | Inspect HTML accessibility signals locally: List link destinations. | 無障礙檢查：List link destinations / 在本機檢視 HTML 無障礙資訊，操作：List link destinations. |
| 608 | Find target blank links without rel protection | Inspect HTML accessibility signals locally: Find target blank links without rel protection. | 無障礙檢查：Find target blank links without rel protection / 在本機檢視 HTML 無障礙資訊，操作：Find target blank links without rel protection. |
| 609 | Count headings | Inspect HTML accessibility signals locally: Count headings. | 無障礙檢查：Count headings / 在本機檢視 HTML 無障礙資訊，操作：Count headings. |
| 610 | List heading levels and text | Inspect HTML accessibility signals locally: List heading levels and text. | 無障礙檢查：List heading levels and text / 在本機檢視 HTML 無障礙資訊，操作：List heading levels and text. |
| 611 | Find skipped heading levels | Inspect HTML accessibility signals locally: Find skipped heading levels. | 無障礙檢查：Find skipped heading levels / 在本機檢視 HTML 無障礙資訊，操作：Find skipped heading levels. |
| 612 | Count level-one headings | Inspect HTML accessibility signals locally: Count level-one headings. | 無障礙檢查：Count level-one headings / 在本機檢視 HTML 無障礙資訊，操作：Count level-one headings. |
| 613 | Check for level-one heading | Inspect HTML accessibility signals locally: Check for level-one heading. | 無障礙檢查：Check for level-one heading / 在本機檢視 HTML 無障礙資訊，操作：Check for level-one heading. |
| 614 | Check for document language | Inspect HTML accessibility signals locally: Check for document language. | 無障礙檢查：Check for document language / 在本機檢視 HTML 無障礙資訊，操作：Check for document language. |
| 615 | Check for main landmark | Inspect HTML accessibility signals locally: Check for main landmark. | 無障礙檢查：Check for main landmark / 在本機檢視 HTML 無障礙資訊，操作：Check for main landmark. |
| 616 | Count nav landmarks | Inspect HTML accessibility signals locally: Count nav landmarks. | 無障礙檢查：Count nav landmarks / 在本機檢視 HTML 無障礙資訊，操作：Count nav landmarks. |
| 617 | Count header landmarks | Inspect HTML accessibility signals locally: Count header landmarks. | 無障礙檢查：Count header landmarks / 在本機檢視 HTML 無障礙資訊，操作：Count header landmarks. |
| 618 | Count footer landmarks | Inspect HTML accessibility signals locally: Count footer landmarks. | 無障礙檢查：Count footer landmarks / 在本機檢視 HTML 無障礙資訊，操作：Count footer landmarks. |
| 619 | Count form labels | Inspect HTML accessibility signals locally: Count form labels. | 無障礙檢查：Count form labels / 在本機檢視 HTML 無障礙資訊，操作：Count form labels. |
| 620 | Count form inputs | Inspect HTML accessibility signals locally: Count form inputs. | 無障礙檢查：Count form inputs / 在本機檢視 HTML 無障礙資訊，操作：Count form inputs. |
| 621 | Count inputs without id | Inspect HTML accessibility signals locally: Count inputs without id. | 無障礙檢查：Count inputs without id / 在本機檢視 HTML 無障礙資訊，操作：Count inputs without id. |
| 622 | Count forms | Inspect HTML accessibility signals locally: Count forms. | 無障礙檢查：Count forms / 在本機檢視 HTML 無障礙資訊，操作：Count forms. |
| 623 | Count buttons | Inspect HTML accessibility signals locally: Count buttons. | 無障礙檢查：Count buttons / 在本機檢視 HTML 無障礙資訊，操作：Count buttons. |
| 624 | Count buttons without visible text or label | Inspect HTML accessibility signals locally: Count buttons without visible text or label. | 無障礙檢查：Count buttons without visible text or label / 在本機檢視 HTML 無障礙資訊，操作：Count buttons without visible text or label. |
| 625 | Find generic link text | Inspect HTML accessibility signals locally: Find generic link text. | 無障礙檢查：Find generic link text / 在本機檢視 HTML 無障礙資訊，操作：Find generic link text. |
| 626 | Check for page title | Inspect HTML accessibility signals locally: Check for page title. | 無障礙檢查：Check for page title / 在本機檢視 HTML 無障礙資訊，操作：Check for page title. |
| 627 | Check for viewport metadata | Inspect HTML accessibility signals locally: Check for viewport metadata. | 無障礙檢查：Check for viewport metadata / 在本機檢視 HTML 無障礙資訊，操作：Check for viewport metadata. |
| 628 | Check for character encoding declaration | Inspect HTML accessibility signals locally: Check for character encoding declaration. | 無障礙檢查：Check for character encoding declaration / 在本機檢視 HTML 無障礙資訊，操作：Check for character encoding declaration. |
| 629 | Count aria-label attributes | Inspect HTML accessibility signals locally: Count aria-label attributes. | 無障礙檢查：Count aria-label attributes / 在本機檢視 HTML 無障礙資訊，操作：Count aria-label attributes. |
| 630 | List duplicate IDs | Inspect HTML accessibility signals locally: List duplicate IDs. | 無障礙檢查：List duplicate IDs / 在本機檢視 HTML 無障礙資訊，操作：List duplicate IDs. |
| 631 | Find positive tabindex values | Inspect HTML accessibility signals locally: Find positive tabindex values. | 無障礙檢查：Find positive tabindex values / 在本機檢視 HTML 無障礙資訊，操作：Find positive tabindex values. |
| 632 | Find invalid tabindex values | Inspect HTML accessibility signals locally: Find invalid tabindex values. | 無障礙檢查：Find invalid tabindex values / 在本機檢視 HTML 無障礙資訊，操作：Find invalid tabindex values. |
| 633 | List ARIA role values | Inspect HTML accessibility signals locally: List ARIA role values. | 無障礙檢查：List ARIA role values / 在本機檢視 HTML 無障礙資訊，操作：List ARIA role values. |
| 634 | Count aria-hidden elements | Inspect HTML accessibility signals locally: Count aria-hidden elements. | 無障礙檢查：Count aria-hidden elements / 在本機檢視 HTML 無障礙資訊，操作：Count aria-hidden elements. |
| 635 | Count inline onclick handlers | Inspect HTML accessibility signals locally: Count inline onclick handlers. | 無障礙檢查：Count inline onclick handlers / 在本機檢視 HTML 無障礙資訊，操作：Count inline onclick handlers. |
| 636 | Count table header cells | Inspect HTML accessibility signals locally: Count table header cells. | 無障礙檢查：Count table header cells / 在本機檢視 HTML 無障礙資訊，操作：Count table header cells. |
| 637 | Count table captions | Inspect HTML accessibility signals locally: Count table captions. | 無障礙檢查：Count table captions / 在本機檢視 HTML 無障礙資訊，操作：Count table captions. |
| 638 | Count tables without header cells | Inspect HTML accessibility signals locally: Count tables without header cells. | 無障礙檢查：Count tables without header cells / 在本機檢視 HTML 無障礙資訊，操作：Count tables without header cells. |
| 639 | Count iframes without title | Inspect HTML accessibility signals locally: Count iframes without title. | 無障礙檢查：Count iframes without title / 在本機檢視 HTML 無障礙資訊，操作：Count iframes without title. |
| 640 | Count SVG title elements | Inspect HTML accessibility signals locally: Count SVG title elements. | 無障礙檢查：Count SVG title elements / 在本機檢視 HTML 無障礙資訊，操作：Count SVG title elements. |
| 641 | Count autoplay media elements | Inspect HTML accessibility signals locally: Count autoplay media elements. | 無障礙檢查：Count autoplay media elements / 在本機檢視 HTML 無障礙資訊，操作：Count autoplay media elements. |
| 642 | Count caption track elements | Inspect HTML accessibility signals locally: Count caption track elements. | 無障礙檢查：Count caption track elements / 在本機檢視 HTML 無障礙資訊，操作：Count caption track elements. |
| 643 | Count details without summary | Inspect HTML accessibility signals locally: Count details without summary. | 無障礙檢查：Count details without summary / 在本機檢視 HTML 無障礙資訊，操作：Count details without summary. |
| 644 | Estimate focusable elements | Inspect HTML accessibility signals locally: Estimate focusable elements. | 無障礙檢查：Estimate focusable elements / 在本機檢視 HTML 無障礙資訊，操作：Estimate focusable elements. |
| 645 | Check for skip link target | Inspect HTML accessibility signals locally: Check for skip link target. | 無障礙檢查：Check for skip link target / 在本機檢視 HTML 無障礙資訊，操作：Check for skip link target. |
| 646 | Count external links | Inspect HTML accessibility signals locally: Count external links. | 無障礙檢查：Count external links / 在本機檢視 HTML 無障礙資訊，操作：Count external links. |
| 647 | Count inline event attributes | Inspect HTML accessibility signals locally: Count inline event attributes. | 無障礙檢查：Count inline event attributes / 在本機檢視 HTML 無障礙資訊，操作：Count inline event attributes. |
| 648 | Count required form controls | Inspect HTML accessibility signals locally: Count required form controls. | 無障礙檢查：Count required form controls / 在本機檢視 HTML 無障礙資訊，操作：Count required form controls. |
| 649 | Count inputs using placeholder without label | Inspect HTML accessibility signals locally: Count inputs using placeholder without label. | 無障礙檢查：Count inputs using placeholder without label / 在本機檢視 HTML 無障礙資訊，操作：Count inputs using placeholder without label. |
| 650 | Summarize basic accessibility signals | Inspect HTML accessibility signals locally: Summarize basic accessibility signals. | 無障礙檢查：Summarize basic accessibility signals / 在本機檢視 HTML 無障礙資訊，操作：Summarize basic accessibility signals. |
| 651 | Calculate percent of amount | Calculate or plan a financial value locally: Calculate percent of amount. | 財務工具：Calculate percent of amount / 在本機計算財務數值，操作：Calculate percent of amount. |
| 652 | Calculate percentage change | Calculate or plan a financial value locally: Calculate percentage change. | 財務工具：Calculate percentage change / 在本機計算財務數值，操作：Calculate percentage change. |
| 653 | Calculate percentage difference | Calculate or plan a financial value locally: Calculate percentage difference. | 財務工具：Calculate percentage difference / 在本機計算財務數值，操作：Calculate percentage difference. |
| 654 | Simple interest | Calculate or plan a financial value locally: Simple interest. | 財務工具：Simple interest / 在本機計算財務數值，操作：Simple interest. |
| 655 | Simple-interest future value | Calculate or plan a financial value locally: Simple-interest future value. | 財務工具：Simple-interest future value / 在本機計算財務數值，操作：Simple-interest future value. |
| 656 | Compound future value | Calculate or plan a financial value locally: Compound future value. | 財務工具：Compound future value / 在本機計算財務數值，操作：Compound future value. |
| 657 | Compound interest earned | Calculate or plan a financial value locally: Compound interest earned. | 財務工具：Compound interest earned / 在本機計算財務數值，操作：Compound interest earned. |
| 658 | Continuous compounding | Calculate or plan a financial value locally: Continuous compounding. | 財務工具：Continuous compounding / 在本機計算財務數值，操作：Continuous compounding. |
| 659 | Present value of future amount | Calculate or plan a financial value locally: Present value of future amount. | 財務工具：Present value of future amount / 在本機計算財務數值，操作：Present value of future amount. |
| 660 | Compound annual growth rate | Calculate or plan a financial value locally: Compound annual growth rate. | 財務工具：Compound annual growth rate / 在本機計算財務數值，操作：Compound annual growth rate. |
| 661 | Return on investment percent | Calculate or plan a financial value locally: Return on investment percent. | 財務工具：Return on investment percent / 在本機計算財務數值，操作：Return on investment percent. |
| 662 | Gross margin percent | Calculate or plan a financial value locally: Gross margin percent. | 財務工具：Gross margin percent / 在本機計算財務數值，操作：Gross margin percent. |
| 663 | Markup percent on cost | Calculate or plan a financial value locally: Markup percent on cost. | 財務工具：Markup percent on cost / 在本機計算財務數值，操作：Markup percent on cost. |
| 664 | Selling price from cost and target margin percent | Calculate or plan a financial value locally: Selling price from cost and target margin percent. | 財務工具：Selling price from cost and target margin percent / 在本機計算財務數值，操作：Selling price from cost and target margin percent. |
| 665 | Price after discount percent | Calculate or plan a financial value locally: Price after discount percent. | 財務工具：Price after discount percent / 在本機計算財務數值，操作：Price after discount percent. |
| 666 | Discount amount | Calculate or plan a financial value locally: Discount amount. | 財務工具：Discount amount / 在本機計算財務數值，操作：Discount amount. |
| 667 | Add sales tax | Calculate or plan a financial value locally: Add sales tax. | 財務工具：Add sales tax / 在本機計算財務數值，操作：Add sales tax. |
| 668 | Extract tax portion from tax-inclusive total | Calculate or plan a financial value locally: Extract tax portion from tax-inclusive total. | 財務工具：Extract tax portion from tax-inclusive total / 在本機計算財務數值，操作：Extract tax portion from tax-inclusive total. |
| 669 | Remove included tax | Calculate or plan a financial value locally: Remove included tax. | 財務工具：Remove included tax / 在本機計算財務數值，操作：Remove included tax. |
| 670 | Calculate tip amount | Calculate or plan a financial value locally: Calculate tip amount. | 財務工具：Calculate tip amount / 在本機計算財務數值，操作：Calculate tip amount. |
| 671 | Split bill per person | Calculate or plan a financial value locally: Split bill per person. | 財務工具：Split bill per person / 在本機計算財務數值，操作：Split bill per person. |
| 672 | Monthly loan payment | Calculate or plan a financial value locally: Monthly loan payment. | 財務工具：Monthly loan payment / 在本機計算財務數值，操作：Monthly loan payment. |
| 673 | Total loan payments | Calculate or plan a financial value locally: Total loan payments. | 財務工具：Total loan payments / 在本機計算財務數值，操作：Total loan payments. |
| 674 | Total loan interest | Calculate or plan a financial value locally: Total loan interest. | 財務工具：Total loan interest / 在本機計算財務數值，操作：Total loan interest. |
| 675 | First month principal portion | Calculate or plan a financial value locally: First month principal portion. | 財務工具：First month principal portion / 在本機計算財務數值，操作：First month principal portion. |
| 676 | First month loan interest | Calculate or plan a financial value locally: First month loan interest. | 財務工具：First month loan interest / 在本機計算財務數值，操作：First month loan interest. |
| 677 | Months to repay with fixed payment | Calculate or plan a financial value locally: Months to repay with fixed payment. | 財務工具：Months to repay with fixed payment / 在本機計算財務數值，操作：Months to repay with fixed payment. |
| 678 | Monthly saving to reach goal | Calculate or plan a financial value locally: Monthly saving to reach goal. | 財務工具：Monthly saving to reach goal / 在本機計算財務數值，操作：Monthly saving to reach goal. |
| 679 | Nominal annual rate from monthly rate | Calculate or plan a financial value locally: Nominal annual rate from monthly rate. | 財務工具：Nominal annual rate from monthly rate / 在本機計算財務數值，操作：Nominal annual rate from monthly rate. |
| 680 | Equivalent monthly rate from annual rate | Calculate or plan a financial value locally: Equivalent monthly rate from annual rate. | 財務工具：Equivalent monthly rate from annual rate / 在本機計算財務數值，操作：Equivalent monthly rate from annual rate. |
| 681 | Inflation-adjusted future value | Calculate or plan a financial value locally: Inflation-adjusted future value. | 財務工具：Inflation-adjusted future value / 在本機計算財務數值，操作：Inflation-adjusted future value. |
| 682 | Approximate real return percent | Calculate or plan a financial value locally: Approximate real return percent. | 財務工具：Approximate real return percent / 在本機計算財務數值，操作：Approximate real return percent. |
| 683 | Break-even units | Calculate or plan a financial value locally: Break-even units. | 財務工具：Break-even units / 在本機計算財務數值，操作：Break-even units. |
| 684 | Break-even revenue | Calculate or plan a financial value locally: Break-even revenue. | 財務工具：Break-even revenue / 在本機計算財務數值，操作：Break-even revenue. |
| 685 | Commission amount | Calculate or plan a financial value locally: Commission amount. | 財務工具：Commission amount / 在本機計算財務數值，操作：Commission amount. |
| 686 | Annual pay from hourly rate | Calculate or plan a financial value locally: Annual pay from hourly rate. | 財務工具：Annual pay from hourly rate / 在本機計算財務數值，操作：Annual pay from hourly rate. |
| 687 | Hourly rate from annual pay | Calculate or plan a financial value locally: Hourly rate from annual pay. | 財務工具：Hourly rate from annual pay / 在本機計算財務數值，操作：Hourly rate from annual pay. |
| 688 | Weekly income to average monthly | Calculate or plan a financial value locally: Weekly income to average monthly. | 財務工具：Weekly income to average monthly / 在本機計算財務數值，操作：Weekly income to average monthly. |
| 689 | Monthly income to average weekly | Calculate or plan a financial value locally: Monthly income to average weekly. | 財務工具：Monthly income to average weekly / 在本機計算財務數值，操作：Monthly income to average weekly. |
| 690 | Daily budget from monthly amount | Calculate or plan a financial value locally: Daily budget from monthly amount. | 財務工具：Daily budget from monthly amount / 在本機計算財務數值，操作：Daily budget from monthly amount. |
| 691 | Expense as share of income percent | Calculate or plan a financial value locally: Expense as share of income percent. | 財務工具：Expense as share of income percent / 在本機計算財務數值，操作：Expense as share of income percent. |
| 692 | Savings rate percent | Calculate or plan a financial value locally: Savings rate percent. | 財務工具：Savings rate percent / 在本機計算財務數值，操作：Savings rate percent. |
| 693 | Income after withholding percent | Calculate or plan a financial value locally: Income after withholding percent. | 財務工具：Income after withholding percent / 在本機計算財務數值，操作：Income after withholding percent. |
| 694 | Withholding amount | Calculate or plan a financial value locally: Withholding amount. | 財務工具：Withholding amount / 在本機計算財務數值，操作：Withholding amount. |
| 695 | Weighted average of values and weights | Calculate or plan a financial value locally: Weighted average of values and weights. | 財務工具：Weighted average of values and weights / 在本機計算財務數值，操作：Weighted average of values and weights. |
| 696 | Average cost per item | Calculate or plan a financial value locally: Average cost per item. | 財務工具：Average cost per item / 在本機計算財務數值，操作：Average cost per item. |
| 697 | Unit price | Calculate or plan a financial value locally: Unit price. | 財務工具：Unit price / 在本機計算財務數值，操作：Unit price. |
| 698 | Round amount to cents | Calculate or plan a financial value locally: Round amount to cents. | 財務工具：Round amount to cents / 在本機計算財務數值，操作：Round amount to cents. |
| 699 | Estimate years to double at annual rate | Calculate or plan a financial value locally: Estimate years to double at annual rate. | 財務工具：Estimate years to double at annual rate / 在本機計算財務數值，操作：Estimate years to double at annual rate. |
| 700 | Exact doubling time in years | Calculate or plan a financial value locally: Exact doubling time in years. | 財務工具：Exact doubling time in years / 在本機計算財務數值，操作：Exact doubling time in years. |
| 701 | Count flashcards | Prepare or review learning material locally: Count flashcards. | 教育工具：Count flashcards / 在本機準備或檢視學習資料，操作：Count flashcards. |
| 702 | Extract flashcard prompts | Prepare or review learning material locally: Extract flashcard prompts. | 教育工具：Extract flashcard prompts / 在本機準備或檢視學習資料，操作：Extract flashcard prompts. |
| 703 | Extract flashcard answers | Prepare or review learning material locally: Extract flashcard answers. | 教育工具：Extract flashcard answers / 在本機準備或檢視學習資料，操作：Extract flashcard answers. |
| 704 | Reverse flashcard question and answer | Prepare or review learning material locally: Reverse flashcard question and answer. | 教育工具：Reverse flashcard question and answer / 在本機準備或檢視學習資料，操作：Reverse flashcard question and answer. |
| 705 | Number flashcards | Prepare or review learning material locally: Number flashcards. | 教育工具：Number flashcards / 在本機準備或檢視學習資料，操作：Number flashcards. |
| 706 | Convert flashcards to Markdown table | Prepare or review learning material locally: Convert flashcards to Markdown table. | 教育工具：Convert flashcards to Markdown table / 在本機準備或檢視學習資料，操作：Convert flashcards to Markdown table. |
| 707 | Convert flashcards to JSON | Prepare or review learning material locally: Convert flashcards to JSON. | 教育工具：Convert flashcards to JSON / 在本機準備或檢視學習資料，操作：Convert flashcards to JSON. |
| 708 | Convert flashcards to TSV | Prepare or review learning material locally: Convert flashcards to TSV. | 教育工具：Convert flashcards to TSV / 在本機準備或檢視學習資料，操作：Convert flashcards to TSV. |
| 709 | Convert flashcards to escaped HTML list | Prepare or review learning material locally: Convert flashcards to escaped HTML list. | 教育工具：Convert flashcards to escaped HTML list / 在本機準備或檢視學習資料，操作：Convert flashcards to escaped HTML list. |
| 710 | Find cards without answers | Prepare or review learning material locally: Find cards without answers. | 教育工具：Find cards without answers / 在本機準備或檢視學習資料，操作：Find cards without answers. |
| 711 | Count cards with both sides | Prepare or review learning material locally: Count cards with both sides. | 教育工具：Count cards with both sides / 在本機準備或檢視學習資料，操作：Count cards with both sides. |
| 712 | Remove duplicate flashcards | Prepare or review learning material locally: Remove duplicate flashcards. | 教育工具：Remove duplicate flashcards / 在本機準備或檢視學習資料，操作：Remove duplicate flashcards. |
| 713 | Sort cards by prompt | Prepare or review learning material locally: Sort cards by prompt. | 教育工具：Sort cards by prompt / 在本機準備或檢視學習資料，操作：Sort cards by prompt. |
| 714 | Sort cards by answer | Prepare or review learning material locally: Sort cards by answer. | 教育工具：Sort cards by answer / 在本機準備或檢視學習資料，操作：Sort cards by answer. |
| 715 | Reverse card order | Prepare or review learning material locally: Reverse card order. | 教育工具：Reverse card order / 在本機準備或檢視學習資料，操作：Reverse card order. |
| 716 | Uppercase prompts | Prepare or review learning material locally: Uppercase prompts. | 教育工具：Uppercase prompts / 在本機準備或檢視學習資料，操作：Uppercase prompts. |
| 717 | Title-case prompts | Prepare or review learning material locally: Title-case prompts. | 教育工具：Title-case prompts / 在本機準備或檢視學習資料，操作：Title-case prompts. |
| 718 | Report prompt and answer lengths | Prepare or review learning material locally: Report prompt and answer lengths. | 教育工具：Report prompt and answer lengths / 在本機準備或檢視學習資料，操作：Report prompt and answer lengths. |
| 719 | Find prompts over 80 characters | Prepare or review learning material locally: Find prompts over 80 characters. | 教育工具：Find prompts over 80 characters / 在本機準備或檢視學習資料，操作：Find prompts over 80 characters. |
| 720 | Find answers over 160 characters | Prepare or review learning material locally: Find answers over 160 characters. | 教育工具：Find answers over 160 characters / 在本機準備或檢視學習資料，操作：Find answers over 160 characters. |
| 721 | Count prompt word frequency | Prepare or review learning material locally: Count prompt word frequency. | 教育工具：Count prompt word frequency / 在本機準備或檢視學習資料，操作：Count prompt word frequency. |
| 722 | Count words in each answer | Prepare or review learning material locally: Count words in each answer. | 教育工具：Count words in each answer / 在本機準備或檢視學習資料，操作：Count words in each answer. |
| 723 | Count words in each prompt | Prepare or review learning material locally: Count words in each prompt. | 教育工具：Count words in each prompt / 在本機準備或檢視學習資料，操作：Count words in each prompt. |
| 724 | Find prompts without question mark | Prepare or review learning material locally: Find prompts without question mark. | 教育工具：Find prompts without question mark / 在本機準備或檢視學習資料，操作：Find prompts without question mark. |
| 725 | Convert answers to simple cloze blanks | Prepare or review learning material locally: Convert answers to simple cloze blanks. | 教育工具：Convert answers to simple cloze blanks / 在本機準備或檢視學習資料，操作：Convert answers to simple cloze blanks. |
| 726 | Create reverse recall prompts | Prepare or review learning material locally: Create reverse recall prompts. | 教育工具：Create reverse recall prompts / 在本機準備或檢視學習資料，操作：Create reverse recall prompts. |
| 727 | Count glossary entries | Prepare or review learning material locally: Count glossary entries. | 教育工具：Count glossary entries / 在本機準備或檢視學習資料，操作：Count glossary entries. |
| 728 | Extract glossary terms | Prepare or review learning material locally: Extract glossary terms. | 教育工具：Extract glossary terms / 在本機準備或檢視學習資料，操作：Extract glossary terms. |
| 729 | Extract glossary definitions | Prepare or review learning material locally: Extract glossary definitions. | 教育工具：Extract glossary definitions / 在本機準備或檢視學習資料，操作：Extract glossary definitions. |
| 730 | Alphabetize glossary terms | Prepare or review learning material locally: Alphabetize glossary terms. | 教育工具：Alphabetize glossary terms / 在本機準備或檢視學習資料，操作：Alphabetize glossary terms. |
| 731 | Group terms by initial letter | Prepare or review learning material locally: Group terms by initial letter. | 教育工具：Group terms by initial letter / 在本機準備或檢視學習資料，操作：Group terms by initial letter. |
| 732 | Count sentences in definitions | Prepare or review learning material locally: Count sentences in definitions. | 教育工具：Count sentences in definitions / 在本機準備或檢視學習資料，操作：Count sentences in definitions. |
| 733 | Average definition character length | Prepare or review learning material locally: Average definition character length. | 教育工具：Average definition character length / 在本機準備或檢視學習資料，操作：Average definition character length. |
| 734 | Extract frequent definition words | Prepare or review learning material locally: Extract frequent definition words. | 教育工具：Extract frequent definition words / 在本機準備或檢視學習資料，操作：Extract frequent definition words. |
| 735 | Count multiple-choice options | Prepare or review learning material locally: Count multiple-choice options. | 教育工具：Count multiple-choice options / 在本機準備或檢視學習資料，操作：Count multiple-choice options. |
| 736 | Extract answer-key lines | Prepare or review learning material locally: Extract answer-key lines. | 教育工具：Extract answer-key lines / 在本機準備或檢視學習資料，操作：Extract answer-key lines. |
| 737 | Number question lines | Prepare or review learning material locally: Number question lines. | 教育工具：Number question lines / 在本機準備或檢視學習資料，操作：Number question lines. |
| 738 | Count question lines | Prepare or review learning material locally: Count question lines. | 教育工具：Count question lines / 在本機準備或檢視學習資料，操作：Count question lines. |
| 739 | Normalize choice labels A-D | Prepare or review learning material locally: Normalize choice labels A-D. | 教育工具：Normalize choice labels A-D / 在本機準備或檢視學習資料，操作：Normalize choice labels A-D. |
| 740 | Score comma-separated answer strings | Prepare or review learning material locally: Score comma-separated answer strings. | 教育工具：Score comma-separated answer strings / 在本機準備或檢視學習資料，操作：Score comma-separated answer strings. |
| 741 | Build numbered study outline | Prepare or review learning material locally: Build numbered study outline. | 教育工具：Build numbered study outline / 在本機準備或檢視學習資料，操作：Build numbered study outline. |
| 742 | Estimate study reading minutes | Prepare or review learning material locally: Estimate study reading minutes. | 教育工具：Estimate study reading minutes / 在本機準備或檢視學習資料，操作：Estimate study reading minutes. |
| 743 | Count study-note sentences | Prepare or review learning material locally: Count study-note sentences. | 教育工具：Count study-note sentences / 在本機準備或檢視學習資料，操作：Count study-note sentences. |
| 744 | Count study-note paragraphs | Prepare or review learning material locally: Count study-note paragraphs. | 教育工具：Count study-note paragraphs / 在本機準備或檢視學習資料，操作：Count study-note paragraphs. |
| 745 | Extract Markdown study headings | Prepare or review learning material locally: Extract Markdown study headings. | 教育工具：Extract Markdown study headings / 在本機準備或檢視學習資料，操作：Extract Markdown study headings. |
| 746 | Extract reference links | Prepare or review learning material locally: Extract reference links. | 教育工具：Extract reference links / 在本機準備或檢視學習資料，操作：Extract reference links. |
| 747 | Count parenthetical citations | Prepare or review learning material locally: Count parenthetical citations. | 教育工具：Count parenthetical citations / 在本機準備或檢視學習資料，操作：Count parenthetical citations. |
| 748 | Turn lines into study questions | Prepare or review learning material locally: Turn lines into study questions. | 教育工具：Turn lines into study questions / 在本機準備或檢視學習資料，操作：Turn lines into study questions. |
| 749 | Keep first sentence from each paragraph | Prepare or review learning material locally: Keep first sentence from each paragraph. | 教育工具：Keep first sentence from each paragraph / 在本機準備或檢視學習資料，操作：Keep first sentence from each paragraph. |
| 750 | Bold glossary terms in notes | Prepare or review learning material locally: Bold glossary terms in notes. | 教育工具：Bold glossary terms in notes / 在本機準備或檢視學習資料，操作：Bold glossary terms in notes. |
| 751 | Sum water entries in ml | A non-diagnostic personal tracking calculation: Sum water entries in ml. Not medical advice. | 健康與福祉：Sum water entries in ml / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Sum water entries in ml. |
| 752 | Convert cups to milliliters | A non-diagnostic personal tracking calculation: Convert cups to milliliters. Not medical advice. | 健康與福祉：Convert cups to milliliters / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Convert cups to milliliters. |
| 753 | Convert milliliters to cups | A non-diagnostic personal tracking calculation: Convert milliliters to cups. Not medical advice. | 健康與福祉：Convert milliliters to cups / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Convert milliliters to cups. |
| 754 | Water goal progress percent | A non-diagnostic personal tracking calculation: Water goal progress percent. Not medical advice. | 健康與福祉：Water goal progress percent / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Water goal progress percent. |
| 755 | Water remaining to goal | A non-diagnostic personal tracking calculation: Water remaining to goal. Not medical advice. | 健康與福祉：Water remaining to goal / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Water remaining to goal. |
| 756 | Average logged water amount | A non-diagnostic personal tracking calculation: Average logged water amount. Not medical advice. | 健康與福祉：Average logged water amount / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Average logged water amount. |
| 757 | Largest water entry | A non-diagnostic personal tracking calculation: Largest water entry. Not medical advice. | 健康與福祉：Largest water entry / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Largest water entry. |
| 758 | Smallest water entry | A non-diagnostic personal tracking calculation: Smallest water entry. Not medical advice. | 健康與福祉：Smallest water entry / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Smallest water entry. |
| 759 | Count water log entries | A non-diagnostic personal tracking calculation: Count water log entries. Not medical advice. | 健康與福祉：Count water log entries / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Count water log entries. |
| 760 | Convert liters to milliliters | A non-diagnostic personal tracking calculation: Convert liters to milliliters. Not medical advice. | 健康與福祉：Convert liters to milliliters / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Convert liters to milliliters. |
| 761 | Convert milliliters to liters | A non-diagnostic personal tracking calculation: Convert milliliters to liters. Not medical advice. | 健康與福祉：Convert milliliters to liters / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Convert milliliters to liters. |
| 762 | Sum step-count entries | A non-diagnostic personal tracking calculation: Sum step-count entries. Not medical advice. | 健康與福祉：Sum step-count entries / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Sum step-count entries. |
| 763 | Step goal progress percent | A non-diagnostic personal tracking calculation: Step goal progress percent. Not medical advice. | 健康與福祉：Step goal progress percent / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Step goal progress percent. |
| 764 | Steps remaining to goal | A non-diagnostic personal tracking calculation: Steps remaining to goal. Not medical advice. | 健康與福祉：Steps remaining to goal / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Steps remaining to goal. |
| 765 | Estimate distance from steps and stride meters | A non-diagnostic personal tracking calculation: Estimate distance from steps and stride meters. Not medical advice. | 健康與福祉：Estimate distance from steps and stride meters / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Estimate distance from steps and stride meters. |
| 766 | Estimate miles from steps and stride meters | A non-diagnostic personal tracking calculation: Estimate miles from steps and stride meters. Not medical advice. | 健康與福祉：Estimate miles from steps and stride meters / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Estimate miles from steps and stride meters. |
| 767 | Sum movement-minute entries | A non-diagnostic personal tracking calculation: Sum movement-minute entries. Not medical advice. | 健康與福祉：Sum movement-minute entries / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Sum movement-minute entries. |
| 768 | Format minutes as hours and minutes | A non-diagnostic personal tracking calculation: Format minutes as hours and minutes. Not medical advice. | 健康與福祉：Format minutes as hours and minutes / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Format minutes as hours and minutes. |
| 769 | Movement target progress percent | A non-diagnostic personal tracking calculation: Movement target progress percent. Not medical advice. | 健康與福祉：Movement target progress percent / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Movement target progress percent. |
| 770 | Calculate overnight interval minutes | A non-diagnostic personal tracking calculation: Calculate overnight interval minutes. Not medical advice. | 健康與福祉：Calculate overnight interval minutes / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Calculate overnight interval minutes. |
| 771 | Calculate overnight interval hours | A non-diagnostic personal tracking calculation: Calculate overnight interval hours. Not medical advice. | 健康與福祉：Calculate overnight interval hours / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Calculate overnight interval hours. |
| 772 | Format sleep interval | A non-diagnostic personal tracking calculation: Format sleep interval. Not medical advice. | 健康與福祉：Format sleep interval / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Format sleep interval. |
| 773 | Average sleep duration minutes | A non-diagnostic personal tracking calculation: Average sleep duration minutes. Not medical advice. | 健康與福祉：Average sleep duration minutes / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Average sleep duration minutes. |
| 774 | Sleep log range minutes | A non-diagnostic personal tracking calculation: Sleep log range minutes. Not medical advice. | 健康與福祉：Sleep log range minutes / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Sleep log range minutes. |
| 775 | Count sleep log entries | A non-diagnostic personal tracking calculation: Count sleep log entries. Not medical advice. | 健康與福祉：Count sleep log entries / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Count sleep log entries. |
| 776 | Minutes between two clock times | A non-diagnostic personal tracking calculation: Minutes between two clock times. Not medical advice. | 健康與福祉：Minutes between two clock times / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Minutes between two clock times. |
| 777 | Minutes from wake time to target time | A non-diagnostic personal tracking calculation: Minutes from wake time to target time. Not medical advice. | 健康與福祉：Minutes from wake time to target time / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Minutes from wake time to target time. |
| 778 | Count habit log entries | A non-diagnostic personal tracking calculation: Count habit log entries. Not medical advice. | 健康與福祉：Count habit log entries / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Count habit log entries. |
| 779 | Count checked habit entries | A non-diagnostic personal tracking calculation: Count checked habit entries. Not medical advice. | 健康與福祉：Count checked habit entries / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Count checked habit entries. |
| 780 | Count unchecked habit entries | A non-diagnostic personal tracking calculation: Count unchecked habit entries. Not medical advice. | 健康與福祉：Count unchecked habit entries / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Count unchecked habit entries. |
| 781 | Habit completion percentage | A non-diagnostic personal tracking calculation: Habit completion percentage. Not medical advice. | 健康與福祉：Habit completion percentage / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Habit completion percentage. |
| 782 | Convert lines to habit checklist | A non-diagnostic personal tracking calculation: Convert lines to habit checklist. Not medical advice. | 健康與福祉：Convert lines to habit checklist / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Convert lines to habit checklist. |
| 783 | Normalize habit checkboxes | A non-diagnostic personal tracking calculation: Normalize habit checkboxes. Not medical advice. | 健康與福祉：Normalize habit checkboxes / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Normalize habit checkboxes. |
| 784 | Average self-reported mood numbers | A non-diagnostic personal tracking calculation: Average self-reported mood numbers. Not medical advice. | 健康與福祉：Average self-reported mood numbers / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Average self-reported mood numbers. |
| 785 | Range of self-reported mood numbers | A non-diagnostic personal tracking calculation: Range of self-reported mood numbers. Not medical advice. | 健康與福祉：Range of self-reported mood numbers / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Range of self-reported mood numbers. |
| 786 | Count mood log entries | A non-diagnostic personal tracking calculation: Count mood log entries. Not medical advice. | 健康與福祉：Count mood log entries / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Count mood log entries. |
| 787 | Format mood log lines as CSV | A non-diagnostic personal tracking calculation: Format mood log lines as CSV. Not medical advice. | 健康與福祉：Format mood log lines as CSV / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Format mood log lines as CSV. |
| 788 | Calculate breathing cycle total seconds | A non-diagnostic personal tracking calculation: Calculate breathing cycle total seconds. Not medical advice. | 健康與福祉：Calculate breathing cycle total seconds / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Calculate breathing cycle total seconds. |
| 789 | Calculate duration for breathing rounds | A non-diagnostic personal tracking calculation: Calculate duration for breathing rounds. Not medical advice. | 健康與福祉：Calculate duration for breathing rounds / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Calculate duration for breathing rounds. |
| 790 | Format breathing timer seconds | A non-diagnostic personal tracking calculation: Format breathing timer seconds. Not medical advice. | 健康與福祉：Format breathing timer seconds / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Format breathing timer seconds. |
| 791 | Split focus minutes into break blocks | A non-diagnostic personal tracking calculation: Split focus minutes into break blocks. Not medical advice. | 健康與福祉：Split focus minutes into break blocks / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Split focus minutes into break blocks. |
| 792 | Sum listed meal calorie values | A non-diagnostic personal tracking calculation: Sum listed meal calorie values. Not medical advice. | 健康與福祉：Sum listed meal calorie values / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Sum listed meal calorie values. |
| 793 | Calculate calories from grams of macros | A non-diagnostic personal tracking calculation: Calculate calories from grams of macros. Not medical advice. | 健康與福祉：Calculate calories from grams of macros / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Calculate calories from grams of macros. |
| 794 | Calculate carbohydrate calorie share percent | A non-diagnostic personal tracking calculation: Calculate carbohydrate calorie share percent. Not medical advice. | 健康與福祉：Calculate carbohydrate calorie share percent / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Calculate carbohydrate calorie share percent. |
| 795 | Calculate protein calorie share percent | A non-diagnostic personal tracking calculation: Calculate protein calorie share percent. Not medical advice. | 健康與福祉：Calculate protein calorie share percent / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Calculate protein calorie share percent. |
| 796 | Calculate fat calorie share percent | A non-diagnostic personal tracking calculation: Calculate fat calorie share percent. Not medical advice. | 健康與福祉：Calculate fat calorie share percent / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Calculate fat calorie share percent. |
| 797 | Scale recipe amounts by serving ratio | A non-diagnostic personal tracking calculation: Scale recipe amounts by serving ratio. Not medical advice. | 健康與福祉：Scale recipe amounts by serving ratio / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Scale recipe amounts by serving ratio. |
| 798 | Count wellness log lines | A non-diagnostic personal tracking calculation: Count wellness log lines. Not medical advice. | 健康與福祉：Count wellness log lines / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Count wellness log lines. |
| 799 | Extract ISO dates from wellness log | A non-diagnostic personal tracking calculation: Extract ISO dates from wellness log. Not medical advice. | 健康與福祉：Extract ISO dates from wellness log / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Extract ISO dates from wellness log. |
| 800 | Remove duplicate wellness log lines | A non-diagnostic personal tracking calculation: Remove duplicate wellness log lines. Not medical advice. | 健康與福祉：Remove duplicate wellness log lines / 非診斷的個人紀錄或計算，不提供醫療建議。工具：Remove duplicate wellness log lines. |
| 801 | Watt-hours to kilowatt-hours | Calculate or organize sustainability data locally: Watt-hours to kilowatt-hours. Any footprint factor shown is illustrative. | 環境工具：Watt-hours to kilowatt-hours / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Watt-hours to kilowatt-hours. |
| 802 | Kilowatt-hours to watt-hours | Calculate or organize sustainability data locally: Kilowatt-hours to watt-hours. Any footprint factor shown is illustrative. | 環境工具：Kilowatt-hours to watt-hours / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Kilowatt-hours to watt-hours. |
| 803 | Megawatt-hours to kilowatt-hours | Calculate or organize sustainability data locally: Megawatt-hours to kilowatt-hours. Any footprint factor shown is illustrative. | 環境工具：Megawatt-hours to kilowatt-hours / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Megawatt-hours to kilowatt-hours. |
| 804 | Kilowatt-hours to megawatt-hours | Calculate or organize sustainability data locally: Kilowatt-hours to megawatt-hours. Any footprint factor shown is illustrative. | 環境工具：Kilowatt-hours to megawatt-hours / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Kilowatt-hours to megawatt-hours. |
| 805 | Gigajoules to kilowatt-hours | Calculate or organize sustainability data locally: Gigajoules to kilowatt-hours. Any footprint factor shown is illustrative. | 環境工具：Gigajoules to kilowatt-hours / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Gigajoules to kilowatt-hours. |
| 806 | Kilowatt-hours to gigajoules | Calculate or organize sustainability data locally: Kilowatt-hours to gigajoules. Any footprint factor shown is illustrative. | 環境工具：Kilowatt-hours to gigajoules / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Kilowatt-hours to gigajoules. |
| 807 | Liters to cubic meters | Calculate or organize sustainability data locally: Liters to cubic meters. Any footprint factor shown is illustrative. | 環境工具：Liters to cubic meters / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Liters to cubic meters. |
| 808 | Cubic meters to liters | Calculate or organize sustainability data locally: Cubic meters to liters. Any footprint factor shown is illustrative. | 環境工具：Cubic meters to liters / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Cubic meters to liters. |
| 809 | Kilograms to metric tonnes | Calculate or organize sustainability data locally: Kilograms to metric tonnes. Any footprint factor shown is illustrative. | 環境工具：Kilograms to metric tonnes / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Kilograms to metric tonnes. |
| 810 | Metric tonnes to kilograms | Calculate or organize sustainability data locally: Metric tonnes to kilograms. Any footprint factor shown is illustrative. | 環境工具：Metric tonnes to kilograms / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Metric tonnes to kilograms. |
| 811 | Sum energy log values | Calculate or organize sustainability data locally: Sum energy log values. Any footprint factor shown is illustrative. | 環境工具：Sum energy log values / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Sum energy log values. |
| 812 | Average energy log value | Calculate or organize sustainability data locally: Average energy log value. Any footprint factor shown is illustrative. | 環境工具：Average energy log value / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Average energy log value. |
| 813 | Largest energy log value | Calculate or organize sustainability data locally: Largest energy log value. Any footprint factor shown is illustrative. | 環境工具：Largest energy log value / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Largest energy log value. |
| 814 | Count energy log readings | Calculate or organize sustainability data locally: Count energy log readings. Any footprint factor shown is illustrative. | 環境工具：Count energy log readings / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Count energy log readings. |
| 815 | Estimate electricity cost from kWh and rate | Calculate or organize sustainability data locally: Estimate electricity cost from kWh and rate. Any footprint factor shown is illustrative. | 環境工具：Estimate electricity cost from kWh and rate / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Estimate electricity cost from kWh and rate. |
| 816 | Average daily energy cost | Calculate or organize sustainability data locally: Average daily energy cost. Any footprint factor shown is illustrative. | 環境工具：Average daily energy cost / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Average daily energy cost. |
| 817 | Energy use reduction percent | Calculate or organize sustainability data locally: Energy use reduction percent. Any footprint factor shown is illustrative. | 環境工具：Energy use reduction percent / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Energy use reduction percent. |
| 818 | Energy amount saved | Calculate or organize sustainability data locally: Energy amount saved. Any footprint factor shown is illustrative. | 環境工具：Energy amount saved / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Energy amount saved. |
| 819 | Illustrative electricity footprint estimate kg CO2e | Calculate or organize sustainability data locally: Illustrative electricity footprint estimate kg CO2e. Any footprint factor shown is illustrative. | 環境工具：Illustrative electricity footprint estimate kg CO2e / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Illustrative electricity footprint estimate kg CO2e. |
| 820 | Illustrative fuel footprint estimate kg CO2e | Calculate or organize sustainability data locally: Illustrative fuel footprint estimate kg CO2e. Any footprint factor shown is illustrative. | 環境工具：Illustrative fuel footprint estimate kg CO2e / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Illustrative fuel footprint estimate kg CO2e. |
| 821 | Illustrative distance footprint estimate kg CO2e | Calculate or organize sustainability data locally: Illustrative distance footprint estimate kg CO2e. Any footprint factor shown is illustrative. | 環境工具：Illustrative distance footprint estimate kg CO2e / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Illustrative distance footprint estimate kg CO2e. |
| 822 | Illustrative flight-distance estimate kg CO2e | Calculate or organize sustainability data locally: Illustrative flight-distance estimate kg CO2e. Any footprint factor shown is illustrative. | 環境工具：Illustrative flight-distance estimate kg CO2e / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Illustrative flight-distance estimate kg CO2e. |
| 823 | Sum footprint estimate entries | Calculate or organize sustainability data locally: Sum footprint estimate entries. Any footprint factor shown is illustrative. | 環境工具：Sum footprint estimate entries / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Sum footprint estimate entries. |
| 824 | Average footprint estimate entry | Calculate or organize sustainability data locally: Average footprint estimate entry. Any footprint factor shown is illustrative. | 環境工具：Average footprint estimate entry / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Average footprint estimate entry. |
| 825 | Count footprint log entries | Calculate or organize sustainability data locally: Count footprint log entries. Any footprint factor shown is illustrative. | 環境工具：Count footprint log entries / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Count footprint log entries. |
| 826 | Sum waste log weights | Calculate or organize sustainability data locally: Sum waste log weights. Any footprint factor shown is illustrative. | 環境工具：Sum waste log weights / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Sum waste log weights. |
| 827 | Waste diversion percent | Calculate or organize sustainability data locally: Waste diversion percent. Any footprint factor shown is illustrative. | 環境工具：Waste diversion percent / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Waste diversion percent. |
| 828 | Landfill share percent | Calculate or organize sustainability data locally: Landfill share percent. Any footprint factor shown is illustrative. | 環境工具：Landfill share percent / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Landfill share percent. |
| 829 | Recycled share percent | Calculate or organize sustainability data locally: Recycled share percent. Any footprint factor shown is illustrative. | 環境工具：Recycled share percent / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Recycled share percent. |
| 830 | Waste amount not diverted | Calculate or organize sustainability data locally: Waste amount not diverted. Any footprint factor shown is illustrative. | 環境工具：Waste amount not diverted / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Waste amount not diverted. |
| 831 | Average waste weight | Calculate or organize sustainability data locally: Average waste weight. Any footprint factor shown is illustrative. | 環境工具：Average waste weight / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Average waste weight. |
| 832 | Largest waste entry | Calculate or organize sustainability data locally: Largest waste entry. Any footprint factor shown is illustrative. | 環境工具：Largest waste entry / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Largest waste entry. |
| 833 | Smallest waste entry | Calculate or organize sustainability data locally: Smallest waste entry. Any footprint factor shown is illustrative. | 環境工具：Smallest waste entry / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Smallest waste entry. |
| 834 | Count waste log entries | Calculate or organize sustainability data locally: Count waste log entries. Any footprint factor shown is illustrative. | 環境工具：Count waste log entries / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Count waste log entries. |
| 835 | Sum reusable item count | Calculate or organize sustainability data locally: Sum reusable item count. Any footprint factor shown is illustrative. | 環境工具：Sum reusable item count / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Sum reusable item count. |
| 836 | Reusable items share percent | Calculate or organize sustainability data locally: Reusable items share percent. Any footprint factor shown is illustrative. | 環境工具：Reusable items share percent / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Reusable items share percent. |
| 837 | Water saved from baseline and current use | Calculate or organize sustainability data locally: Water saved from baseline and current use. Any footprint factor shown is illustrative. | 環境工具：Water saved from baseline and current use / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Water saved from baseline and current use. |
| 838 | Water use reduction percent | Calculate or organize sustainability data locally: Water use reduction percent. Any footprint factor shown is illustrative. | 環境工具：Water use reduction percent / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Water use reduction percent. |
| 839 | Sum tree-count log values | Calculate or organize sustainability data locally: Sum tree-count log values. Any footprint factor shown is illustrative. | 環境工具：Sum tree-count log values / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Sum tree-count log values. |
| 840 | Solar self-consumption percent | Calculate or organize sustainability data locally: Solar self-consumption percent. Any footprint factor shown is illustrative. | 環境工具：Solar self-consumption percent / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Solar self-consumption percent. |
| 841 | Solar energy exported | Calculate or organize sustainability data locally: Solar energy exported. Any footprint factor shown is illustrative. | 環境工具：Solar energy exported / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Solar energy exported. |
| 842 | Solar self-use ratio | Calculate or organize sustainability data locally: Solar self-use ratio. Any footprint factor shown is illustrative. | 環境工具：Solar self-use ratio / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Solar self-use ratio. |
| 843 | Compost share of organic waste | Calculate or organize sustainability data locally: Compost share of organic waste. Any footprint factor shown is illustrative. | 環境工具：Compost share of organic waste / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Compost share of organic waste. |
| 844 | Packaging weight per item | Calculate or organize sustainability data locally: Packaging weight per item. Any footprint factor shown is illustrative. | 環境工具：Packaging weight per item / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Packaging weight per item. |
| 845 | Packaging reduction amount | Calculate or organize sustainability data locally: Packaging reduction amount. Any footprint factor shown is illustrative. | 環境工具：Packaging reduction amount / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Packaging reduction amount. |
| 846 | Output per energy unit | Calculate or organize sustainability data locally: Output per energy unit. Any footprint factor shown is illustrative. | 環境工具：Output per energy unit / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Output per energy unit. |
| 847 | Energy per output unit | Calculate or organize sustainability data locally: Energy per output unit. Any footprint factor shown is illustrative. | 環境工具：Energy per output unit / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Energy per output unit. |
| 848 | Extract ISO dates from resource log | Calculate or organize sustainability data locally: Extract ISO dates from resource log. Any footprint factor shown is illustrative. | 環境工具：Extract ISO dates from resource log / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Extract ISO dates from resource log. |
| 849 | Remove repeated resource log lines | Calculate or organize sustainability data locally: Remove repeated resource log lines. Any footprint factor shown is illustrative. | 環境工具：Remove repeated resource log lines / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Remove repeated resource log lines. |
| 850 | Summarize resource log numbers | Calculate or organize sustainability data locally: Summarize resource log numbers. Any footprint factor shown is illustrative. | 環境工具：Summarize resource log numbers / 僅在本機計算或整理環境數據，足跡係數僅為示例。操作：Summarize resource log numbers. |
| 851 | Check whether integer is even | Calculate a distinct numeric or geometric result: Check whether integer is even. | 數學工具：Check whether integer is even / 在本機執行數學或幾何計算，操作：Check whether integer is even. |
| 852 | Check whether integer is odd | Calculate a distinct numeric or geometric result: Check whether integer is odd. | 數學工具：Check whether integer is odd / 在本機執行數學或幾何計算，操作：Check whether integer is odd. |
| 853 | Check primality | Calculate a distinct numeric or geometric result: Check primality. | 數學工具：Check primality / 在本機執行數學或幾何計算，操作：Check primality. |
| 854 | Find next prime after integer | Calculate a distinct numeric or geometric result: Find next prime after integer. | 數學工具：Find next prime after integer / 在本機執行數學或幾何計算，操作：Find next prime after integer. |
| 855 | Calculate factorial | Calculate a distinct numeric or geometric result: Calculate factorial. | 數學工具：Calculate factorial / 在本機執行數學或幾何計算，操作：Calculate factorial. |
| 856 | Calculate Fibonacci number | Calculate a distinct numeric or geometric result: Calculate Fibonacci number. | 數學工具：Calculate Fibonacci number / 在本機執行數學或幾何計算，操作：Calculate Fibonacci number. |
| 857 | Sum decimal digits | Calculate a distinct numeric or geometric result: Sum decimal digits. | 數學工具：Sum decimal digits / 在本機執行數學或幾何計算，操作：Sum decimal digits. |
| 858 | Reverse decimal digits | Calculate a distinct numeric or geometric result: Reverse decimal digits. | 數學工具：Reverse decimal digits / 在本機執行數學或幾何計算，操作：Reverse decimal digits. |
| 859 | Greatest common divisor | Calculate a distinct numeric or geometric result: Greatest common divisor. | 數學工具：Greatest common divisor / 在本機執行數學或幾何計算，操作：Greatest common divisor. |
| 860 | Least common multiple | Calculate a distinct numeric or geometric result: Least common multiple. | 數學工具：Least common multiple / 在本機執行數學或幾何計算，操作：Least common multiple. |
| 861 | Median of values | Calculate a distinct numeric or geometric result: Median of values. | 數學工具：Median of values / 在本機執行數學或幾何計算，操作：Median of values. |
| 862 | Most frequent value | Calculate a distinct numeric or geometric result: Most frequent value. | 數學工具：Most frequent value / 在本機執行數學或幾何計算，操作：Most frequent value. |
| 863 | Population variance | Calculate a distinct numeric or geometric result: Population variance. | 數學工具：Population variance / 在本機執行數學或幾何計算，操作：Population variance. |
| 864 | Population standard deviation | Calculate a distinct numeric or geometric result: Population standard deviation. | 數學工具：Population standard deviation / 在本機執行數學或幾何計算，操作：Population standard deviation. |
| 865 | Sample variance | Calculate a distinct numeric or geometric result: Sample variance. | 數學工具：Sample variance / 在本機執行數學或幾何計算，操作：Sample variance. |
| 866 | Range of values | Calculate a distinct numeric or geometric result: Range of values. | 數學工具：Range of values / 在本機執行數學或幾何計算，操作：Range of values. |
| 867 | First quartile (median of lower half) | Calculate a distinct numeric or geometric result: First quartile (median of lower half). | 數學工具：First quartile (median of lower half) / 在本機執行數學或幾何計算，操作：First quartile (median of lower half). |
| 868 | Third quartile (median of upper half) | Calculate a distinct numeric or geometric result: Third quartile (median of upper half). | 數學工具：Third quartile (median of upper half) / 在本機執行數學或幾何計算，操作：Third quartile (median of upper half). |
| 869 | Percentile rank of value | Calculate a distinct numeric or geometric result: Percentile rank of value. | 數學工具：Percentile rank of value / 在本機執行數學或幾何計算，操作：Percentile rank of value. |
| 870 | Z-score of value against sample | Calculate a distinct numeric or geometric result: Z-score of value against sample. | 數學工具：Z-score of value against sample / 在本機執行數學或幾何計算，操作：Z-score of value against sample. |
| 871 | Binary integer to decimal | Calculate a distinct numeric or geometric result: Binary integer to decimal. | 數學工具：Binary integer to decimal / 在本機執行數學或幾何計算，操作：Binary integer to decimal. |
| 872 | Octal integer to decimal | Calculate a distinct numeric or geometric result: Octal integer to decimal. | 數學工具：Octal integer to decimal / 在本機執行數學或幾何計算，操作：Octal integer to decimal. |
| 873 | Hexadecimal integer to decimal | Calculate a distinct numeric or geometric result: Hexadecimal integer to decimal. | 數學工具：Hexadecimal integer to decimal / 在本機執行數學或幾何計算，操作：Hexadecimal integer to decimal. |
| 874 | Decimal integer to binary | Calculate a distinct numeric or geometric result: Decimal integer to binary. | 數學工具：Decimal integer to binary / 在本機執行數學或幾何計算，操作：Decimal integer to binary. |
| 875 | Decimal integer to octal | Calculate a distinct numeric or geometric result: Decimal integer to octal. | 數學工具：Decimal integer to octal / 在本機執行數學或幾何計算，操作：Decimal integer to octal. |
| 876 | Decimal integer to hexadecimal | Calculate a distinct numeric or geometric result: Decimal integer to hexadecimal. | 數學工具：Decimal integer to hexadecimal / 在本機執行數學或幾何計算，操作：Decimal integer to hexadecimal. |
| 877 | Base-36 integer to decimal | Calculate a distinct numeric or geometric result: Base-36 integer to decimal. | 數學工具：Base-36 integer to decimal / 在本機執行數學或幾何計算，操作：Base-36 integer to decimal. |
| 878 | Decimal integer to base 36 | Calculate a distinct numeric or geometric result: Decimal integer to base 36. | 數學工具：Decimal integer to base 36 / 在本機執行數學或幾何計算，操作：Decimal integer to base 36. |
| 879 | Round to significant digits | Calculate a distinct numeric or geometric result: Round to significant digits. | 數學工具：Round to significant digits / 在本機執行數學或幾何計算，操作：Round to significant digits. |
| 880 | Round to nearest step size | Calculate a distinct numeric or geometric result: Round to nearest step size. | 數學工具：Round to nearest step size / 在本機執行數學或幾何計算，操作：Round to nearest step size. |
| 881 | Floor to step size | Calculate a distinct numeric or geometric result: Floor to step size. | 數學工具：Floor to step size / 在本機執行數學或幾何計算，操作：Floor to step size. |
| 882 | Ceil to step size | Calculate a distinct numeric or geometric result: Ceil to step size. | 數學工具：Ceil to step size / 在本機執行數學或幾何計算，操作：Ceil to step size. |
| 883 | Degrees to radians | Calculate a distinct numeric or geometric result: Degrees to radians. | 數學工具：Degrees to radians / 在本機執行數學或幾何計算，操作：Degrees to radians. |
| 884 | Radians to degrees | Calculate a distinct numeric or geometric result: Radians to degrees. | 數學工具：Radians to degrees / 在本機執行數學或幾何計算，操作：Radians to degrees. |
| 885 | Circle area from radius | Calculate a distinct numeric or geometric result: Circle area from radius. | 數學工具：Circle area from radius / 在本機執行數學或幾何計算，操作：Circle area from radius. |
| 886 | Circle circumference from radius | Calculate a distinct numeric or geometric result: Circle circumference from radius. | 數學工具：Circle circumference from radius / 在本機執行數學或幾何計算，操作：Circle circumference from radius. |
| 887 | Sphere volume from radius | Calculate a distinct numeric or geometric result: Sphere volume from radius. | 數學工具：Sphere volume from radius / 在本機執行數學或幾何計算，操作：Sphere volume from radius. |
| 888 | Sphere surface area from radius | Calculate a distinct numeric or geometric result: Sphere surface area from radius. | 數學工具：Sphere surface area from radius / 在本機執行數學或幾何計算，操作：Sphere surface area from radius. |
| 889 | Rectangle area | Calculate a distinct numeric or geometric result: Rectangle area. | 數學工具：Rectangle area / 在本機執行數學或幾何計算，操作：Rectangle area. |
| 890 | Rectangle perimeter | Calculate a distinct numeric or geometric result: Rectangle perimeter. | 數學工具：Rectangle perimeter / 在本機執行數學或幾何計算，操作：Rectangle perimeter. |
| 891 | Triangle area from base and height | Calculate a distinct numeric or geometric result: Triangle area from base and height. | 數學工具：Triangle area from base and height / 在本機執行數學或幾何計算，操作：Triangle area from base and height. |
| 892 | Right triangle hypotenuse | Calculate a distinct numeric or geometric result: Right triangle hypotenuse. | 數學工具：Right triangle hypotenuse / 在本機執行數學或幾何計算，操作：Right triangle hypotenuse. |
| 893 | Right triangle missing leg | Calculate a distinct numeric or geometric result: Right triangle missing leg. | 數學工具：Right triangle missing leg / 在本機執行數學或幾何計算，操作：Right triangle missing leg. |
| 894 | Cylinder volume from radius and height | Calculate a distinct numeric or geometric result: Cylinder volume from radius and height. | 數學工具：Cylinder volume from radius and height / 在本機執行數學或幾何計算，操作：Cylinder volume from radius and height. |
| 895 | Cylinder total surface area | Calculate a distinct numeric or geometric result: Cylinder total surface area. | 數學工具：Cylinder total surface area / 在本機執行數學或幾何計算，操作：Cylinder total surface area. |
| 896 | Cone volume from radius and height | Calculate a distinct numeric or geometric result: Cone volume from radius and height. | 數學工具：Cone volume from radius and height / 在本機執行數學或幾何計算，操作：Cone volume from radius and height. |
| 897 | Rectangle diagonal | Calculate a distinct numeric or geometric result: Rectangle diagonal. | 數學工具：Rectangle diagonal / 在本機執行數學或幾何計算，操作：Rectangle diagonal. |
| 898 | Simplify integer ratio | Calculate a distinct numeric or geometric result: Simplify integer ratio. | 數學工具：Simplify integer ratio / 在本機執行數學或幾何計算，操作：Simplify integer ratio. |
| 899 | Solve a:b = c:x | Calculate a distinct numeric or geometric result: Solve a:b = c:x. | 數學工具：Solve a:b = c:x / 在本機執行數學或幾何計算，操作：Solve a:b = c:x. |
| 900 | Linear interpolation | Calculate a distinct numeric or geometric result: Linear interpolation. | 數學工具：Linear interpolation / 在本機執行數學或幾何計算，操作：Linear interpolation. |
| 901 | Sunday-based weekday index | Analyze or convert dates and times locally: Sunday-based weekday index. | 日期工具：Sunday-based weekday index / 在本機分析或轉換日期與時間，操作：Sunday-based weekday index. |
| 902 | ISO week number | Analyze or convert dates and times locally: ISO week number. | 日期工具：ISO week number / 在本機分析或轉換日期與時間，操作：ISO week number. |
| 903 | ISO week-based year | Analyze or convert dates and times locally: ISO week-based year. | 日期工具：ISO week-based year / 在本機分析或轉換日期與時間，操作：ISO week-based year. |
| 904 | Calendar days between dates | Analyze or convert dates and times locally: Calendar days between dates. | 日期工具：Calendar days between dates / 在本機分析或轉換日期與時間，操作：Calendar days between dates. |
| 905 | Signed calendar day difference | Analyze or convert dates and times locally: Signed calendar day difference. | 日期工具：Signed calendar day difference / 在本機分析或轉換日期與時間，操作：Signed calendar day difference. |
| 906 | Full weeks between dates | Analyze or convert dates and times locally: Full weeks between dates. | 日期工具：Full weeks between dates / 在本機分析或轉換日期與時間，操作：Full weeks between dates. |
| 907 | Whole calendar months between dates | Analyze or convert dates and times locally: Whole calendar months between dates. | 日期工具：Whole calendar months between dates / 在本機分析或轉換日期與時間，操作：Whole calendar months between dates. |
| 908 | Calendar year difference | Analyze or convert dates and times locally: Calendar year difference. | 日期工具：Calendar year difference / 在本機分析或轉換日期與時間，操作：Calendar year difference. |
| 909 | Count weekdays in date interval | Analyze or convert dates and times locally: Count weekdays in date interval. | 日期工具：Count weekdays in date interval / 在本機分析或轉換日期與時間，操作：Count weekdays in date interval. |
| 910 | Count weekend days in date interval | Analyze or convert dates and times locally: Count weekend days in date interval. | 日期工具：Count weekend days in date interval / 在本機分析或轉換日期與時間，操作：Count weekend days in date interval. |
| 911 | Order two dates chronologically | Analyze or convert dates and times locally: Order two dates chronologically. | 日期工具：Order two dates chronologically / 在本機分析或轉換日期與時間，操作：Order two dates chronologically. |
| 912 | Find earlier date | Analyze or convert dates and times locally: Find earlier date. | 日期工具：Find earlier date / 在本機分析或轉換日期與時間，操作：Find earlier date. |
| 913 | Find later date | Analyze or convert dates and times locally: Find later date. | 日期工具：Find later date / 在本機分析或轉換日期與時間，操作：Find later date. |
| 914 | Check whether dates match | Analyze or convert dates and times locally: Check whether dates match. | 日期工具：Check whether dates match / 在本機分析或轉換日期與時間，操作：Check whether dates match. |
| 915 | Inclusive number of dates | Analyze or convert dates and times locally: Inclusive number of dates. | 日期工具：Inclusive number of dates / 在本機分析或轉換日期與時間，操作：Inclusive number of dates. |
| 916 | Days in selected month | Analyze or convert dates and times locally: Days in selected month. | 日期工具：Days in selected month / 在本機分析或轉換日期與時間，操作：Days in selected month. |
| 917 | Count weekdays in month | Analyze or convert dates and times locally: Count weekdays in month. | 日期工具：Count weekdays in month / 在本機分析或轉換日期與時間，操作：Count weekdays in month. |
| 918 | Count weekend days in month | Analyze or convert dates and times locally: Count weekend days in month. | 日期工具：Count weekend days in month / 在本機分析或轉換日期與時間，操作：Count weekend days in month. |
| 919 | Generate simple month calendar | Analyze or convert dates and times locally: Generate simple month calendar. | 日期工具：Generate simple month calendar / 在本機分析或轉換日期與時間，操作：Generate simple month calendar. |
| 920 | Weekday of month first day | Analyze or convert dates and times locally: Weekday of month first day. | 日期工具：Weekday of month first day / 在本機分析或轉換日期與時間，操作：Weekday of month first day. |
| 921 | Weekday of month last day | Analyze or convert dates and times locally: Weekday of month last day. | 日期工具：Weekday of month last day / 在本機分析或轉換日期與時間，操作：Weekday of month last day. |
| 922 | Find nth weekday: date;weekdayIndex;n | Analyze or convert dates and times locally: Find nth weekday: date;weekdayIndex;n. | 日期工具：Find nth weekday: date;weekdayIndex;n / 在本機分析或轉換日期與時間，操作：Find nth weekday: date;weekdayIndex;n. |
| 923 | Find last weekday index in month | Analyze or convert dates and times locally: Find last weekday index in month. | 日期工具：Find last weekday index in month / 在本機分析或轉換日期與時間，操作：Find last weekday index in month. |
| 924 | Convert date to ordinal YYYY-DDD | Analyze or convert dates and times locally: Convert date to ordinal YYYY-DDD. | 日期工具：Convert date to ordinal YYYY-DDD / 在本機分析或轉換日期與時間，操作：Convert date to ordinal YYYY-DDD. |
| 925 | Convert ordinal date YYYY-DDD | Analyze or convert dates and times locally: Convert ordinal date YYYY-DDD. | 日期工具：Convert ordinal date YYYY-DDD / 在本機分析或轉換日期與時間，操作：Convert ordinal date YYYY-DDD. |
| 926 | Convert YYYYMMDD to ISO date | Analyze or convert dates and times locally: Convert YYYYMMDD to ISO date. | 日期工具：Convert YYYYMMDD to ISO date / 在本機分析或轉換日期與時間，操作：Convert YYYYMMDD to ISO date. |
| 927 | Convert DD/MM/YYYY to ISO date | Analyze or convert dates and times locally: Convert DD/MM/YYYY to ISO date. | 日期工具：Convert DD/MM/YYYY to ISO date / 在本機分析或轉換日期與時間，操作：Convert DD/MM/YYYY to ISO date. |
| 928 | Convert MM/DD/YYYY to ISO date | Analyze or convert dates and times locally: Convert MM/DD/YYYY to ISO date. | 日期工具：Convert MM/DD/YYYY to ISO date / 在本機分析或轉換日期與時間，操作：Convert MM/DD/YYYY to ISO date. |
| 929 | Convert ISO date to DD/MM/YYYY | Analyze or convert dates and times locally: Convert ISO date to DD/MM/YYYY. | 日期工具：Convert ISO date to DD/MM/YYYY / 在本機分析或轉換日期與時間，操作：Convert ISO date to DD/MM/YYYY. |
| 930 | Convert ISO date to MM/DD/YYYY | Analyze or convert dates and times locally: Convert ISO date to MM/DD/YYYY. | 日期工具：Convert ISO date to MM/DD/YYYY / 在本機分析或轉換日期與時間，操作：Convert ISO date to MM/DD/YYYY. |
| 931 | Convert ISO date to YYYYMMDD | Analyze or convert dates and times locally: Convert ISO date to YYYYMMDD. | 日期工具：Convert ISO date to YYYYMMDD / 在本機分析或轉換日期與時間，操作：Convert ISO date to YYYYMMDD. |
| 932 | Format month label | Analyze or convert dates and times locally: Format month label. | 日期工具：Format month label / 在本機分析或轉換日期與時間，操作：Format month label. |
| 933 | Format weekday label | Analyze or convert dates and times locally: Format weekday label. | 日期工具：Format weekday label / 在本機分析或轉換日期與時間，操作：Format weekday label. |
| 934 | Relative day difference from today | Analyze or convert dates and times locally: Relative day difference from today. | 日期工具：Relative day difference from today / 在本機分析或轉換日期與時間，操作：Relative day difference from today. |
| 935 | Age in completed years: birth;as-of | Analyze or convert dates and times locally: Age in completed years: birth;as-of. | 日期工具：Age in completed years: birth;as-of / 在本機分析或轉換日期與時間，操作：Age in completed years: birth;as-of. |
| 936 | Next month/day anniversary | Analyze or convert dates and times locally: Next month/day anniversary. | 日期工具：Next month/day anniversary / 在本機分析或轉換日期與時間，操作：Next month/day anniversary. |
| 937 | Convert HH:MM to minutes after midnight | Analyze or convert dates and times locally: Convert HH:MM to minutes after midnight. | 日期工具：Convert HH:MM to minutes after midnight / 在本機分析或轉換日期與時間，操作：Convert HH:MM to minutes after midnight. |
| 938 | Convert minutes after midnight to HH:MM | Analyze or convert dates and times locally: Convert minutes after midnight to HH:MM. | 日期工具：Convert minutes after midnight to HH:MM / 在本機分析或轉換日期與時間，操作：Convert minutes after midnight to HH:MM. |
| 939 | Add minutes to clock time: HH:MM;minutes | Analyze or convert dates and times locally: Add minutes to clock time: HH:MM;minutes. | 日期工具：Add minutes to clock time: HH:MM;minutes / 在本機分析或轉換日期與時間，操作：Add minutes to clock time: HH:MM;minutes. |
| 940 | Round clock time to nearest five minutes | Analyze or convert dates and times locally: Round clock time to nearest five minutes. | 日期工具：Round clock time to nearest five minutes / 在本機分析或轉換日期與時間，操作：Round clock time to nearest five minutes. |
| 941 | Format minutes as days, hours, minutes | Analyze or convert dates and times locally: Format minutes as days, hours, minutes. | 日期工具：Format minutes as days, hours, minutes / 在本機分析或轉換日期與時間，操作：Format minutes as days, hours, minutes. |
| 942 | Parse duration d h m to minutes | Analyze or convert dates and times locally: Parse duration d h m to minutes. | 日期工具：Parse duration d h m to minutes / 在本機分析或轉換日期與時間，操作：Parse duration d h m to minutes. |
| 943 | Convert duration minutes to seconds | Analyze or convert dates and times locally: Convert duration minutes to seconds. | 日期工具：Convert duration minutes to seconds / 在本機分析或轉換日期與時間，操作：Convert duration minutes to seconds. |
| 944 | Convert duration minutes to decimal hours | Analyze or convert dates and times locally: Convert duration minutes to decimal hours. | 日期工具：Convert duration minutes to decimal hours / 在本機分析或轉換日期與時間，操作：Convert duration minutes to decimal hours. |
| 945 | Format minutes as HH:MM | Analyze or convert dates and times locally: Format minutes as HH:MM. | 日期工具：Format minutes as HH:MM / 在本機分析或轉換日期與時間，操作：Format minutes as HH:MM. |
| 946 | Convert 24-hour clock to 12-hour label | Analyze or convert dates and times locally: Convert 24-hour clock to 12-hour label. | 日期工具：Convert 24-hour clock to 12-hour label / 在本機分析或轉換日期與時間，操作：Convert 24-hour clock to 12-hour label. |
| 947 | Convert 12-hour clock to 24-hour label | Analyze or convert dates and times locally: Convert 12-hour clock to 24-hour label. | 日期工具：Convert 12-hour clock to 24-hour label / 在本機分析或轉換日期與時間，操作：Convert 12-hour clock to 24-hour label. |
| 948 | Generate inclusive date sequence: start;end | Analyze or convert dates and times locally: Generate inclusive date sequence: start;end. | 日期工具：Generate inclusive date sequence: start;end / 在本機分析或轉換日期與時間，操作：Generate inclusive date sequence: start;end. |
| 949 | List months touched by date range | Analyze or convert dates and times locally: List months touched by date range. | 日期工具：List months touched by date range / 在本機分析或轉換日期與時間，操作：List months touched by date range. |
| 950 | List weekday dates in range | Analyze or convert dates and times locally: List weekday dates in range. | 日期工具：List weekday dates in range / 在本機分析或轉換日期與時間，操作：List weekday dates in range. |
| 951 | Normalize hex color | Inspect, convert, or compare colors locally: Normalize hex color. | 顏色工具：Normalize hex color / 在本機檢視、轉換或比較顏色，操作：Normalize hex color. |
| 952 | Check hex color validity | Inspect, convert, or compare colors locally: Check hex color validity. | 顏色工具：Check hex color validity / 在本機檢視、轉換或比較顏色，操作：Check hex color validity. |
| 953 | Format as CSS rgb() | Inspect, convert, or compare colors locally: Format as CSS rgb(). | 顏色工具：Format as CSS rgb() / 在本機檢視、轉換或比較顏色，操作：Format as CSS rgb(). |
| 954 | Format as CSS rgba() with full opacity | Inspect, convert, or compare colors locally: Format as CSS rgba() with full opacity. | 顏色工具：Format as CSS rgba() with full opacity / 在本機檢視、轉換或比較顏色，操作：Format as CSS rgba() with full opacity. |
| 955 | Format RGB channels as JSON | Inspect, convert, or compare colors locally: Format RGB channels as JSON. | 顏色工具：Format RGB channels as JSON / 在本機檢視、轉換或比較顏色，操作：Format RGB channels as JSON. |
| 956 | Extract red channel | Inspect, convert, or compare colors locally: Extract red channel. | 顏色工具：Extract red channel / 在本機檢視、轉換或比較顏色，操作：Extract red channel. |
| 957 | Extract green channel | Inspect, convert, or compare colors locally: Extract green channel. | 顏色工具：Extract green channel / 在本機檢視、轉換或比較顏色，操作：Extract green channel. |
| 958 | Extract blue channel | Inspect, convert, or compare colors locally: Extract blue channel. | 顏色工具：Extract blue channel / 在本機檢視、轉換或比較顏色，操作：Extract blue channel. |
| 959 | Extract red channel as hex | Inspect, convert, or compare colors locally: Extract red channel as hex. | 顏色工具：Extract red channel as hex / 在本機檢視、轉換或比較顏色，操作：Extract red channel as hex. |
| 960 | Extract green channel as hex | Inspect, convert, or compare colors locally: Extract green channel as hex. | 顏色工具：Extract green channel as hex / 在本機檢視、轉換或比較顏色，操作：Extract green channel as hex. |
| 961 | Extract blue channel as hex | Inspect, convert, or compare colors locally: Extract blue channel as hex. | 顏色工具：Extract blue channel as hex / 在本機檢視、轉換或比較顏色，操作：Extract blue channel as hex. |
| 962 | Format as CSS hsl() | Inspect, convert, or compare colors locally: Format as CSS hsl(). | 顏色工具：Format as CSS hsl() / 在本機檢視、轉換或比較顏色，操作：Format as CSS hsl(). |
| 963 | Extract HSL hue degrees | Inspect, convert, or compare colors locally: Extract HSL hue degrees. | 顏色工具：Extract HSL hue degrees / 在本機檢視、轉換或比較顏色，操作：Extract HSL hue degrees. |
| 964 | Extract HSL saturation percent | Inspect, convert, or compare colors locally: Extract HSL saturation percent. | 顏色工具：Extract HSL saturation percent / 在本機檢視、轉換或比較顏色，操作：Extract HSL saturation percent. |
| 965 | Extract HSL lightness percent | Inspect, convert, or compare colors locally: Extract HSL lightness percent. | 顏色工具：Extract HSL lightness percent / 在本機檢視、轉換或比較顏色，操作：Extract HSL lightness percent. |
| 966 | Calculate relative luminance | Inspect, convert, or compare colors locally: Calculate relative luminance. | 顏色工具：Calculate relative luminance / 在本機檢視、轉換或比較顏色，操作：Calculate relative luminance. |
| 967 | Calculate simple RGB brightness | Inspect, convert, or compare colors locally: Calculate simple RGB brightness. | 顏色工具：Calculate simple RGB brightness / 在本機檢視、轉換或比較顏色，操作：Calculate simple RGB brightness. |
| 968 | Invert RGB color | Inspect, convert, or compare colors locally: Invert RGB color. | 顏色工具：Invert RGB color / 在本機檢視、轉換或比較顏色，操作：Invert RGB color. |
| 969 | Convert to average grayscale | Inspect, convert, or compare colors locally: Convert to average grayscale. | 顏色工具：Convert to average grayscale / 在本機檢視、轉換或比較顏色，操作：Convert to average grayscale. |
| 970 | Convert to luma grayscale | Inspect, convert, or compare colors locally: Convert to luma grayscale. | 顏色工具：Convert to luma grayscale / 在本機檢視、轉換或比較顏色，操作：Convert to luma grayscale. |
| 971 | Calculate complementary color | Inspect, convert, or compare colors locally: Calculate complementary color. | 顏色工具：Calculate complementary color / 在本機檢視、轉換或比較顏色，操作：Calculate complementary color. |
| 972 | Generate analogous colors | Inspect, convert, or compare colors locally: Generate analogous colors. | 顏色工具：Generate analogous colors / 在本機檢視、轉換或比較顏色，操作：Generate analogous colors. |
| 973 | Generate triadic colors | Inspect, convert, or compare colors locally: Generate triadic colors. | 顏色工具：Generate triadic colors / 在本機檢視、轉換或比較顏色，操作：Generate triadic colors. |
| 974 | Mix color with 25% white | Inspect, convert, or compare colors locally: Mix color with 25% white. | 顏色工具：Mix color with 25% white / 在本機檢視、轉換或比較顏色，操作：Mix color with 25% white. |
| 975 | Mix color with 50% white | Inspect, convert, or compare colors locally: Mix color with 50% white. | 顏色工具：Mix color with 50% white / 在本機檢視、轉換或比較顏色，操作：Mix color with 50% white. |
| 976 | Mix color with 75% white | Inspect, convert, or compare colors locally: Mix color with 75% white. | 顏色工具：Mix color with 75% white / 在本機檢視、轉換或比較顏色，操作：Mix color with 75% white. |
| 977 | Mix color with 25% black | Inspect, convert, or compare colors locally: Mix color with 25% black. | 顏色工具：Mix color with 25% black / 在本機檢視、轉換或比較顏色，操作：Mix color with 25% black. |
| 978 | Mix color with 50% black | Inspect, convert, or compare colors locally: Mix color with 50% black. | 顏色工具：Mix color with 50% black / 在本機檢視、轉換或比較顏色，操作：Mix color with 50% black. |
| 979 | Mix color with 75% black | Inspect, convert, or compare colors locally: Mix color with 75% black. | 顏色工具：Mix color with 75% black / 在本機檢視、轉換或比較顏色，操作：Mix color with 75% black. |
| 980 | Calculate WCAG contrast ratio | Inspect, convert, or compare colors locally: Calculate WCAG contrast ratio. | 顏色工具：Calculate WCAG contrast ratio / 在本機檢視、轉換或比較顏色，操作：Calculate WCAG contrast ratio. |
| 981 | Check WCAG AA normal-text contrast | Inspect, convert, or compare colors locally: Check WCAG AA normal-text contrast. | 顏色工具：Check WCAG AA normal-text contrast / 在本機檢視、轉換或比較顏色，操作：Check WCAG AA normal-text contrast. |
| 982 | Check WCAG AA large-text contrast | Inspect, convert, or compare colors locally: Check WCAG AA large-text contrast. | 顏色工具：Check WCAG AA large-text contrast / 在本機檢視、轉換或比較顏色，操作：Check WCAG AA large-text contrast. |
| 983 | Check WCAG AAA normal-text contrast | Inspect, convert, or compare colors locally: Check WCAG AAA normal-text contrast. | 顏色工具：Check WCAG AAA normal-text contrast / 在本機檢視、轉換或比較顏色，操作：Check WCAG AAA normal-text contrast. |
| 984 | Mix two colors equally | Inspect, convert, or compare colors locally: Mix two colors equally. | 顏色工具：Mix two colors equally / 在本機檢視、轉換或比較顏色，操作：Mix two colors equally. |
| 985 | Average two colors as RGB | Inspect, convert, or compare colors locally: Average two colors as RGB. | 顏色工具：Average two colors as RGB / 在本機檢視、轉換或比較顏色，操作：Average two colors as RGB. |
| 986 | Euclidean RGB distance | Inspect, convert, or compare colors locally: Euclidean RGB distance. | 顏色工具：Euclidean RGB distance / 在本機檢視、轉換或比較顏色，操作：Euclidean RGB distance. |
| 987 | Find maximum RGB channel | Inspect, convert, or compare colors locally: Find maximum RGB channel. | 顏色工具：Find maximum RGB channel / 在本機檢視、轉換或比較顏色，操作：Find maximum RGB channel. |
| 988 | Find minimum RGB channel | Inspect, convert, or compare colors locally: Find minimum RGB channel. | 顏色工具：Find minimum RGB channel / 在本機檢視、轉換或比較顏色，操作：Find minimum RGB channel. |
| 989 | Sum RGB channels | Inspect, convert, or compare colors locally: Sum RGB channels. | 顏色工具：Sum RGB channels / 在本機檢視、轉換或比較顏色，操作：Sum RGB channels. |
| 990 | Average RGB channels | Inspect, convert, or compare colors locally: Average RGB channels. | 顏色工具：Average RGB channels / 在本機檢視、轉換或比較顏色，操作：Average RGB channels. |
| 991 | Convert RGB to CMYK percentages | Inspect, convert, or compare colors locally: Convert RGB to CMYK percentages. | 顏色工具：Convert RGB to CMYK percentages / 在本機檢視、轉換或比較顏色，操作：Convert RGB to CMYK percentages. |
| 992 | Create CSS custom-property declaration | Inspect, convert, or compare colors locally: Create CSS custom-property declaration. | 顏色工具：Create CSS custom-property declaration / 在本機檢視、轉換或比較顏色，操作：Create CSS custom-property declaration. |
| 993 | Create HTML color sample | Inspect, convert, or compare colors locally: Create HTML color sample. | 顏色工具：Create HTML color sample / 在本機檢視、轉換或比較顏色，操作：Create HTML color sample. |
| 994 | Create color JSON object | Inspect, convert, or compare colors locally: Create color JSON object. | 顏色工具：Create color JSON object / 在本機檢視、轉換或比較顏色，操作：Create color JSON object. |
| 995 | Generate five lightness variants | Inspect, convert, or compare colors locally: Generate five lightness variants. | 顏色工具：Generate five lightness variants / 在本機檢視、轉換或比較顏色，操作：Generate five lightness variants. |
| 996 | Create CSS variables for five palette colors | Inspect, convert, or compare colors locally: Create CSS variables for five palette colors. | 顏色工具：Create CSS variables for five palette colors / 在本機檢視、轉換或比較顏色，操作：Create CSS variables for five palette colors. |
| 997 | Append opaque alpha to hex color | Inspect, convert, or compare colors locally: Append opaque alpha to hex color. | 顏色工具：Append opaque alpha to hex color / 在本機檢視、轉換或比較顏色，操作：Append opaque alpha to hex color. |
| 998 | Format color channels as CSV | Inspect, convert, or compare colors locally: Format color channels as CSV. | 顏色工具：Format color channels as CSV / 在本機檢視、轉換或比較顏色，操作：Format color channels as CSV. |
| 999 | Format RGB channels as binary bytes | Inspect, convert, or compare colors locally: Format RGB channels as binary bytes. | 顏色工具：Format RGB channels as binary bytes / 在本機檢視、轉換或比較顏色，操作：Format RGB channels as binary bytes. |
| 1000 | Format RGB channels as octal bytes | Inspect, convert, or compare colors locally: Format RGB channels as octal bytes. | 顏色工具：Format RGB channels as octal bytes / 在本機檢視、轉換或比較顏色，操作：Format RGB channels as octal bytes. |

## Privacy and security

Tool inputs are processed in the page in your browser. The app has no upload, analytics, or API path and does not store tool inputs. GitHub Pages and its delivery infrastructure can still observe ordinary page request metadata, such as IP address and timing. File hashing reads the selected local file. Clipboard use and downloads are browser/OS features that happen only when you request them. The page includes a restrictive Content Security Policy with `connect-src 'none'` and no remote assets.

Client-side processing lowers exposure but does not guarantee zero security risk. Browser extensions, a compromised device or hosting account, malicious changes to the served site, someone viewing your screen, or unsafe handling after copying/downloading can expose information. The host also sees routine request metadata. Keep your browser and hosting credentials updated and protected. Do not enter secrets that must never be present on this device.

## Language and state

The fresh-load default is Traditional Chinese. Use the top-right toggle to switch between Traditional Chinese and English while the page is open. The selection is held in memory for the current page only and resets to Traditional Chinese after reload. Switching languages keeps the active tool, entered form values, selected file, search text, and current result in place.

## Free GitHub Pages deployment

1. Create a public GitHub repository named `toolbox` under the intended account. GitHub Pages is free for public repositories.
2. Push the contents of this folder to the repository's `main` branch.
3. In repository **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/(root)`, and save.
4. Wait for Pages to publish. The project site URL is `https://yuhsin567.github.io/toolbox/`.
5. Check the Pages status and open the URL. No build or package install is required.

The app has no remote runtime dependencies. GitHub and its hosting infrastructure necessarily serve the static files; hosting account, repository, and deployment access remain security boundaries.
