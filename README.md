# NES Study

Interactive study notes for the course **02226 Networked Embedded Systems** (DTU Compute, 2026/2027).

Each lecture page explains every concept twice, first in plain words and then technically, alongside figures from the lecture slides, interactive labs and multiple-choice questions where every answer option explains why it is right or wrong.

| Week | Page | Lecture |
|------|------|---------|
| 1 | [`nes-intro.html`](site/nes-intro.html) | Introduction to Networked Embedded Systems |
| 2 | [`electronics-basics.html`](site/electronics-basics.html) | Practical Electronics for Embedded Systems |
| 3 | [`embedded-software.html`](site/embedded-software.html) | Embedded Software |
| 4 | [`mcu-io.html`](site/mcu-io.html) | MCU Input/Output |
| 5 | [`serial-communication.html`](site/serial-communication.html) | Serial Communication |
| 7 | [`wired-nes.html`](site/wired-nes.html) | Wired Networked Embedded Systems |
| 8 | [`embedded-ai.html`](site/embedded-ai.html) | Embedded AI |
| 9 | [`time-sync.html`](site/time-sync.html) | Time Synchronisation |
| 10 | [`wireless-nes.html`](site/wireless-nes.html) | Wireless Networked Embedded Systems |
| 11 | [`advanced-embedded-ai.html`](site/advanced-embedded-ai.html) | Advanced Embedded AI |

## Running it

