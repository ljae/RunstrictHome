# Privacy Policy
**Effective Date:** March 1, 2026
**Last Updated:** December 16, 2026
**Version:** 2.1

RunStrict ("we", "us", "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use RunStrict.

---

## 1. Information We Collect
### 1.1 Account Information

- Display name (username)
- Biological sex (used for community statistics)
- Date of birth (for age verification and statistics)
- Nationality (ISO country code, optional; shown as a flag, see section 4)
- Personal manifesto (up to 30 characters, optional, publicly visible)
- OAuth identity from Apple or Google (email, profile photo)
- Optional public profile photo and social profile URL (editable or removable)

### 1.2 Location Data

- GPS coordinates: Collected continuously ONLY during active running sessions
- Route path: The sequence of H3 hexagonal coordinates you traverse during a run
- Map hexagons: The hexagons (H3 resolution 9, each about 170 meters per side) in which you ran for at least 10 seconds. When you upload a run, this list goes to our server. Your GPS coordinates and route line are not part of that upload
- Accuracy readings and heading data (for anti-spoofing validation)
- Home hex: The general neighborhood area from which you typically run (city-level precision, H3 resolution 6)

### 1.3 Running Performance Data

- Distance, duration, and pace of each run
- Start and end time of each run
- Coefficient of Variation (CV) for pace consistency
- Average and maximum heart rate and average cadence, when available (for example from a connected watch)
- Your distance and number of runs in each season, and your lifetime distance

### 1.4 Device Data

- Accelerometer readings (for anti-spoofing validation only; not stored)
- Device locale and timezone
- App version and platform
- Advertising identifiers, ad interactions and SDK diagnostics, as described below

### 1.5 Character and Game Data

- Your character: its type (man, woman or dog), body step, distance banked towards the next step, days without a run, stains, and the time your last run ended
- The items you have unlocked and the six you wear
- The map hexagons you have run through, on how many days (up to three) and the date of the latest one, which is how items unlock
- The map hexagons you ran through today, until the nightly update (see 4.5)
- Your Visitors choice (see 4.5) and the day you first opened your character room
- A reference number for each run you upload, so that a run sent twice counts once

Your phone keeps a copy of this data. Signing out keeps it on the phone for that account; deleting the account deletes it.

---

## 2. How We Use Your Information
We use your information to:

- Provide and operate the RunStrict game service
- Calculate your character's body step, stress and stains, your distance this season, and the season ranking
- Work out which map hexagons you ran through, give you the items they hold, color them, and choose the visitors shown in your room
- Prevent cheating and maintain competitive fairness
- Improve the Service and develop new features
- Send in-app notifications about game events

---

## 3. Hexagons and the Map
RunStrict is designed with privacy in mind regarding the map:

- A map hexagon shows the color of the character type of the latest runner through it, their stage item icon, their public display name, their nationality as a flag if they set one, and the date of the pass. It carries no photo, email or raw account ID, and the next runner through it replaces it
- When zoomed out, each larger region shows the display name, stage item icon and optional national flag of the runner holding the most stamped hexagons in that region, computed nightly after midnight GMT+2. Separately, our server records which hexagons you ran through, to choose visitors (see 1.5 and 4.5). No runner can read your raw visit history
- Your routes are not published. The time your last run ended is part of your character settings, which the ranking shows with your name (see 4.1)
- Your home hex is stored at city-district level precision (H3 resolution 6, ~3.2km diameter) — not your exact address

---

## 4. Data Sharing and Disclosure
**4.1 Public Information.** The following is visible to other RunStrict users:

- Username, manifesto, optional profile photo and social profile URL
- In the season ranking: your name, your nationality as a flag (only if you set one), your profile photo (if you set one), your rank, the distance you ran this season, and your character settings: type, body step, stains, worn items and the time your last run ended, to the second. The ranking lists the top 100 runners of the current season, is built once a night after midnight GMT+2, and is shown to signed-in runners. There is no setting to leave the ranking, and the Visitors switch does not change it. To stay out of it, use RunStrict as a guest or delete your account
- On the map, after the nightly update at midnight GMT+2: for a hexagon you were the latest runner to pass, the color of your character's type, your stage item icon, your public display name, your nationality as a flag (only if you set one) and the date of the pass. When zoomed out, if you hold the most stamped hexagons in a larger region, your display name, stage item icon and optional flag are shown as that region's owner badge. Your photo, email and account ID are not shown on the map, and a hexagon's mark is replaced when another runner passes. Remove your nationality in your profile if you do not want a flag shown, or use RunStrict as a guest if you do not want to appear on the map
- As a visitor in other runners' rooms: your character settings and flag, as described in 4.5
- Total distance and pace statistics (aggregated)
- General neighborhood (home hex end location)

**4.2 Third-Party Service Providers.** We share data with:

- Supabase: Hosts our database. Your profile and run data is stored on Supabase infrastructure.
- Mapbox: Renders maps and processes location, SDK identifiers, usage and diagnostics for map functionality and analytics.
- Apple / Google: Provide authentication. Identity providers process account and device information to authenticate you; we receive the authorized identity information needed for your account.
- Google AdMob: Displays ads. Its SDK may collect and share advertising/device identifiers, approximate location derived from IP addresses, ad interactions, usage and diagnostics for advertising, analytics and fraud prevention. iOS tracking authorization and platform advertising controls govern available advertising identifiers. We do not send profile photos, social URLs, running routes or heart-rate records to AdMob for advertising.

**4.3 Legal Requirements.** We may disclose your information if required by law or in response to valid legal process.

**4.4 No Sale of Data.** We do not sell, rent, or trade your personal information to third parties for their marketing purposes.

**4.5 Visitors in the Room.** When you upload a run, the server compares the hexagons you passed through with those other runners passed through earlier the same GMT+2 day. For up to three of them it sends your phone their character settings (type, body step, stains, worn items and the time their last run ended, to the second) and their nationality as a flag if they set one. Your phone shows their character and flag beside your bed until that day ends and then deletes them. In the same way, other runners' phones receive your character settings and flag. We do not send your name, photo, account or the hexagon where you met. The app does not display the time, but it is part of what is sent, and if you also appear in the ranking, someone comparing the two could recognise your character. To do this the server keeps the hexagons you ran through today, linked to your account, until the nightly update after midnight GMT+2 deletes them. You can turn this off at any time in Profile, under Visitors: you are then not shown in other runners' rooms, no visitors are shown in yours, and the server stops recording your hexagons for this. A visitor that has already reached another runner's phone stays there until that day ends.

---

## 5. Data Retention
**5.1 Season Data.** The distance counted for the ranking starts again from zero in each 40-day season. The distances and nightly rankings of earlier seasons stay on our server, linked to your account, until you delete it. Your character (body step, stains and items) and the colors and flags on map hexagons carry on across seasons.

**5.2 Run History.** Your personal running history (distance, pace, routes, laps and the movement record of each run) is stored on your device and survives season changes. For each run you upload while signed in, our server keeps a summary: start and end time, distance, duration, pace and, when available, heart-rate, cadence and pace-consistency figures.

**5.3 Account Data.** Profile information is retained until you delete your account. Account erasure removes public profile information and owned photos, deletes your character, items, hexagon visits, season distances, run reference numbers and ranking entries from our servers, and clears your display name and internal account link from map hexagons and region owner summaries. The summaries of the runs you uploaded stay on our server without your name or profile. Remaining map hexagon colors and stage icons stay without your name until another runner passes. Deletion requests are completed within 30 days.

**5.4 Legal Holds.** We may retain certain data longer if required by applicable law.

**5.5 Data from Earlier Versions.** Earlier versions of RunStrict ran a points game with teams and, later, a game of collecting characters. The new version does not use that data. Characters you collected, hexagons you caught, your featured character, season teams, points and rankings of those games, cooperation groups and their artwork, and the archive of the earlier points game (its colored hexagon history and final season rankings) will be deleted from our servers, and the collection kept on your phone is deleted when the app updates to this version. Deleted data cannot be restored. The server deletion takes place only after this version has become the lowest version allowed to run, and until then that data stays on our server unused. Your running history is not part of this and stays.

---

## 6. Local Storage
RunStrict stores data locally on your device:

- SQLite database: Run history, lap records, route data, the movement record of each run (which map hexagons you were in, and when), your character, items and hexagon visits, crash recovery checkpoints
- JSON file: Your cached user profile
- App preferences: Mute settings, app configuration

This data remains on your device and is not accessible to us unless you explicitly sync it. Uninstalling the app will delete this local data.

---

## 7. Children's Privacy
RunStrict is not directed to children under 13. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe your child has provided us with personal information, please contact us at esther.runstrict@gmail.com. If we become aware that a child under 13 has provided personal information, we will delete it promptly.

---

## 8. Security
We implement industry-standard security measures including:

- Row-Level Security (RLS) on all database tables
- Authentication via established OAuth providers (Apple, Google)
- Encrypted data transmission (HTTPS/TLS)
- Server-side validation of all uploaded runs

No method of transmission or storage is 100% secure. We cannot guarantee absolute security of your information.

---

## 9. Your Rights
Depending on your jurisdiction, you may have rights to:

- Access: Request a copy of your personal data
- Correction: Request correction of inaccurate data
- Deletion: Request deletion of your account and associated data
- Portability: Request your data in a machine-readable format
- Objection: Object to certain processing of your data

To exercise these rights, contact us at esther.runstrict@gmail.com.

---

## 10. International Data Transfers
Your data may be processed and stored in countries other than your own. We use Supabase infrastructure which may store data in multiple regions. By using RunStrict, you consent to such transfers.

---

## 11. Changes to This Policy
We may update this Privacy Policy periodically. We will notify you of significant changes via the app. The "Last Updated" date at the top of this document reflects the most recent revision.

---

## 12. Contact Us
If you have questions or concerns about this Privacy Policy or our data practices:

**Email:** esther.runstrict@gmail.com

RunStrict
