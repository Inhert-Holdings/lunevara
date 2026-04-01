# The Midjourney Prompt Bible

## 200+ Copy-Paste Prompts for Stunning AI-Generated Images

### Your Complete Guide to Mastering AI Image Generation

This is not a list of generic one-liners. Every prompt in this guide has been engineered with precise visual language, tested style modifiers, and deliberate parameter choices. Each prompt includes a full explanation of why it works, so you learn the craft while you create.

---

## Table of Contents

1. Getting Started
2. Photography Style Prompts
3. Digital Art & Illustration Prompts
4. Logo & Brand Design Prompts
5. Interior & Architecture Prompts
6. Fashion & Lifestyle Prompts
7. Fantasy & Sci-Fi Prompts
8. Texture & Pattern Prompts
9. Social Media Asset Prompts
10. Prompt Formulas & Templates

---

## 1. Getting Started

### How Midjourney Prompts Work

A Midjourney prompt is a text description that the AI interprets to generate an image. The more specific and descriptive your prompt, the closer the output will match your vision. Every prompt is entered after the `/imagine` command in Discord.

A strong prompt typically includes:

- **Subject** -- What is the main focus of the image?
- **Style** -- What artistic style should it use?
- **Mood/Lighting** -- What atmosphere do you want?
- **Composition** -- How should the elements be arranged?
- **Parameters** -- Technical settings that control the output.

### Essential Parameters

**`--ar` (Aspect Ratio)**
Controls the width-to-height ratio of the image.
- `--ar 1:1` -- Square (default), great for social media profile images
- `--ar 16:9` -- Widescreen, ideal for desktop wallpapers and YouTube thumbnails
- `--ar 9:16` -- Vertical, perfect for phone wallpapers and Instagram Stories
- `--ar 4:5` -- Portrait, works well for Instagram feed posts
- `--ar 3:2` -- Classic photography ratio

**`--v` (Version)**
Selects which Midjourney model version to use.
- `--v 6` -- Latest version with improved prompt understanding and photorealism
- `--v 5.2` -- Strong stylization and artistic output
- `--niji 6` -- Optimized for anime and illustration styles

**`--style`**
Adjusts the aesthetic within a version.
- `--style raw` -- Less opinionated, more literal interpretation of the prompt

**`--stylize` or `--s`**
Controls how much artistic flair Midjourney applies. Range: 0 to 1000.
- `--s 0` -- Minimal stylization, closest to the literal prompt
- `--s 100` -- Default level
- `--s 500` -- Highly stylized and artistic
- `--s 1000` -- Maximum artistic interpretation

**`--chaos` or `--c`**
Controls how varied the initial grid results are. Range: 0 to 100.
- `--c 0` -- All four results will be very similar
- `--c 50` -- Moderate variety
- `--c 100` -- Wildly different results in each grid slot

**`--no`**
Negative prompting to exclude elements.
- `--no text, watermark, blurry` -- Removes unwanted elements

**`--q` (Quality)**
Controls render time and detail.
- `--q .25` -- Rough, fast draft
- `--q 1` -- Default quality
- `--q 2` -- Higher detail, slower rendering

### Tips for Better Results

1. **Be specific, not vague.** Instead of "a dog," say "a golden retriever puppy sitting on a wooden porch in autumn sunlight."
2. **Name real artists and photographers** to guide the style, such as "in the style of Annie Leibovitz" or "inspired by Studio Ghibli."
3. **Include lighting details.** Terms like "golden hour," "dramatic rim lighting," "soft diffused light," and "neon glow" dramatically change the mood.
4. **Use camera terminology** for photorealistic shots: lens focal length, aperture, camera model, and film stock all help.
5. **Stack descriptors for quality.** Phrases like "highly detailed, 8K, award-winning photography, professional color grading" push the output quality higher.
6. **Iterate and remix.** Use the variation buttons (V1-V4) and the remix feature to refine results you like.
7. **Use multi-prompts with `::`** to weight different parts of your prompt. For example: `forest::2 cabin::1` gives more emphasis to the forest.

---

## 2. Photography Style Prompts

> **Style Master Class: The Secret to Photorealistic Prompts**
>
> The single biggest lever for photorealism is naming specific camera gear. When you write "shot on Canon EOS R5 with 85mm f/1.4 lens," Midjourney pulls from its training data of images tagged with that equipment. Different lenses produce different looks: wide-angle lenses (16-35mm) create drama and distortion, standard lenses (50mm) feel natural and honest, and telephoto lenses (85-200mm) compress backgrounds and flatter faces. Always pair your camera with a lighting description and a named photography genre (editorial, documentary, commercial) for maximum realism.

### Portraits

**P1.** `Portrait of a young woman with freckles and auburn hair pulled into a loose bun, wisps framing her face, soft natural window light falling across her cheekbones creating gentle shadows, shallow depth of field with creamy bokeh background of an artist's studio, warm golden tones, luminous skin, editorial beauty photography, intimate and authentic, shot on Canon EOS R5 with 85mm f/1.4 lens, professional color grading --ar 4:5 --v 6 --s 200`

**WHY THIS WORKS:** Specifying "freckles and auburn hair pulled into a loose bun" gives the AI concrete physical details rather than leaving it to guess. The "wisps framing her face" adds naturalism. Naming the Canon EOS R5 and 85mm f/1.4 triggers the portrait-flattering compression and creamy bokeh associated with that classic portrait combination. The "artist's studio" background gives context without competing with the subject.

**P2.** `Elderly man with deep weathered wrinkles, kind pale blue eyes, and a silver beard catching the light, black and white portrait with dramatic Rembrandt lighting from a single source on the left casting a triangle of light on his shadowed cheek, ultra sharp detail on every line and pore of his skin texture, contemplative expression gazing slightly off-camera, timeless and dignified, shot on Hasselblad X2D with 100mm f/2.2 lens, fine art portrait photography --ar 4:5 --v 6 --style raw`

**WHY THIS WORKS:** "Rembrandt lighting" is a recognized term that creates that classic triangle of light on the shadowed cheek. Specifying "pale blue eyes" in a black-and-white portrait still influences the tonal values. The Hasselblad X2D signals medium-format resolution and that distinctive Hasselblad tonality. Using `--style raw` keeps the interpretation literal rather than over-stylized, which is ideal for realistic portraiture.

**P3.** `Environmental portrait of a blacksmith in his workshop, leather apron dusted with soot, muscular forearms gripping tongs holding a glowing orange piece of metal, sparks flying in a frozen arc caught mid-air, warm orange and amber light radiating from the forge in the background, deep shadows in the corners of the workshop, moody documentary atmosphere, gritty and authentic, shot on Sony A7R V with 35mm f/1.4 lens, wide open aperture, photojournalism style --ar 3:2 --v 6 --s 150`

**WHY THIS WORKS:** Environmental portraits tell a story by placing the subject in their element. The specific action details -- "gripping tongs holding a glowing orange piece of metal" -- create a moment frozen in time. The 35mm lens on full frame gives enough width to show the workshop environment while keeping the blacksmith prominent. The forge light creates a natural warm color palette that makes artificial lighting unnecessary.

**P4.** `Professional corporate headshot of a confident businesswoman in a tailored navy blazer, direct eye contact with a warm genuine smile, against a clean white background with subtle gradient shadow, professional three-point studio lighting with large softbox as key light and fill card eliminating harsh shadows under the chin, crisp and sharp focus on the eyes, modern corporate portrait, shot on Nikon Z9 with 105mm f/2.8 lens, neutral color grading --ar 4:5 --v 6 --s 100`

**WHY THIS WORKS:** Corporate headshots need a specific technical quality -- clean, sharp, well-lit, and professional. Describing the three-point lighting setup tells Midjourney exactly what lighting pattern to produce. The 105mm lens provides flattering compression without distortion. Low stylization (--s 100) keeps the output looking like a real professional photograph rather than an artistic interpretation.

**P5.** `Double exposure portrait of a woman's profile silhouette merged with a dense pine forest landscape, her hair becoming the treeline, birds flying from the crown of her head, dreamy and ethereal with soft pastel color palette of sage green, dusty lavender, and warm ivory, gentle film grain, organic flowing blend between human and nature, fine art photography, poetic and contemplative --ar 4:5 --v 6 --s 400`

**WHY THIS WORKS:** Double exposure is a well-understood photographic technique that Midjourney handles beautifully. By specifying exactly how the blend should work -- "hair becoming the treeline" and "birds flying from the crown of her head" -- you direct the composition rather than getting random overlaps. The high stylization (--s 400) is appropriate here because double exposures are inherently artistic, and more Midjourney interpretation enhances the dreamlike quality.

**P6.** `Candid portrait of a laughing grandmother holding her grandchild in a sun-dappled garden, genuine joy and connection between the two, soft afternoon light filtering through overhead leaves creating a natural spotlight, slightly overexposed highlights in the background adding an airy feel, warm earth tones with pops of flower colors, shallow depth of field, lifestyle family photography, heartfelt and authentic, shot on Fujifilm X-T5 with 56mm f/1.2 lens, Fuji Classic Chrome film simulation --ar 3:2 --v 6 --s 200`

**WHY THIS WORKS:** Emotion drives great portraits. Specifying "genuine joy and connection" pushes the AI toward natural expressions rather than posed looks. The Fujifilm camera and Classic Chrome film simulation reference triggers a specific color science known for warm, slightly desaturated tones. "Sun-dappled" is a powerful lighting keyword that creates organic light patterns.

**P7.** `Intense close-up portrait of a boxer's face moments after a fight, sweat beading on skin, one eye slightly swollen, determined and fierce expression, blood-red mouth guard visible, dramatic chiaroscuro lighting with a single harsh overhead source creating deep eye socket shadows, gritty high contrast black and white with visible film grain, raw and visceral, documentary sports photography, shot on Leica M11 Monochrom with 75mm f/1.25 Noctilux lens --ar 4:5 --v 6 --style raw`

**WHY THIS WORKS:** The extreme specificity of physical details -- sweat beading, swollen eye, mouth guard -- creates a photograph that feels like a captured moment rather than a posed image. The Leica M11 Monochrom is a camera that only shoots black and white, signaling serious fine art intent. "Chiaroscuro" is a Renaissance lighting term that Midjourney interprets as extreme contrast between light and shadow.

### Landscapes

**P8.** `Misty mountain valley at sunrise with layers of fog rolling between dark pine-covered peaks receding into the distance, golden light breaking through a gap in heavy clouds and illuminating a single ridge, foreground of wildflowers with morning dew, vast sense of scale and depth, majestic and serene, landscape photography, shot on Fujifilm GFX 100S with 23mm f/4 lens, ultra wide angle, hyperfocal distance for front-to-back sharpness --ar 16:9 --v 6 --s 250`

**WHY THIS WORKS:** Layered landscapes with atmospheric haze create natural depth. Specifying "receding into the distance" and "foreground of wildflowers" establishes a clear three-layer composition (foreground, midground, background) that is fundamental to strong landscape photography. The GFX 100S is a 100-megapixel medium format camera associated with the highest-resolution landscape work. "Hyperfocal distance" signals sharpness throughout the frame.

**P9.** `Dramatic aerial view of a turquoise glacial river winding in braided patterns through black volcanic sand in the Icelandic highlands, the contrast between vivid blue water and jet-black earth, shot from a drone at 200 meters altitude looking straight down, abstract natural patterns, high contrast, National Geographic feature photography, raw and otherworldly --ar 16:9 --v 6 --style raw`

**WHY THIS WORKS:** Aerial photography creates abstract compositions from natural landscapes. The color contrast between turquoise water and black volcanic sand is visually striking without needing any artistic embellishment, which is why `--style raw` works perfectly here. Specifying the altitude and angle (straight down) ensures a flat, map-like perspective rather than an angled view.

**P10.** `Long exposure photograph of a rocky coastline at twilight, silky smooth milky water flowing around jagged dark basalt rocks in the foreground, purple and orange gradient sky reflected in tidal pools, a distant lighthouse beam cutting through sea spray, 30-second exposure effect, ethereal and timeless, fine art seascape, shot on Canon EOS R5 with 16-35mm f/2.8 lens, ND filter for smooth water effect --ar 16:9 --v 6 --s 300`

**WHY THIS WORKS:** Long exposure is a well-understood photographic style. Specifying "silky smooth milky water" and "30-second exposure" tells Midjourney to render the water as that characteristic smooth, ethereal texture. The ND filter mention reinforces this. "Basalt rocks" adds geological specificity. The lighthouse provides a focal point that prevents the landscape from feeling empty.

**P11.** `Autumn forest path covered in a thick carpet of golden and crimson fallen leaves, sunbeams filtering through the canopy in visible volumetric shafts of light, a single red wooden bench sitting at a bend in the path, peaceful and contemplative, warm amber and russet color palette, shot on Leica Q3 with 28mm f/1.7 lens, Kodak Portra 400 film simulation with warm shift --ar 3:2 --v 6 --s 200`

**WHY THIS WORKS:** Autumn scenes are rich with color information for Midjourney to work with. The "single red wooden bench" provides a human-scale focal point and adds a narrative element -- someone could sit here. "Volumetric shafts of light" is a key term that triggers those beautiful visible light rays. Kodak Portra 400 is known for its warm, slightly pastel color rendering, and naming it shifts the entire color science of the image.

**P12.** `Desert sand dunes at golden hour with dramatic long shadows creating a rhythmic pattern of light and dark across the rippled surface, a single set of footprints leading from the bottom of the frame toward a distant dune peak, vast empty landscape under a deep blue sky transitioning to gold at the horizon, solitude and grandeur, shot on Phase One XT with 32mm lens, fine art landscape photography --ar 16:9 --v 6 --s 350`

**WHY THIS WORKS:** Deserts offer clean geometric compositions. The "rhythmic pattern of light and dark" exploits the interplay between low-angle light and the three-dimensional surface of dunes. The single set of footprints adds a human narrative element and creates a leading line that draws the eye deeper into the frame. Phase One XT signals ultra-high-resolution capture suited to large prints.

### Street Photography

**P13.** `Rainy night street scene in the Shinjuku district of Tokyo, towering neon signs in Japanese characters reflecting in wet pavement creating mirror-like pools of pink and blue light, a lone figure in a dark coat holding a translucent umbrella walking toward camera, steam rising from a ramen stall on the left, cinematic moody atmosphere with shallow depth of field, shot on Leica M11 with 50mm f/1.4 Summilux lens, high ISO grain adding texture, urban nocturnal photography --ar 3:2 --v 6 --s 300`

**WHY THIS WORKS:** Tokyo street photography at night is a genre unto itself. Neon reflections in rain-wet pavement double the visual information and create rich color. The "lone figure" is a classic street photography motif that provides human scale and narrative. Specifying the Leica M11 and Summilux lens references the rangefinder tradition of street photography. "High ISO grain" adds an authentic texture that makes the image feel shot rather than generated.

**P14.** `Candid street photography of a jazz musician playing a gleaming brass saxophone on a New York City sidewalk at golden hour, his eyes closed in concentration, shadow stretching long across the concrete, motion blur on passing pedestrians but the musician sharp and still, warm amber light on his face, a saxophone case with coins open at his feet, authentic and soulful, shot on Fujifilm X-T5 with 23mm f/1.4 lens, documentary style --ar 3:2 --v 6 --style raw`

**WHY THIS WORKS:** The contrast between the sharp musician and blurred pedestrians creates visual tension between stillness and movement. "Eyes closed in concentration" conveys genuine immersion in the music. The open case with coins grounds the scene in reality. Using `--style raw` keeps the image looking like authentic street documentary rather than a stylized portrait.

**P15.** `Old European cobblestone alley in a Mediterranean village, white-washed walls with blue shutters, laundry hanging on lines between the buildings casting striped shadows on the ground, a tabby cat sitting on a sun-warmed doorstep grooming itself, terracotta pots with red geraniums, warm afternoon light filtering down the narrow passage, peaceful and timeless, shot on Ricoh GR IIIx at 40mm equivalent, f/2.8 --ar 4:5 --v 6 --s 200`

**WHY THIS WORKS:** Mediterranean alleys are visually rich environments. Each detail -- blue shutters, striped laundry shadows, grooming cat, red geraniums -- adds a layer of lived-in authenticity. The Ricoh GR is a beloved street photography camera known for its sharp, contrasty rendering. The narrow alley creates natural framing and leads the eye through the composition.

### Product Photography

**P16.** `Luxury perfume bottle with faceted crystal glass catching and refracting light into rainbow prisms, sitting on a reflective black obsidian surface, dramatic studio lighting with a sharp rim light highlighting the glass edges and a soft key light illuminating the amber liquid inside, dark moody background fading to pure black, wisps of smoke or mist around the base, commercial product photography, ultra sharp detail, shot on Phase One IQ4 150MP with 120mm macro lens --ar 4:5 --v 6 --s 200`

