# Toolbox 200

A compact set of 200 useful tools that run in your browser. The site is a static project with no runtime dependencies, server, account, analytics, third-party scripts, external API calls, or paid service.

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
