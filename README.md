# ChennaiOne Mobile App Frontend Replica

A pixel-perfect, high-fidelity frontend replica of the **ChennaiOne** multimodal public transport app (CUMTA / MTC Chennai, Tamil Nadu).

Built purely as a standalone modern frontend using **React 19**, **Vite**, **Tailwind CSS**, and **Lucide Icons** — with zero backend required.

---

## 📱 Replicated Screens & Flows

### 1. Active Ticket Screen (New Reference Images 1 & 2)
- **Top Header**: `Active Ticket` with a translucent pill button `History >` to view past rides.
- **Ticket Paper Backdrop**: Curved ticket styling with vertical repeated watermark border: `BUS TICKET • BUS TICKET...`.
- **MTC Header**: `MTC CHENNAI`, Tamil title `மா. போ. க. (சென்னை)`, teal ChennaiOne watermark `( 1`, `22/10/2026`, `👤 x 1`, `ID: 2621...` with copy action.
- **Green Validity Countdown Box**: Vivid green pill banner with a real-time ticking digital countdown (`02 : 58 : 51`).
- **Route & Bus Summary**:
  - Yellow badge: `🚌 70 | Ordinary`
  - Large fare: `₹ 5`
  - **3D Cute Pink City Bus** isometric illustration.
- **Activated Ticket Blue Badge**:
  - Vibrant blue card with checkmark `✓ Activated Ticket`
  - Prominent code: **`K 0 0 2 2`**
  - Yellow & Cyan ChennaiOne arc branding.
- **Route Coordinates**:
  - `Source: ST. THOMAS MOUNT P.O`
  - `↘ Destination: Alanthur Metro`
  - `Board Bus from ST. THOMAS MOUNT P.O`
  - `NEXT ARRIVAL: --` | `VALIDITY: 12:34 AM`
  - Passenger count: `Adult: 1`
- **Central Scannable QR Code**: High-density QR code graphic with the circular `( 1` emblem centered in the matrix.
- **CTA**: Full-width blue `Show Bus Ticket` button.
- **Tamil Footer**: `பயணம் செய்தமைக்கு நன்றி` (*Thank you for traveling*).

### 2. Thermal Paper Bus Ticket Modal (New Reference Image 3)
- Triggered by clicking **`Show Bus Ticket`**.
- Overlay with headline: *"Your bus ticket for 70 bus is ready!"*.
- Authentic textured thermal paper ticket with **jagged/serrated torn top and bottom edges**:
  - Vertical border watermark: `MTC, CHENNAI • MTC, CHENNAI...`
  - Header: `மா. போ. க. (சென்னை)` & `ST. THOMAS MOUNT P.O`
  - `T No: 262148154    10/22/2026    21:34`
  - Faint circular MTC logo watermark in the background.
  - Route: `ST. THOMAS MOUNT P.O → Alanthur metro`
  - Calculation: `Ad: 1 x 5.00 = Rs. 5.00`
  - Big Tamil currency stamp: **`ரூ. 5.00`**
  - Footer notice: `மோட்டார் வாகன விதிகளுக்குட்பட்டது` (*Subject to Motor Vehicles Rules*).
  - Matching cream button: **`Go Back`**.

### 3. Home Screen
- **Status Bar**: Android status bar with time (`9:00 PM`), network speed (`371 KB/s`), Bluetooth, VoLTE, 5G, and `89%` battery.
- **Top Map Header**: Stylized Chennai map backdrop with the Google watermark, route marker `179B`, lush green tree canopies, and location indicators:
  - `You are in ↗ Alandur.` (Interactive stop modal)
  - `There are 🚌 16 buses ↗ around you.`
- **Search Bar**: Signature magenta-to-fiery-red gradient pill:
  - *"Where are you going?"* with magnifying glass.
  - Interactive search drawer featuring major Chennai terminals (Alandur, Guindy, Koyambedu CMBT, Kilambakkam KCBT, Chennai Central, T. Nagar, Airport, Tambaram).