**WHY THIS WORKS:** Perfume photography is all about making glass look expensive. Specifying "faceted crystal" and "refracting light into rainbow prisms" directs exactly how the glass should interact with light. Rim lighting on glass creates those bright edge highlights that separate the bottle from the background. The Phase One IQ4 150MP is the gold standard of commercial product photography, and naming it pushes image quality to the maximum.

**P17.** `Minimalist product shot of white wireless earbuds resting on a slab of raw white Carrara marble with subtle gray veining, one earbud angled slightly toward camera, soft diffused overhead lighting creating gentle shadows beneath each piece, background of smooth white paper sweep, Apple-style clean commercial photography, obsessive attention to negative space, crisp and precise --ar 1:1 --v 6 --s 100`

**WHY THIS WORKS:** Apple-style product photography follows strict rules: lots of white space, diffused overhead lighting, and precise product placement. Naming "Carrara marble" gives the surface a specific upscale texture that contrasts subtly with the smooth plastic of the earbuds. Low stylization (--s 100) keeps the result clean and commercial rather than artistic.

**P18.** `Artisan coffee bag standing upright on a rustic reclaimed wooden table, scattered whole coffee beans around the base, a ceramic pour-over dripper with steam rising visible against a dark background, warm directional light from a window on the right side, shallow depth of field blurring the kitchen herbs on a shelf behind, lifestyle product photography with a craft and authenticity feel, warm amber and brown tones --ar 4:5 --v 6 --s 150`

**WHY THIS WORKS:** Lifestyle product photography places the product in context so the viewer can imagine it in their own life. The supporting props -- scattered beans, pour-over dripper, kitchen herbs -- build a world around the product without overwhelming it. Directional window light is the gold standard for lifestyle shots because it feels natural and adds dimension through shadows.

**P19.** `Skincare bottle with frosted glass and minimalist label floating weightlessly in mid-air surrounded by a dynamic explosion of water splashes and suspended botanical ingredients -- lavender sprigs, aloe vera slices, and honey dripping in slow motion, clean bright white background, high-speed commercial photography freeze-frame effect, luxury beauty advertising, crisp and polished --ar 4:5 --v 6 --s 250`

**WHY THIS WORKS:** Floating product shots with ingredient splashes are a staple of beauty advertising. Listing the specific botanical ingredients -- lavender, aloe, honey -- communicates the product's nature visually. "Frosted glass" adds a tactile quality. The high-speed freeze-frame effect makes dynamic elements (splashes, dripping honey) feel dramatic and luxurious rather than messy.

### Food Photography

**P20.** `Overhead flat lay of an elaborate weekend brunch spread on a white marble table, featuring avocado toast with microgreens and poached eggs, a bowl of fresh mixed berries, golden flaky croissants, a ceramic cup of coffee with latte art, small vases of wildflowers, styled with natural linen napkins and vintage silverware, bright airy natural light streaming from a large window, editorial food styling, inviting and abundant, shot on Canon EOS R5 with 24-70mm f/2.8 lens at 35mm --ar 1:1 --v 6 --s 150`

**WHY THIS WORKS:** Overhead flat lays work because they reveal every element of the spread equally. Listing each item specifically -- microgreens, poached eggs, latte art -- gives Midjourney concrete details to render. The styling details (linen napkins, vintage silverware, wildflowers) create that curated-but-casual aesthetic popular in food media. Specifying "at 35mm" on a 24-70mm lens tells the AI the exact perspective.

**P21.** `Close-up macro shot of a chocolate lava cake being cut open with a silver dessert fork, warm molten dark chocolate flowing out in a glossy stream, dusted with powdered sugar on top, a single fresh raspberry and mint leaf garnish, shallow depth of field with the flowing chocolate in sharp focus and the plate edges soft, dark moody food styling on black slate, warm side lighting from the left, decadent and irresistible, shot on Sony A7 IV with 90mm f/2.8 macro lens --ar 4:5 --v 6 --s 200`

**WHY THIS WORKS:** The moment of cutting into a lava cake captures the most dramatic instant in food photography -- the reveal. Specifying the fork mid-cut and "flowing out in a glossy stream" creates action and urgency. The macro lens and shallow depth of field isolate the hero moment. Dark moody styling on black slate is a proven combination for rich chocolate desserts because it eliminates distracting colors.

**P22.** `Steaming bowl of tonkotsu ramen with rich milky pork broth, perfectly placed toppings arranged in sections: chashu pork slices with charred edges, a soft-boiled marinated egg cut in half showing the jammy orange yolk, nori sheets, sliced green onions, and black sesame seeds, chopsticks lifting a tangle of wavy noodles with steam curling upward visible against a dark izakaya background, dramatic side lighting creating a warm glow through the steam, editorial Japanese food photography --ar 4:5 --v 6 --s 250`

**WHY THIS WORKS:** Ramen photography depends on the precise arrangement of toppings. Listing each component and its specific state -- "jammy orange yolk," "charred edges" -- gives the AI a clear blueprint. The chopstick lift is the classic ramen money shot because it adds height and drama to a bowl that would otherwise be flat. Side lighting through steam creates that atmospheric halo effect prized in food photography.

**P23.** `Rustic Italian pizza Margherita fresh from a wood-fired oven with charred leopard-spotted crust bubbles, pools of melted buffalo mozzarella, bright red San Marzano tomato sauce, fresh green basil leaves wilting slightly from the heat, a long mozzarella cheese pull stretching from a lifted slice, styled on parchment paper on a wooden peel, flour dust on the dark surface, warm overhead light, Neapolitan authenticity, shot on Fujifilm X-T5 with 56mm f/1.2 lens --ar 3:2 --v 6 --s 200`

**WHY THIS WORKS:** Pizza photography lives and dies on the cheese pull. Specifying "long mozzarella cheese pull stretching from a lifted slice" ensures the most appetizing composition. "Leopard-spotted crust bubbles" is the specific term for properly charred Neapolitan crust. Naming the ingredients as "buffalo mozzarella" and "San Marzano" adds culinary authenticity that translates into visual specificity.

**P24.** `Fresh fruit smoothie in a tall clear glass with visible layers of purple acai, pink strawberry, and golden mango, condensation droplets running down the glass, surrounded by the raw ingredients -- whole strawberries, sliced mango, scattered acai berries, and fresh mint sprigs on a white marble surface, bright backlit setting creating a luminous glow through the glass, clean and vibrant, health and wellness photography, energizing color palette --ar 4:5 --v 6 --s 150`

**WHY THIS WORKS:** Layered smoothies create visual interest because each stripe tells a flavor story. Backlighting through a clear glass transforms the liquid into glowing color -- a technique used extensively in beverage advertising. Surrounding the glass with raw ingredients connects the final product to its natural origins, reinforcing the health messaging.

**P25.** `Artisan sourdough bread loaf being sliced on a dark walnut cutting board, revealing the open crumb structure with large irregular holes inside, flour dust suspended in the air caught by warm window light streaming in from the left, a serrated bread knife mid-cut, a small ceramic pot of salted butter and a honey dipper nearby, rustic farmhouse kitchen setting with warm earth tones, cozy and inviting, shot on Nikon Z8 with 50mm f/1.8 lens --ar 3:2 --v 6 --s 200`

**WHY THIS WORKS:** Bread photography is about texture: the contrast between the crispy crust and the soft, holey crumb. Specifying "open crumb structure with large irregular holes" shows artisan quality. Airborne flour dust caught in light adds an action-shot quality. The supporting props (butter, honey) suggest how the bread will be enjoyed, making the image more appetizing.

**P26.** `Fine dining dessert plate with a geometric tower of dark chocolate mousse layered with raspberry gel, edible gold leaf accents, an artistic sauce drizzle creating an arc across the dark slate plate, three precisely placed micro herb garnishes, a quenelle of vanilla bean ice cream with visible bean specks, Michelin-star restaurant plating, dramatic overhead studio lighting with deep shadows, culinary art --ar 1:1 --v 6 --s 300`

**WHY THIS WORKS:** Fine dining plating is architectural. Describing the "geometric tower" and "quenelle" (a specific oval shape made with two spoons) uses culinary vocabulary that produces accurate results. Edible gold leaf is a visual luxury marker. The "arc" sauce drizzle adds controlled artistic energy to the composition. Dark slate plates are the industry standard for high-contrast food presentation.

**P27.** `Stack of fluffy Japanese soufle pancakes five layers tall with a pat of butter slowly melting on top, warm maple syrup being poured from a small ceramic pitcher creating a glossy cascade down the sides, fresh blueberries tumbling down the stack, dusting of powdered sugar, morning light streaming through a cafe window illuminating the steam, jiggly and pillowy texture visible, comfort food photography --ar 4:5 --v 6 --s 200`

**WHY THIS WORKS:** Japanese soufle pancakes are distinct from regular pancakes in their height and jiggly texture. The active pour of maple syrup creates movement and a glossy highlight that photographs beautifully. Specifying "five layers tall" ensures impressive height. "Tumbling" blueberries add casual energy. The pour is the action moment that makes food photography feel alive.

### Macro & Nature

**P28.** `Extreme macro shot of morning dew droplets clinging to the silk threads of a spider web stretched between two blades of grass, each droplet acting as a tiny lens refracting the colorful bokeh of a sunrise meadow behind it, glistening rainbow highlights, shallow depth of field with only the center in sharp focus, magical and delicate, shot on Canon EOS R5 with MP-E 65mm f/2.8 1-5x macro lens at 3:1 magnification --ar 3:2 --v 6 --s 250`

**WHY THIS WORKS:** Macro photography reveals invisible worlds. Specifying that each dew drop acts as "a tiny lens refracting" the background is physically accurate and produces stunning results. The MP-E 65mm is the most extreme macro lens available, and naming it signals the super-close magnification ratio. The contrast between sharp center and soft edges creates a natural vignette effect.

**P29.** `Hummingbird frozen in mid-hover feeding from a bright red trumpet flower, wings blurred into a transparent disc, iridescent green and purple throat feathers catching sunlight and sparkling, tiny orange feet tucked up, background of soft green garden bokeh, high-speed wildlife photography with 1/8000 shutter speed freeze, vibrant and alive, shot on Nikon Z9 with 400mm f/2.8 telephoto lens --ar 3:2 --v 6 --s 200`

**WHY THIS WORKS:** Hummingbird photography requires extreme shutter speeds to freeze their 80-beats-per-second wings. Mentioning "1/8000 shutter speed" and "wings blurred into a transparent disc" tells Midjourney to show partial wing blur rather than frozen wings, which looks more natural. The iridescent feather colors are a signature feature that adds spectral beauty. The 400mm telephoto keeps a safe distance while filling the frame.

---

> **Style Master Class: Mastering Light in Every Prompt**
>
> Light is the single most important word in any prompt. Here is a cheat sheet of lighting keywords and what they produce:
>
> - **Golden hour** -- Warm, low-angle sun creating long shadows and amber tones. Best for landscapes and portraits.
> - **Blue hour** -- The cool twilight just after sunset. Creates moody, cinematic blue tones.
> - **Rembrandt lighting** -- A single light source creating a triangle of light on the shadowed cheek. Classic portrait technique.
> - **Rim lighting / backlighting** -- Light behind the subject creating a glowing edge outline. Adds drama and separation.
> - **Soft diffused light** -- Overcast or window light that wraps around the subject evenly. Flattering for beauty shots.
> - **Chiaroscuro** -- Extreme contrast between light and dark areas. Renaissance painting technique.
> - **Neon glow** -- Colored artificial light sources. Best for cyberpunk, urban, and nightlife scenes.
> - **Volumetric light** -- Visible light rays or shafts, often through fog, dust, or windows. Adds atmosphere and depth.
> - **Practical lighting** -- Light sources visible in the scene (lamps, candles, screens). Adds realism.
> - **Three-point lighting** -- Key, fill, and back light. Standard studio setup for clean, professional results.

---

## 3. Digital Art & Illustration Prompts

> **Style Master Class: Art Style Keywords That Transform Your Prompts**
>
> Naming an art style or specific artist dramatically redirects the output. Here are the most effective style keywords:
>
> - **Concept art** -- Polished, production-ready designs for games and film. Clean linework, clear silhouettes.
> - **Matte painting** -- Epic, cinematic environments blending painting and photography. Huge sense of scale.
> - **Cel-shaded** -- Bold outlines with flat color fills. Think Borderlands or Spider-Verse.
> - **Watercolor** -- Soft bleeding edges, visible paper texture, luminous color. Organic and delicate.
> - **Oil painting** -- Rich, thick brushstrokes with deep color saturation. Classic and prestigious.
> - **Vector / flat design** -- Clean geometric shapes, limited palette, no gradients or textures.
> - **Pixel art** -- Retro 8-bit or 16-bit aesthetic. Nostalgic and charming.
> - **Ukiyo-e** -- Japanese woodblock print style. Flat perspective, bold outlines, limited colors.

### Character Design

**D1.** `Full body character design reference sheet of a cyberpunk street samurai, showing front view, three-quarter view, and back view in a horizontal row, lean muscular build in a long black trench coat with glowing cyan circuit-trace patterns along the seams, retractable carbon-fiber katana on her back, augmented left eye with a red targeting HUD, undercut hairstyle with neon-tipped strands, combat boots with magnetic soles, utility belt with smoke grenades and data chips, cyberpunk fashion meets tactical gear, concept art style with clean white background, highly detailed, professional character sheet --ar 16:9 --v 6 --s 300`

**WHY THIS WORKS:** Character design sheets need multiple views for production use. Specifying "front view, three-quarter view, and back view in a horizontal row" creates a usable reference. Each equipment detail -- retractable katana, augmented eye, magnetic soles -- builds a functional character rather than a generic one. The "clean white background" is essential for character sheets because it lets the design stand on its own.

**D2.** `Whimsical children's book character of a tiny fox wearing a hand-knitted green scarf and oversized round brass glasses, carrying a paper lantern twice the size of his head in both paws, walking through a snowy forest at twilight, leaving tiny paw prints behind, warm golden glow from the lantern lighting his face and the nearby snow, watercolor illustration style with soft wet-on-wet edges and visible paper texture, muted pastel color palette of cream lavender sage and warm amber, storybook charm and gentle wonder --ar 1:1 --v 6 --s 400`

**WHY THIS WORKS:** Children's book illustration depends on personality and warmth. The oversized accessories (giant glasses, too-big lantern) create an endearing sense of smallness. Specifying the exact watercolor technique ("wet-on-wet edges") produces authentic-looking traditional media rather than digital imitation. The "tiny paw prints behind" adds narrative -- this character is going somewhere. High stylization (--s 400) enhances the whimsical quality.

**D3.** `Dark fantasy warrior queen standing on a battlefield at dusk, wearing ornate black and gold articulated plate armor with thorned pauldrons and a crown integrated into the helmet, flowing crimson cape caught in the wind behind her, holding a massive two-handed sword planted point-down in the scorched earth, her face visible through the raised visor showing determination and grief, fallen banners and smoking ruins in the background, dramatic pose with low camera angle, rich oil painting style, highly detailed metalwork, epic and tragic --ar 4:5 --v 6 --s 350`

**WHY THIS WORKS:** The low camera angle makes the character feel imposing and powerful. Specific armor details -- "thorned pauldrons," "crown integrated into the helmet" -- create a unique design rather than generic fantasy armor. The emotional note ("determination and grief") adds depth beyond the visual. The sword planted in the earth is a classic power pose. Oil painting style adds richness appropriate to the dark fantasy genre.

**D4.** `Cute companion robot character with a round egg-shaped body in off-white with weathered paint revealing brushed aluminum underneath, expressive oval LED eyes that glow soft blue, a small antenna on top that tilts to show emotion, stubby articulated arms with three-fingered hands, a single wheel for movement, tool compartments on its chest like tiny drawers, design inspired by Pixar and Studio Ghibli robots, warm and endearing personality visible in the pose, 3D render with soft ambient occlusion, clean studio background --ar 1:1 --v 6 --s 250`

**WHY THIS WORKS:** Appealing robot design follows rules: round shapes feel friendly, visible wear adds personality, and expressive eyes create emotional connection. Specifying that the antenna "tilts to show emotion" adds character design depth. Referencing Pixar and Ghibli -- two studios known for lovable robot characters -- gives Midjourney strong stylistic targets. The "weathered paint revealing aluminum" suggests the robot has a history and is well-loved.

**D5.** `Steampunk inventor character, an elderly woman with wild silver hair escaping from under brass aviator goggles pushed up on her forehead, a mechanical prosthetic arm made of copper gears and pneumatic pistons with delicate clockwork fingers, wearing a leather workshop apron over Victorian-era clothing, surrounded by brass instruments and half-built contraptions in a cluttered workshop lit by warm gas lamps, detailed illustration style with warm amber lighting, inventive and eccentric personality --ar 4:5 --v 6 --s 300`

**WHY THIS WORKS:** Steampunk character design is about the details. The mechanical arm is described functionally -- "copper gears and pneumatic pistons with delicate clockwork fingers" -- which produces a believable mechanism rather than a decorative one. Making the inventor an elderly woman subverts the typical mad-scientist archetype. The cluttered workshop and gas lamp lighting establish the genre immediately.

