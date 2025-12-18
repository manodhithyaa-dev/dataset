# 📂 Datasets Directory

This folder contains all datasets used for developing, training, testing, and demonstrating the **Interactive Therapy Authoring Studio**.

The datasets support **AAC systems, therapy activities, multilingual content, AI models, and culturally adapted resources** tailored for Indian contexts.

---

## 🎯 Purpose of This Folder

The datasets here are used to:

* Train and test **AI-assisted content generation**
* Provide **therapy activity templates**
* Enable **multilingual & bilingual labeling**
* Supply **Indian-context symbols and images**
* Demonstrate **AAC boards and visual schedules**

All datasets may be **public, synthetic, curated, or mock/demo data** for hackathon and prototype purposes.

---

## 📁 Folder Structure

```txt
datasets/
├── aac_symbols/            # AAC symbol images & metadata
├── therapy_activities/     # Synthetic or curated therapy datasets
├── multilingual_text/      # Indian language text corpora
├── images_indian_context/  # Indian objects, places, routines
├── audio/                  # Speech samples / prompts (optional)
├── mock_user_content/      # Demo user-generated content
└── README.md
```

---

## 📦 Dataset Categories

### 🧩 AAC Symbols

* Open-source AAC symbol sets
* Indianized symbols (food, transport, festivals, family)
* Formats: PNG / SVG + JSON metadata

Example:

```txt
aac_symbols/
├── food/
├── transport/
├── emotions/
└── symbols.json
```

---

### 🧠 Therapy Activities

* Synthetic datasets for:

  * Matching
  * Sequencing
  * Choice-making
  * Language building
* Used for interactive activity generation

Formats:

* CSV
* JSON

---

### 🌐 Multilingual Text

* Indian languages (Tamil, Hindi, Telugu, Malayalam, Kannada, etc.)
* Bilingual label mappings
* Used for:

  * Multilingual UI
  * AAC labels
  * AI-assisted translations

Formats:

* TXT
* CSV
* JSON

---

### 🖼️ Indian Context Images

* Culturally relevant environments
* Daily routines
* Household items
* Festivals & public spaces

Used for:

* Visual schedules
* Activity cards
* AAC boards

---

### 👨‍👩‍👧 Mock / Demo User Content

* Sample therapy activities
* Demo AAC boards
* Sample visual schedules

⚠️ **No real user or patient data is stored**.

---

## 🔐 Data Ethics & Privacy

* No personally identifiable information (PII)
* No real patient data
* Synthetic or public datasets only
* Used strictly for **educational, prototype, and hackathon purposes**

---

## 🛠️ Usage Notes

* Large datasets and trained model files should **not be committed** to Git
* Refer to `.gitignore` for excluded formats (`.pkl`, `.pt`, `.h5`, etc.)
* Use lightweight samples for demos

---

## 📄 License & Attribution

* Open-source datasets retain original licenses
* Custom datasets are for **non-commercial / demo use** unless stated otherwise

---

✅ This structure ensures scalability, cultural relevance, and AI-readiness while keeping the project lightweight and hackathon-friendly.
