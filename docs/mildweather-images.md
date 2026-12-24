# Mildweather 사진 기록

사진은 모두 Codex의 내장 이미지 생성으로 만들었습니다. 두 모델은 실제로 없는 성인이고 옷도 실제 상품이 아닙니다. 판매를 시작하기 전에 내 옷 사진으로 바꿔 주세요.

파일은 `public/sample/`에 있고, 같은 이름의 작은 사진(폭 560)이 `public/sample/thumb/`에 있습니다.

| 종류 | 크기 | 쓰는 곳 |
| --- | --- | --- |
| `{id}`, `{id}-2` | 1000×1250 | 옷만 나온 사진. 바탕은 화면의 `--sage`(#d8ded3)와 같습니다 |
| `{id}-worn` | 1000×1250 | 입은 모습. 룩 사진에서 그 옷이 잘 보이는 자리를 잘랐습니다 |
| `{id}-detail` | 1050×700 | 상세페이지에서 가까이 보는 사진. 옷만 나온 사진에서 잘랐습니다 |
| `look-*` | 폭 1200, 비율은 저마다 다름 | 룩북. 자르지 않고 그대로 보여 줍니다 |
| `banner-bench` | 1800×771 | 넓은 배너. `look-12`에서 두 사람이 모두 나오게 잘랐습니다 |
| `banner-bench-m` | 1000×1250 | 휴대폰 배너. 같은 사진에서 한 사람이 온전히 나오게 잘랐습니다 |

## 새 사진을 만들 때

- 모델 얼굴 사진과 옷 단독 사진을 먼저 만들고, 룩을 만들 때 모두 참고로 붙입니다. 그래야 옷의 색, 단추 수, 길이가 상품 사진과 같습니다.
- 색만 다른 옷은 첫 사진을 고쳐서 만듭니다. 주름과 자리가 같아 색을 고를 때 사진이 튀지 않습니다.
- 룩은 흐린 날의 빛으로, 걷거나 앉은 자연스러운 자세로 찍습니다. 햇빛과 진한 그림자가 들어가면 다른 사진과 어긋납니다.
- 손가락, 단추 수, 옷에 생긴 글자를 한 장씩 열어 봅니다.
- 룩을 바꾸면 `src/lib/sample-shop/items.ts`의 `looks`에서 옷 자리(x, y)도 고칩니다.

## 여러 번 쓰는 문장

- **[FILM]** Real editorial fashion photograph shot on medium format film with an 80mm lens on an overcast day: flat soft skylight, no sun, no hard shadows, low contrast, slightly washed cool-neutral tones with faded sage greens and grey plaster, natural fine grain. Believable quiet Korean residential neighbourhood or a plain lived-in apartment, not a studio set, not glossy, not HDR. Real skin with pores, natural unretouched face, five fingers per hand, natural relaxed candid posture, never posing seductively. Modest everyday loose clothing, no skin emphasis.
- **[NO]** No text, no letters, no logo, no brand label, no watermark, no border, no frame.
- **[MODEL A]** Model A: a fictional adult Korean woman aged 28, 168cm, slim oval face, straight natural brows, calm eyes, faint freckles, collarbone-length straight black hair parted slightly off centre and tucked behind one ear, bare natural make-up (exactly the woman in the attached portrait of model A)
- **[MODEL B]** Model B: a fictional adult Korean woman aged 45, 165cm, defined cheekbones, soft smile lines, chin-length wavy dark brown bob with a few silver strands, bare natural make-up (exactly the woman in the attached portrait of model B)

## 프롬프트

### model-a / face

Portrait 4:5 plain head-and-shoulders reference portrait of Model A: a fictional adult Korean woman aged 28, 168cm, slim oval face, straight natural brows, calm eyes, faint freckles, collarbone-length straight black hair parted slightly off centre and tucked behind one ear, bare natural make-up. She wears a plain grey crew-neck sweatshirt, stands in front of a pale grey plaster wall, neutral relaxed expression, looking into the camera. She must not resemble any celebrity. [FILM] [NO]

### model-b / face

Portrait 4:5 plain head-and-shoulders reference portrait of Model B: a fictional adult Korean woman aged 45, 165cm, defined cheekbones, soft smile lines, chin-length wavy dark brown bob with a few silver strands, bare natural make-up. She wears a plain grey crew-neck sweatshirt, stands in front of a pale grey plaster wall, neutral relaxed expression, looking into the camera. She must not resemble any celebrity. [FILM] [NO]

### trench / cut-1

Portrait 4:5 e-commerce product photograph of ONE garment only: a knee-length single-breasted washed cotton trench coat in faded khaki-sage (#8f9279), hidden button placket, wide soft collar, raglan sleeves, matching fabric belt tied loosely at the back, two slanted welt pockets. Worn by an INVISIBLE ghost mannequin (no body, no neck, no hands, no hanger, no stand), front view, straight-on, perfectly centred, the whole garment inside the frame with about 9 percent empty margin on the tightest side. Natural soft folds of real worn-in fabric, visible weave and stitching, true-to-life proportions, relaxed not stiff. Background is one perfectly flat uniform pale washed sage colour #D8DDD3 from edge to edge, no gradient, no vignette, no floor line, no cast shadow. Soft even diffuse light. [NO]

### jacket / cut-1

Portrait 4:5 e-commerce product photograph of ONE garment only: a boxy hip-length cotton twill chore jacket in soft faded ink charcoal (#43474a), small flat collar, exactly four dark horn buttons, two large patch pockets at the hips and one small patch pocket on the left chest. Worn by an INVISIBLE ghost mannequin (no body, no neck, no hands, no hanger, no stand), front view, straight-on, perfectly centred, the whole garment inside the frame with about 9 percent empty margin on the tightest side. Natural soft folds of real worn-in fabric, visible weave and stitching, true-to-life proportions, relaxed not stiff. Background is one perfectly flat uniform pale washed sage colour #D8DDD3 from edge to edge, no gradient, no vignette, no floor line, no cast shadow. Soft even diffuse light. [NO]

### jacket / cut-2

Exactly the same photograph as cut-1.png: same garment, same cut, same folds, same buttons, same length, same position and size in the frame, same flat #D8DDD3 background. Change ONLY the fabric colour to raw ecru (#e6dfcf) with the same dark horn buttons. Portrait 4:5. [NO]

### coat / cut-1

Portrait 4:5 e-commerce product photograph of ONE garment only: a mid-calf single-breasted wool coat in warm oatmeal grey melange (#b9b1a2), notched lapel, exactly three large horn buttons, two flap pockets, dropped shoulders. Worn by an INVISIBLE ghost mannequin (no body, no neck, no hands, no hanger, no stand), front view, straight-on, perfectly centred, the whole garment inside the frame with about 9 percent empty margin on the tightest side. Natural soft folds of real worn-in fabric, visible weave and stitching, true-to-life proportions, relaxed not stiff. Background is one perfectly flat uniform pale washed sage colour #D8DDD3 from edge to edge, no gradient, no vignette, no floor line, no cast shadow. Soft even diffuse light. [NO]

### cardigan / cut-1

Portrait 4:5 e-commerce product photograph of ONE garment only: a relaxed round-neck lambswool cardigan in washed sage green (#93a08a), ribbed hem and cuffs, exactly six small shell buttons, buttoned up, hip length. Worn by an INVISIBLE ghost mannequin (no body, no neck, no hands, no hanger, no stand), front view, straight-on, perfectly centred, the whole garment inside the frame with about 9 percent empty margin on the tightest side. Natural soft folds of real worn-in fabric, visible weave and stitching, true-to-life proportions, relaxed not stiff. Background is one perfectly flat uniform pale washed sage colour #D8DDD3 from edge to edge, no gradient, no vignette, no floor line, no cast shadow. Soft even diffuse light. [NO]

### cardigan / cut-2

Exactly the same photograph as cut-1.png: same garment, same cut, same folds, same buttons, same length, same position and size in the frame, same flat #D8DDD3 background. Change ONLY the fabric colour to soft ink charcoal (#44484b) with the same shell buttons. Portrait 4:5. [NO]

### shirt / cut-1

Portrait 4:5 e-commerce product photograph of ONE garment only: an oversized washed cotton poplin shirt in clean off-white (#f4f3ee), classic pointed collar, exactly seven small white buttons, one chest pocket on the left, long sleeves, curved hem. Worn by an INVISIBLE ghost mannequin (no body, no neck, no hands, no hanger, no stand), front view, straight-on, perfectly centred, the whole garment inside the frame with about 9 percent empty margin on the tightest side. Natural soft folds of real worn-in fabric, visible weave and stitching, true-to-life proportions, relaxed not stiff. Background is one perfectly flat uniform pale washed sage colour #D8DDD3 from edge to edge, no gradient, no vignette, no floor line, no cast shadow. Soft even diffuse light. [NO]

### shirt / cut-2

Exactly the same photograph as cut-1.png: same garment, same cut, same folds, same buttons, same length, same position and size in the frame, same flat #D8DDD3 background. Change ONLY the fabric colour to pale washed sky blue (#c3d0da) with the same white buttons. Portrait 4:5. [NO]

### stripe / cut-1

Portrait 4:5 e-commerce product photograph of ONE garment only: a loose long-sleeve boat-neck cotton jersey top in ecru (#ece7da) with thin evenly spaced horizontal ink navy stripes (#3b414c), solid ecru neckband. Worn by an INVISIBLE ghost mannequin (no body, no neck, no hands, no hanger, no stand), front view, straight-on, perfectly centred, the whole garment inside the frame with about 9 percent empty margin on the tightest side. Natural soft folds of real worn-in fabric, visible weave and stitching, true-to-life proportions, relaxed not stiff. Background is one perfectly flat uniform pale washed sage colour #D8DDD3 from edge to edge, no gradient, no vignette, no floor line, no cast shadow. Soft even diffuse light. [NO]

### boat / cut-1

Portrait 4:5 e-commerce product photograph of ONE garment only: a chunky relaxed boat-neck wool sweater in oatmeal (#d3c8b4), plain stockinette knit, wide ribbed hem, slightly dropped shoulders, long sleeves. Worn by an INVISIBLE ghost mannequin (no body, no neck, no hands, no hanger, no stand), front view, straight-on, perfectly centred, the whole garment inside the frame with about 9 percent empty margin on the tightest side. Natural soft folds of real worn-in fabric, visible weave and stitching, true-to-life proportions, relaxed not stiff. Background is one perfectly flat uniform pale washed sage colour #D8DDD3 from edge to edge, no gradient, no vignette, no floor line, no cast shadow. Soft even diffuse light. [NO]

### boat / cut-2

Exactly the same photograph as cut-1.png: same garment, same cut, same folds, same buttons, same length, same position and size in the frame, same flat #D8DDD3 background. Change ONLY the fabric colour to muted moss green (#6f7a5e). Portrait 4:5. [NO]

### turtle / cut-1

Portrait 4:5 e-commerce product photograph of ONE garment only: a thin fine-gauge merino turtleneck in ecru (#ebe6da), slim but not tight, folded high neck, long sleeves. Worn by an INVISIBLE ghost mannequin (no body, no neck, no hands, no hanger, no stand), front view, straight-on, perfectly centred, the whole garment inside the frame with about 9 percent empty margin on the tightest side. Natural soft folds of real worn-in fabric, visible weave and stitching, true-to-life proportions, relaxed not stiff. Background is one perfectly flat uniform pale washed sage colour #D8DDD3 from edge to edge, no gradient, no vignette, no floor line, no cast shadow. Soft even diffuse light. [NO]

### turtle / cut-2

Exactly the same photograph as cut-1.png: same garment, same cut, same folds, same buttons, same length, same position and size in the frame, same flat #D8DDD3 background. Change ONLY the fabric colour to soft ink charcoal (#3f4346). Portrait 4:5. [NO]

### blouse / cut-1

Portrait 4:5 e-commerce product photograph of ONE garment only: a loose cotton gauze band-collar blouse in raw ecru (#e9e2d2), exactly six small covered buttons down the front, gathered yoke, full long sleeves with narrow cuffs. Worn by an INVISIBLE ghost mannequin (no body, no neck, no hands, no hanger, no stand), front view, straight-on, perfectly centred, the whole garment inside the frame with about 9 percent empty margin on the tightest side. Natural soft folds of real worn-in fabric, visible weave and stitching, true-to-life proportions, relaxed not stiff. Background is one perfectly flat uniform pale washed sage colour #D8DDD3 from edge to edge, no gradient, no vignette, no floor line, no cast shadow. Soft even diffuse light. [NO]

### vest / cut-1

Portrait 4:5 e-commerce product photograph of ONE garment only: a relaxed V-neck wool knit vest in soft mid grey melange (#9a9c9a), ribbed armholes and hem, no buttons, hip length. Worn by an INVISIBLE ghost mannequin (no body, no neck, no hands, no hanger, no stand), front view, straight-on, perfectly centred, the whole garment inside the frame with about 9 percent empty margin on the tightest side. Natural soft folds of real worn-in fabric, visible weave and stitching, true-to-life proportions, relaxed not stiff. Background is one perfectly flat uniform pale washed sage colour #D8DDD3 from edge to edge, no gradient, no vignette, no floor line, no cast shadow. Soft even diffuse light. [NO]

### chino / cut-1

Portrait 4:5 e-commerce product photograph of ONE garment only: high-waisted wide-leg cotton chino trousers in light stone beige (#cbbfa8), single front pleat, slanted side pockets, one button and zip fly, full length, straight hem. Worn by an INVISIBLE ghost mannequin (no body, no neck, no hands, no hanger, no stand), front view, straight-on, perfectly centred, the whole garment inside the frame with about 9 percent empty margin on the tightest side. Natural soft folds of real worn-in fabric, visible weave and stitching, true-to-life proportions, relaxed not stiff. Background is one perfectly flat uniform pale washed sage colour #D8DDD3 from edge to edge, no gradient, no vignette, no floor line, no cast shadow. Soft even diffuse light. [NO]

### chino / cut-2

Exactly the same photograph as cut-1.png: same garment, same cut, same folds, same buttons, same length, same position and size in the frame, same flat #D8DDD3 background. Change ONLY the fabric colour to soft faded ink charcoal (#46494b). Portrait 4:5. [NO]

### denim / cut-1

Portrait 4:5 e-commerce product photograph of ONE garment only: high-waisted straight-leg rigid denim jeans in a washed mid light blue (#8ba0b4), five pockets, plain hem, no rips, no leather patch. Worn by an INVISIBLE ghost mannequin (no body, no neck, no hands, no hanger, no stand), front view, straight-on, perfectly centred, the whole garment inside the frame with about 9 percent empty margin on the tightest side. Natural soft folds of real worn-in fabric, visible weave and stitching, true-to-life proportions, relaxed not stiff. Background is one perfectly flat uniform pale washed sage colour #D8DDD3 from edge to edge, no gradient, no vignette, no floor line, no cast shadow. Soft even diffuse light. [NO]

### skirt / cut-1

Portrait 4:5 e-commerce product photograph of ONE garment only: a long A-line skirt with fine soft crinkle pleats all the way down in muted grey-sage (#7f887a), narrow elastic waistband, ankle length. Worn by an INVISIBLE ghost mannequin (no body, no neck, no hands, no hanger, no stand), front view, straight-on, perfectly centred, the whole garment inside the frame with about 9 percent empty margin on the tightest side. Natural soft folds of real worn-in fabric, visible weave and stitching, true-to-life proportions, relaxed not stiff. Background is one perfectly flat uniform pale washed sage colour #D8DDD3 from edge to edge, no gradient, no vignette, no floor line, no cast shadow. Soft even diffuse light. [NO]

### slacks / cut-1

Portrait 4:5 e-commerce product photograph of ONE garment only: high-waisted straight wide wool trousers in charcoal grey (#4b4e50), pressed centre crease, side pockets, hook closure, full length. Worn by an INVISIBLE ghost mannequin (no body, no neck, no hands, no hanger, no stand), front view, straight-on, perfectly centred, the whole garment inside the frame with about 9 percent empty margin on the tightest side. Natural soft folds of real worn-in fabric, visible weave and stitching, true-to-life proportions, relaxed not stiff. Background is one perfectly flat uniform pale washed sage colour #D8DDD3 from edge to edge, no gradient, no vignette, no floor line, no cast shadow. Soft even diffuse light. [NO]

### cord / cut-1

Portrait 4:5 e-commerce product photograph of ONE garment only: relaxed tapered corduroy trousers in faded olive brown (#7a6d55), fine wale corduroy, elastic back waist, slanted pockets, ankle length. Worn by an INVISIBLE ghost mannequin (no body, no neck, no hands, no hanger, no stand), front view, straight-on, perfectly centred, the whole garment inside the frame with about 9 percent empty margin on the tightest side. Natural soft folds of real worn-in fabric, visible weave and stitching, true-to-life proportions, relaxed not stiff. Background is one perfectly flat uniform pale washed sage colour #D8DDD3 from edge to edge, no gradient, no vignette, no floor line, no cast shadow. Soft even diffuse light. [NO]

### shirt-dress / cut-1

Portrait 4:5 e-commerce product photograph of ONE garment only: a long loose cotton shirt dress in soft ink (#3f4448), pointed collar, exactly nine small dark buttons down the full front, long sleeves, matching thin fabric tie belt at the waist, mid-calf length. Worn by an INVISIBLE ghost mannequin (no body, no neck, no hands, no hanger, no stand), front view, straight-on, perfectly centred, the whole garment inside the frame with about 9 percent empty margin on the tightest side. Natural soft folds of real worn-in fabric, visible weave and stitching, true-to-life proportions, relaxed not stiff. Background is one perfectly flat uniform pale washed sage colour #D8DDD3 from edge to edge, no gradient, no vignette, no floor line, no cast shadow. Soft even diffuse light. [NO]

### knit-dress / cut-1

Portrait 4:5 e-commerce product photograph of ONE garment only: a long relaxed ribbed knit dress in pale grey oatmeal (#c4bfb4), mock neck, long sleeves, straight silhouette, mid-calf length, no belt. Worn by an INVISIBLE ghost mannequin (no body, no neck, no hands, no hanger, no stand), front view, straight-on, perfectly centred, the whole garment inside the frame with about 9 percent empty margin on the tightest side. Natural soft folds of real worn-in fabric, visible weave and stitching, true-to-life proportions, relaxed not stiff. Background is one perfectly flat uniform pale washed sage colour #D8DDD3 from edge to edge, no gradient, no vignette, no floor line, no cast shadow. Soft even diffuse light. [NO]

### bag / cut-1

Portrait 4:5 e-commerce product photograph of ONE soft unstructured canvas shoulder bag in raw ecru canvas (#e3dac6) with one wide canvas strap and a single small dark button at the opening, roomy hobo shape, shown upright from the front with the strap up. Centred, whole item inside the frame with about 14 percent empty margin. Background is one perfectly flat uniform pale washed sage colour #D8DDD3 from edge to edge, no gradient, no vignette, no floor line, only a barely visible contact shadow. Soft even diffuse light, real material texture. [NO]

### loafer / cut-1

Portrait 4:5 e-commerce product photograph of ONE PAIR of plain soft black leather loafers with a low flat heel and a simple stitched apron toe, no hardware, both shoes side by side, three-quarter view from slightly above. Centred, whole item inside the frame with about 14 percent empty margin. Background is one perfectly flat uniform pale washed sage colour #D8DDD3 from edge to edge, no gradient, no vignette, no floor line, only a barely visible contact shadow. Soft even diffuse light, real material texture. [NO]

### scarf / cut-1

Portrait 4:5 e-commerce product photograph of ONE long plain brushed wool scarf in washed moss sage (#7e8a72) with short self fringe, neatly folded in half and loosely knotted once, laid flat. Centred, whole item inside the frame with about 14 percent empty margin. Background is one perfectly flat uniform pale washed sage colour #D8DDD3 from edge to edge, no gradient, no vignette, no floor line, only a barely visible contact shadow. Soft even diffuse light, real material texture. [NO]

### look-01 / look

Portrait 3:4 fashion lookbook photograph. [MODEL A]. She walks slowly toward the camera down a quiet sloping alley of low brick houses and grey walls with a few persimmon branches, trench coat open over the striped top, blue jeans, black loafers, one hand in the coat pocket, looking to the side. Full body, head to shoes, small space above the head. The whole outfit is clearly visible and nothing important is cut off. Every garment must be EXACTLY the attached product photo: same colour, same collar, same number and place of buttons, same pockets, same length and volume. [FILM] [NO]

### look-02 / look

Tall portrait 2:3 fashion lookbook photograph. [MODEL B]. She sits sideways on a simple wooden chair next to a large window with a thin white curtain in a plain living room, off-white shirt with sleeves rolled twice worn loosely over charcoal trousers, black loafers, holding a cup, looking out of the window. Full body. The whole outfit is clearly visible and nothing important is cut off. Every garment must be EXACTLY the attached product photo: same colour, same collar, same number and place of buttons, same pockets, same length and volume. [FILM] [NO]

### look-03 / look

Portrait 4:5 fashion lookbook photograph. [MODEL A]. She leans lightly on a low weathered concrete wall with overgrown shrubs behind it, sage cardigan buttoned up, light stone wide chinos, ecru canvas bag on her shoulder, black loafers, both arms relaxed, a calm look straight into the camera. Seen from head to shoes, she fills about 80 percent of the height. The whole outfit is clearly visible and nothing important is cut off. Every garment must be EXACTLY the attached product photo: same colour, same collar, same number and place of buttons, same pockets, same length and volume. [FILM] [NO]

### look-04 / look

Portrait 4:5 fashion lookbook photograph. [MODEL B]. She walks past an old pale green metal gate, ink chore jacket open over the ecru turtleneck, long grey-sage pleated skirt moving gently, black loafers, seen in three-quarter view mid-step, faint smile. Full body. The whole outfit is clearly visible and nothing important is cut off. Every garment must be EXACTLY the attached product photo: same colour, same collar, same number and place of buttons, same pockets, same length and volume. [FILM] [NO]

### look-05 / look

Portrait 4:5 fashion lookbook photograph. [MODEL A]. She sits cross-legged on a low linen sofa in a quiet living room reading a blank-covered book, oatmeal boat-neck sweater, olive brown corduroy trousers, grey wool socks, a plant and a grey plaster wall behind. Her whole outfit is visible from head to feet. The whole outfit is clearly visible and nothing important is cut off. Every garment must be EXACTLY the attached product photo: same colour, same collar, same number and place of buttons, same pockets, same length and volume. [FILM] [NO]

### look-06 / look

Portrait 3:4 fashion lookbook photograph. [MODEL B]. She comes down wide outdoor stone steps between houses, oatmeal wool coat open over the pale grey ribbed knit dress, moss sage scarf wrapped once around the neck, black loafers, looking down at the steps. Full body. The whole outfit is clearly visible and nothing important is cut off. Every garment must be EXACTLY the attached product photo: same colour, same collar, same number and place of buttons, same pockets, same length and volume. [FILM] [NO]

### look-07 / look

Portrait 3:4 fashion lookbook photograph. [MODEL A]. She stands waiting on a quiet crossing-side pavement under a zelkova tree, pale blue shirt half tucked into wide ink chinos, black loafers, hands loosely clasped behind her back, looking away down the street. Full body. The whole outfit is clearly visible and nothing important is cut off. Every garment must be EXACTLY the attached product photo: same colour, same collar, same number and place of buttons, same pockets, same length and volume. [FILM] [NO]

### look-08 / look

Portrait 4:5 fashion lookbook photograph. [MODEL B]. She stands in the open doorway of a small apartment about to go out, ecru gauze band-collar blouse over washed blue straight jeans, canvas bag in one hand, plain grey socks, looking back over her shoulder at the camera. Full body. The whole outfit is clearly visible and nothing important is cut off. Every garment must be EXACTLY the attached product photo: same colour, same collar, same number and place of buttons, same pockets, same length and volume. [FILM] [NO]

### look-09 / look

Tall portrait 2:3 fashion lookbook photograph. [MODEL A]. She walks along a narrow lane beside a long grey plaster wall with ivy, long ink shirt dress with the thin belt tied, black loafers, side view, mid-step, hair moving slightly. Full body. The whole outfit is clearly visible and nothing important is cut off. Every garment must be EXACTLY the attached product photo: same colour, same collar, same number and place of buttons, same pockets, same length and volume. [FILM] [NO]

### look-10 / look

Portrait 4:5 fashion lookbook photograph. [MODEL B]. She sits in an old wooden armchair by a window, moss green boat-neck sweater, charcoal wool trousers, legs crossed at the ankle, hands resting in her lap, looking calmly at the camera. Her whole outfit is visible from head to feet. The whole outfit is clearly visible and nothing important is cut off. Every garment must be EXACTLY the attached product photo: same colour, same collar, same number and place of buttons, same pockets, same length and volume. [FILM] [NO]

### look-11 / look

Portrait 3:4 fashion lookbook photograph. [MODEL A]. She stands at a small empty neighbourhood bus stop bench beside a pale tiled wall, oatmeal wool coat worn open over the ink turtleneck, washed blue jeans, black loafers, holding a folded umbrella. Full body. The whole outfit is clearly visible and nothing important is cut off. Every garment must be EXACTLY the attached product photo: same colour, same collar, same number and place of buttons, same pockets, same length and volume. [FILM] [NO]

### look-12 / look

Landscape 4:3 fashion lookbook photograph. [MODEL A]. [MODEL B]. Both women sit side by side on a long plain wooden bench in front of a grey plaster house wall with bare shrubs, relaxed and talking, with clear space between them. Model A on the left wears the grey V-neck knit vest over the off-white shirt with the long grey-sage pleated skirt. Model B on the right wears the ink charcoal cardigan buttoned up with the light stone wide chinos. Both full body, plenty of wall around them. The whole outfit is clearly visible and nothing important is cut off. Every garment must be EXACTLY the attached product photo: same colour, same collar, same number and place of buttons, same pockets, same length and volume. [FILM] [NO]