**D6.** `Fierce samurai ronin character standing in heavy rainfall on a wooden bridge over a rushing river at night, wearing tattered traditional yoroi armor with one shoulder guard missing, straw hat casting a shadow over their face leaving only glowing eyes visible, katana drawn and held in a two-handed jodan guard stance, rain drops frozen in mid-air around the blade, mist rising from the river below, ukiyo-e woodblock print style combined with modern digital painting, indigo blue and crimson red color palette --ar 4:5 --v 6 --s 350`

**WHY THIS WORKS:** The tattered armor and missing shoulder guard tell a story of past battles without needing words. The "jodan" guard stance is a real kendo position, adding martial authenticity. Hiding the face except for glowing eyes creates mystery and menace. Blending traditional ukiyo-e style with modern digital painting creates a unique aesthetic that honors the cultural source while feeling contemporary.

### Concept Art & Environments

**D7.** `Massive ancient tree city built into and around a thousand-year-old redwood tree, dozens of levels of wooden platforms and thatched-roof dwellings carved into the bark and supported by the branches, rope bridges and pulley elevators connecting different areas, warm lantern light glowing from carved windows and doorways at dusk, tiny figures of inhabitants walking along spiral staircases wrapping the trunk, a river winding past the base with small docks and boats, lush green canopy above, concept art for a fantasy RPG game, highly detailed environment painting --ar 16:9 --v 6 --s 400`

**WHY THIS WORKS:** Environment concept art needs scale indicators. The "tiny figures of inhabitants" and "small docks and boats" immediately communicate how massive the tree is. Describing multiple levels of infrastructure -- platforms, bridges, elevators, staircases -- makes the city feel functional rather than decorative. Warm lantern light at dusk creates the cozy-yet-epic atmosphere that makes fantasy environments inviting.

**D8.** `Underwater deep-sea research station resting on the ocean floor at 3000 meters depth, multiple interconnected glass geodesic domes connected by pressurized cylindrical corridors, interior visible through the glass showing scientists at work stations with holographic displays, exterior lit by arrays of powerful floodlights illuminating bioluminescent jellyfish and strange deep-sea creatures drifting past, a small submersible approaching a docking bay, science fiction concept art, deep ocean blue and teal color palette with warm interior lighting contrast --ar 16:9 --v 6 --s 350`

**WHY THIS WORKS:** The contrast between warm interior light and cold deep ocean creates visual drama. Specifying the depth (3000 meters) establishes the extreme environment. Bioluminescent creatures add alien beauty to the scene. The approaching submersible provides scale and a narrative focal point. Geodesic domes are structurally logical for underwater pressure, making the design feel plausible.

**D9.** `Post-apocalyptic overgrown shopping mall with nature reclaiming concrete over decades, massive tree roots cracking through the tile floors and wrapping around support columns, thick vines completely covering the escalators and hanging from the ceiling like a jungle canopy, a family of deer walking through the shattered glass entrance doors into a shaft of golden sunlight, birds nesting in old store signs, puddles of rainwater reflecting the green overgrowth, peaceful rather than ominous, hopeful reclamation, environment concept art --ar 16:9 --v 6 --s 300`

**WHY THIS WORKS:** Post-apocalyptic environments are overdone in dark, threatening tones. Specifying "peaceful rather than ominous" and "hopeful reclamation" redirects Midjourney toward a gentler, more interesting interpretation. Specific details like deer, bird nests, and tree roots cracking tiles ground the fantasy in natural processes. The shaft of golden sunlight through the entrance creates a natural focal point and hopeful tone.

**D10.** `Floating sky island with a thundering waterfall cascading off its edge into an infinite cloud sea below, ancient moss-covered stone ruins of a forgotten temple at the summit surrounded by overgrown wildflowers, a narrow stone staircase spiraling up from a lower tier, warm golden sunset light bathing the ruins from behind creating silhouettes and long shadows, several smaller sky islands visible in the distance, epic fantasy world concept art, sense of wonder and ancient mystery --ar 16:9 --v 6 --s 400`

**WHY THIS WORKS:** Floating islands are an iconic fantasy trope that Midjourney excels at. The waterfall cascading into clouds provides a sense of impossible physics that defines the genre. Ancient ruins add narrative mystery -- who built this? The warm sunset backlighting creates dramatic silhouettes against the sky. Smaller islands in the distance imply a larger world beyond what is shown.

**D11.** `Futuristic electric motorcycle design in a clean automotive studio, sleek aerodynamic body with organic curves inspired by predatory fish, matte black carbon fiber body panels with glowing cyan accent lines tracing the contours, holographic heads-up display projected above the handlebars, hubless wheels with electromagnetic drive visible, no chain or belt, side profile view showing the full silhouette, automotive concept art, clean white studio background with subtle reflections on the polished floor --ar 16:9 --v 6 --s 250`

**WHY THIS WORKS:** Vehicle concept art benefits from a clean studio background that lets the design speak for itself. Specifying the bio-inspired design language -- "organic curves inspired by predatory fish" -- gives the AI a clear aesthetic direction. Technical details like "hubless wheels with electromagnetic drive" make the design feel engineered rather than purely aesthetic. Side profile is the most informative view for vehicle design.

### Anime & Manga

**D12.** `Anime girl with long dark hair decorated with scattered cherry blossom petals, standing under a massive ancient sakura tree in explosive full bloom, petals swirling around her in a spiral carried by the wind, wearing a traditional dark navy school uniform with a red ribbon, one hand reaching up to catch a falling petal, warm golden spring afternoon light filtering through the canopy creating dappled shadows, distant view of a quiet Japanese town below, Studio Ghibli-inspired atmospheric art, wistful and beautiful --ar 4:5 --niji 6 --s 300`

**WHY THIS WORKS:** The --niji 6 model is specifically trained on anime and illustration styles, making it essential for this type of prompt. Cherry blossom scenes are deeply embedded in anime visual language, and Midjourney produces exceptional results with them. The specific pose -- "one hand reaching up to catch a falling petal" -- creates a graceful, contemplative moment. Referencing Studio Ghibli targets a specific quality of atmospheric beauty and emotional warmth.

**D13.** `Epic anime battle scene between two swordsmen clashing mid-air high above a burning feudal Japanese castle, dynamic action poses with crossed katanas creating a burst of sparking energy at the point of impact, one fighter in white flowing robes and the other in dark armor, speed lines radiating outward from the clash point, dramatic split lighting with fire below and moonlight above, debris and roof tiles suspended in the air, shonen anime style with maximum intensity --ar 16:9 --niji 6 --s 400`

**WHY THIS WORKS:** Anime battle scenes depend on dynamic energy. The mid-air clash is a shonen staple that communicates extreme power. The visual contrast between white and dark fighters creates immediate narrative tension (hero vs. villain). "Speed lines radiating outward" is the fundamental visual language of anime action. Split lighting -- fire from below, moon from above -- creates dramatic color contrast and establishes the epic scale.

**D14.** `Cozy anime scene of a girl reading a thick leather-bound book in a cluttered attic room filled with hanging plants and stacks of old books, sitting in an overstuffed armchair with a knitted blanket over her legs, a cat curled up asleep on a pile of books nearby, warm honey-colored afternoon sunlight streaming through a round porthole window illuminating floating dust motes, cup of tea steaming on a side table, bottles of ink and quill pens on a writing desk, slice of life anime aesthetic, peaceful and comforting --ar 4:5 --niji 6 --s 300`

**WHY THIS WORKS:** Cozy anime scenes are a genre called "iyashikei" (healing anime). Every detail builds comfort: the knitted blanket, sleeping cat, steaming tea, warm light. The round porthole window is more visually interesting than a rectangular one and suggests a whimsical, unconventional space. Floating dust motes in sunbeams is a signature anime visual that communicates warmth and stillness. The clutter creates visual richness that rewards extended viewing.

**D15.** `Giant mecha robot standing amid the ruins of a destroyed city, 50 meters tall, battle-scarred with deep gouges in the armor plating revealing sparking wires and glowing internal mechanisms, one arm transformed into a massive energy cannon still smoking, rain pouring down and running in rivulets along the damaged armor, dramatic low angle shot from ground level making the mech tower overhead, dark storm clouds with lightning, pilot visible through the cracked cockpit glass, intense and powerful --ar 9:16 --niji 6 --s 350`

**WHY THIS WORKS:** The 9:16 vertical aspect ratio is perfect for towering subjects, emphasizing the mecha's height. Battle damage ("deep gouges revealing sparking wires") tells the story of the fight without needing another character present. The low angle from ground level is the classic mecha perspective that creates awe. Rain running along armor surfaces adds incredible detail and atmosphere. The visible pilot through cracked glass humanizes the machine.

### Comic Book & Graphic Novel

**D16.** `Superhero landing pose on a rain-soaked rooftop at night, one knee and fist smashing into the concrete creating a crater with debris flying outward, muscular figure in a dark armored suit with a glowing emblem on the chest, lightning striking a radio tower directly behind creating a blinding white flash, cape billowing dramatically upward, dynamic perspective from slightly below eye level, bold ink lines with cel-shaded coloring, heavy shadows with selective color -- the emblem glowing teal against the monochrome night, classic American comic book art style --ar 4:5 --v 6 --s 350`

**WHY THIS WORKS:** The superhero landing is one of the most iconic poses in comics. Specifying the crater and flying debris communicates the impact force visually. Lightning as a backlight creates instant drama. The selective color technique -- teal emblem against monochrome -- is a proven comic art technique that draws the eye to the most important design element. Bold ink lines trigger the specific aesthetic of traditional comic illustration.

**D17.** `Noir detective graphic novel panel, a world-weary man in a rumpled trench coat and fedora standing under a flickering yellow streetlight in a rain-soaked alley, cigarette smoke curling upward in a spiral, his shadow stretching long and distorted across the wet cobblestones, deep blacks and dramatic shadows covering most of the frame, only his jaw and the cigarette visible under the hat brim, a single neon sign reflected in a puddle reading "BAR" in red -- the only color in the entire image, cinematic noir graphic novel art, Frank Miller inspired --ar 3:2 --v 6 --s 400`

**WHY THIS WORKS:** Noir art is defined by shadow. Specifying that "deep blacks and dramatic shadows" cover "most of the frame" forces the AI to commit to the noir aesthetic rather than over-lighting the scene. The single red color (the neon sign) against otherwise black-and-white creates maximum visual impact. Referencing Frank Miller gives a specific gritty, high-contrast target. The hidden face creates mystery appropriate to the detective genre.

**D18.** `Action comic book full page layout with four dynamic panels showing a chase sequence through a futuristic neon city: top panel is a wide establishing shot of the rooftop pursuit, second panel shows the hero leaping across a gap between buildings in silhouette, third panel is a close-up of their determined face with motion lines, bottom panel is a dramatic low-angle of them sliding under a closing blast door, bold energetic colors, motion lines and impact effects, speech bubble spaces, professional comic page layout --ar 3:4 --v 6 --s 300`

**WHY THIS WORKS:** Multi-panel layouts work in Midjourney when you describe each panel's content and composition clearly. The four panels create a visual narrative -- chase, leap, determination, escape -- that reads like a real comic sequence. Varying the shot types (wide, action, close-up, low-angle) within panels mirrors professional comic storytelling technique. Specifying "speech bubble spaces" leaves room for text addition.

### Vector Art & Flat Design

**D19.** `Flat vector illustration of a modern open-plan coworking space seen from a slight isometric angle, showing desks with monitors, a coffee station, a meeting room with glass walls, and a lounge area with bean bags, geometric simplified shapes with no outlines, limited color palette restricted to teal, coral, cream, and charcoal, clean lines with no gradients or textures, people represented as simple geometric figures, minimalist corporate illustration style --ar 16:9 --v 6 --s 150`

**WHY THIS WORKS:** Flat vector illustration requires you to specify what is NOT included as much as what is. "No outlines," "no gradients or textures," and "limited color palette" constrain Midjourney's tendency toward detail. The isometric angle is a popular style for tech and startup illustrations because it shows spatial relationships clearly. Naming exactly four colors keeps the palette tight and coherent.

**D20.** `Isometric vector illustration of a tiny detailed coffee shop building, cross-section view showing the interior with a barista behind a counter, display case of pastries, customers at small round tables, an outdoor seating area with an awning and potted plants, warm color palette of terracotta, sage green, cream, and espresso brown, cute miniature scale with charming details like a bicycle parked outside and a chalkboard menu sign, clean geometric style, isolated on pure white background --ar 1:1 --v 6 --s 200`

**WHY THIS WORKS:** Isometric cross-sections are visually engaging because they reveal the inside and outside simultaneously. The charming miniature details -- bicycle, chalkboard sign -- add personality to what could be a sterile technical illustration. Specifying the cross-section explicitly ensures Midjourney shows the interior rather than just the exterior. The warm palette reinforces the cozy coffee shop atmosphere even in a stylized format.

**D21.** `Retro travel poster for Paris in the style of 1950s airline advertisements, bold simplified illustration of the Eiffel Tower rising above a skyline of mansard rooftops, a couple walking along the Seine in the foreground, limited color palette of navy blue, warm gold, ivory, and a pop of red on an umbrella, bold sans-serif typography area at the top reading "PARIS", vintage grain texture overlay, flat illustration with minimal detail, nostalgic and romantic --ar 2:3 --v 6 --s 350`

**WHY THIS WORKS:** Vintage travel posters follow specific design rules: simplified shapes, limited palette, bold composition, and integrated typography space. Specifying the 1950s airline era narrows the style to a specific golden age of poster design. The "pop of red on an umbrella" technique is a classic limited-palette trick that adds visual interest with a single contrasting element. The 2:3 ratio matches traditional poster proportions.

**D22.** `Detailed botanical illustration of a monstera deliciosa plant showing the full leaf structure with characteristic split leaf fenestrations, aerial roots, and unfurling new leaf, rendered in fine detailed pen and ink crosshatching on cream-colored antique paper with slightly yellowed edges, scientific illustration style with a small scale bar and Latin name in elegant italic script at the bottom, no color, museum-quality natural history print --ar 4:5 --v 6 --s 200`

**WHY THIS WORKS:** Scientific botanical illustration has specific conventions -- scale bars, Latin names, crosshatching technique -- that make the result feel authentic. Specifying "fenestrations" (the correct botanical term for monstera leaf holes) adds expertise. Describing the paper as "cream-colored antique" with "yellowed edges" gives the finished piece a collectible, archival quality. The pen and ink medium produces clean, reproducible illustrations.

**D23.** `Pixel art scene of a medieval fantasy tavern interior at night, adventurers gathered around a large wooden table examining a treasure map by candlelight, a bartender polishing a mug behind the bar, a bard playing a lute in the corner, a fire crackling in a stone fireplace casting warm flickering light across the room, weapons and shields hanging on the walls, 16-bit retro SNES RPG style with rich color palette, detailed pixel work at 256x224 resolution, warm and cozy atmosphere, nostalgic gaming aesthetic --ar 16:9 --v 6 --s 300`

**WHY THIS WORKS:** Pixel art prompts need a resolution reference to establish the level of detail. "16-bit SNES RPG style at 256x224" targets a specific era of pixel art. Each character in the scene (adventurers, bartender, bard) adds narrative richness. The candlelight and fireplace create warm lighting that translates beautifully into pixel art's limited palette. This style triggers deep nostalgia for classic RPG gamers.

**D24.** `Watercolor painting of a Venice canal scene at golden hour, a black gondola in the foreground with the gondolier as a dark silhouette, colorful ochre and terracotta buildings lining both sides of the canal reflecting in the water with shimmering broken reflections, arched stone bridge in the middle distance, laundry hanging between windows, loose expressive brushstrokes with intentional areas of unpainted white paper showing through, wet-on-wet technique creating soft color bleeds at the edges, artist-grade watercolor on cold-pressed paper --ar 3:2 --v 6 --s 450`

**WHY THIS WORKS:** Watercolor prompts benefit from technical terminology. "Wet-on-wet" creates those characteristic soft color bleeds. "Unpainted white paper showing through" is a core watercolor technique called "preserving the whites" that adds luminosity. Specifying "cold-pressed paper" affects the texture of the final image. The high stylization (--s 450) allows Midjourney's artistic interpretation to enhance the loose, painterly quality.

---

## 4. Logo & Brand Design Prompts

> **Style Master Class: Logo Design Principles for AI Generation**
>
> Midjourney can generate impressive logo concepts, but you need to guide it with design vocabulary:
>
> - **Negative space** -- Using the empty space within or around a shape to create a second image (like the FedEx arrow).
> - **Letterform** -- Building a logo from a single stylized letter or monogram.
> - **Logomark vs. logotype** -- A logomark is a symbol; a logotype (wordmark) is the company name in custom lettering.
> - **Flat design** -- No shadows, gradients, or dimension. Clean and modern.
> - **Keep colors limited** -- The best logos work in 1-3 colors. Specify your palette.
> - **Always add "isolated on white background"** -- This prevents busy backgrounds from contaminating the design.
> - **Use low stylization (--s 50 to 200)** -- High stylization makes logos too ornate and unprintable.

