# Authentic YA HALA Photography — Source Record & Manual Supply Guide

Interior, exterior, and atmosphere photographs on this website contain **zero AI-generated images**, **zero generic stock photos**, and **zero images of other Moroccan restaurants**. Illustrative AI-generated food photography (explicitly labeled as such) is stored separately in `/public/images/menu/` for dishes and hospitality.

## Reference Pages Containing Real YA HALA Photographs

These third-party review platforms host user-submitted photographs of Restaurant YA HALA in Meknes. Because user photos on these platforms are protected by copyright and platform Terms of Service (and protected against automated scraping/hotlinking), they have **not** been scraped or copied automatically.

1. **Restaurant Guru:** https://restaurantguru.com/Restaurant-YA-HALA-Meknes-Meknes-2
2. **Tripadvisor:** https://www.tripadvisor.com/Restaurant_Review-g293735-d7815200-Reviews-Restaurant_YA_HALA_Meknes-Meknes_Fez_Meknes.html
3. **Trip.com:** https://us.trip.com/restaurant/morocco/meknes/detail/restaurant-ya-hala-meknes-23877617/

## Folder Organization

### Menu Dish Photos → `/public/images/menu/`
See `/public/images/menu/README.md` and `/public/images/menu/manifest.json` for exact filenames:
- `/images/menu/chicken-tagine.webp`
- `/images/menu/meat-tagine.webp`
- `/images/menu/moroccan-couscous.webp`
- `/images/menu/moroccan-pastilla.webp`
- `/images/menu/zaalouk.webp`
- `/images/menu/homemade-moroccan-bread.webp`
- `/images/menu/moroccan-desserts.webp`
- `/images/menu/moroccan-mint-tea.webp`
- `/images/menu/fresh-orange-juice.webp`

### Restaurant Space Photos → `/public/images/ya-hala/`
- `/images/ya-hala/hero/hero-main.webp` (16:9)
- `/images/ya-hala/exterior/entrance.webp` (4:3)
- `/images/ya-hala/interior/dining-room.webp` (4:3)
- `/images/ya-hala/interior/decor-details.webp` (4:3)
- `/images/ya-hala/atmosphere/hospitality.webp` (4:3)

Once authorized photos are saved into these folders, set each item's `imageSrc` field inside `src/data/restaurantConfig.ts` to activate them automatically with `object-cover`, lazy loading, and descriptive alt text.
