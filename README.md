# Garden Greens Ordering Grove

Build a modern, minimalist, mobile- and desktop-optimized website for **Green Yard**, a business that sells both **indoor and outdoor plants** and helps people decorate their indoor or outdoor spaces with plants in a hassle-free way.

### Language & Tone

Use **simple, friendly, everyday English** across the entire website. Avoid stiff corporate jargon, technical terms, or complex words.

Keep copy clear, warm, and practical so any visitor immediately understands what Green Yard offers and how to order or ask for help.

### Visual Direction & UI References

Combine the clean editorial spacing and easy-to-scan structure of a modern plant shop with a rich, calming deep forest-green visual theme (dark botanical green surfaces paired with soft off-white/cream text, crisp white/light accents where needed for high contrast, rounded cards, subtle borders, and generous breathing room).

Make sure text contrast is always easy to read on both mobile and desktop screens.

Use smooth, subtle hover states, sticky/clean navigation, and a responsive layout that works effortlessly on phones (thumb-friendly buttons, clean spacing, no horizontal overflow) and wide desktop screens.

Use clean placeholder plant photography or high-quality SVG/CSS botanical visuals where real photos are not yet uploaded, and clearly structure image slots so real photos can be swapped in easily.

### Core User Journeys & Pain Points to Solve

People shop for plants in two different ways, and many hesitate because they don't know what survives in their space or don't want a clunky online checkout:

**Independent Buyers:** Visitors who already see a plant they like want to pick a quantity, add it to a cart, review their items, and send the order straight to Green Yard's WhatsApp hotline with the plant names and quantities clearly listed.

**Space-Styling & Help Seekers:** Visitors who have a room, balcony, living area, office corner, or outdoor yard to decorate—and feel unsure about light, pets, or care time—want a quick, stress-free form that sends all their details and photos to WhatsApp so Green Yard can message them back with advice.

### Required Sections & Features

**Header & Navigation**

Brand logo/name: **Green Yard** (with a subtle tagline like "Indoor & Outdoor Plants Made Easy").

Clean navigation links: *Home*, *Plants*, *How It Works*, *Decorate My Space*, *Why Green Yard*, *Contact*.

A visible **Cart** button showing the live total item count, plus a quick **WhatsApp** action.

Mobile hamburger menu that opens smoothly on small screens.

2. **Hero Section**

Bold, clear headline and short subheadline in simple English explaining that Green Yard helps brighten indoor rooms, balconies, and outdoor gardens with healthy plants—whether you want to pick your own or get help choosing.

Two clear CTAs: a primary button to **Browse Plants** and a secondary button to **Get Space Help** (scrolling to the space form or opening it cleanly).

Quick trust highlights (e.g., Indoor & Outdoor Plants, Easy WhatsApp Ordering, Personal Space Help).

3. **About Green Yard**

Brief, warm story of **Green Yard**: why we exist, who we help, when we are available, where we serve, how we work, and why customers choose us (covering the 5W1H naturally in plain language).

Emphasize genuine care for plants and helping customers pick plants that actually fit their home and lifestyle instead of guessing.

4. **Available Plants Display & Cart System**

Filterable plant catalog (e.g., *All*, *Indoor*, *Outdoor*, *Easy Care*, *Pet Friendly*) with search or simple sorting if helpful.

Each plant card shows: plant photo/visual, plant name, category badge (Indoor / Outdoor), short 1-line care/spot tip (e.g., "Likes bright indirect light" or "Great for sunny yards"), price, **quantity selector (- / + or number input)**, and an **Add to Cart** button (with clear visual feedback like "Added to Cart" and updating the cart count).

**Cart View (Slide-over drawer or dedicated cart modal/section)**:

Lists every added plant, unit price/info, quantity controls (- / +), remove item option, and total summary.

Optional customer name or quick note field (kept short and optional so it stays hassle-free).

Prominent **"Send the Order"** button: clicking it builds a clean, readable text summary containing each **plant name** and **quantity** (plus any optional note) and opens `https://wa.me/[WHATSAPP_NUMBER]?text=...` in a new tab/window. Also show a fallback message preview or copy-text option in case pop-ups are blocked on a device.

5. **How It Works (Two Simple Paths)**

**Path A — Pick & Order Yourself:** Browse plants -> Choose quantity & add to cart -> Click **"Send the Order"** to message our WhatsApp.

**Path B — Let Us Help You Decorate:** Fill out the short space form -> Attach photos -> Send details to WhatsApp -> We reply on WhatsApp to guide you.

6. **Decorate My Space Form (Guided WhatsApp Help)**

Designed for users who want help picking plants for a space. Include clean, easy-to-answer fields:

**Where are plants needed?** Radio/select options: *Indoor*, *Outdoor*, or *Both (Indoor & Outdoor)*.

**Lighting in the space:** Options such as *Low / Shady Light*, *Bright Indirect Light*, *Direct Sunlight*, or *Mix of Sun & Shade*.

**Any special needs / specifications:** Checkboxes/options like *Pet friendly*, *Low maintenance / busy schedule*, *Air-purifying / fresh look*, plus a short text box for *Other notes*.