### Minimalist Logos

**L1.** `Minimalist logo design for a technology startup called "Pulse," the concept is an abstract heartbeat line that flows through and forms the negative space of the letter P, clean geometric lines with mathematically precise curves, single color in electric blue on a pure white background, flat design with no gradients shadows or textures, scalable vector-style rendering, modern Silicon Valley tech aesthetic, professional branding, isolated centered composition --ar 1:1 --v 6 --s 100`

**WHY THIS WORKS:** Great logos have a single clever concept. Here, the heartbeat-line-forming-a-P connects the brand name "Pulse" to the visual mark in a meaningful way. Specifying "mathematically precise curves" prevents the organic wobbliness that can make AI-generated logos feel unpolished. The low stylization keeps the output clean and usable. "Scalable vector-style rendering" pushes toward the clean edges needed for real-world logo application.

**L2.** `Ultra minimal logomark of a mountain peak combined with an open book, created using a single continuous unbroken line that forms both shapes simultaneously, thin consistent stroke weight throughout, black line on pure white background, modern and clean with sophisticated negative space usage, suitable for a premium publishing company, geometric precision, no fill colors, just the line, minimalist editorial design --ar 1:1 --v 6 --s 50`

**WHY THIS WORKS:** Single-line logos are the pinnacle of minimalism. Constraining the design to "a single continuous unbroken line" forces maximum simplicity. Very low stylization (--s 50) keeps the result as literal and clean as possible. Mountain plus book is a strong conceptual pairing for publishing: aspiration meets knowledge. Specifying "no fill colors, just the line" prevents Midjourney from adding unnecessary visual weight.

**L3.** `Geometric logo of a wise owl face constructed entirely from basic circles, triangles, and clean arcs, symmetrical design, flat design using only two colors -- deep forest green and warm gold on a white background, the owl's eyes formed by two perfect concentric circles, modern minimalist style with a sense of wisdom and intelligence, suitable for an education technology brand, professional and trustworthy, vector clean rendering --ar 1:1 --v 6 --s 100`

**WHY THIS WORKS:** Constraining the design to "basic circles, triangles, and clean arcs" produces a logo that could actually be recreated in vector software. Two-color limitation keeps it practical for printing. Owls universally symbolize wisdom, making this concept immediately readable for an education brand. Specifying "symmetrical design" creates the visual balance that separates professional logos from amateur ones.

**L4.** `Clever negative space logo of a coffee cup viewed from above where the rising steam naturally forms the shape of a treble clef musical note, the cup is a simple circle and the steam-note rises from its center, single dark brown color on cream background, visual wordplay between coffee culture and music, minimalist execution with no extra decorative elements, suitable for a jazz cafe or music-themed coffee house, witty and elegant --ar 1:1 --v 6 --s 150`

**WHY THIS WORKS:** Negative space logos work when two concepts merge into a single image that reads as both simultaneously. Coffee steam becoming a musical note is a natural visual connection that feels discovered rather than forced. "Viewed from above" is the key composition choice because a top-down coffee cup is a circle -- the simplest possible shape to work with. Specifying "no extra decorative elements" prevents the design from becoming cluttered.

**L5.** `Abstract minimal logo composed of five overlapping translucent circles arranged in a flower-petal pattern, each circle a different color from a gradient sequence transitioning from deep teal through cyan to soft purple, the overlapping areas creating darker blended tones, modern tech aesthetic suggesting connection and community, clean vector rendering with smooth edges, suitable for a social media platform or creative collaboration tool, centered on white background --ar 1:1 --v 6 --s 100`

**WHY THIS WORKS:** Overlapping translucent shapes create visual complexity from simple elements -- a hallmark of modern tech branding (think Olympic rings or Mastercard). The flower-petal arrangement is organic and welcoming. The gradient color sequence across the circles creates a sense of progression and spectrum. "Connection and community" sets the conceptual tone that influences how the AI arranges the elements.

### Emblem & Badge Logos

**L6.** `Vintage circular emblem logo for a craft brewery called "Iron Bridge Brewing Co.", ornate circular badge with a hop flower and barley wheat wreath forming the border, a detailed illustration of an iron bridge over a river in the center medallion, a banner ribbon at the bottom for the brewery name in serif lettering, hand-drawn illustration style with fine crosshatching detail, aged parchment texture overlay, rustic color palette of deep green, warm amber, cream, and copper, traditional American craft brewery aesthetic --ar 1:1 --v 6 --s 300`

**WHY THIS WORKS:** Brewery emblems follow a well-established visual tradition. The wreath border, central illustration, and banner ribbon are classic emblem components. Specifying "fine crosshatching detail" produces that hand-engraved look associated with traditional craft labels. The aged parchment texture adds authenticity. Higher stylization (--s 300) is appropriate here because emblems are inherently ornate and benefit from Midjourney's decorative tendencies.

**L7.** `Adventure outdoor badge logo in the style of a vintage national park service patch, shield shape with a detailed mountain landscape inside showing snow-capped peaks, a winding river through a pine forest valley, and an eagle soaring overhead, rope-textured border around the shield edge, muted earthy color palette of forest green, slate blue, warm brown, and cream, retro screen-printed texture, suitable for an outdoor adventure gear brand, rugged and authentic --ar 1:1 --v 6 --s 250`

**WHY THIS WORKS:** National park patches have a specific visual language that is instantly recognizable. The shield shape provides strong containment for the landscape illustration. Listing the landscape elements in order -- peaks, river, forest, eagle -- creates a layered composition with depth. "Rope-textured border" adds a tactile, handmade quality. "Screen-printed texture" simulates the imperfect registration that makes vintage patches charming.

**L8.** `Royal heraldic crest emblem featuring a rampant lion and a spread-winged eagle flanking a central quartered shield, ornate baroque scrollwork acanthus leaf flourishes surrounding the composition, a crown atop the shield, a Latin motto banner at the base, rendered in a luxurious color scheme of deep navy blue, burnished gold, and ivory, highly detailed heraldic illustration with fine line engraving style, suitable for a luxury fashion house or premium spirits brand, prestigious and timeless --ar 1:1 --v 6 --s 350`

**WHY THIS WORKS:** Heraldic crests have centuries of design conventions that Midjourney has deeply learned. Using correct heraldic terminology -- "rampant" (standing on hind legs), "quartered shield" (divided into four sections) -- produces accurate results. Baroque scrollwork is a specific ornamental style that Midjourney renders beautifully at higher stylization values. The navy-gold-ivory palette is universally associated with prestige.

### Wordmark Logos

**L9.** `Modern custom wordmark logo spelling "VERTEX" in a bespoke geometric sans-serif typeface, each letter featuring sharp angular cuts at 45-degree angles on the terminals giving the type a crystalline faceted appearance, the letter V has an extra-deep cut creating a distinctive brand mark, gradient fill transitioning from electric blue on the left to deep purple on the right, clean white background, tech company aesthetic, bold and authoritative, suitable for a fintech or AI company --ar 3:1 --v 6 --s 150`

**WHY THIS WORKS:** Custom wordmarks need a single distinctive feature that makes them memorable. The "45-degree angular cuts on the terminals" creates a consistent design rule applied across all letters. The V getting "an extra-deep cut" makes the first letter function as both part of the word and a standalone mark. The 3:1 aspect ratio gives the horizontal word room to breathe. Moderate stylization allows some creative interpretation while keeping letterforms readable.

**L10.** `Elegant flowing script wordmark spelling "Bloom" with the capital B featuring a small five-petal flower integrated into its upper bowl, the remaining letters connected in a smooth calligraphic hand-lettered style with varying stroke width from thick downstrokes to thin upstrokes, rendered in rose gold metallic color with a subtle shimmer effect, white background, luxury feminine beauty brand aesthetic, refined and graceful, suitable for a high-end skincare or floral brand --ar 3:1 --v 6 --s 200`

**WHY THIS WORKS:** Script wordmarks need to feel hand-crafted. Specifying "varying stroke width from thick downstrokes to thin upstrokes" mimics the pressure variations of real calligraphy. The flower in the B is a subtle, clever integration rather than a tacked-on graphic. Rose gold is the dominant color in luxury feminine branding. The calligraphic connection between letters creates a flowing, unified composition.

**L11.** `Bold brutalist wordmark spelling "GRIND" in extremely heavy condensed block letters with almost no letter spacing, the letterforms filled with a raw concrete and aggregate texture, small cracks and chips on the edges of each letter, industrial roughness, a single accent of neon orange on the dot of the I, stark black background, fitness and strength brand aesthetic, powerful and uncompromising, suitable for a hardcore gym or athletic brand --ar 3:1 --v 6 --s 200`

**WHY THIS WORKS:** Brutalist typography communicates raw power through extreme weight and minimal refinement. The concrete texture fills transform letters into physical objects that feel heavy. "Cracks and chips" add controlled imperfection that reinforces the gritty aesthetic. The single neon orange accent on the I creates a focal point and adds a modern edge to the raw industrial style. Dark background intensifies the massive letterforms.

### Mascot & App Icon Logos

**L12.** `Friendly mascot logo of a smiling robot head with rounded rectangular shape, a single glowing blue LED strip for a mouth curved into a grin, two large circular lens eyes with concentric ring details, a small adjustable antenna on top tilted playfully to the right, overall design in a clean blue and silver color scheme with subtle gradient on the metallic surfaces, bold outline style, cheerful and approachable personality, suitable for a tech repair service or educational coding brand, isolated on white background --ar 1:1 --v 6 --s 200`

**WHY THIS WORKS:** Mascot logos need instant personality. The tilted antenna adds playfulness to what could be a static design. Large eyes with concentric ring details create an expressive, friendly face. Blue and silver is the default tech color scheme because it communicates trust and innovation. The "bold outline style" ensures the mascot reproduces well at small sizes, which is essential for actual brand use.

**L13.** `Fierce eagle mascot logo for an esports team, the eagle's head turned in a sharp aggressive three-quarter profile view, beak slightly open showing intensity, feathers rendered as sharp angular geometric facets rather than realistic plumage, eye burning with orange energy glow, overall design in a bold color scheme of crimson red and jet black with white accent highlights on the beak and eye, modern geometric stylization similar to professional sports team logos, powerful and intimidating, isolated on a dark charcoal background --ar 1:1 --v 6 --s 300`

**WHY THIS WORKS:** Esports mascots follow the same design principles as professional sports teams: angular stylization, aggressive expression, and a limited bold color palette. Specifying "sharp angular geometric facets rather than realistic plumage" prevents a photorealistic eagle and produces the stylized, logo-ready design needed. The glowing eye adds the supernatural intensity common in esports branding. Three-quarter profile is the standard mascot angle.

**L14.** `Mobile app icon design in the iOS rounded-square format, a gradient background transitioning from warm sunset orange at the top to deep magenta at the bottom, a white geometric compass rose symbol centered with clean symmetrical points and a small diamond at its center, thin precise lines, modern and clean, suitable for a travel or navigation app, the icon should look sharp at both large display and tiny home screen sizes --ar 1:1 --v 6 --s 100`

**WHY THIS WORKS:** App icons must work at extreme size ranges, from 1024px marketing assets to 60px home screen tiles. Specifying "sharp at both large display and tiny home screen sizes" pushes toward simple, high-contrast designs. The sunset-to-magenta gradient is warm and inviting. A compass rose is a universally understood navigation symbol. Low stylization keeps the icon clean and app-store-ready.

**L15.** `App icon for a meditation and mindfulness app, rounded square with a smooth gradient from deep indigo at the edges to soft lavender in the center creating a subtle glowing effect, a simple white lotus flower symbol with seven overlapping petals drawn with thin uniform lines, the flower centered and surrounded by generous breathing room, calm and minimal design that induces relaxation just by looking at it, no text --ar 1:1 --v 6 --s 150`

**WHY THIS WORKS:** Meditation app icons need to communicate calmness through design alone. The indigo-to-lavender gradient creates a sense of depth and inner glow. The lotus is the universal symbol of mindfulness. "Seven overlapping petals" gives a specific target rather than leaving the petal count random. "Generous breathing room" around the symbol prevents the icon from feeling crowded -- whitespace itself communicates peace.

---

## 5. Interior & Architecture Prompts

> **Style Master Class: Interior Photography Keywords That Sell**
>
> Interior and architectural images are one of the most commercially valuable categories. These keywords transform basic room descriptions into magazine-worthy shots:
>
> - **Floor-to-ceiling windows** -- Opens up any space and implies luxury.
> - **Natural light flooding in** -- The number one indicator of a desirable space.
> - **Warm afternoon light** -- Creates an inviting, lived-in feel.
> - **Negative space** -- In interiors, empty space communicates luxury and calmness.
> - **Material contrasts** -- Pair opposites: rough stone with smooth glass, warm wood with cool marble, matte with polished.
> - **Named design movements** -- Scandinavian, Mid-Century Modern, Japandi, Wabi-Sabi, Art Deco, Bauhaus, Brutalist each produce dramatically different results.
> - **Specific material names** -- "Calacatta marble," "white oak," "brass," "terrazzo," "Venetian plaster" are all more effective than generic descriptions.

### Modern Homes

**I1.** `Modern minimalist living room with dramatic floor-to-ceiling windows spanning the entire back wall overlooking a serene mountain lake at golden hour, polished white oak herringbone floors, a low-profile dove gray Italian sectional sofa with clean lines, a single large abstract expressionist painting in muted earth tones on the left wall, a round travertine coffee table, a tall fiddle leaf fig in a matte black ceramic pot, warm afternoon light flooding in and casting long geometric shadows from the window mullions across the floor, architectural interior photography, spacious and serene --ar 16:9 --v 6 --s 250`

**WHY THIS WORKS:** This prompt layers specific materials (white oak, travertine, matte black ceramic) to create a cohesive luxury aesthetic. The "herringbone" floor pattern adds visual interest to what could be a plain surface. The geometric shadows from window mullions create pattern without adding objects. The single large painting and single plant follow the minimalist rule of intentional, curated objects. The lake view establishes the real estate premium.

**I2.** `Scandinavian-style kitchen with handleless white matte cabinets, light birch wood countertops with visible grain, open shelving displaying hand-thrown ceramic dishes in natural clay tones, a large kitchen island with integrated seating on one side, three brushed brass pendant lights hanging at staggered heights above the island, potted fresh herbs in terracotta pots on the windowsill above the sink, clean white subway tile backsplash, a bowl of fresh lemons on the counter adding a pop of yellow, bright and airy with soft north-facing window light --ar 16:9 --v 6 --s 200`

**WHY THIS WORKS:** Scandinavian design is Midjourney's sweet spot because the aesthetic is well-represented in its training data. Every detail reinforces the style: handleless cabinets, natural wood, handmade ceramics, herbs, and bright light. The "staggered heights" of pendant lights adds visual rhythm. The bowl of lemons is a classic food-styling trick that adds warmth and life to a predominantly neutral space. Specifying "north-facing window light" produces the soft, even illumination characteristic of Nordic interiors.

**I3.** `Japanese wabi-sabi inspired bedroom with a low platform bed frame in dark natural wood sitting on woven tatami mat flooring, undyed organic linen bedding in warm ivory with a single indigo shibori throw folded at the foot, shoji screen sliding doors partially open on one wall revealing a small zen garden, a single branch of cherry blossoms in a rustic ceramic vase on a low wooden shelf, soft diffused morning light entering through the translucent shoji paper, imperfect plastered walls with subtle texture, peaceful understated beauty --ar 16:9 --v 6 --s 300`

**WHY THIS WORKS:** Wabi-sabi celebrates imperfection and natural materials. "Imperfect plastered walls with subtle texture" is a key detail that prevents the AI from generating perfect smooth surfaces. The partially open shoji screen creates depth by revealing the zen garden beyond. The single cherry blossom branch in a rustic vase embodies the wabi-sabi principle of finding beauty in simplicity. Tatami, shibori, shoji -- each Japanese term triggers specific visual associations.

**I4.** `Luxurious master bathroom with a freestanding sculptural oval soaking tub in matte white composite, positioned on a raised platform of book-matched Calacatta marble with dramatic gold veining that extends up the walls behind the tub to the ceiling, warm brushed brass wall-mounted faucet, a large round backlit mirror, eucalyptus branches hanging from a ceiling-mounted brass bar, flameless candles in varying heights on the tub surround, soft warm spa-like atmosphere, steam visible in the air --ar 16:9 --v 6 --s 250`

**WHY THIS WORKS:** Bathroom luxury is communicated through materials. "Book-matched Calacatta marble" is a specific (and expensive) marble application where slabs are mirrored to create symmetrical veining -- naming it produces dramatically patterned surfaces. The eucalyptus branches are a trending spa detail. Visible steam adds atmosphere and softens the scene. The freestanding tub on a raised platform is the ultimate luxury bathroom focal point.

