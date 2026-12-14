# Rafaelo page sources

Prepared 10 September 2026 in English, French and Simplified Chinese.

- Stella Au, “Rafelo machine”, email to philb75@gmail.com, 2 September 2026: slide 1 identifies Innoledge as Exclusive Distributor (Hong Kong); the attached MedRF4000 brochure (03 - D.COM.MRF4.en.02_DIGITAL.pdf) provides the device description, touchscreen, treatment presets, USB export and approximate 5 kg weight.
- F Care Systems procedure information: https://fcaresystems.com/minimally-invasive-treatments/proctology/rfa-haemorrhoids/
- Product image: https://fcaresystems.com/wp-content/uploads/2022/11/MedRF4000-generator-treatment-menu.jpg
- Rafaelo wordmark: https://www.modernaestheticsolutions.com/Content/Images/icon-rafaelo.png (rafaelo.co.uk redirects to this distributor site). White transparent artwork displayed on a navy background using CSS.

The September draft summarized the source materials without success-rate, zero-risk or guaranteed-recovery claims. The November revision below replaces that draft with the supplied final copy. The seven original partner links retain their relative order after the new Rafaelo entry. The build substitutes the current language in the Rafaelo link.

Validation: existing npm tests and build; all three pages checked in Chrome at 1440px and 390px, with working images, language destinations and no horizontal overflow. On mobile the partners follow the main content.


## Final-copy update — 23 November 2026

Implemented Kishor’s email “Rafaelo-page” dated 17 November 2026, sent to philb75@gmail.com with Bruno and Stella copied. Source: https://mail.google.com/mail/u/?authuser=philb75%40gmail.com#all/1a1e8c1ed6c81d24

- Replaced the equipment-focused draft with the English and Traditional Chinese final PDFs (Final Draft - Minimally Invasive Hemorrhoid Treatments in HK (eng).pdf and (cn).pdf). Applied minor grammar/punctuation corrections; medical statements remain supplied client copy, not independently validated research conclusions.
- Extracted the procedure illustration directly from the English PDF.
- Prepared a French translation of the English final copy; no French source was supplied.
- Corrected patient contact to +852 3893 6231, explicitly supplied in both final PDFs, with tel: and WhatsApp links. This supersedes the previously inferred public clinic number ending 6221.
- Preserved Philippe’s phone-only clinic disclosure rule: no clinic name, doctor identity or clinic address in the content.
- Logo still comes from the distributor website above; manufacturer approval remains unverified.
- User asked for an email reply draft apologising for the delay and explicitly said he will send it himself. No email sent.

Deployed preview on 23 November 2026: https://innoledge-cm64mdnv6-akemis-dev-projects.vercel.app (Vercel READY, deployment dpl_84ZfVEMBzHUVUEXDMKcLLCNNH9bu). All three deployed routes returned HTTP 200 and contained the corrected tel/WhatsApp links and procedure illustration. Production was not changed. Browser checks passed at 1440px and 390px for all three languages, including Traditional Chinese language metadata and language switching. Second Brain capture returned an error; durable handoff was not confirmed saved.

## Production publication — 23 November 2026

Philippe explicitly approved publication after reviewing the differences from the supplied PDFs, noting that further adjustments can be made live. Promoted reviewed preview dpl_84ZfVEMBzHUVUEXDMKcLLCNNH9bu using the akemis-dev-projects scope. Resulting production deployment: https://innoledge-4k3bau8ue-akemis-dev-projects.vercel.app (Ready). Live https://innoledge.com/en/rafaelo/, /fr/rafaelo/ and /zh/rafaelo/ each returned HTTP 200 with the procedure image, corrected telephone +852 3893 6231 and WhatsApp link; old 6221 number absent. No email sent. Second Brain capture failed again; publication recorded here as fallback.
