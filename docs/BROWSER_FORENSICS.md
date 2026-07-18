# Mobile Browser Forensics

## Introduction
Mobile web browsers are a goldmine for digital forensics, often yielding a comprehensive pattern of user life including search intent, geolocation (via map queries), account identities, and downloaded payloads.

## Storage Locations (Android)
Browsers store their data inside the `/data/data/<package_name>/` sandbox.
- **Chrome:** `com.android.chrome`
- **Firefox:** `org.mozilla.firefox`
- **Samsung Internet:** `com.sec.android.app.sbrowser`
- **Brave:** `com.brave.browser`

### Google Chrome Sub-Structure
Chrome is the dominant Android browser and relies heavily on SQLite:
- `app_chrome/Default/History`: The primary SQLite DB.
  - `urls` table: Contains raw URLs, visit counts, and hidden/typed flags.
  - `visits` table: Maps transitions (e.g., how the user got to the URL - via Link, Typed, or Bookmark).
- `app_chrome/Default/Cookies`: A SQLite DB containing session cookies. Values may be encrypted using the Android Keystore.
- `app_chrome/Default/Web Data`: Autofill records and form data.
- `Cache/`: Contains cached images, scripts, and HTML.

## Timeline Reconstruction
Chrome stores timestamps as **WebKit epoch** (microseconds since Jan 1, 1601 UTC). Forensic tools must translate this accurately to UNIX epoch or ISO-8601 to integrate browser history into a global case timeline.

## SQLite WAL and SHM
Modern mobile browsers utilize SQLite Write-Ahead Logging (WAL). 
- **The Issue:** When a user deletes their browser history, the `History` database may not be immediately updated. Instead, the deletion transaction is written to the `History-wal` file.
- **Forensic Opportunity:** By parsing the WAL file *before* a checkpoint merges it back into the main DB, investigators can often recover history that the user believes they deleted.
- **SHM:** The Shared Memory file coordinates locks between database connections and has minimal forensic value independently.

## Deleted Record Recovery
- **Freelist Carving:** When Chrome deletes a row, SQLite moves the page to a freelist. If the page is not overwritten by new browsing activity, carving engines can extract the raw text (URLs, search terms) from the unallocated SQLite space.
- **Journal Files:** If the browser operates in Rollback Journal mode (less common now), the `History-journal` file may contain pre-modification copies of the database pages.

## Limitations
- **Incognito Mode:** Incognito mode operates strictly in memory (RAM). Once the session is closed, the data is destroyed. RAM dumps (requiring advanced live-acquisition exploits) are the only method to recover active Incognito data.
- **Sandboxing:** Acquiring these databases requires root access or a Full File System (FFS) extraction.