**I5.** `Mid-century modern home office with a walnut Danish writing desk with tapered legs and a floating drawer cabinet, an original Eames lounge chair and ottoman in black leather with rosewood shell angled toward a wall of built-in bookshelves filled with colorful book spines, a warm brass articulating desk lamp, large picture window with a view of a lush green garden, retro color palette of mustard yellow, olive green, and warm walnut brown, afternoon sun creating a warm glow, curated and intellectual --ar 16:9 --v 6 --s 200`

**WHY THIS WORKS:** Mid-century modern has specific iconic pieces that Midjourney knows well. Naming "Eames lounge chair and ottoman" triggers one of the most recognizable furniture designs in history. "Tapered legs" and "floating drawer cabinet" are MCM hallmarks. The colorful book spines add visual interest to the built-in shelves. The period-specific color palette (mustard, olive, walnut) anchors the design in its era.

### Commercial & Hospitality

**I6.** `Contemporary tech startup office with an open floor plan, exposed concrete coffered ceiling with visible HVAC ductwork painted matte black, polished terrazzo floors with colorful aggregate chips, clusters of colorful modular furniture in a collaboration zone, a living wall of lush tropical plants covering an entire 20-foot wall, natural light pouring in from floor-to-ceiling windows and skylights, employees visible as small figures working at standing desks, vibrant creative energy, architectural photography --ar 16:9 --v 6 --s 200`

**WHY THIS WORKS:** Modern office design tells a story about company culture. Exposed ceiling with painted ductwork signals industrial-cool. Terrazzo floors add color from the ground up. The living plant wall is the signature feature that makes the space Instagram-worthy. Showing employees at standing desks communicates progressive work culture. Multiple light sources (windows AND skylights) create the bright, open atmosphere that defines modern tech offices.

**I7.** `Upscale omakase sushi restaurant interior with a single long hinoki cypress wood counter polished to a silk-smooth finish, eight low-backed wooden stools with indigo fabric cushions, the chef's pristine work station visible behind the counter with knife blocks and a glass-front fish case, dramatic theatrical spot lighting focused on the counter surface creating pools of warm light against otherwise dark receding walls, a single ikebana arrangement at the end of the counter, intimate refined Japanese minimalism, architectural restaurant photography --ar 16:9 --v 6 --s 300`

**WHY THIS WORKS:** Omakase restaurants are designed around the counter experience. "Hinoki cypress" is the traditional material, and naming it produces the correct warm, honey-toned wood. Exactly eight stools implies exclusivity. The theatrical spot lighting is the key design element -- it creates a stage-like focus on the chef's presentation while letting the rest of the room recede into atmospheric darkness. The single ikebana arrangement is a perfect Japanese detail.

**I8.** `Boutique hotel lobby with a grand sweeping curved staircase with a wrought-iron Art Deco geometric railing in black and gold, emerald green velvet tufted club chairs arranged around a low black marble cocktail table, geometric black and white marble floor in a bold star pattern, a massive statement chandelier of cascading crystal and brass rods, dark green lacquered walls, potted tropical palms in brass planters, glamorous 1920s Jazz Age revival, opulent and theatrical --ar 16:9 --v 6 --s 350`

**WHY THIS WORKS:** Art Deco interiors are maximalist by nature, so higher stylization (--s 350) enhances the ornate quality. Every element references the period: geometric railings, velvet tufting, crystal chandeliers, brass accents, geometric marble floors. The emerald-and-gold palette is the quintessential Art Deco combination. "Cascading crystal and brass rods" describes a specific chandelier type that creates a dramatic vertical focal point.

### Futuristic Architecture

**I9.** `Futuristic residential skyscraper with an organic spiraling form inspired by DNA helices, the facade covered in vertical gardens and living greenery at every level, parametric curved glass panels that respond to sunlight orientation, rooftop wind turbines integrated into the architectural crown, flying autonomous vehicles docking at mid-level landing pads, the building set in a clean sustainable city with solar canopy walkways and water features at street level, golden hour light, architectural visualization render, utopian and aspirational --ar 9:16 --v 6 --s 400`

**WHY THIS WORKS:** The 9:16 vertical ratio emphasizes the tower's height. Connecting the form to "DNA helices" gives the organic shape a conceptual basis. Vertical gardens make the building visually alive with color and texture. Including sustainability features (wind turbines, solar canopies) creates a utopian rather than dystopian vision of the future. The flying vehicles provide scale and a sci-fi element. Golden hour light makes even futuristic architecture feel warm and inviting.

**I10.** `Mars colony habitat complex, a cluster of interconnected pressurized geodesic domes of varying sizes on the rusty red Martian surface, the largest dome containing visible hydroponic growing towers with green plants glowing under grow lights, smaller domes housing living quarters with warm interior lighting visible through hexagonal window panels, a rover parked near an airlock entrance, solar panel arrays and communication dishes on the ridge behind, Earth and Phobos visible in the dusty pink Martian sky, hard science fiction architectural concept, realistic and plausible --ar 16:9 --v 6 --s 400`

**WHY THIS WORKS:** Specifying "realistic and plausible" steers the design toward engineering-based architecture rather than pure fantasy. Geodesic domes are structurally logical for Mars habitation. The green plants visible through dome panels create a powerful contrast against the barren red landscape. Including practical details -- rover, airlock, solar panels, communication dishes -- makes the colony feel functional. Earth in the sky adds emotional resonance.

**I11.** `Underwater luxury hotel suite at 30 meters depth in a tropical ocean, the entire exterior wall is a curved floor-to-ceiling transparent acrylic panel revealing a vibrant coral reef ecosystem, a sea turtle gliding past at eye level, colorful tropical fish schools, the interior features a minimalist floating platform bed facing the ocean view, warm indirect LED lighting along the ceiling cove, smooth concrete walls and teak wood accents, bioluminescent mood lighting strips along the floor, serene and otherworldly, futuristic hospitality architecture --ar 16:9 --v 6 --s 350`

**WHY THIS WORKS:** The ocean view IS the interior design. The curved transparent wall creates an immersive aquarium effect. Specific marine life -- sea turtle, colorful fish schools, coral reef -- populates the view with visual interest. The minimalist interior prevents competition with the spectacular exterior. Bioluminescent lighting connects the interior design to the ocean theme. The warm LED lighting against the cool blue ocean creates a comforting contrast.

**I12.** `Solarpunk neighborhood in a temperate climate, terraced apartment buildings with every balcony and rooftop overflowing with lush vegetation including small fruit trees and vegetable gardens, wooden solar panel shade canopies over pedestrian walkways, a communal greenhouse structure in the central courtyard, bicycles and cargo bikes parked along tree-lined paths, residents of diverse ages tending gardens and socializing, warm afternoon light, photorealistic architectural visualization, hopeful sustainable community --ar 16:9 --v 6 --s 350`

**WHY THIS WORKS:** Solarpunk is an emerging aesthetic that Midjourney renders beautifully. The key is abundance of vegetation on every surface. Including specific functional details -- fruit trees, vegetable gardens, cargo bikes, communal greenhouse -- makes the community feel practical rather than just decorative. Showing residents actively using the space adds life and narrative. The warm light and visible social interaction create an emotionally appealing vision of the future.

---

## 6. Fashion & Lifestyle Prompts

> **Style Master Class: Fashion Photography Language**
>
> Fashion photography has its own specialized vocabulary that dramatically affects Midjourney output:
>
> - **Editorial** -- Story-driven, artistic, for magazine spreads. Prioritizes mood over product.
> - **Lookbook** -- Catalog-style, showing the full outfit clearly. More commercial, less artistic.
> - **Campaign** -- Big-budget advertising imagery. Aspirational, heavily produced.
> - **Beauty** -- Extreme close-up on face, skin, and makeup. Clean and precise.
> - **Street style** -- Candid or candid-looking fashion photography in urban settings.
> - **Medium format film** -- References like Hasselblad, Mamiya, Pentax 67 produce a specific look: shallow DOF, beautiful tonal roll-off, and a certain "weight" to the image.
> - **Film stocks** -- Kodachrome (saturated warm), Portra 400 (pastel warm), Tri-X (contrasty B&W), Ektar (vivid colors) each shift the entire color science.

### Editorial Fashion

**F1.** `High fashion editorial photograph of a model in an avant-garde sculptural white gown with architectural origami-fold detailing and an asymmetric hemline, standing alone in a vast white salt flat stretching to the horizon under a dramatic sky with towering cumulus clouds, wind catching the fabric and creating dynamic flowing shapes, her gaze directed at the camera with fierce confidence, wide shot showing full outfit with the landscape providing epic scale, shot on Hasselblad H6D-100c with 80mm f/2.8 lens on medium format film, Vogue Paris editorial style, haute couture meets wilderness --ar 4:5 --v 6 --s 300`

**WHY THIS WORKS:** High fashion editorials juxtapose garments with unexpected environments. A sculptural white gown in a salt flat creates monochromatic drama where the garment's form becomes the visual event. The wind interaction is essential -- it transforms a static pose into a dynamic moment. Medium format Hasselblad creates that fashion-specific look of compressed tonality and gradual depth-of-field falloff. The wide shot shows the garment in full context.

**F2.** `Editorial fashion spread, a model wearing neon-bright color-blocked streetwear -- lime green oversized puffer jacket over a hot pink hoodie with orange cargo pants -- sitting cross-legged on a raw concrete staircase in a brutalist parking structure, bold graphic shadows from the concrete pillars creating diagonal stripes across the scene, shot on Mamiya RZ67 medium format with 110mm f/2.8 lens, Kodak Ektar 100 film stock with punchy saturated color grading, contemporary urban editorial, clashing colors that somehow harmonize --ar 4:5 --v 6 --s 350`

**WHY THIS WORKS:** The clash between neon streetwear and raw concrete brutalism creates visual tension that is inherently editorial. Specifying the exact color of each garment piece ensures Midjourney creates the intentional color-blocking effect. The Mamiya RZ67 is a beloved fashion camera, and Ektar 100 film produces the most saturated, vivid colors of any film stock. Diagonal shadow stripes add graphic energy without requiring additional set pieces.

**F3.** `Elegant evening wear editorial, a model in a floor-length liquid black silk charmeuse dress with a deep cowl back descending a curving marble staircase in a grand European villa, one hand trailing along the stone balustrade, soft warm candlelight from wall sconces creating a romantic glow on her skin and specular highlights on the silk, cinematic shallow depth of field with the staircase curving into soft focus above, moody romantic atmosphere reminiscent of a film still, old Hollywood glamour meets modern minimalism --ar 4:5 --v 6 --s 300`

**WHY THIS WORKS:** Silk is one of the most photogenic fabrics because it catches and reflects light. "Liquid black silk charmeuse" produces a specific high-gloss draping quality. The cowl back provides visual interest as the model descends. Candlelight on silk creates specular highlights that are the hallmark of luxury fashion photography. The curving staircase creates a leading line that draws the eye through the composition. "Film still" quality pushes toward cinematic rather than catalog photography.

**F4.** `Beauty editorial extreme close-up of a model's face, flawless dewy skin with visible luminosity and subtle highlight on the cheekbones and cupid's bow, editorial metallic gold eyeshadow blended seamlessly from the lash line to the brow bone, wet-look hair slicked back away from the face, ring light reflection visible as a perfect circle in each eye, skin-tone neutral lip, clean sharp beauty photography with creamy smooth skin tones, every pore and texture visible in the skin but flawless, shot with 100mm macro lens at f/4 --ar 4:5 --v 6 --s 250`

**WHY THIS WORKS:** Beauty photography is about texture at extreme magnification. The ring light creates that signature dual-circle catch light in the eyes that is the hallmark of beauty photography. "Visible luminosity" and "highlight on the cheekbones and cupid's bow" show understanding of professional makeup technique. Specifying that skin should be "flawless" but with "every pore visible" creates that high-end retouched-but-natural look.

**F5.** `Retro 1970s fashion editorial shot on location in a sun-drenched California wheat field, model in high-waisted wide-leg flared jeans, a crochet halter top, and platform cork wedge sandals, walking barefoot carrying the shoes in one hand, loose wavy hair blowing in the warm breeze, lens flare from the low afternoon sun, warm vintage color palette with faded warm oranges desaturated greens and golden yellows, shot on 35mm Kodachrome 64 slide film with natural grain, free-spirited and nostalgic --ar 3:2 --v 6 --s 350`

**WHY THIS WORKS:** Period fashion editorials succeed when every element is era-accurate. Each clothing item (flared jeans, crochet halter, cork wedges) is specifically 1970s. Kodachrome 64 is the iconic slide film of that era, known for its warm reds, saturated colors, and fine grain. The wheat field and lens flare are visual clichés of the 1970s, and that is exactly why they work here -- they trigger instant nostalgia. "Carrying the shoes" adds a carefree narrative touch.

### Streetwear & Lifestyle

**F6.** `Streetwear lookbook shot, a model in an oversized vintage-washed graphic hoodie featuring a faded anime print, paired with wide-leg olive cargo pants with visible stitching details and utility pockets, leaning against a wall covered in layers of old wheatpaste posters and peeling paint in an urban alley, golden hour side light creating a warm rim light on the hoodie texture, one Air Jordan sneaker propped flat on the wall behind, casual confident stance, hip-hop culture meets Japanese street aesthetic, shot on Sony A7 III with 35mm f/1.4 GM lens --ar 4:5 --v 6 --s 200`

**WHY THIS WORKS:** Streetwear photography depends on authenticity of setting and styling details. The "layers of old wheatpaste posters and peeling paint" creates a genuine urban backdrop. Specific garment details -- "vintage-washed," "faded anime print," "visible stitching" -- communicate the exact streetwear aesthetic. The foot propped on the wall is a natural streetwear pose. Combining hip-hop and Japanese street references captures the actual cultural crossover that defines modern streetwear.

**F7.** `Sneaker product lifestyle photograph, a pair of limited edition high-top sneakers on a model's feet, captured mid-step kicking up a cloud of red clay dust on an outdoor basketball court at sunset, extreme low angle from ground level looking up at the sole and tread detail, the shoes sharp and in focus while the dust cloud creates a dynamic halo around them, warm golden backlight from the setting sun creating lens flare, bold and energetic, hypebeast sneaker culture aesthetic, shot with 24mm wide angle at f/2.8 --ar 4:5 --v 6 --s 200`

**WHY THIS WORKS:** Sneaker photography is a distinct commercial genre. The extreme low angle from ground level is the signature sneaker photography perspective because it emphasizes sole architecture and makes shoes look larger than life. Dust kicked up mid-step adds dynamic energy. The wide-angle lens at close range creates slight distortion that adds drama. Backlit dust clouds create a golden halo effect around the product.

**F8.** `Lifestyle flat lay of curated men's everyday carry items arranged on a textured dark brown Italian leather desk pad, layout includes: a slim bifold wallet in black leather, a minimal silver dial watch with a brown suede strap, matte black metal sunglasses, a brass key clip with two vintage keys, a Moleskine notebook and a matte black pen, wireless earbuds in their case, overhead shot with warm directional light from the upper right creating subtle shadows, masculine minimalist luxury aesthetic, product styling --ar 1:1 --v 6 --s 200`

**WHY THIS WORKS:** Flat lays depend on precise arrangement and material contrast. Listing each item with its specific material and color (black leather, silver dial, brown suede, brass, matte black) creates a curated, cohesive palette. Directional light from one corner creates shadows that add dimension to an otherwise flat composition. The dark leather desk pad serves as both a staging surface and a lifestyle context. "Masculine minimalist luxury" targets a specific market aesthetic.

**F9.** `Outdoor adventure lifestyle photograph for a premium outerwear brand campaign, a model wearing a technical waterproof shell jacket in deep forest green and insulated hiking pants standing at the very edge of a dramatic cliff overlooking a misty valley at dawn, backpack strapped on, wind visibly catching the jacket hood, their face turned slightly toward the rising sun with an expression of quiet awe, vast landscape filling the background with layers of fog and mountain ridges, aspirational and authentic, rugged natural beauty --ar 16:9 --v 6 --s 300`

**WHY THIS WORKS:** Outdoor brand imagery needs to balance product showcase with aspiration. The cliff-edge position communicates adventure and achievement. Dawn light creates a warm glow on the model while keeping the background cool and misty. The wind catching the hood shows the garment in action rather than static display. The "quiet awe" expression is more emotionally resonant than the typical adventure-brand intensity.

**F10.** `Artisan jewelry lifestyle shot, three gold rings with different gemstone settings -- a round blue sapphire, an emerald-cut deep green emerald, and a cushion-cut warm pink morganite -- displayed on natural raw rose quartz crystal surfaces of varying heights, surrounded by dried pampas grass plumes and soft peach silk fabric, warm studio light from the left creating golden highlights on the metal and fire within the gemstones, shallow depth of field with only the center ring in sharp focus, bohemian luxury aesthetic, editorial jewelry photography --ar 4:5 --v 6 --s 300`

