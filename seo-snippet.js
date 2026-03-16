// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.susaludmedical.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.susaludmedical.com/","title_tag":"Family Healthcare Queens & Primary Care | Su Salud Medical","meta_description":"Su Salud Medical offers family healthcare in Queens, including primary care, pediatric care, vaccinations, weight loss, job physicals, and compassionate care."},{"page_url":"https://www.susaludmedical.com/contact","title_tag":"Family Healthcare Queens Appointments | Su Salud Medical","meta_description":"Book your appointment at Su Salud Medical in Queens for comprehensive family healthcare, primary care, pediatric services, vaccinations, and preventive care."},{"page_url":"https://www.susaludmedical.com/copy-of-appointment-1","title_tag":"Medical Examinations & Preventive Care Queens | Su Salud Medical","meta_description":"Su Salud Medical provides medical examinations, cardiovascular and diabetic screening, ultrasound, and preventive care services for families in Queens."},{"page_url":"https://www.susaludmedical.com/copy-of-disclaimer-1","title_tag":"Weight Loss Program & Preventive Care Queens | Su Salud Medical","meta_description":"Join our medical weight loss program in Queens. Su Salud Medical offers FDA-approved treatments, lifestyle coaching, and compassionate care for long-term results."},{"page_url":"https://www.susaludmedical.com/copy-of-disclaimer","title_tag":"Compassionate Care Queens Clinic Info | Su Salud Medical","meta_description":"Learn more about Su Salud Medical’s mission, history, and compassionate care for families in Queens, focused on safety, quality, and community service."},{"page_url":"https://www.susaludmedical.com/medicalspa","title_tag":"Weight Loss Program & Compassionate Care Queens | Su Salud Medical","meta_description":"Su Salud Medical’s medical spa in Queens offers aesthetic treatments and personalized weight loss support with compassionate care for your health and confidence."},{"page_url":"https://www.susaludmedical.com/copy-of-about-us","title_tag":"Family Healthcare & Compassionate Care Queens | Su Salud Medical","meta_description":"Visitor info for Su Salud Medical in Queens. Get details on insurance, medical records, and 24/7 support from our compassionate family healthcare team."},{"page_url":"https://www.susaludmedical.com/copy-of-appointment","title_tag":"Medical Examinations & Legal Notice Queens | Su Salud Medical","meta_description":"Read Su Salud Medical’s disclaimer for medical examinations, family healthcare, and online content provided to patients and visitors in Queens."},{"page_url":"https://www.susaludmedical.com/reviews","title_tag":"Compassionate Care Queens Patient Reviews | Su Salud Medical","meta_description":"See patient reviews of Su Salud Medical in Queens. Discover why families trust our compassionate care, primary care, and preventive health services."}],"keywords":["Su Salud Medical","Family Healthcare Queens","Weight Loss Program","Primary Care Queens","Pediatric Care Queens","Vaccinations Queens","Job Physicals Queens","Medical Examinations Queens","Preventive Care Queens","Compassionate Care Queens"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "@id": "https://www.susaludmedical.com/#medicalclinic",
  "name": "Su Salud Medical PC",
  "url": "https://www.susaludmedical.com/",
  "description": "Su Salud Medical PC is a multi-disciplinary family healthcare clinic in Queens providing primary care for adults and pediatrics, personalized weight loss programs with FDA-approved treatments, vaccinations, job physicals, CMV driver medical examinations/certificates (DOT exams), and additional preventive and wellness services. The clinic is open 5 days a week and serves a diverse community with English, Spanish, French, and Hindi speaking staff.",
  "logo": "https://static.wixstatic.com/media/11062b_5c6719f355894992a4ffad6a33a9749b~mv2.jpg/v1/fill/w_69,h_52,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/11062b_5c6719f355894992a4ffad6a33a9749b~mv2.jpg",
  "image": [
    "https://static.wixstatic.com/media/11062b_2e13abe4d58a47f0b6d2712f0e89ecf3~mv2.jpg/v1/fill/w_147,h_98,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/11062b_2e13abe4d58a47f0b6d2712f0e89ecf3~mv2.jpg",
    "https://static.wixstatic.com/media/11062b_5c6719f355894992a4ffad6a33a9749b~mv2.jpg/v1/fill/w_69,h_52,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/11062b_5c6719f355894992a4ffad6a33a9749b~mv2.jpg"
  ],
  "telephone": "+1-718-868-8282",
  "areaServed": "Queens, New York",
  "foundingDate": "2003-07",
  "slogan": "Total Family Healthcare Needs",
  "availableLanguage": [
    "English",
    "Spanish",
    "French",
    "Hindi"
  ],
  "medicalSpecialty": [
    "PrimaryCare",
    "Pediatrics",
    "FamilyMedicine",
    "PreventiveCare",
    "InternalMedicine"
  ],
  "sameAs": [],
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Monday",
      "opens": "10:00",
      "closes": "18:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Tuesday",
      "opens": "10:00",
      "closes": "18:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Wednesday",
      "opens": "10:00",
      "closes": "18:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Thursday",
      "opens": "10:00",
      "closes": "18:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Friday",
      "opens": "10:00",
      "closes": "18:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Saturday",
      "opens": "10:00",
      "closes": "14:00"
    }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Su Salud Medical Services",
    "itemListElement": [
      {
        "@type": "OfferCatalog",
        "name": "Primary Care Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "MedicalProcedure",
              "name": "Primary Care for Adults",
              "description": "Comprehensive primary care services for adult patients, including preventive care, chronic disease management, and acute illness care."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "MedicalProcedure",
              "name": "Pediatric Primary Care",
              "description": "Primary care for pediatric patients, including well-child visits, vaccinations, and acute care."
            }
          }
        ]
      },
      {
        "@type": "OfferCatalog",
        "name": "Weight Loss Program",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "MedicalTherapy",
              "name": "Personalized Weight Loss Program",
              "description": "Personalized medical weight loss program featuring FDA-approved treatments, lifestyle coaching, and ongoing monitoring.",
              "drug": [
                {
                  "@type": "Drug",
                  "name": "Phentermine HCl 37.5 mg"
                },
                {
                  "@type": "Drug",
                  "name": "Ozempic (semaglutide injection)"
                },
                {
                  "@type": "Drug",
                  "name": "Wegovy (semaglutide injection)"
                },
                {
                  "@type": "Drug",
                  "name": "Zepbound (tirzepatide injection)"
                },
                {
                  "@type": "Drug",
                  "name": "Mounjaro (tirzepatide injection)"
                }
              ]
            }
          }
        ]
      },
      {
        "@type": "OfferCatalog",
        "name": "Diagnostic and Screening Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "MedicalTest",
              "name": "Cardiovascular Testing",
              "description": "Non-invasive cardiovascular testing and screening."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "MedicalTest",
              "name": "Diabetic Screening",
              "description": "Finger-stick glucose screening to measure blood sugar levels for diabetes risk assessment."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "MedicalTest",
              "name": "Thyroid Testing",
              "description": "Testing to evaluate thyroid function."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "MedicalTest",
              "name": "Abdomen Ultrasound",
              "description": "Non-invasive abdominal ultrasound imaging."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "MedicalTest",
              "name": "Renal Doppler",
              "description": "Renal Doppler ultrasound to assess blood flow to the kidneys."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "MedicalTest",
              "name": "Blood Test",
              "description": "Laboratory blood testing for a variety of health indicators."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "MedicalTest",
              "name": "Electromyography (EMG) and Nerve Conduction Studies",
              "description": "Tests used to diagnose conditions that damage muscles or nerves."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "MedicalTest",
              "name": "TM Flow Test",
              "description": "Testing for precise autonomic nervous system and vascular function assessment."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "MedicalTest",
              "name": "Videonystagmography (VNG) Test",
              "description": "Testing to evaluate the function of the vestibular system."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "MedicalTest",
              "name": "Transcranial Doppler (TCD) Test",
              "description": "Non-invasive ultrasound test to assess blood flow in the brain's major arteries."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "MedicalTest",
              "name": "Arterial Health and Stress Testing",
              "description": "Testing to assess arterial health and response to stress."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "MedicalTest",
              "name": "Allergy Skin Test",
              "description": "Skin testing to identify allergic sensitivities."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "MedicalTest",
              "name": "Pulmonary Function Test",
              "description": "Respiratory testing to evaluate lung function."
            }
          }
        ]
      },
      {
        "@type": "OfferCatalog",
        "name": "Ultrasound Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "MedicalTest",
              "name": "Echocardiogram",
              "description": "Non-invasive echocardiogram using sound waves to create moving images of the heart, evaluating size, shape, and valves."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "MedicalTest",
              "name": "Abdominal Ultrasound",
              "description": "Ultrasound imaging of abdominal organs."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "MedicalTest",
              "name": "Aorta Ultrasound",
              "description": "Ultrasound imaging of the aorta."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "MedicalTest",
              "name": "Arterial Ultrasound",
              "description": "Ultrasound imaging of arterial blood vessels."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "MedicalTest",
              "name": "Carotid Ultrasound",
              "description": "Ultrasound imaging of the carotid arteries in the neck."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "MedicalTest",
              "name": "Renal Artery Ultrasound",
              "description": "Ultrasound imaging of the renal arteries."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "MedicalTest",
              "name": "Venous Ultrasound",
              "description": "Ultrasound imaging of the veins."
            }
          }
        ]
      },
      {
        "@type": "OfferCatalog",
        "name": "Preventive and Occupational Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "MedicalTest",
              "name": "Vaccinations and Immunizations",
              "description": "Vaccinations and immunizations for children, adults, and seniors."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "MedicalProcedure",
              "name": "Job Physicals and Pre-Employment Exams",
              "description": "Physical examinations and health screenings required for employment."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "MedicalProcedure",
              "name": "CMV Driver Medical Examination and Certificate (DOT Exam)",
              "description": "CMV driver medical examinations and certificates to ensure professional drivers meet required health standards."
            }
          }
        ]
      },
      {
        "@type": "OfferCatalog",
        "name": "Medical Spa and Aesthetic Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "MedicalProcedure",
              "name": "Plexr Soft Surgery",
              "description": "Non-invasive aesthetic procedure using PLEXR technology as an alternative to traditional cosmetic surgeries with little to no downtime."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "MedicalProcedure",
              "name": "Dermal Filler Treatments",
              "description": "Cosmetic injectable dermal fillers to add volume, smooth wrinkles, and rejuvenate facial appearance."
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "MedicalProcedure",
              "name": "Botox Injections",
              "description": "Botox injections to reduce the appearance of wrinkles and fine lines on the face for a smoother complexion."
            }
          }
        ]
      }
    ]
  },
  "founder": {
    "@type": "Person",
    "name": "Anneta Ramcharran",
    "jobTitle": "FNP-BC, APN",
    "description": "Board-certified family nurse practitioner and AAOPM aesthetics certified provider offering minimally invasive aesthetic enhancement and wellness services."
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+1-718-868-8282",
    "contactType": "customer service",
    "availableLanguage": [
      "English",
      "Spanish",
      "French",
      "Hindi"
    ]
  },
  "serviceArea": {
    "@type": "AdministrativeArea",
    "name": "Queens, New York"
  },
  "review": {
    "@type": "Review",
    "reviewBody": "5 Star Reviews on Google",
    "author": {
      "@type": "Organization",
      "name": "Google"
    },
    "reviewRating": {
      "@type": "Rating",
      "ratingValue": "5",
      "bestRating": "5"
    }
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "5",
    "bestRating": "5",
    "ratingCount": 1
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