**How often do you tend to plants?** Options like *Every day*, *A few times a week*, *Once a week*, or *Not sure / need easy ones*.

**Do you need our maintenance help?** Options like *Yes, regular care/maintenance help*, *Just setup advice first*, or *No, I will care for them myself*.

**Your Location (Town selector):** A dropdown of towns (include common Sri Lankan towns such as *Dehiwala*, *Mount Lavinia*, *Moratuwa*, *Ratmalana*, *Nugegoda*, *Maharagama*, *Colombo 03*, *Colombo 05*, *Colombo 07*, *Battaramulla*, *Kotte*, *Piliyandala*, plus an *Other Town* option with a text input if selected).

**Attach Photos:** A multi-file image upload input (`accept="image/*"`, `multiple`) that shows thumbnail previews and selected file names so the user can see what they attached.

**Submit / Send to WhatsApp Button:** Formats all selected answers, town, and attached photo file names into a neat WhatsApp message and opens `https://wa.me/[WHATSAPP_NUMBER]?text=...`. Also include a helpful note reminding the user that they can directly attach/send their selected photos inside the WhatsApp chat right after the message opens (since standard `wa.me` links pre-fill text rather than binary image files).

7. **Why Choose Green Yard**

Clear cards/points highlighting practical benefits: healthy indoor & outdoor plants, honest guidance so plants thrive, zero complicated checkout, custom help for tricky spaces, and direct human replies on WhatsApp.

8. **Contact & Footer**

Direct WhatsApp hotline link (`https://wa.me/[WHATSAPP_NUMBER]`), service hours, service areas, quick navigation links, and a clean copyright footer for **Green Yard**.

### Technical & Quality Notes

Use clean, modular, semantic code (HTML/CSS/JS or React/Next.js—whatever fits your project setup best) with zero placeholder lorem ipsum text.

Ensure all WhatsApp links use `encodeURIComponent(...)` properly so line breaks, emojis/symbols, and plant quantities format cleanly on iOS, Android, and desktop WhatsApp.

Test and ensure no overlapping elements, clipped text, or broken buttons on mobile viewports (375px–430px) and desktop viewports (1280px+).

Green Yard — Business Profile & Task 01 Overview

Business Overview & Problem Solved

Business Name: Green Yard

What We Do: Green Yard is a home-grown indoor and outdoor plant shop and space-styling helper. Whether someone wants to pick their own plants or needs guidance decorating a room, balcony, office, or yard, Green Yard makes bringing greenery home simple and stress-free.

Real-Life Problem Solved: Many people want plants in their homes or gardens but run into two common problems: buying plants that do not match their light or care routine (leading to wilting or pests), or feeling overwhelmed when trying to decorate an empty corner, balcony, or yard. Buyers also often prefer ordering directly through a quick chat rather than dealing with complicated checkout forms.

Target Audience: Homeowners, apartment and condo dwellers, office or remote workers, gift buyers, and people with outdoor yards or balconies who want healthy indoor or outdoor plants and optional help planning their space.

Purpose of the Website: To showcase available indoor and outdoor plants in a clean, easy-to-browse catalog, let independent buyers build a cart with quantities and send their order straight to WhatsApp, and give space-styling seekers a simple guided form that sends their room/yard details and photos to WhatsApp for personal follow-up.

Main Functionalities:

Plant catalog with category filtering (Indoor, Outdoor, Low Maintenance, Pet Friendly, etc.) and clear care notes.

Quantity selection and an interactive slide-over/drawer cart with a "Send the Order" button that formats plant names and quantities into a WhatsApp message.

A "Help Me Decorate My Space" form collecting indoor/outdoor/both preference, lighting level, special needs (such as pet friendly), care frequency, maintenance help needed, location with a town selector, and photo attachments, then sending a formatted summary to WhatsApp.

Mobile- and desktop-responsive layout with simple, everyday English.

2. 5W1H Breakdown

Who: Green Yard is run by a plant-loving team (including your mom's hands-on plant care and expertise) for everyday home, apartment, and garden owners who want healthy indoor and outdoor plants or simple space styling.

What: Healthy indoor and outdoor plants, ready-to-place greenery, and optional help choosing and arranging plants for specific spaces.

When: The website is available 24/7 for browsing, cart building, and space-help requests, with WhatsApp order confirmation and follow-up handled during active daily hours.

Where: Built around local plant care and delivery/service across towns in the local service area (with a town dropdown in the space-help form so customers can pick their town easily).

Why: Simple, honest guidance in plain English, plants suited to real spaces and care habits, zero checkout friction, and direct human help on WhatsApp when you want advice—or full independence when you already know what you want.

How: Visitors either pick plants, choose quantities, add to cart, and tap "Send the Order" to send the item list to WhatsApp, or fill out the short space-help form (space type, light, pet-friendly/other needs, care routine, maintenance help, town, and photos) and send it to WhatsApp so Green Yard can reply with tailored options.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/71bf3e55-9c1c-55e6-83c4-bbd9ae000149).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