**WHY THIS WORKS:** Jewelry photography is about light interaction with precious materials. Naming specific gemstone cuts (round, emerald-cut, cushion-cut) and stones (sapphire, emerald, morganite) produces accurate gem renderings. Rose quartz as a display surface adds a natural luxury element. Varying heights create visual depth in a small-scale scene. The warm light creates "fire" (the sparkle and color play inside gemstones) that makes the jewelry look valuable.

---

## 7. Fantasy & Sci-Fi Prompts

> **Style Master Class: Building Believable Imaginary Worlds**
>
> The difference between amateur and professional fantasy art comes down to internal logic. Even impossible worlds need rules:
>
> - **Scale indicators** -- Always include something recognizable (a person, a boat, a door) to show how big everything is.
> - **Light source logic** -- Even magical light should come from a consistent direction. Specify where the light originates.
> - **Material specificity** -- "Crystal castle" is vague. "Translucent amethyst crystal castle with light refracting through faceted walls" is vivid.
> - **Atmospheric depth** -- Distant objects should be hazier and cooler in color. Use "atmospheric perspective" or "aerial haze" to trigger this.
> - **Lived-in details** -- Moss on ruins, worn steps, scratched armor. Perfection feels sterile; wear tells stories.
> - **Matte painting style** -- This term produces the most cinematic, film-production-quality fantasy environments.
> - **Concept art** -- Creates polished, game-studio-quality illustrations with clear composition and readable silhouettes.

### Epic Fantasy Landscapes

**S1.** `Vast fantasy kingdom at golden hour seen from an elevated vantage point, a towering castle built from translucent crystal and white stone perched on a cliff above a sprawling medieval city of thatched roofs and cobblestone streets, two dragons circling the highest spire leaving contrails of sparking embers, multiple waterfalls cascading from the cliff base into a fertile valley below where farmland stretches to distant blue mountains, an aqueduct carrying water from the falls into the city, tiny figures of merchants and carts visible on the main road, epic sense of scale, matte painting style with painterly brushwork, warm golden palette with cool blue shadows --ar 16:9 --v 6 --s 450`

**WHY THIS WORKS:** The elevated vantage point allows the viewer to take in the entire kingdom at once, creating that "establishing shot" feel from cinema. Specific infrastructure (aqueduct, cobblestone streets, main road) makes the city feel functional. The tiny merchants and carts provide scale -- without them, the castle could be any size. Dragon contrails add movement to the sky. Matte painting style produces the most cinematic quality, and warm-cool color contrast (golden highlights, blue shadows) is the foundation of appealing fantasy color palettes.

**S2.** `Enchanted ancient forest with impossibly massive trees whose gnarled roots form natural archways and tunnels large enough for a person to walk through, thousands of glowing mushrooms in varied sizes covering the forest floor in blues purples and soft greens, clouds of luminescent fireflies drifting in slow spirals, a winding path of flat stepping stones leading deeper into the forest with each stone etched with glowing elven runes, mystical fog hanging at waist height, canopy so thick that only rare shafts of silver moonlight pierce through, rich jewel-tone color palette of emerald sapphire amethyst and gold, fantasy concept art --ar 16:9 --v 6 --s 400`

**WHY THIS WORKS:** Enchanted forests need multiple light sources to be visually interesting since the canopy blocks the sky. The combination of glowing mushrooms, fireflies, rune-etched stones, and moonlight shafts creates a complex, layered lighting environment. The natural archways formed by roots provide scale and depth. "Waist-height fog" creates a clear division between the grounded lower portion and the more visible upper forest. Jewel-tone palettes are the signature of fantasy art.

**S3.** `Frozen fortress carved entirely from ancient glacial blue ice, connected by slender ice bridges spanning a crevasse so deep the bottom is lost in darkness, aurora borealis painting the sky above in curtains of green and violet, a lone warrior on horseback approaching through waist-deep snow on a narrow path carved into the cliff face, their breath and the horse's breath visible as clouds of condensation, the fortress windows glowing with warm amber light suggesting inhabited warmth within the ice walls, epic fantasy landscape, dramatic scale, concept art --ar 16:9 --v 6 --s 400`

**WHY THIS WORKS:** The contrast between ice-cold exterior and warm interior light is the emotional core of this image. It creates a sense of destination and refuge. The lone warrior provides both scale and narrative -- this is someone arriving after a long journey. Specifying "breath visible as clouds" adds a sensory detail that communicates extreme cold. The aurora borealis adds spectacular color to what could be a monotonously blue scene. The bottomless crevasse adds danger and grandeur.

**S4.** `Floating islands connected by massive ancient chain bridges above an endless sea of clouds glowing pink and orange at sunset, each island hosting a different biome -- one covered in dense forest, another with waterfalls pouring off every edge into the void, a third with a small medieval village with smoke rising from chimneys, and a distant one topped by a lighthouse casting a beam across the cloud sea, birds soaring between the islands in flocks, roots and earth visible hanging from the undersides of each island, fantasy world building, panoramic epic scale, painterly environment concept art --ar 16:9 --v 6 --s 450`

**WHY THIS WORKS:** Each island having a different biome creates visual variety and implies a rich, complex world. The hanging roots and earth underneath the islands add a touch of geological plausibility to an impossible concept. Smoke from chimneys and a lighthouse beam add signs of life and civilization. Chain bridges rather than magical connections feel more grounded and interesting. The pink-orange sunset cloud sea provides a warm, beautiful stage for the dark island silhouettes.

### Alien Worlds & Hard Sci-Fi

**S5.** `Alien planet landscape with towering formations of bioluminescent crystal growing in hexagonal column clusters like basalt but translucent and glowing in gradients of cyan and magenta from within, twin suns setting on the horizon -- one large and orange, one small and blue-white -- casting double overlapping shadows from every object, strange organic vegetation in deep purple and teal with fractal branching patterns unlike any Earth plant, a small human exploration team in white EVA suits visible in the distance setting up equipment for scale, the sky a gradient from deep indigo to amber, hard science fiction concept art --ar 16:9 --v 6 --s 400`

**WHY THIS WORKS:** The hexagonal crystal columns reference real geology (basalt formations) but transform it into something alien through bioluminescence and color. Twin suns with different colors is a scientifically plausible detail (binary star systems exist) that creates the visually striking double-shadow effect. The human team provides crucial scale and narrative (exploration). Fractal vegetation is a believable alien plant structure. Hard sci-fi concept art produces more grounded, plausible results than pure fantasy.

**S6.** `Space station in a stable orbit around a black hole, the glowing orange and blue accretion disk dominating the background with gravitational lensing warping the light of distant stars into a bright ring around the dark center, the station itself a realistic modular design with rotating habitat rings for artificial gravity, docked research vessels and communication arrays, the station casting a long shadow that stretches toward the black hole, hard science fiction art with physically accurate light behavior, awe-inspiring scale, inspired by the visual language of Interstellar and The Expanse --ar 16:9 --v 6 --s 400`

**WHY THIS WORKS:** Referencing specific science fiction films (Interstellar, The Expanse) targets a particular aesthetic of grounded, realistic sci-fi. "Gravitational lensing" is the correct physics term for how a black hole bends light, and naming it produces the distinctive visual effect. The modular station with rotating rings shows engineering logic. The shadow stretching toward the black hole is a subtle but powerful detail that creates directional pull in the composition.

**S7.** `Abandoned alien civilization ruins on a windswept desert world, massive weathered statues of a four-armed species half-buried in fine amber sand, their faces eroded beyond recognition by millennia of wind, strange hieroglyphic writing covering crumbling curved walls of a material that is neither stone nor metal, two human explorers in dusty EVA suits standing at the base of the largest statue with one looking up in awe showing the extreme scale, wind carrying sand in horizontal streaks, twin shadows indicating a binary star, a sense of ancient mystery and cosmic loneliness, hard science fiction archaeology --ar 16:9 --v 6 --s 400`

**WHY THIS WORKS:** Alien ruins work best when they imply a culture without fully explaining it. Four-armed statues and indecipherable writing suggest intelligence unlike anything human. Erosion and burial in sand communicates vast timescales. The two explorers provide both scale and emotional response -- one looking up "in awe" tells the viewer how to feel. "Science fiction archaeology" is a specific genre niche that produces thoughtful, contemplative results rather than action scenes.

### Magical Creatures

**S8.** `Ancient dragon perched on a craggy mountain peak at sunset, massive leathery wings spread wide spanning nearly the full width of the image, each wing membrane showing visible vein structures backlit by the golden sun, scales covering its body in overlapping patterns that shift from deep emerald on the back to burnished gold on the underbelly, wisps of smoke curling from flared nostrils, intelligent ancient eyes with vertical slit pupils reflecting the sunset, its tail coiled around the peak for grip, distant mountain range below lost in blue atmospheric haze, epic fantasy creature design, oil painting style with rich saturated colors --ar 16:9 --v 6 --s 450`

**WHY THIS WORKS:** Dragon prompts succeed when the anatomy is specific. "Leathery wings with visible vein structures backlit by the sun" creates that stunning translucent membrane effect. The scale color gradient (emerald to gold) adds naturalistic color variation. "Intelligent ancient eyes with vertical slit pupils" communicates that this is a sentient being, not a mindless monster. The coiled tail shows natural behavior. Atmospheric haze on distant mountains creates the depth that makes the scene feel massive.

**S9.** `Phoenix in the moment of rebirth, an explosion of golden and crimson flame erupting upward in a spiraling column, the bird's form becoming visible within the fire with wings made of living flame spreading wide, individual feathers are tongues of fire in reds oranges and blinding whites, embers and sparks cascading outward in arcing trails, the surrounding area scorched black in a perfect circle, a single green sprout emerging from the charred earth at the base of the flame column symbolizing renewal, dark sky above providing contrast, mythological creature, dramatic upward energy, digital painting with painterly brushwork --ar 9:16 --v 6 --s 450`

**WHY THIS WORKS:** The 9:16 vertical format perfectly captures the upward explosive energy of a phoenix rising. Describing feathers as "tongues of fire" merges the creature with its element. The green sprout from charred earth is a small but powerful symbolic detail -- it represents the renewal that the phoenix embodies. The perfect circle of scorched earth creates a graphic design element grounding the chaotic fire. High stylization (--s 450) allows Midjourney to go fully expressive with the flame effects.

**S10.** `Forest spirit manifesting as a majestic deer with a body formed entirely from intertwining living flowering vines, blossoming cherry flowers, and fresh green leaves, antlers that are actually living tree branches complete with leaves and small nesting birds, eyes glowing with a soft warm inner golden light, standing perfectly still in a moonlit forest clearing, smaller woodland spirits visible as clusters of floating glowing orbs in the undergrowth, forest floor covered in luminescent moss, a ring of mushrooms around the spirit's hooves, ethereal and sacred, mystical forest guardian, fine art fantasy illustration --ar 4:5 --v 6 --s 400`

**WHY THIS WORKS:** The concept of a living-plant deer merges animal and flora in a way that is visually rich and thematically resonant. Each body part having a specific plant form (vine body, cherry blossom flowers, branch antlers with birds) creates a detailed design rather than a vague "plant creature." The glowing eyes establish the spirit's supernatural nature. Mushroom fairy rings are deeply embedded in forest mythology. The smaller floating orb spirits add a sense of a larger magical ecosystem.

**S11.** `Giant sea serpent erupting from storm-tossed ocean waves, its massive coiled body revealing iridescent blue-green scales the size of shields, a wooden 18th-century sailing ship dwarfed by the creature's size with terrified sailors visible on deck, the serpent's head rising 50 feet above the mast with jaws open showing rows of curved teeth, lightning cracking across the dark storm sky illuminating the scene in a flash, enormous waves crashing, rain streaking diagonally, dramatic maritime fantasy horror, a Romantic era painting style reminiscent of Turner and Friedrich --ar 16:9 --v 6 --s 450`

**WHY THIS WORKS:** Scale comparison is everything in giant creature art. The sailing ship provides an immediately understood reference point. "Scales the size of shields" is a concrete, measurable description of scale. Lightning illuminating the scene creates dramatic flash-lit contrast. Referencing Turner and Friedrich -- masters of sublime maritime and landscape painting -- produces a specific Romantic era aesthetic of awe before nature's power. The diagonal rain adds movement and chaos.

### Cyberpunk

**S12.** `Cyberpunk city street at night in heavy rain, towering skyscrapers disappearing into low cloud cover, every surface covered in holographic advertisements cycling through Japanese and English text in neon pink, blue, and green, flying cars with light trails streaming between buildings at various altitudes, street level bustling with diverse crowds holding umbrellas under awnings of street food vendors whose AR menus glow above their stalls, rain-slicked asphalt reflecting all the neon into a shimmering mirror of color, steam rising from subway grates, dense atmospheric haze, ultra-detailed cyberpunk urban atmosphere, cinematic --ar 16:9 --v 6 --s 400`

**WHY THIS WORKS:** Cyberpunk cityscapes depend on density -- of information, light, people, and technology. Rain is essential because wet surfaces double the amount of neon light in the scene through reflections. Holographic advertisements in two languages create the multicultural future aesthetic. Street food vendors with AR menus ground the high-tech in everyday life. Steam from subway grates adds atmospheric depth layers. The buildings disappearing into clouds suggests the city extends beyond what can be seen.

**S13.** `Cyberpunk hacker character sitting in a dark cramped room illuminated only by the glow of six holographic screens arranged in a semicircle, each screen displaying different streams of data -- code, surveillance feeds, encrypted messages, financial markets, her face lit in shifting blue and green from the screens, a cybernetic arm with exposed fiber-optic wiring and cooling vents typing at inhuman speed on a holographic keyboard, empty instant noodle cups and energy drink cans scattered on the desk, cables and hardware stacked in the background, dark and moody atmosphere with only screen-light illumination --ar 4:5 --v 6 --s 350`

**WHY THIS WORKS:** The practical lighting (only from screens) creates an authentic and immersive atmosphere. Each screen showing different content adds visual variety and implies multitasking. The cybernetic arm with "fiber-optic wiring and cooling vents" is functionally described rather than just decorative. The instant noodle cups and energy drinks are the classic cyberpunk hacker detail that communicates obsessive dedication. The cramped room contrasts with the vast digital world on the screens.

**S14.** `Massive cyberpunk megastructure arcology -- a single pyramidal building that houses an entire city of 500,000 people, the camera looking up at it from the sprawling slums at its base, thousands of tiny lit windows creating a grid of light, enormous corporate logos and holographic billboards near the crown, heavy industrial pipes and venting steam along the lower levels, privileged rooftop gardens visible at the very top in contrast to the grimy streets below, heavy pollution haze creating a sickly orange sky, class divide made architectural, dystopian and imposing --ar 9:16 --v 6 --s 400`

**WHY THIS WORKS:** The 9:16 vertical format emphasizes the crushing height of the megastructure. Looking up from the slums establishes the viewer's position as one of the have-nots, creating immediate emotional engagement. The contrast between rooftop gardens (luxury) and grimy base streets (poverty) visualizes inequality. "Class divide made architectural" articulates the theme that drives the design. Pollution haze adds environmental commentary and atmospheric color.

### Additional Fantasy & Sci-Fi

**S15.** `Wizard's private study in a tower, hundreds of leather-bound books floating and orbiting slowly around the room at various heights like a literary solar system, bubbling potions in glass vessels on a cluttered oak workbench emitting colorful vapors that form tiny shapes, a complex brass astrolabe spinning in mid-air above the desk projecting star map constellations onto the curved stone walls, warm candlelight from dozens of dripping candles on every surface, a large ginger cat sleeping contentedly on an open grimoire, the wizard's ornate staff leaning against a cluttered bookshelf, cozy magical interior, warm and inviting, detailed fantasy illustration --ar 4:5 --v 6 --s 350`

**WHY THIS WORKS:** The floating books arranged "like a literary solar system" elevate a simple concept into a specific visual. Potion vapors forming tiny shapes adds whimsy. The astrolabe projecting star maps onto walls serves dual purpose: interesting object and lighting effect. A sleeping cat on a grimoire is the quintessential cozy wizard detail. Dozens of dripping candles create warm, flickering light throughout. Every surface being cluttered suggests years of accumulated magical study.

**S16.** `Steampunk airship docking at a Victorian-era sky-port, the airship a massive dirigible with a copper and brass hull covered in riveted panels and porthole windows, giant propellers winding down with visible motion blur, steam venting from pressure release valves along the hull in dramatic white jets, passengers in Victorian dress disembarking down a gangplank onto a wooden dock platform suspended at cloud level by massive iron chains, other airships visible in the distance, golden afternoon light, detailed steampunk illustration, adventure and wonder --ar 16:9 --v 6 --s 400`

**WHY THIS WORKS:** Steampunk succeeds when the technology feels mechanically plausible. Riveted panels, pressure release valves, and cooling propellers suggest real engineering principles applied to fantastic technology. The docking scene captures a moment of transition -- arrival -- that implies a larger journey narrative. Victorian-dressed passengers provide era grounding and human scale. The iron chains holding the dock platform at cloud level are a dramatic structural detail.

