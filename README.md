# Salon Books

A bookkeeping app for salon stylists. Log appointments, income, tips, expenses, and booth rent, then check weekly, monthly, and yearly reports and export a Schedule C tax summary PDF. On iPhone you can scan a receipt and the app fills in the expense for you.

Team project for CSC 481 (Software Engineering) at Cal State Dominguez Hills.

| Folder | What's in it |
|---|---|
| [`salon-books-app`](salon-books-app) | Mobile app: React Native, Expo SDK 57, Expo Router, TypeScript |
| [`salon-books-backend`](salon-books-backend) | REST API: Java 21, Spring Boot 3.4, Flyway, Supabase (Postgres, Auth, Storage) |

Users sign in through Supabase Auth. The app sends the Supabase access token to the Spring Boot API, and the API is the only thing that touches the database.

## Where it runs

| Device | Computer you need | Receipt scanning |
|---|---|---|
| iPhone Simulator | Mac with Xcode | Yes, in a build from `npx expo run:ios` |
| iPhone | Mac with Xcode | Yes |
| Android Emulator | Mac, Windows, or Linux with Android Studio | No |
| Android phone | Mac, Windows, or Linux | No |

The backend runs on Mac, Windows, or Linux.

The app was built and tested on iPhone first. It also runs on Android, with a few gaps: receipt scanning uses Apple's Vision framework so it's iPhone only, icons don't show yet, and date fields open as pop-up dialogs on their own.

## 1. Install the tools

