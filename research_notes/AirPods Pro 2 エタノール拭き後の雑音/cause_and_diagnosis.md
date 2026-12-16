# AirPods Pro 2: crackling ("ブツブツ") in the left earbud after wiping with ethanol. Likely cause, Apple's cleaning rules, and how to diagnose it

> **Research method note (important for the report writer):** In this session WebFetch could not reach `support.apple.com`, `discussions.apple.com`, `forums.macrumors.com` or `phonerepair.co.uk` (DNS blocked by the sandbox network policy). So every finding below comes from **WebSearch result snippets and summaries** of those pages, not from full-page reads. Treat quoted wording as "reported wording" and check it against the live Apple pages (support.apple.com/120409, /102672, /105046) before quoting it as verbatim. Where sources conflict, I say so.

---

## Q1. Which openings on AirPods Pro 2 matter for crackling, and which is most likely affected by an ethanol wipe?

### Takeaway
AirPods Pro 2 has several microphones (dual beamforming outward mics plus an inward-facing mic), a pressure-equalization vent, and a speaker mesh. Every Noise Control mode except "Off" (ANC, Transparency, Adaptive) runs the mics in real time. An ethanol wipe across the stem or the back of the bud can most easily wet the **outward-facing mic/vent meshes**, which sit flush on the outer shell. The **speaker mesh / inward mic** sits under the ear tip, so it only gets wet if liquid was applied near the nozzle.

