# SIH 2026 Judging Demo Script (21-Step Workflow)

## Step-by-Step Demonstration for Judges

1. Open `http://localhost:3000` in browser.
2. Point out **Zero-Login Passenger Access**: No account required to check bus location or arrival time.
3. Observe the **Sustainability KPIs Banner**: Active Buses, % Clean Fuel Fleet, Annual CO2 Saved.
4. Type `"Shimla"` into the front-and-center search bar.
5. Filter by **`⚡ Electric Him Tarang`** pill button to highlight zero-emission electric buses.
6. Click on **`HRTC 101 (Shimla to Manali Express)`** card.
7. Point out the **Driver Card**: Driver Name (*Ramesh Kumar*), Conductor Name (*Pankaj Chandel*), and **`📞 Call`** buttons.
8. Point out the **Fuel & Emission Badges**: `⚡ Electric (Him Tarang)` & `BS-VI`.
9. Point out the **Live ETA Countdown**: *"Arriving in 8 min"*.
10. Click **"View Full Stop Timeline"** to expand vertical route sequence with animated `NEXT STOP` indicator.
11. Tap the **`हिन्दी` Language Toggle** in header -> verify instant Hindi UI translation across Search, Driver info, and Badges.
12. Click **Live Map** link in navbar -> observe full-screen Leaflet map with moving green bus icons.
13. Select route **`HRTC-101 — Shimla to Manali Express`** from dropdown -> observe green polyline overlay and stop pins.
14. Open a new browser tab to **`http://localhost:3000/driver`**.
15. Enter registered driver mobile number **`9816012345`** -> Click "Send Verification OTP".
16. Enter OTP **`1234`** -> Click "Verify & Start Duty".
17. Click **"Start Duty & Broadcast GPS"** -> observe active status banner.
18. Open a new tab to **`http://localhost:3000/admin`**.
19. Point out the **Admin Command Center**: Total fleet status, On-time rate, and registered bus table.
20. In Judge Demo Controls, click **"Inject Landslide Delay (+25m)"** -> observe bus status switch to `DELAYED` and alert created.
21. Click **"Inject Mountain GPS Outage"** -> observe bus switch to `OFFLINE` with *"Last Known Location"* fallback badge.