**S17.** `Epic space battle between two massive capital ships, one sleek and angular (destroyer class), the other bulky and heavily armored (carrier class), beams of laser fire crossing between them in green and red, explosions blooming silently in the vacuum on the carrier's hull, smaller fighter craft weaving between the larger vessels in visible formations with engine trails, a debris field of destroyed fighters floating in the background, a gas giant planet looming behind the battle, dramatic lighting from the nearby star illuminating one side while the other falls into deep shadow, epic scale hard science fiction warfare, cinematic --ar 16:9 --v 6 --s 450`

**WHY THIS WORKS:** Describing two distinct ship designs (sleek destroyer vs. bulky carrier) creates visual contrast and implies different tactical roles. Specifying laser colors (green and red) is a nod to sci-fi convention that creates color variety. "Explosions blooming silently" acknowledges vacuum physics, adding realism. Fighter formations with engine trails create visual texture between the large ships. The gas giant provides environmental context and scale.

**S18.** `Portal opening in the middle of an ancient stone circle in a dark forest, the portal itself a swirling vortex of energy with a defined circular edge, through the portal a glimpse of a completely different world -- a bright alien landscape with three moons and violet sky and strange towering coral-like vegetation, the contrast between the dark Earth forest and the bright alien world creating dramatic light spill from the portal illuminating the surrounding trees and stone circle in otherworldly violet light, a cloaked figure standing at the threshold with one foot about to step through, dramatic moment of decision, fantasy concept art --ar 4:5 --v 6 --s 400`

**WHY THIS WORKS:** Portals work visually when there is maximum contrast between the two sides. Dark forest versus bright alien world creates dramatic light contrast. The light spilling from the portal and illuminating surrounding trees is a key detail that integrates the portal into the scene rather than just overlaying it. The cloaked figure at the threshold captures the most narrative-rich moment -- the instant before the irreversible step. Stone circles provide archaeological context.

---

## 8. Texture & Pattern Prompts

> **Style Master Class: Creating Usable Textures and Patterns**
>
> Texture and pattern prompts have a critical technical parameter: `--tile`. This flag makes the output seamless, meaning the edges of the image connect perfectly when tiled in a grid. Use it whenever you need a repeating pattern for:
>
> - Fabric and textile design
> - Wallpaper and wrapping paper
> - Website and app backgrounds
> - 3D model surface textures
> - Print-on-demand product surfaces
>
> For non-repeating textures (wood grain, marble, fabric close-ups), skip `--tile` and use `--style raw` instead. Raw mode produces more photographic, literal results without Midjourney adding artistic embellishment, which is exactly what you want for reference textures.
>
> Always specify: the material, the viewing angle (overhead, 45-degree, close-up), the lighting (even diffused is best for textures), and the color palette.

### Seamless Patterns

**T1.** `Seamless repeating pattern of tropical monstera deliciosa and palm frond leaves in various sizes overlapping on a deep navy blue background, the leaves rendered in a botanical illustration style with visible leaf veins and fenestration details, lush green tones ranging from forest green to lime with occasional touches of gold on the smallest leaves, surface pattern design suitable for luxury fabric printing, balanced density with some navy background visible between leaves --ar 1:1 --v 6 --s 200 --tile`

**WHY THIS WORKS:** The `--tile` parameter ensures seamless repeating. Specifying "various sizes overlapping" creates visual depth and prevents a rigid grid-like pattern. Naming specific leaf types (monstera, palm fronds) with botanical details produces recognizable, well-rendered foliage. Leaving "some navy background visible" prevents the pattern from becoming an impenetrable wall of green. The 1:1 ratio is standard for tileable patterns.

**T2.** `Seamless geometric Art Deco pattern of repeating fan shapes and chevron lines in metallic gold on a deep black background, the gold rendered with a brushed metal texture showing subtle directional grain, precise geometric construction with mathematically regular spacing, 1920s luxury wallpaper design, the fans arranged in overlapping rows creating a scallop effect, thin gold lines connecting the fan tips in a secondary diamond grid, elegant and opulent --ar 1:1 --v 6 --s 250 --tile`

**WHY THIS WORKS:** Art Deco patterns are inherently geometric and regular, which aligns well with the `--tile` requirement. Specifying "brushed metal texture with directional grain" makes the gold feel real rather than flat. The "secondary diamond grid connecting fan tips" adds a layer of geometric complexity. Black and gold is the quintessential Art Deco palette. Describing the arrangement as "overlapping rows creating a scallop effect" gives precise layout instructions.

**T3.** `Seamless terrazzo pattern of colorful stone chip fragments scattered randomly on a warm cream cement base, the chips including pink coral, sage green, charcoal black, warm terracotta, and metallic gold in irregular organic shapes of varying sizes from tiny flecks to larger nuggets, realistic material rendering showing the slightly matte surface of polished terrazzo with the stone chips flush with the surface, modern interior design texture --ar 1:1 --v 6 --s 150 --tile`

**WHY THIS WORKS:** Terrazzo is essentially random, which makes it ideal for tileable patterns because there is no obvious repeat direction. Listing five specific chip colors creates a controlled palette rather than chaotic randomness. Describing the chip sizes as "varying from tiny flecks to larger nuggets" creates natural-looking scale variation. "Stone chips flush with the surface" is technically accurate for polished terrazzo and prevents the chips from looking raised or 3D.

**T4.** `Seamless Japanese wave pattern inspired by traditional seigaiha design, concentric semicircles arranged in overlapping rows, rendered in deep indigo blue and pure white with a clean ukiyo-e woodblock print aesthetic, the lines having a slight variation in thickness suggesting hand-carved woodblock printing rather than perfect digital precision, subtle paper texture visible in the white areas, traditional surface pattern elevated with modern clean execution --ar 1:1 --v 6 --s 300 --tile`

**WHY THIS WORKS:** Seigaiha (blue ocean waves) is a classic Japanese pattern with precise geometric rules that Midjourney knows well. Adding "slight variation in thickness suggesting hand-carved woodblock" adds charming imperfection that prevents the pattern from looking computer-generated. The subtle paper texture in the white areas adds depth. Indigo and white is the traditional color pairing for this pattern and produces the most authentic results.

**T5.** `Seamless pattern of delicate hand-drawn wildflowers and meadow herbs scattered naturally on a clean white background, the illustrations done in fine pen and ink line art with no fill colors, including poppies, Queen Anne's lace, lavender stalks, tiny daisies, and wisps of ornamental grass, the flowers connected by thin trailing stems that weave across the pattern, varying density with some open white space, cottagecore and botanical journal aesthetic, suitable for wedding stationery and packaging --ar 1:1 --v 6 --s 200 --tile`

**WHY THIS WORKS:** Line-art botanical patterns work beautifully as tiles because the open white space and trailing stems create natural connections across tile boundaries. Naming five specific plant species ensures botanical accuracy and variety. "No fill colors" keeps the design versatile for coloring or tinting later. The "varying density with some open white space" prevents the pattern from feeling claustrophobic. Specifying end use (wedding stationery, packaging) shapes the design sensibility.

### Material Textures

**T6.** `Close-up texture photograph of natural unbleached raw linen fabric, visible coarse weave structure showing the interlocking warp and weft threads, natural flax fiber color in warm oatmeal and cream tones, gentle wrinkles and creases creating subtle shadows, shot directly overhead with soft even diffused studio lighting, tactile and organic, the texture filling the entire frame with no background visible, high resolution material texture reference --ar 1:1 --v 6 --style raw`

**WHY THIS WORKS:** `--style raw` produces photographic literalness ideal for texture references. Describing the "interlocking warp and weft threads" shows weaving knowledge that produces accurate fabric rendering. "Overhead with soft even diffused lighting" is the standard texture photography setup because it minimizes shadows that could distort the surface. Filling the entire frame with no background ensures maximum usable texture area.

**T7.** `Rich burgundy velvet fabric texture in extreme close-up showing the deep plush pile catching light at different angles to create zones of lighter and darker burgundy, the lustrous sheen producing a subtle directional nap pattern, three gentle folds creating valleys of deep shadow and ridges of bright highlight, studio lighting from the upper left at roughly 45 degrees, luxurious and tactile, the texture communicating softness through visual alone, fabric swatch reference photography --ar 1:1 --v 6 --s 200`

**WHY THIS WORKS:** Velvet's defining visual property is its pile direction changing the apparent color based on viewing angle. Describing "zones of lighter and darker burgundy" captures this effect. The "three gentle folds" create the three-dimensional surface that showcases velvet's light-catching properties. Specifying the light direction (upper left, 45 degrees) creates consistent, professional-looking shadows and highlights across the folds.

**T8.** `Macro close-up of natural wood grain on a slab of live-edge walnut, the grain flowing in organic swirling patterns around a small knot, color ranging from warm honey amber in the sapwood edge to deep chocolate brown in the heartwood center, the grain lines showing growth rings with varying density, a satin-finished surface with a slight sheen but not high gloss, shot overhead with warm studio lighting, the bark edge visible along one side showing raw natural texture, woodworking material reference --ar 1:1 --v 6 --style raw`

**WHY THIS WORKS:** Wood grain textures need color variation to look authentic. The sapwood-to-heartwood transition from honey to chocolate creates a natural gradient. The knot provides a focal point where grain lines create interesting swirl patterns. "Satin-finished" is a specific woodworking term for a low-sheen protective finish. The bark edge along one side places this as a live-edge slab rather than processed lumber, adding character and context.

### Wallpapers & Backgrounds

**T9.** `Abstract fluid art desktop wallpaper, swirling marble effect created by deep ocean navy blue and metallic gold liquid paints merging in organic sinuous curves, the gold catching light and appearing to float above the darker blue, small cells and lacing patterns visible in the acrylic pour technique, occasional hints of white foam at the paint boundaries, the overall flow moving diagonally from lower left to upper right creating a sense of movement, dramatic and luxurious, dark premium aesthetic --ar 16:9 --v 6 --s 400`

**WHY THIS WORKS:** Fluid art and acrylic pour painting are well-represented in Midjourney's training data. Specifying "cells and lacing patterns" triggers the specific visual artifacts of real acrylic pour technique. The diagonal flow direction creates dynamic energy even in an abstract image. Navy and gold is a universally premium color combination. "Metallic gold catching light and appearing to float" adds visual depth and layering.

**T10.** `Smooth gradient mesh background with soft flowing transitions between pastel colors -- starting with blush pink in the upper left, flowing through soft lavender in the center, transitioning to pale peach in the lower right, with a subtle touch of mint green in the upper right corner, the transitions so smooth and gradual they appear as gentle color clouds, no hard edges or geometric shapes, dreamy ethereal atmosphere, clean modern design suitable for a presentation slide or app background --ar 16:9 --v 6 --s 200`

**WHY THIS WORKS:** Gradient backgrounds need precise color placement instructions. Mapping each color to a specific corner or region gives Midjourney a clear layout plan. "Flowing transitions" and "gentle color clouds" prevent hard bands or visible stepping between colors. Keeping the palette pastel ensures every combination remains harmonious. Stating the practical use (presentation, app) shapes the output toward clean, professional results.

**T11.** `Dark moody abstract background of charcoal gray and deep black smoke wisps twisting and folding in slow motion against a pure black void, subtly illuminated from below by a dim dark red ember glow that catches only the thinnest edges of the smoke trails, mysterious and atmospheric, the smoke creating organic flowing forms that suggest shapes without defining them, premium dark theme wallpaper suitable for a high-end brand or luxury app, cinematic and brooding --ar 16:9 --v 6 --s 350`

**WHY THIS WORKS:** Dark backgrounds are commercially valuable for premium brand materials. Smoke is inherently cinematic and adds organic movement to an otherwise static image. The "dim dark red ember glow" from below is the only color, creating dramatic edge lighting on the smoke trails. "Suggest shapes without defining them" allows Midjourney's interpretation to create interesting forms while keeping the image abstract and versatile.

**T12.** `Cracked dried earth texture in an arid desert landscape, the cracks forming a network of irregular geometric polygon shapes in warm ochre, burnt sienna, and pale sand tones, shot directly overhead from a drone creating a flat abstract composition, harsh midday sun casting hard shadows into the deeper cracks, the surface showing fine powdery dust in some cells and rougher granular texture in others, the overall pattern reading as an organic geometric abstract art piece, environmental texture photography --ar 1:1 --v 6 --s 150`

**WHY THIS WORKS:** Dried earth crack patterns are naturally geometric and abstract, making them both a texture and an art piece. The overhead drone angle transforms landscape into pattern. Describing different surface textures within the cells (powdery vs. granular) adds micro-level interest. Hard midday sun creates the deepest, sharpest shadows in the cracks, maximizing the three-dimensional quality. The warm desert palette is universally appealing.

---

## 9. Social Media Asset Prompts

> **Style Master Class: Designing for Social Media Platforms**
>
> Each platform has specific dimension requirements and visual expectations:
>
> - **Instagram Post:** 1:1 (1080x1080) or 4:5 (1080x1350). Bold, clean, scroll-stopping.
> - **Instagram Story/Reel:** 9:16 (1080x1920). Vertical, dynamic, room for text overlays and stickers.
> - **YouTube Thumbnail:** 16:9 (1280x720). High contrast, bold colors, space for face and text.
> - **Pinterest Pin:** 2:3 (1000x1500). Vertical, visually rich, must be readable at small size.
> - **Twitter/X Header:** 3:1 (1500x500). Very wide format, subtle design, avoid center (profile overlap).
> - **LinkedIn Banner:** 4:1 (1584x396). Ultra-wide, professional, minimal.
>
> The key principle: always include "space for text overlay" or "large clean area for text" in your prompt. Social media graphics almost always need room for copy to be added afterward.

### Instagram

**SM1.** `Motivational quote background for Instagram, minimalist design with a soft smooth gradient transitioning from warm peach at the top to dusty lavender at the bottom, large clean empty space in the center third of the image for text overlay, subtle abstract organic shapes in slightly lighter tones barely visible at the corners like soft watercolor blooms, a thin decorative gold line framing the text area, modern and calming aesthetic suitable for a wellness or coaching brand --ar 1:1 --v 6 --s 150`

**WHY THIS WORKS:** Quote graphics need the design to support text without competing with it. The gradient creates visual interest while remaining subdued enough for text readability. Specifying the "center third" for text placement ensures the design wraps around the copy area. The barely visible organic shapes add polish without distraction. The gold line frame defines the text zone. Low stylization keeps it clean and printable.

**SM2.** `Instagram carousel cover slide design, clean modern layout with bold geometric shapes -- a large circle and two rectangles in coral and navy arranged in an asymmetric balanced composition, generous white space in the center and lower portion for a title and subtitle, a thin sans-serif "01/07" slide counter in the upper right corner, professional business aesthetic suitable for a coaching or consulting brand, polished and authoritative --ar 1:1 --v 6 --s 100`

**WHY THIS WORKS:** Carousel covers need to communicate "this is a series worth swiping through." The slide counter (01/07) signals professional carousel content. Asymmetric but balanced geometric shapes create visual interest without clutter. Specifying exact placement of text areas (center and lower) ensures the design is immediately usable. Coral and navy is a popular professional color pairing that conveys both warmth and authority.

**SM3.** `Aesthetic workspace flat lay photograph for Instagram, top-down view of a styled desk scene including: an open MacBook laptop with a minimalist desktop wallpaper visible, a spiral-bound notebook with a hand-drawn to-do list, a ceramic mug of coffee with visible crema, a small succulent in a concrete pot, gold paperclip holder with scattered colored clips, a fresh white peony in a small vase, all arranged on a clean white marble desk surface, bright overhead natural light with soft shadows, aspirational productivity aesthetic --ar 1:1 --v 6 --s 200`

**WHY THIS WORKS:** Flat lay desk scenes are among the most shared content types on Instagram. Each item is chosen for its aesthetic contribution: the marble surface adds luxury, the peony adds life, the gold clips add color pops. The "hand-drawn to-do list" in the notebook adds an authentic, non-stock-photo touch. Bright overhead light is the signature flat lay lighting that makes everything look clean and desirable.

**SM4.** `Instagram story background with a tropical summer vacation theme, silhouettes of tall palm trees flanking both sides of the frame creating a natural frame in the center, a gradient sunset sky transitioning from vivid orange at the horizon through hot pink to deep purple at the top, a thin sliver of ocean visible at the bottom reflecting the sunset colors, the central area intentionally left clear and bright for text overlay and stickers, warm and inviting summer energy --ar 9:16 --v 6 --s 250`

**WHY THIS WORKS:** The 9:16 ratio matches Instagram Story dimensions precisely. Palm tree silhouettes on both sides create a natural frame that leaves room for interactive elements. The sunset gradient provides rich color that makes text overlays pop. Leaving the center intentionally clear is the key design decision -- it ensures the background enhances rather than competes with the Story content.

### YouTube Thumbnails