Live site: [pe-ia.github.io/nes](https://pe-ia.github.io/nes/)

The site is plain HTML, CSS and JavaScript with no build step and no dependencies. Open `site/index.html` in a browser, or serve the `site/` folder from any static host. Quiz progress is stored in the browser's `localStorage` only.

## Layout

```
site/
  index.html                  home page with one card per lecture
  <lecture>.html              one page per lecture
  assets/css/style.css        shared styles (light and dark theme)
  assets/css/<lecture>.css    lecture-specific styles, where needed
  assets/js/core.js           shared runtime: navigation, theme, quiz engine, lab helpers
  assets/js/<lecture>.js      the lecture's question bank and interactive labs
  img/<lecture>/              figures cropped from that lecture's slides
```

## Credits

### Lecture material

All lecture content this site is based on, and every figure under `site/img/`, comes from the slides of **02226 Networked Embedded Systems** at the Technical University of Denmark (DTU), DTU Compute:

| Week | Slides | Authors |
|------|--------|---------|
| 1 | Introduction to Networked Embedded Systems | Xenofon (Fontas) Fafoutis |
| 2 | Practical Electronics for Embedded Systems | Xenofon (Fontas) Fafoutis |
| 3 | Week 3: Embedded Software | Xenofon (Fontas) Fafoutis and Massimo Pavan |
| 4 | MCU Input/Output | Xenofon (Fontas) Fafoutis |
| 5 | Week 5: Serial Communication | Xenofon (Fontas) Fafoutis and Massimo Pavan |
| 7 | Wired Networked Embedded Systems | Xenofon (Fontas) Fafoutis |
| 8 | Week 8: Embedded AI | Massimo Pavan |
| 9 | Time Synchronisation | Xenofon (Fontas) Fafoutis |
| 10 | Wireless Networked Embedded Systems | Xenofon (Fontas) Fafoutis |
| 11 | Advanced Embedded AI: When On-Device AI is not Enough | Roberto Morabito |

Xenofon (Fontas) Fafoutis is a Professor, Roberto Morabito an Associate Professor and Massimo Pavan a Postdoc at DTU Compute. The slides and their figures remain the property of their authors and of the original sources listed below. This site is an unofficial study aid; it is not affiliated with or endorsed by DTU or the lecturers.

### Third-party figures

Many slide figures are themselves taken from other sources, as credited on the slides. Each figure caption on the site repeats that credit. Collected per lecture:

**Week 1: Introduction to NES**
- Wikipedia (Wikimedia Commons)
- Texas Instruments, CC2650 datasheet
- Analog Devices, ADXL362 datasheet
- Solomon Systech, SSD1306 datasheet
- ARM, *Cortex-M for Beginners*
- University of Michigan, EECS 461 course notes on CAN (eecs.umich.edu)
- Research papers: [10.1016/j.compag.2015.08.011](https://doi.org/10.1016/j.compag.2015.08.011), [10.1016/j.future.2016.11.031](https://doi.org/10.1016/j.future.2016.11.031), [10.1109/ACCESS.2020.3009819](https://doi.org/10.1109/ACCESS.2020.3009819), [10.1109/ACCESS.2020.3032388](https://doi.org/10.1109/ACCESS.2020.3032388)

**Week 2: Practical Electronics**
- Analog Devices, ADXL362 datasheet
- Murata, NTC Thermistors datasheet

**Week 3: Embedded Software**
- Andrew S. Tanenbaum and Herbert Bos, *Modern Operating Systems*
- Wikipedia (Wikimedia Commons)
- Texas Instruments, CC2650 datasheet; *CC13xx, CC26xx SimpleLink Wireless MCU Technical Reference Manual*; LAUNCHXL-CC2650 product page (ti.com/tool/LAUNCHXL-CC2650)
- Nordic Semiconductor, nRF52832 datasheet
- Analog Devices, ADXL362 datasheet
- Ikalogic, SP209 logic analyzer product page (ikalogic.com/sp209-logic-analyzer)
- Research papers: [10.1109/JIOT.2015.2505901](https://doi.org/10.1109/JIOT.2015.2505901), [10.1109/ACCESS.2022.3153521](https://doi.org/10.1109/ACCESS.2022.3153521)

**Week 4: MCU Input/Output**
- Wikipedia (Wikimedia Commons)
- Nordic Semiconductor, nRF52832 datasheet
- Texas Instruments, DRV8835 datasheet

**Week 5: Serial Communication**
- Wikipedia (Wikimedia Commons)
- Analog Devices, ADXL362 datasheet
- Texas Instruments, TMP1075N datasheet
- Gas Sensing Solutions (GSS), CozIR datasheet

**Week 7: Wired Networked Embedded Systems**
- Wikipedia (Wikimedia Commons)
- Cypress Semiconductor, application note AN57294
- Microchip, application note AN1120
- University of Michigan, EECS 461 course notes on CAN (eecs.umich.edu)

**Week 8: Embedded AI**
- Riccardo Miccini, *Embedded Machine Learning Hardware* (neural network acceleration)
- *Embedded Machine Learning Software* (model compression), as named on the slide
- M. Pavan, G. Mombelli, F. Sinacori and M. Roveri, *TinySV: Speaker Verification in TinyML with On-device Learning*, 4th International Conference on AI-ML Systems, 2024

**Week 9: Time Synchronisation**
- Andrew S. Tanenbaum and Herbert Bos, *Modern Operating Systems*
- University of Michigan, EECS 461 course notes on CAN (eecs.umich.edu)
- Research paper: [10.1109/TII.2017.2778746](https://doi.org/10.1109/TII.2017.2778746)

**Week 10: Wireless Networked Embedded Systems**
- Wikipedia (Wikimedia Commons)
- STMicroelectronics, BALF-CC26-05D3 datasheet
- Texas Instruments, CC2650 datasheet
- Research papers: [10.1109/WF-IoT.2016.7845415](https://doi.org/10.1109/WF-IoT.2016.7845415), [10.4108/eai.1-12-2016.151713](https://doi.org/10.4108/eai.1-12-2016.151713), [10.1109/PIMRC.2017.8292262](https://doi.org/10.1109/PIMRC.2017.8292262)

**Week 11: Advanced Embedded AI**
- J. Verbraeken et al., *A survey on distributed machine learning*, ACM Computing Surveys 53(2), 2020
- CONTACT Software blog (blog.contact-software.com, 2022) and CNBC (cnbc.com, 13 March 2023)
- Z. Zhou et al., *Edge intelligence: Paving the last mile of artificial intelligence with edge computing*, Proceedings of the IEEE 107(8), 2019
- taogu.site/project-mdl/1.mdldroidlite
- Edge Impulse and TinyMLx courseware (github.com/edgeimpulse/courseware-embedded-machine-learning, github.com/tinyMLx/courseware)
- *Convergence of edge computing and deep learning: A comprehensive survey* (arxiv.org/abs/1907.08349)
- *Edge Intelligence: Empowering Intelligence to the Edge of Network* (ieeexplore.ieee.org/abstract/document/9596610)
- *Bringing AI to the device: Edge AI chips come into their own* (bit.ly/3r31lJv)
- thinkautonomous.ai/blog/vision-processing-units-vpus
- newsletter.theaiedge.io/p/lets-speed-up-our-machine-learning
- C.-J. Wu et al., *Machine learning at Facebook: Understanding inference at the edge*, IEEE HPCA, 2019
- The Guardian (18 January 2024) and MobileSyrup (17 January 2024)
- bravenewgeek.com/everything-you-know-about-latency-is-wrong
- R. Morabito and S. Jang, *Smaller, Smarter, Closer: The Edge of Collaborative Generative AI*, IEEE Internet Computing, 2025; S. Jang and R. Morabito, *Edge-first language model inference: Models, metrics, and tradeoffs*, arXiv:2505.16508, 2025
- BEAVER-EDGE (github.com/beaver-edge/beaver-edge)
- Research paper: [10.1145/3788870](https://doi.org/10.1145/3788870)

All trademarks and product names belong to their respective owners.

### Removal requests

If you are a rights holder and would like a figure or page removed, please open an issue and it will be taken down.