| Tool | Used for | Get it |
|---|---|---|
| Git | cloning the repo | [git-scm.com](https://git-scm.com) |
| Node.js 22 or 24 (LTS) | the app | [nodejs.org](https://nodejs.org) |
| JDK 21 | the backend | [adoptium.net](https://adoptium.net) (Temurin 21) |
| Maven 3.6.3 or newer | the backend | macOS: `brew install maven`<br>Windows: `scoop install maven`, or download from [maven.apache.org](https://maven.apache.org/download.cgi)<br>Linux: `sudo apt install maven` |

Then, depending on the device:

- **iPhone (Simulator or real):** a Mac with Xcode from the Mac App Store, plus CocoaPods (`brew install cocoapods`). Open Xcode once and add an iOS Simulator under Xcode > Settings > Components.
- **Android Emulator:** Android Studio with a virtual device. Expo's [Android Studio Emulator guide](https://docs.expo.dev/workflow/android-studio-emulator/) walks through it, including `ANDROID_HOME`.
- **Android phone:** nothing extra on the computer.

Clone the repo:

```bash
git clone https://github.com/JayOlivasCox/salon-books.git
cd salon-books
```

## 2. Set up Supabase

`salon-books-app/.env` already points at the team's Supabase project. **On the team?** Get the backend values from Jay and skip to step 3.

**Running your own copy?** Create a free project at [supabase.com](https://supabase.com), then:

1. In Authentication settings, keep the Email provider on. For quick testing, turn off **Confirm email** so new accounts can sign in right away.
2. Grab these:
   - **Project URL** and **publishable key** (Project Settings > API Keys), for the app.
   - **Secret key** (same page), for the backend only. Never put it in the app.
   - **Database connection:** click **Connect**, pick **JDBC**, and copy the **Session pooler** string (port 5432), not the transaction pooler. You'll also need the database password you chose when you created the project.

## 3. Start the backend

```bash
cd salon-books-backend
cp .env.example .env        # Windows: copy .env.example .env
```

Fill in `.env`. The comments in it say where each value comes from. Then load it and start the server from the same terminal.

**macOS / Linux** (or Git Bash on Windows):

```bash
set -a; source .env; set +a
mvn spring-boot:run
```

**Windows (PowerShell):**

```powershell
Get-Content .env | ForEach-Object {
  if ($_ -match '^\s*([A-Za-z_]\w*)\s*=(.*)$') {
    [Environment]::SetEnvironmentVariable($Matches[1], $Matches[2].Trim().Trim('"').Trim("'"))
  }
}
mvn spring-boot:run
```

The first start creates the tables and the private `receipts` storage bucket. Open http://localhost:8080/actuator/health and you should see `{"status":"UP"}`.

Keep this terminal running. If you open a new terminal for the backend, load `.env` again before running `mvn`.

## 4. Run the app

In a second terminal, from the repo root:

```bash
cd salon-books-app
npm install
```

### Point the app at your backend

The app reads the API address from `EXPO_PUBLIC_API_URL`. Put your own values in `salon-books-app/.env.local`. It overrides `.env`, and git ignores it, so your IP address never gets committed.

| Where the app runs | `EXPO_PUBLIC_API_URL` |
|---|---|
| iPhone Simulator | `http://localhost:8080` (already the default) |
| Android Emulator | `http://10.0.2.2:8080` |
| Real phone | `http://YOUR-COMPUTER-IP:8080` |

```bash
# salon-books-app/.env.local
EXPO_PUBLIC_API_URL=http://192.168.1.20:8080
```

To find your computer's IP: on macOS run `ipconfig getifaddr en0`, on Windows run `ipconfig` and use the IPv4 Address under Wi-Fi, on Linux run `hostname -I`. A real phone has to be on the same Wi-Fi as the computer.

Using your own Supabase project? Add it to `.env.local` too:

```bash
EXPO_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
```

After you change `.env.local`, restart with `npx expo start --clear`.

### iPhone Simulator (Mac)

```bash
npx expo run:ios
```

This builds the app and opens it in the Simulator. The first build takes a few minutes. Receipt scanning works in this build. The Simulator has no camera, so drag a receipt photo onto it and pick it from the photo library.

For a quicker start without a build, run `npx expo start` and press `i`. Expo installs the matching version of Expo Go in the Simulator. Receipt scanning is off in Expo Go.

### iPhone (Mac)

1. Set `EXPO_PUBLIC_API_URL` in `.env.local` to your Mac's IP.
2. Sign in to Xcode with your Apple ID (Xcode > Settings > Accounts). A free account works.
3. Plug in your iPhone and run:

   ```bash
   npx expo run:ios --device
   ```

   Pick your phone from the list.
4. If iOS asks, turn on Developer Mode (Settings > Privacy & Security > Developer Mode), then trust your Apple ID under Settings > General > VPN & Device Management.

With a free Apple ID the app stops opening after 7 days. Run the command again to reinstall it.

No Mac? Putting the app on an iPhone without one needs a paid Apple Developer account and Expo's cloud builds. See [Create a development build](https://docs.expo.dev/develop/development-builds/create-a-build/).

### Android Emulator (Mac, Windows, Linux)

1. Start a virtual device from Android Studio's Device Manager.
2. Set `EXPO_PUBLIC_API_URL=http://10.0.2.2:8080` in `.env.local`.
3. Run `npx expo start` and press `a`. Expo installs the matching version of Expo Go on the emulator and opens the app.

### Android phone (Mac, Windows, Linux)

1. On the phone, install Expo Go for **SDK 57** from [expo.dev/go](https://expo.dev/go). The Play Store version may be built for a different SDK, and then it won't open this project.
2. Set `EXPO_PUBLIC_API_URL` in `.env.local` to your computer's IP.
3. Run `npx expo start` and scan the QR code with Expo Go.

## Try it

Create an account on the sign-in screen, enter a business name, then tap an open slot on the Today tab to add an appointment.

## Troubleshooting

**"Can't connect right now."** The app can't reach the API. Open `http://YOUR-COMPUTER-IP:8080/actuator/health` in the phone's browser. If it doesn't load, check that the phone and computer are on the same Wi-Fi and that your firewall lets Java accept connections (Windows asks the first time the backend starts; allow it on private networks). Campus and public Wi-Fi often block devices from reaching each other, and a phone hotspot gets around that.

**"Check your email to confirm your account."** Click the link in the email, then sign in. Or turn off Confirm email in Supabase.

**Expo Go says the project is incompatible.** Your Expo Go is for a different SDK. Install the SDK 57 version from [expo.dev/go](https://expo.dev/go).

**Port 8080 is taken.** Add `PORT=8081` to the backend's `.env` and use `:8081` in `EXPO_PUBLIC_API_URL`.

**Changes to `.env.local` don't show up.** Restart with `npx expo start --clear`.

## Tests

Backend unit tests (no database needed):

```bash
cd salon-books-backend
mvn test
```

App type check and lint:

```bash
cd salon-books-app
npx tsc --noEmit
npx expo lint
```

## More docs

- [Backend README](salon-books-backend/README.md): architecture, every endpoint, the sync protocol, and the money rules
- [App README](salon-books-app/README.md): what each screen does