- **Transport Mode Carousel**: 3D vector-rendered cards for **Bus**, **Metro**, **Train**, **Auto** (iconic yellow-and-green Chennai auto rickshaw), and **Private**.
- **Metro Yellow Line Promo Banner**: Yellow Line 30% OFF banner (`₹16 → ₹11`, smartphone CUMTA UPI preview) with 4-dot carousel indicators.
- **Track Your Buses**:
  - `Nearby Stop: Alandur Metro RS` with `Show all >` button.
  - Direction 1: `Towards ST. THOMAS MOU... +37 more >`
    - **52C**: `To Hasthinap...` | Live indicator + green pill `2 MIN` | `ORD`
    - **70V**: `To Kcbt - Kila...` | Live indicator + green pill `2 MIN` | `DLX` • `THEN 4 MIN, 6 MIN`
  - Direction 2: `Towards ST. THOMAS MOUNT P.O (SW)`
    - **S82**: `To Madipakk...` | Scheduled `09:10 PM` | `EXP` • `SCHEDULED`
  - Interactive click on any bus opens the live stop-by-stop route schedule and occupancy!

### 4. Past Tickets Screen (History)
- Centered header: **Past Tickets**.
- Active ticket quick-access card (*"LIVE • K0022 - ST. THOMAS MOUNT P.O → Alanthur Metro • ₹ 5"*).
- Complete historical journey cards matching exact layout:
  - `PERUNGALATHUR ↘ Alandur Depot` (₹ 25 • 22 Oct 2026, 12:20 pm • Expired)
  - `MAMBAKKAM VIT UNI... ↘ PERUNGALATHUR` (₹ 30 • 22 Oct 2026, 11:57 am • Expired)
  - `PERUNGALATHUR ↘ Alanthur metro` (₹ 13 • 20 Oct 2026, 1:25 pm • Expired)
  - `PERUNGALATHUR ↘ Alandur Depot` (₹ 25 • 20 Oct 2026, 09:40 am • Expired)
- Tapping any ticket opens an authentic **MTC Digital E-Ticket Receipt** modal with barcode, fare breakdown, and transaction ID.

### 5. Pass Tab
- Header: **Explore City with Passes** with support headset icon.
- Heritage Banner: 3D MTC white bus with gold ribbon medallion, purple accent, blue sparkle, and yellow bus badge.
- Pass Selector:
  - **1000 Pass** (Gold MTC medallion, selected blue border with checkmark badge, *"Valid in all non-AC buses"*, `₹1000`).
  - **2000 Pass** (Silver MTC medallion, *"Valid in all buses including AC"*, `₹2000`).
- **★ Buy Now** Button: Interactive checkout flow supporting simulated UPI / Netbanking and instant digital pass activation.

### 6. Account Tab
- Circular Back Arrow button `←`.
- Profile Header:
  - Red avatar circle with letter `D`.
  - Name: **Dharani**.
  - Phone: `9042503337`.
  - Interactive `View Profile` link.
- Grouped Action Cards:
  - **Group 1**: Favourites, Preferences, Transit Preferences, Payment Management.
  - **Group 2**: Share with Friends, My Rides, Help and Support, Safety.
  - **Group 3**: About Us, Logout.

### 7. Floating Bottom Navigation Bar
- Pixel-matched floating dock with 5 actions:
  - `Home` (Red when active)
  - `Tickets` (Red when active)
  - **Dynamic Center FAB**:
    - Glowing blue-indigo-purple gradient circle with outer shadow.
    - Context-aware label & icon:
      - On Home: `BUS TICKET`
      - On Tickets: `BUS OTP` (with 4-slot PIN graphic)
      - On Pass / Account: `BUS QR` (with scanner reticle)
    - Clicking FAB opens the interactive **Live MTC Digital QR Ticket & OTP Generator**.
  - `Pass` (Dark when active)
  - `Account` (Red when active)
  - Android gesture bar indicator at the bottom edge.

### 8. Interactive Toolbar
- Switch seamlessly between **Mobile Phone Frame** (smartphone frame with notch, camera, rounded chassis) and **Fullscreen Responsive Mode**.
- Toggle between fixed `9:00 PM` (exact screenshot time) and live system clock.
- Quick screen jump buttons: `[Home] [Active Ticket] [History] [Pass] [Account]`.

---

## 🚀 Running the Project

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

To create a production build:
```bash
npm run build
```