### Cited Findings
- Apple's AirPods Pro 2 tech specs list "dual beamforming microphones" and an "inward-facing microphone" among the audio hardware, plus a "skin-detect sensor" — [Apple AirPods Pro 2 specs (SG)](https://apple.com/sg/airpods-pro/specs); [Apple AirPods Pro (2nd gen) specs (CA)](https://apple.com/ca/airpods-pro/specs)
- Apple lists a "vent system for pressure equalization" as a separate AirPods Pro (2nd generation) feature, next to Adaptive EQ and the sensors. The spec page does not say where the vent sits — [Apple AirPods Pro (2nd gen) specs (CA)](https://apple.com/ca/airpods-pro/specs)
- Apple says the inward-facing mic feeds **Adaptive EQ**: it measures the sound reaching the ear and adjusts the frequency balance of playback. Apple also uses it for voice enhancement on calls — [Apple AirPods Pro 2 specs (SG)](https://apple.com/sg/airpods-pro/specs); [Apple AirPods Pro page](https://apple.com/in/airpods-pro)
- An Apple caption describes an "externally-faced rear vent and microphone centered on back of earbud". It appears on a page headed for AirPods Pro 2, but the wording is generic and may describe the original AirPods Pro — [Apple Support 111851](https://support.apple.com/111851)
- iFixit's teardown of the **original** AirPods Pro found "a couple golden microphones" in the stem and "mesh grilles for pressure equalization". It also noted a likely accelerometer that helps with speech detection and noise cancellation — [iFixit AirPods Pro Teardown (1st gen)](https://www.ifixit.com/Teardown/AirPods+Pro+Teardown/127551)
- iFixit's AirPods Pro 2 teardown found the earbuds "largely unrepairable". The search snippets do not give a labeled Pro 2 mic/vent map — [MacRumors on the AirPods Pro 2 teardown](https://www.macrumors.com/2022/09/28/airpods-pro-2-teardown/); [9to5Mac on the iFixit Pro 2 teardown](https://9to5mac.com/2022/09/28/ifixit-airpods-pro-2-teardown/)
- Apple's current AirPods Pro cleaning article treats "meshes", the body, the ear tips and the charging case as separate cleaning areas. It specifically mentions the **bottom mic** (on AirPods Pro 3) — [Apple: How to clean your AirPods Pro (120409)](https://support.apple.com/en-us/120409)
- MacRumors' crackling guide (written for the 1st-gen AirPods Pro) says many people suspect the **external microphone**: it "appears to be picking up tiny vibrations as sound, and then attempting to 'cancel' (in Noise Cancellation mode) or amplify (in Transparency mode) these sounds" — [MacRumors: AirPods Pro Crackling/Rattling Issues guide](https://www.macrumors.com/guide/airpods-pro-crackling-popping)

### Inferences
- On the Pro 2, the outward meshes are the top/rear feed-forward mic on the back of the bud head, the bottom (voice) mic at the stem tip, and the pressure-equalization vent. A cloth wiped over the outer shell touches these first. Ethanol has low surface tension, so it wicks into fine mesh more readily than water. This is a general physics point; I found no AirPods-specific source.
- The feedback (inward) mic and the speaker share the nozzle under the ear tip. If the user took the tip off and wiped the nozzle, the speaker mesh and inward mic could also be wet. If the tip stayed on, they were probably shielded.
- So the **single most likely culprit** is wetting or partial clogging of an **outer mic/vent mesh on the left bud**. It shows up as crackling mainly when the mics are active: ANC, Transparency, Adaptive, and calls.

### Gaps
- I could not get an authoritative, labeled diagram of the AirPods Pro 2 (Lightning or USB-C) mic and vent positions. The Apple "Identify/locate microphones" pages and the iFixit Pro 2 teardown could not be opened.
- I could not confirm whether the Pro 2 vent is a separate opening or is combined with the rear mic port (the 1st gen combined them).

---

## Q2. Why does a damp or clogged mic/vent mesh cause crackling, and does it go away when dry?

### Takeaway
Mic-dependent modes (ANC, Transparency, Adaptive) process whatever the mics pick up. Moisture in a mic mesh makes the mic pick up spurious noise (droplets moving or bursting, changed acoustic impedance), and the DSP then cancels or amplifies that noise, which you hear as crackling or popping. Users report that this kind of problem **often clears once the bud fully dries** (hours to overnight). Apple itself tells users to let AirPods dry for at least 2 hours after mesh cleaning. If crackling persists in every mode, including "Off", after full drying, a damaged driver or mic is more likely.

### Cited Findings
- Symptom pattern seen across many reports: the crackling "only occur[s] with Active Noise Cancellation (ANC) or Transparency mode turned on", and it gets worse with movement or calls — [MacRumors crackling guide](https://www.macrumors.com/guide/airpods-pro-crackling-popping); [Apple service program page (1st gen)](https://support.apple.com/airpods-pro-service-program-sound-issues)
- Apple's 1st-gen program described the symptoms as "static or crackling sounds that increase in loud environments, with exercise or while talking on the phone" — [Apple: AirPods Pro Service Program for Sound Issues](https://support.apple.com/airpods-pro-service-program-sound-issues); [MacRumors, Oct 30 2020](https://www.macrumors.com/2020/10/30/airpods-pro-sound-issues-service-program)
- A user on the Pro 2 Apple Community forum asked about a **left earbud hissing only when Transparency or Noise Cancellation is on**. The reply attributed electronic noise in a mic to "moisture ingress, debris, or hardware degradation". This is a community answer, not Apple's — [Apple Community thread 256184408](https://discussions-cn-prz.apple.com/thread/256184408)
- A MacRumors forum user suspected they had used too much alcohol on a cotton swab while cleaning. The AirPods started working again after being left out overnight — [MacRumors forum: "did I kill my AirPod Pros"](https://forums.macrumors.com/threads/did-i-kill-my-airpod-pros.2308206)
- A UK repair-shop guide on AirPods Pro 2 buzzing **after cleaning the speaker mesh** says cleaning can leave moisture or debris that blocks the microphones, so the system fails and produces static. This is anecdotal repair-shop advice, not Apple's — [PhoneRepair UK guide](https://www.phonerepair.co.uk/guides/5-diagnostics-to-stop-airpods-pro-2nd-gen-from-buzzing-after-cleaning-the-speaker-mesh)
- Apple's AirPods mesh-cleaning instructions (micellar water, distilled water, a soft children's toothbrush, paper towels) end with: "Allow your AirPods to dry completely – for at least two hours – before placing them in the charging case or using them." The search snippets conflict on whether this text is scoped to AirPods Pro 3 or to AirPods Pro generally — [Apple: How to clean your AirPods Pro (120409)](https://support.apple.com/en-us/120409); [Apple: How to clean your AirPods (102672)](https://support.apple.com/en-us/102672)
- Apple's mesh-cleaning step has the user "Hold your AirPod with the mesh facing up. Brush the mesh in circles for about 15 seconds." The point is that liquid runs away from the openings rather than into them — [Apple 120409](https://support.apple.com/en-us/120409)
- A Head-Fi report (in-ear monitors, not AirPods) describes muffled sound after 75% alcohol was used on an IEM mesh. A commenter warned that long soaking can "dissolve the glue and loosen the diaphragm". This is one forum report about soaking, not a light wipe — [Head-Fi thread](https://www.head-fi.org/threads/iem-cleaning-mesh-muffled-sound.870134)

### Inferences
- How the crackle is produced: a liquid film or droplet across a micro-perforated mesh vibrates or bursts irregularly as air pressure changes (head movement, jaw movement, wind, the speaker's own output). The mic hears these as clicks. In ANC, the feed-forward and feedback loop treats them as noise and generates an "anti-noise" signal. In Transparency or Adaptive, it amplifies them. Either way the user hears crackling that is **mode-dependent**. A wet inward (feedback) mic or vent can also destabilize the ANC loop, producing crackle, flutter or whistle. This is standard ANC engineering reasoning; I found no Apple source that states it.
- Ethanol evaporates faster than water and leaves little residue if pure. A *light* wipe therefore usually clears within hours. Two exceptions are worth flagging: (a) disinfectant ethanol products that contain additives such as glycerin or fragrance could leave a residue film; (b) any lint or dirt pushed into the mesh while it was wet would not evaporate. In either case the crackle could persist after drying.
- Driver damage looks different. It typically causes crackle or distortion in **all** modes, including "Off". It is level- and bass-dependent and does not change with head movement or the noise-control mode.

### Gaps
- I found no lab or engineering source that specifically measures how a wet mesh affects AirPods mic signals. The mechanism above is inference from ANC principles plus user and repair-shop reports.
- I found no reliable data on how long recovery takes (beyond "overnight" anecdotes and Apple's generic "at least two hours").

---

## Q3. Does Apple officially allow alcohol for cleaning AirPods Pro 2? Exact wording, concentration, cautions, and the IP rating

### Takeaway
Historically (since the 2020 update), Apple's AirPods cleaning guidance has said that **70% isopropyl alcohol wipes, 75% ethyl alcohol wipes, or Clorox Disinfecting Wipes may be used to gently wipe the exterior surfaces**. It also said **not** to use them on the speaker/mic mesh, to clean the meshes with a **dry** cotton swab, and to avoid getting moisture into any openings. Current snippets of the AirPods Pro page (120409) emphasize no running water, no sharp or abrasive tools, isopropyl only lightly on a cloth for the case, and a dedicated mesh-cleaning method with distilled or micellar water. The exact 70%/75% sentence could not be confirmed on the *current* AirPods Pro page; one search attributed it to the AirPods Max page. Separately, Apple warns that **solvents can negatively affect water seals and acoustic membranes**, and that the IP rating is **not permanent and can decrease with wear**.

### Cited Findings
**Alcohol wipes (concentration and scope):**
- Apple (as reported): "Using a 70 percent isopropyl alcohol wipe, 75 percent ethyl alcohol wipe, or Clorox Disinfecting Wipes, you may gently wipe the exterior surfaces…". The same search attributed this exact sentence to Apple's **AirPods Max** guide, which adds "Don't use on the knit mesh canopy and ear cushions" — [Apple: How to clean your AirPods Max (120410)](https://support.apple.com/en-us/120410)
- Several outlets report that Apple permits 70% isopropyl wipes, 75% ethyl alcohol wipes or Clorox Disinfecting Wipes on the **exterior** of AirPods, kept off the mesh — [Yahoo Tech](https://tech.yahoo.com/articles/clean-airpods-way-174123471.html); [TechRadar (AirPods/Pro/Max)](https://www.techradar.com/how-to/how-to-clean-your-apple-airpods-2019) ("a 70% isopropyl alcohol wipe or a 75% ethyl alcohol wipe is fine to use on the exterior surfaces of the AirPods, AirPods Pro, or AirPods Max. Just don't use them on the speaker mesh")
- Japanese coverage (applech2, 2020) reported that Apple added cautions for using alcohol and other disinfectants to its AirPods/EarPods cleaning pages. The added item said not to use them on the mic and speaker mesh, which should instead be cleaned with a **dry cotton swab** (「マイクやスピーカーのメッシュ部分にはそれらを使わず、乾いた綿棒できれいにする」) — [applech2: AirPods/EarPods アルコール使用時の注意事項追加](https://applech2.com/archives/how-to-clean-airpods-and-earpdos-using-alcohol-wipe.html); [iPhone Mania: AirPods Pro のお手入れ方法を公開](https://iphone-mania.jp/news-265606/)
- Japanese summary of Apple's guidance: the exterior can be wiped with 70% IPA or 75% ethanol wipes, take care with liquid-sensitive mesh areas, and clean the mic/speaker mesh with a dry swab — [Gizmodo Japan: 各社のワイヤレスイヤホンお手入れ方法まとめ](https://www.gizmodo.jp/2021/08/manufacturers-recommended-earphone-care-instructions.html)

**Current AirPods Pro page (120409), as reported in snippets:**
- "Don't run your AirPods Pro under water, and don't use sharp objects or abrasive materials to clean your AirPods Pro." — [Apple 120409](https://support.apple.com/en-us/120409)
- Case: "Clean the charging case with a soft, dry, lint-free cloth. If necessary, you can dampen the cloth slightly with isopropyl alcohol." Keep liquid out of the charging ports — [Apple 120409](https://support.apple.com/en-us/120409)
- Mesh method: distilled water (plus micellar water per the Japanese summary), a soft-bristled children's toothbrush or a Belkin cleaning kit, mesh facing up, brush ~15 s, then dry **at least two hours** — [Apple 120409](https://support.apple.com/en-us/120409); [Apple 102672](https://support.apple.com/en-us/102672)
- Ear tips can be removed and rinsed with water. Reports say Apple warns against soap or cleaners on them. Don't use bleach or hydrogen peroxide — [Apple 120409 (via search summary)](https://support.apple.com/en-ie/120409)
- Apple also advises cleaning and drying after workouts or exposure to sweat, soap, makeup, sunscreen or lotions — [Apple 120409](https://support.apple.com/en-us/120409)
- **Conflict:** one search summary stated that the current 120409 page it could see "didn't show that exact line" (70%/75%). Another attributed the 70%/75% sentence to the AirPods Max page. The 2020-era wording for AirPods/AirPods Pro is attested only by secondary sources (applech2, TechRadar, Yahoo) — [Apple 120409](https://support.apple.com/en-us/120409); [Apple 120410](https://support.apple.com/en-us/120410)

**Solvents, seals and membranes; IP rating:**
- Apple's sweat and water resistance article advises against exposing AirPods Pro, AirPods 3 and AirPods 4 to a list of substances that **includes solvents**. It warns these "can negatively affect water seals and acoustic membranes". AirPods aren't designed for swimming or showering — [Apple: About the sweat and water resistance of AirPods Pro… (105046)](https://support.apple.com/105046); [HT210711 (AU)](https://support.apple.com/en-au/HT210711)
- AirPods Pro 2 is rated **IP54** (dust, sweat and water resistant, IEC 60529) for non-water sports and exercise. Apple's footnote: sweat and water resistance "are not permanent conditions and resistance might decrease as a result of normal wear" — [Apple AirPods Pro 2 specs (CA)](https://apple.com/ca/airpods-pro/specs); [Apple 105046](https://support.apple.com/105046)
- The rating depends on the variant. Apple lists IP54 for the **USB-C (MagSafe) case** version and **IPX4** for the original **Lightning-case** version of AirPods Pro 2 (earbuds and case) — [Apple 105046](https://support.apple.com/105046); [Wikipedia: AirPods Pro](https://en.wikipedia.org/wiki/AirPods_Pro)

**Other manufacturers and third parties on alcohol:**
- Microsoft (Surface Earbuds): wipe with a lint-free cloth dampened with ≤70% isopropyl, and don't press on the acoustic mesh grill — [Microsoft Support](https://support.microsoft.com/en-US/Surface/earbuds/care-for-surface-earbuds)
- Tom's Guide (audio professional): harsh chemicals can degrade protective coatings. Apply alcohol sparingly to a cloth, never directly to the earbuds. Pressure in the wrong direction can push debris deeper into the mesh — [Tom's Guide](https://www.tomsguide.com/audio/your-deep-clean-is-exactly-whats-ruining-your-earbuds-says-audio-professional)
- Best Buy Canada: isopropyl can break down materials, particularly silicone (relevant to the ear tips) — [Best Buy blog](https://blog.bestbuy.ca/tv-audio-home-theatre/headphones/how-to-clean-headphones-guide)
- Anecdotes of alcohol-related damage (finish or "melting", unclear concentration and amount) — [Apple Community 251381638](https://discussions.apple.com/thread/251381638); [MacRumors forum "AirPod melted with alcohol"](https://forums.macrumors.com/threads/airpod-melted-with-alcohol.2116731/page-2)

### Inferences
- **Was the user's action within Apple's rules?** Wiping the exterior with ~75% ethanol on a wipe or cloth is consistent with Apple's historically published guidance. Letting ethanol reach the mic or speaker mesh or the openings is **not** consistent with it. The Japanese guidance explicitly says the mesh should be cleaned with a *dry* swab.
- On damage to coatings, adhesives and membranes from a *light* wipe: Apple's own "solvents can affect water seals and acoustic membranes" warning means a risk exists. However, I found no evidence that a brief, light 75% ethanol wipe causes permanent damage. The known harm cases involve soaking or repeated heavy use. A single light wipe most plausibly causes a **temporary** problem (wet mesh). Permanent damage is possible but less likely.
- Because the IP rating degrades with wear, an older pair may let liquid past the seals more easily than a new one.

### Gaps
- I could not confirm, verbatim and against the live page, the current Japanese wording of 「AirPods Pro のお手入れ方法」 (support.apple.com/ja-jp/120409) or 「AirPods のお手入れ方法」 (102672). support.apple.com was blocked for fetching.
- I could not confirm whether the "solvents … water seals and acoustic membranes" sentence explicitly names AirPods Pro 2. The article title covers "AirPods Pro" generally.
- I found no controlled test of ethanol or IPA effects on AirPods hydrophobic or oleophobic mesh coatings or adhesives.

---

## Q4. How can a user tell a mic/vent mesh issue from speaker driver damage or a software issue? (diagnostic procedure)

### Takeaway
The key discriminator is **whether the crackle depends on the Noise Control mode**. Crackle only in ANC, Transparency or Adaptive (and on calls) that disappears in "Off" points to the mics or vent. Crackle in every mode, including Off, at any volume points to the driver. Crackle in both buds, or only with one device or app, or that started right after a firmware update, points to software, Bluetooth or the source. Apple's own baseline steps are: update the device, check proximity and wireless interference, try another app, then contact Support.

### Cited Findings
- Apple's (archived) crackling troubleshooting article lists these steps: install the latest software on the connected iPhone, iPad or Mac; make sure the device is nearby "and that there are no obstructions and no wireless interference"; "Listen to audio from a different app to see if the app is causing the issue"; then contact Apple Support — [Apple 118530 (archived, 1st gen)](https://support.apple.com/en-in/118530); [9to5Mac, May 2020](https://9to5mac.com/2020/05/06/airpods-pro-issue-crackling/); [MacRumors, May 2020](https://www.macrumors.com/2020/05/06/airpods-pro-noise-cancellation-troubleshooting)
- Users report that turning ANC and Transparency off stops the noise, which "implies it is something with the pickup mic". Some users also fixed it by unpairing, re-pairing, and briefly turning off ANC, Transparency and other mic features — [MacRumors crackling guide](https://www.macrumors.com/guide/airpods-pro-crackling-popping)
- The Pro 2-specific "left earbud hissing only when Transparency or Noise Cancellation is activated" report fits the mode-dependent (mic-path) pattern — [Apple Community 256184408](https://discussions-cn-prz.apple.com/thread/256184408)
- A cleaning guide suggests that if crackling persists in one earbud after cleaning, you may need to reset the AirPods. Another guide says that if the problem is out of warranty and only in one ear, "you likely have a damaged earbud" — [SoundGuys](https://soundguys.com/airpods-crackling-static-noise-111405); [Guiding Tech](https://www.guidingtech.com/fix-airpods-pro-crackling-sound/)
- To check firmware: Settings > Bluetooth > (i) next to the AirPods > About. Firmware installs automatically while the AirPods are charging near an iPhone, iPad or Mac on Wi-Fi — [Apple: About firmware updates for AirPods (106340)](https://support.apple.com/en-us/106340)
- Latest AirPods Pro 2 firmware listed by Apple (both USB-C and Lightning) per search: **8B41**. Earlier coverage tracked 8B39 replacing 8B28. The release date of 8B41 and whether it is still the newest as of Dec 2026 were not confirmed — [Apple 106340](https://support.apple.com/en-us/106340); [MacRumors firmware coverage](https://www.macrumors.com/2025/03/31/apple-releases-airpods-firmware-7e93)

### Inferences (suggested self-diagnosis sequence, built from the cited patterns plus standard iOS settings; the menu paths are from general iOS knowledge and were not verified this session)
1. **Dry first.** Leave the left bud out of the case at room temperature, with the openings unobstructed, for at least 2 hours (Apple's mesh-cleaning standard) and ideally overnight. Do not use a hair dryer, rice, or a hot environment. Do not push a swab or a needle into the mesh. If anything, gently tap the bud mesh-side down on a paper towel.
2. **Mode isolation.** Play the same track at moderate volume and switch Noise Control between **Noise Cancellation → Transparency → Adaptive → Off**. "Off" may have to be enabled first under the AirPods' Press-and-Hold Noise Control options. Also try turning off Conversation Awareness and Personalized Volume.
   - Crackle only in ANC, Transparency or Adaptive, gone in Off: mic or vent path (most consistent with an ethanol-wetted outer mesh).
   - Crackle also in Off, distortion that rises with volume or bass: speaker driver or speaker-mesh problem.
3. **Silence test.** With ANC or Transparency on and no audio playing, move the jaw, turn the head, and cup a hand over the left bud. Crackle that reacts to movement or air flow points to the mic or vent.
4. **Call / mic test.** In the AirPods settings, set **Microphone → Always Left AirPod**, then record a Voice Memo or make a test call. Crackle in the recording means the left mic itself is picking up noise. Repeat with Always Right for comparison.
5. **Ear Tip Fit Test** (AirPods settings). A seal warning on the left only, with a good tip, can mean the inward mic or vent is misbehaving, or that the tip was swapped. Also check the tip itself, since alcohol can affect silicone.
6. **Swap test.** Put the left bud in the right ear (or swap the tips). If the crackle follows the bud, it is the hardware. If it follows the ear or tip, it is fit or tip-related.
7. **Source and Bluetooth test.** Try another app, another device (another iPhone, Mac or iPad), and a location away from Wi-Fi routers, microwaves and crowds. Crackle in *both* buds or only with one source suggests Bluetooth or source issues, not the cleaning.
8. **Software reset.** Check firmware (Settings > Bluetooth > (i) > About), update iOS, then forget the device and reset the AirPods (case lid open, hold the setup button until the light flashes amber then white) and re-pair.
9. **If it persists after drying and a reset in mic modes only**, a residue or partially blocked mesh, or a degraded mic, is likely. **If it persists in Off mode**, driver damage is likely. Either way, Apple Store or Apple Authorized Service Provider diagnostics, or AppleCare+, is the next step. The buds are not user-repairable (iFixit).

### Gaps
- I could not verify Apple's current official step-by-step Pro 2 "sound issues" troubleshooting page (if one exists beyond the archived 1st-gen 118530) or the exact current iOS 26 menu names. The settings paths above are from general knowledge.
- No source quantified how often post-cleaning crackle resolves on its own versus needing a replacement.

---

## Q5. Is there an Apple service program covering AirPods Pro 2 crackling? What other known causes are unrelated to cleaning?

### Takeaway
**No.** The only crackling service program was for **AirPods Pro (1st generation)**: units manufactured before October 2020, covered for 3 years after first retail sale. Apple **ended it in October 2025**. AirPods Pro 2 has never had a crackling service program. For a Pro 2, the options are the 1-year limited warranty, AppleCare+, or paid service. Note that liquid damage may be judged as not covered by the standard warranty; I found no source on how Apple treats alcohol exposure. Other non-cleaning causes of Pro 2 crackle reported by users include firmware regressions (crackle in Transparency after an update), Bluetooth interference, and unexplained hardware faults in single buds.

### Cited Findings
- Apple's "AirPods Pro Service Program for Sound Issues" launched **Oct 30, 2020**. It covered a small percentage of **AirPods Pro (1st gen)** units manufactured **before October 2020**, for crackling or static that increases in loud environments, during exercise or on calls, and for ANC not working as expected (lost bass, more background noise) — [Apple service program page](https://support.apple.com/airpods-pro-service-program-sound-issues); [MacRumors, Oct 30 2020](https://www.macrumors.com/2020/10/30/airpods-pro-sound-issues-service-program); [TechCrunch](https://techcrunch.com/2020/10/30/airpods-pro-rattling-crackling-sound-replacement/); [Engadget](https://www.engadget.com/airpods-pro-replacement-program-apple-001010019.html)
- Coverage length: Apple's page says **3 years after first retail sale**. The 2020 launch coverage reported 2 years, so the program was apparently extended — [Apple service program page](https://support.apple.com/airpods-pro-service-program-sound-issues); [MacRumors 2020](https://www.macrumors.com/2020/10/30/airpods-pro-sound-issues-service-program)
- **Ended:** MacRumors reported on **Oct 11, 2025** that Apple removed the original AirPods Pro sound-issues program (and the iPhone 12/12 Pro no-sound program) from its active service programs list — [MacRumors, Oct 11 2025](https://www.macrumors.com/2025/10/11/apple-ends-service-programs-airpods-pro-iphone-12/); [The Mac Observer](https://macobserver.com/news/apple-ends-airpods-pro-and-iphone-12-sound-repair-programs); [Dataconomy](https://dataconomy.com/2025/10/13/apple-ends-free-repair-programs-for-airpods-pro-and-iphone-12)
- Apple's crackling troubleshooting article 118530 is marked archived, "no longer updated by Apple", and scoped to "AirPods Pro (1st generation)" — [Apple 118530](https://support.apple.com/en-in/118530)
- A class action was reportedly filed in Nov 2024 over AirPods Pro crackling (1st-gen context) — [MacRumors crackling guide](https://www.macrumors.com/guide/airpods-pro-crackling-popping)
- **AirPods Pro 2, other user-reported causes:**
  - Crackling in **Transparency mode after a firmware update** — [Apple Community 256141189](https://discussions.apple.com/thread/256141189)
  - Ongoing crackling in Pro 2. One user reports three warranty-replacement sets that each developed crackling in the right bud within days — [Apple Community 255815647](https://discussions-cn-prz.apple.com/thread/255815647)
  - Right bud started crackling, then died (a hardware failure pattern) — [Apple Community 255837817](https://discussions-kr-prz.apple.com/thread/255837817)
  - Crackling or interference reports on Pro 2 attributed to Bluetooth or interference — [Apple Community 255934972](https://discussions-cn-prz.apple.com/thread/255934972); [Apple Community 254260281](https://discussions-jp-prz.apple.com/thread/254260281)
  - Reports that ANC or Transparency quality degrades over time — [AppleVis](https://applevis.com/comment/220837)
  - Firmware updates fixed crackling for many users, but some **AirPods Pro 3** owners still report crackle in ANC or Transparency — [MacRumors crackling guide](https://www.macrumors.com/guide/airpods-pro-crackling-popping); [BGR](https://www.bgr.com/2331720/what-crackling-sound-ruining-airpods/)

### Inferences
- How to tell these apart from the user's case. Several features point to the cleaning rather than a coincidental defect or firmware bug: the onset came **immediately after** the ethanol wipe, it is **one-sided** (left only), and it is probably mode-dependent. A firmware regression would usually affect both buds and start after an update. Bluetooth interference usually sounds like dropouts or stutter in both buds and varies with location and device.
- Adaptive Audio and Conversation Awareness run the outward mics continuously, so they would expose a wet mic just as ANC and Transparency do. Turning them off is part of mode isolation, not a separate cause.
- If the crackle persists after full drying, the user should book a Genius Bar or AASP diagnostic while still under the 1-year warranty or AppleCare+. They should describe the symptom factually.

### Gaps
- I could not confirm what Apple's warranty assessment does with alcohol exposure. The standard warranty excludes "liquid contact" damage generally, but I found no source specific to an ethanol wipe.
- I found no evidence of any AirPods Pro 2 service or quality program as of Dec 2026 (searching found none). This is absence of evidence, not confirmation.
- I could not confirm the exact current Pro 2 firmware build as of Dec 16, 2026, or whether any recent firmware notes mention crackle fixes.
