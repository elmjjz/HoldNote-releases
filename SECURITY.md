# HoldNote security design

How HoldNote encrypts your notes, what it defends against, and where its limits are.

## Keys

| Key | What it is | Where it lives |
|---|---|---|
| Vault key | A random 256-bit key that encrypts the database (SQLCipher). | In memory only while the notes are open. On disk only in wrapped form. |
| PIN key | Derived from your PIN with Argon2id: 64 MiB of memory and a 16-byte random salt, tuned on your phone to take about 0.75 s. | Never stored. Derived at unlock, then wiped. |
| Device key | An AES-256-GCM key in the Android Keystore, hardware-backed where the phone supports it. | Inside the phone's secure hardware. It cannot be exported. |
| Biometric key | An AES-256-GCM key in the Android Keystore. Each use needs a fresh strong biometric. | Android Keystore. Invalidated when a new fingerprint or face is enrolled. |

With a PIN, the vault key is wrapped twice: first with the PIN key, then with the device key. Without a PIN, only the device key wraps it, and the notes open without asking. Your PIN is never written anywhere.

The wrapped key is saved in one step that cannot stop halfway, so a sudden shutdown during a save leaves either the old copy or the new one.

## Operations

- **Unlock with PIN.** The device key removes the outer layer, the PIN key removes the inner one, and the vault key opens the database.
- **Unlock with fingerprint.** Offered after a PIN unlock. The fingerprint authorizes the biometric key, which unwraps a second copy of the vault key. The PIN always works as a fallback.
- **Change PIN.** The vault key is wrapped again with a new salt. The database is not re-encrypted.
- **Lock.** The vault key is wiped from memory, open notes are cleared from the screen, and the database is closed. This happens after the time you choose in the background, and after the same time without a touch.
- **Wrong PINs.** After 5 wrong PINs, each new attempt waits 30 s, and the wait doubles every time. The attempt is counted before it is checked, so closing the app does not skip it. Changing the phone's clock does not shorten the wait, and restarting the phone starts it again.
- **Choosing a file.** While you pick a backup file, the lock waits up to 3 minutes, or your own time if it is longer.

## Locked notes

A locked note is a second gate inside the open app. Its text is already in the encrypted database, and it is not encrypted again with its own PIN.

- The list and search show only the cover name you picked.
- Its PIN is separate from the app PIN and is kept only as a salted Argon2id hash.
- It opens only with its PIN or your fingerprint, and it closes again when the app closes.
- Wrong PINs count for all locked notes together, with the same waits as above.
- A locked note from a damaged or altered backup is refused instead of crashing the app.

## Earlier versions

Earlier versions of a note are kept in the same encrypted database, for a limited time and number. They are deleted with the note, are not included in backups, and open only from inside the note, so a locked note's versions need its PIN.

## Tags, pictures and the widget

Tags and the record behind the "most visited" order are kept in the same encrypted database. A locked note does not show its tags and is not found by them.

A picture you add is stored in the encrypted database in a smaller size. The original stays in your gallery until you agree to move it to the gallery's trash (Android 11 and newer).

The home screen widget has buttons only and never reads your notes. If the app is locked, it asks for the PIN first.

With a PIN set, the recent apps screen shows no picture of your notes. Before Android 13, some phones may still show one.

## Backups

A `.hnote` backup is encrypted with a key derived by Argon2id from a backup password that you choose, separate from your PIN. The file shows nothing about your notes. On import, the whole file is decrypted and checked before anything on the phone changes.

## Network

The only connection is a check for a newer version, and the download when you tap Update. Updates are downloaded only from GitHub over a secure connection, and Android installs one only if it carries the same signature as the app you have. It carries nothing about you or your notes, and you can turn it off in Settings. HoldNote is excluded from Android backups and has no analytics or crash reporting.

## Limits

- **A compromised phone.** Malware with root access, an accessibility service or a hostile keyboard can see what is on screen or typed while HoldNote is open.
- **The PIN is tied to your phone.** Files copied off the phone cannot be tried at all, since the device key never leaves it. On the phone, every guess goes through Argon2id and the waits.
- **No recovery.** No one can reset a forgotten PIN. Keep an exported backup and its password somewhere safe.
- **Backups** are only as safe as their password and where you keep them. Locked notes stay locked inside a backup, but anyone with the backup password can read them.
- **Locked notes** protect against someone using your phone while HoldNote is open, not against someone who already has the database key.