**SM5.** `YouTube thumbnail background with a dramatic split-screen effect, the left half dominated by warm blazing orange and yellow fire textures with ember particles, the right half showing cool crystalline blue ice with frost crystals and cracking patterns, the two sides meeting in a sharp diagonal line through the center with steam and energy sparking at the collision point, high contrast and saturated colors, large central negative space where the fire and ice meet for a face cutout, bold eye-catching design that demands clicks --ar 16:9 --v 6 --s 300`

**WHY THIS WORKS:** YouTube thumbnails must be readable at extremely small sizes in search results. The fire-vs-ice dichotomy creates immediate visual contrast that reads even as a tiny image. The diagonal split line adds dynamic energy. Specifying "negative space for a face cutout" at the center prepares the image for the standard thumbnail format of face + background. "Demands clicks" is a tonal instruction that pushes toward bold, high-impact design.

**SM6.** `YouTube tech review thumbnail background, a clean dark gradient from charcoal to near-black with a subtle geometric circuit board trace pattern etched in slightly lighter gray, a concentrated spotlight effect in the center-right creating a bright focal area for product placement, a thin neon cyan accent glow line running horizontally across the lower third, premium tech channel aesthetic, modern and sleek, the spotlight area slightly warm-toned to contrast with the cool background --ar 16:9 --v 6 --s 200`

**WHY THIS WORKS:** Tech thumbnails need a dark, premium background that makes products and text pop. The circuit board pattern subtly communicates "technology" without being distracting. The spotlight effect creates a natural product showcase area. The neon accent line adds a modern tech aesthetic and creates visual structure. Warm spotlight against a cool background creates separation that makes the center feel important and lit.

**SM7.** `YouTube cooking video thumbnail, a beautifully styled overhead shot of a finished pasta dish -- spaghetti aglio e olio with chili flakes, fresh parsley, and shaved parmesan -- in a dark ceramic bowl, steam visibly rising in the warm light, surrounded by ingredients (whole garlic cloves, dried chili peppers, olive oil bottle, parmesan wedge), dramatic warm side lighting on a dark rustic wooden table, a fork twirling pasta visible in frame, the food so vivid and appetizing it practically reaches through the screen --ar 16:9 --v 6 --s 250`

**WHY THIS WORKS:** Food thumbnails must trigger immediate appetite. The specific dish naming (aglio e olio) produces a recognizable, photogenic result. Surrounding ingredients create a cooking-show context. The fork twirling pasta captures the moment of eating, which is more appetizing than a static plate. "Steam visibly rising" communicates that the food is hot and fresh. Dark table and ceramic create contrast that makes the golden oil-slicked pasta glow.

### Pinterest & Professional

**SM8.** `Pinterest pin layout for a recipe post, vertical composition with a beautiful food photograph in the upper two-thirds showing an overhead view of cinnamon rolls with cream cheese icing drizzling down the sides in a rustic cast iron skillet, the lower third transitioning to a clean sage green panel with ample space for recipe title text, a subtle botanical olive branch illustration decorating the transition between photo and text areas, organic warm and natural feel, food blog aesthetic --ar 2:3 --v 6 --s 150`

**WHY THIS WORKS:** Pinterest pins need to be readable at small sizes in a scrolling feed. The 2:3 ratio is optimal for Pinterest's layout. Placing the food photo in the upper portion captures attention, while the clean lower panel provides text contrast. The sage green panel creates a cohesive branded look. The olive branch illustration at the transition adds refinement without clutter. Cast iron skillet cinnamon rolls are a proven Pinterest-popular subject.

**SM9.** `Pinterest aesthetic mood board style image arranged as a curated grid of nine squares, each square containing a different minimalist interior design element: a linen pillow, a ceramic vase, a dried pampas grass arrangement, a white candle, a neutral art print, a wooden bowl, a stack of books, a soft throw blanket, and a small plant, unified neutral color palette of cream, warm beige, soft taupe, and gentle blush, cohesive visual story of quiet luxury living --ar 2:3 --v 6 --s 250`

**WHY THIS WORKS:** Mood boards are one of the most pinned content types on Pinterest. The nine-square grid creates an organized visual that communicates a complete aesthetic. Each item is chosen to represent a facet of the "quiet luxury" lifestyle. The unified neutral palette across all nine squares creates visual cohesion. Describing each square's content specifically prevents Midjourney from generating a random collage.

**SM10.** `Twitter/X header banner image, abstract topographic contour map lines in a teal-on-dark-navy color scheme, the lines flowing organically across the ultra-wide format with varying thickness and spacing, a subtle gradient glow in the center-right area where the lines converge, modern minimal and technical aesthetic, clean space intentionally left on the far left side to accommodate profile photo alignment, suitable for a tech professional or developer profile --ar 3:1 --v 6 --s 200`

**WHY THIS WORKS:** Twitter headers are extremely wide (3:1) and partially obscured by the profile photo on the left. Specifying "clean space on the far left" accounts for this overlap. Topographic lines are a popular developer/tech aesthetic that adds visual interest without being distracting. The teal-on-navy scheme is sophisticated and readable. The center-right glow creates a subtle focal point away from the profile overlap zone.

**SM11.** `LinkedIn professional banner image, a modern city skyline at blue hour -- the brief period after sunset when the sky is a deep saturated blue and buildings are lit with warm interior light, geometric hexagonal overlay pattern in semi-transparent white connecting the buildings in a subtle network visualization, clean corporate aesthetic with depth and sophistication, generous clean space in the left third for profile alignment, business networking and professional growth theme --ar 4:1 --v 6 --s 200`

**WHY THIS WORKS:** LinkedIn banners (4:1) are the widest standard social media format. A blue-hour cityscape is the default professional ambiance. The hexagonal network overlay adds a subtle "connection" metaphor appropriate for a networking platform. Leaving the left third clean accounts for profile photo overlap. Blue hour provides a naturally professional color temperature -- cool but warm-accented.

**SM12.** `Podcast cover art square design, a bold stylized microphone icon constructed from concentric sound wave rings that radiate outward, the waves transitioning from a tight spiral at the microphone head to wide expanding arcs at the edges of the square, gradient color scheme from deep purple at the center to vibrant electric blue at the outer edges, clean geometric execution with a modern tech aesthetic, generous central space for show title text in large bold type, no text included, audio brand identity --ar 1:1 --v 6 --s 250`

**WHY THIS WORKS:** Podcast covers must be instantly recognizable at the tiny sizes displayed in podcast apps. The microphone-from-sound-waves concept is clever and readable at any scale. The radiating waves create movement and energy appropriate for audio content. Purple-to-blue is a popular podcasting color scheme that stands out in app directories. Specifying "no text included" ensures only the graphic is generated, allowing text to be added with precise typography afterward.

**SM13.** `Newsletter header image for a weekly email digest, a clean cheerful illustration of an open envelope from which colorful content elements burst upward in a celebration -- tiny icons of documents, stars, lightbulbs, charts, hearts, and small confetti pieces erupting like a party, the envelope in warm coral, the background clean white, the burst elements in a happy palette of yellow, teal, orange, and pink, friendly and inviting, the overall energy conveying that this email contains exciting valuable content worth opening --ar 16:9 --v 6 --s 200`

**WHY THIS WORKS:** Newsletter headers need to communicate value and excitement about the email content. The bursting envelope is a visual metaphor for "full of good things." Listing the specific icon types (documents, lightbulbs, charts) implies the newsletter covers insights, ideas, and data. The celebration-party energy makes the email feel like a gift rather than spam. Clean white background ensures the header works in any email template.

---

## 10. Prompt Formulas & Templates

Master these reusable formulas to build any prompt from scratch. Fill in the bracketed sections with your own specifics.

### Formula 1: The Photography Formula

```
[Detailed subject description with physical characteristics and expression],
[specific action or pose], [precise location and setting with contextual details],
[named lighting condition and direction], [mood and atmosphere adjectives],
shot on [specific camera model] with [exact lens and aperture],
[named photography genre/style], [color palette or film stock reference]
--ar [ratio] --v 6 --s [0-400]
```

**Example:** A barista with sleeve tattoos and a canvas apron pouring a precise latte art rosetta into a ceramic cup, concentrating intently on the pour, behind the polished wooden counter of an independent specialty coffee shop with exposed brick and chalkboard menu, warm morning window light streaming in from the right creating golden rim lighting on the steam, cozy and artisanal atmosphere, shot on Fujifilm X-T5 with 56mm f/1.2 lens, documentary lifestyle photography, Fuji Classic Chrome film simulation --ar 3:2 --v 6 --s 200

### Formula 2: The Digital Art Formula

```
[Subject with specific design details and action], [named art style or artist influence],
[specific color palette with 3-5 named colors], [composition and camera angle],
[mood and emotional tone], [medium and rendering technique],
[quality and detail level descriptors]
--ar [ratio] --v 6 --s [200-500]
```

**Example:** Ancient stone guardian golem awakening in a crumbling vine-covered temple, one massive fist pushing off the ground as it rises, glowing amber runes flowing like lava through cracks in its body, concept art style inspired by Feng Zhu and Craig Mullins, warm earthy palette of moss green burnt sienna amber and charcoal, wide establishing shot from a low angle emphasizing the golem's size, mysterious and epic, detailed digital painting with visible painterly brushwork, cinematic environment concept --ar 16:9 --v 6 --s 400

### Formula 3: The Product Shot Formula

```
[Product description with material and finish details] on/in [specific surface or setting with material name],
[3-5 surrounding props or environmental elements], [lighting setup with direction and quality],
[background description], [named photography style], commercial advertising
--ar [ratio] --v 6 --s [100-250]
```

**Example:** Artisan hand-thrown ceramic mug with a matte sage green glaze filled with a matcha latte showing a foam swirl on top, sitting on a live-edge walnut slab table, scattered matcha powder and a bamboo whisk beside it, a small potted fern and a folded linen napkin in the background, soft natural window light from the right with a white reflector fill on the left, blurred kitchen with hanging plants in the background, lifestyle product photography, commercial advertising --ar 4:5 --v 6 --s 200

### Formula 4: The Environment Formula

```
[Environment type with specific architectural or natural features], [key landmark or focal element],
[time of day and sky condition], [weather and atmospheric effects],
[scale reference -- human figure, vehicle, or known object for size],
[named art style], [color palette with 3-4 named tones]
--ar 16:9 --v 6 --s [300-500]
```

**Example:** Underground crystal cavern stretching hundreds of meters tall, an ancient stone bridge spanning a subterranean river that glows faintly blue from bioluminescent organisms, massive amethyst crystal formations growing from the walls and ceiling casting prismatic light rainbows, a small cloaked figure with a lantern crossing the bridge providing scale, fantasy environment concept art in a matte painting style, cool jewel-tone palette of deep purple sapphire blue teal and touches of warm amber from the lantern --ar 16:9 --v 6 --s 400

### Formula 5: The Logo Formula

```
[Logo type -- minimal/emblem/wordmark/mascot] for [brand name and industry],
[primary visual concept describing how elements combine or interact],
[style execution details -- line weight, geometry, negative space usage],
[color scheme -- max 3 colors with specific names], [design aesthetic and era influence],
isolated on [background color], professional branding
--ar 1:1 --v 6 --s [50-200]
```

**Example:** Emblem logo for "Summit Cycles" a premium mountain bike brand, the concept is a stylized mountain peak where the negative space between two slopes forms the silhouette of a bicycle wheel with spokes, bold clean lines with a subtle motion streak suggesting speed, forest green and warm charcoal with a single accent line of sunset orange, modern outdoor sport aesthetic with a vintage badge influence, isolated on white background, professional branding --ar 1:1 --v 6 --s 150

### Formula 6: The Social Media Formula

```
[Platform name] [specific asset type], [visual concept and main graphic elements],
[color palette or gradient with specific colors and positions],
[explicit text/overlay space location -- "center," "lower third," "left half"],
[energy level and mood adjectives], [target brand niche or audience aesthetic]
--ar [platform-specific ratio] --v 6 --s [100-300]
```

**Example:** YouTube thumbnail background, a dramatic explosion of colorful powder paint in magenta, cyan, and golden yellow against a stark black background, the powder frozen mid-burst in sharp detail, large central negative space where the colors are thinnest for face cutout and bold text overlay, extremely high energy and eye-catching, creative arts and DIY channel aesthetic --ar 16:9 --v 6 --s 300

### Formula 7: The Texture Formula

```
[Specific material name and subtype], [detailed surface characteristics -- weave, grain, pattern, finish],
[color description with variations and transitions], [viewing angle -- overhead flat, 45-degree, macro close-up],
[lighting setup -- diffused even, directional, natural], [intended use context],
high resolution material texture reference
--ar 1:1 --v 6 --style raw [--tile if seamless pattern needed]
```

**Example:** Hand-marbled paper texture created using the stone (Suminagashi) technique, organic swirling patterns with the distinctive combed wave effect, deep indigo blue and metallic gold pigment floating on a warm cream paper base, flat overhead view filling the entire frame, even diffused studio lighting with no harsh shadows, suitable for book endpapers and luxury packaging, high resolution seamless texture --ar 1:1 --v 6 --style raw --tile

### Formula 8: The Character Design Formula

```
[Character archetype and distinguishing traits], [specific outfit/armor/clothing with materials],
[2-3 unique equipment or accessory details with functional descriptions],
[body type, pose, and expression], [named art style and rendering quality],
[view type -- full body, bust, character sheet with multiple angles],
[background instruction -- usually clean for character sheets],
[mood and personality conveyed through design]
--ar [ratio] --v 6 --s [200-400]
```

**Example:** Wandering apothecary character, a middle-aged woman with silver-streaked dark hair in a practical braid, wearing layered earth-toned traveling clothes with a heavy leather belt holding dozens of small corked potion bottles that clink as she walks, a large wooden backpack-frame carrying a portable alchemy station with copper tubes and glass vessels, round wire-rimmed spectacles and ink-stained fingers, full body three-quarter view standing pose consulting a hand-drawn map, warm illustration style with visible brushwork, clean parchment-textured background, wise and resourceful personality --ar 4:5 --v 6 --s 300

---

## Bonus: Quick-Reference Prompt Modifiers

### Quality Boosters (add to any prompt)
- `highly detailed, intricate`
- `8K resolution, ultra high definition`
- `award-winning photography`
- `professional color grading`
- `masterpiece, best quality`
- `photorealistic, hyperrealistic`
- `sharp focus, tack sharp`

### Mood & Atmosphere Keywords
- **Warm:** golden hour, amber, honey, cozy, intimate, inviting
- **Cool:** blue hour, twilight, icy, serene, clinical, distant
- **Dark:** moody, noir, chiaroscuro, brooding, mysterious, ominous
- **Light:** airy, ethereal, luminous, bright, overexposed, dreamy
- **Intense:** dramatic, epic, powerful, visceral, raw, gritty
- **Calm:** peaceful, zen, minimal, quiet, contemplative, still

### Camera & Lens Reference Guide
- **14-24mm** -- Ultra-wide, dramatic distortion, vast landscapes
- **24-35mm** -- Wide angle, environmental portraits, street photography
- **50mm** -- Standard, natural perspective, versatile
- **85mm** -- Classic portrait lens, flattering compression, creamy bokeh
- **100-105mm** -- Macro, beauty, product close-ups
- **135mm** -- Portraiture with strong background compression
- **200-400mm** -- Wildlife, sports, extreme background compression
- **Tilt-shift** -- Miniature effect or selective focus planes

### Film Stock Cheat Sheet
- **Kodak Portra 400** -- Warm pastels, beautiful skin tones, slightly desaturated
- **Kodak Ektar 100** -- Ultra-vivid saturated colors, fine grain, punchy
- **Kodachrome 64** -- Warm reds, rich blues, vintage 1970s nostalgia
- **Fuji Velvia 50** -- Extreme saturation, vivid greens and blues, landscape film
- **Ilford HP5 Plus** -- Classic black and white, moderate contrast, versatile grain
- **Kodak Tri-X 400** -- High contrast black and white, gritty, photojournalism
- **CineStill 800T** -- Tungsten-balanced, halation glow around highlights, cinematic night

### Negative Prompt Essentials (use with --no)
- `--no text, watermark, signature, logo` -- Removes unwanted overlays
- `--no blur, blurry, out of focus` -- Forces sharpness
- `--no cartoon, anime, illustration` -- Keeps photorealistic prompts on track
- `--no frame, border, vignette` -- Prevents unwanted edges
- `--no deformed, distorted, disfigured` -- Reduces anatomical errors

---

## Final Notes

Every prompt in this guide is designed to be copied directly into Midjourney's `/imagine` command. However, the real value is in understanding WHY each element works so you can build your own prompts from scratch.

The formulas in Section 10 are your starting framework. The modifier lists above are your vocabulary. The 200+ prompts throughout this guide are your reference library. Combine all three, and you can generate any image you can imagine.

Remember: the best prompt is specific, structured, and intentional. Every word should earn its place.

Now go create something extraordinary.
