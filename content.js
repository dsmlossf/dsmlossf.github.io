/* Edition, community and organizer records for the GNBG competition collection. */
window.GNBG_CONTENT = {
  "editions": [
    {
      "id": "gnbg-2027",
      "year": 2027,
      "name": "GNBG-IV",
      "title": "Geometry-robust optimization",
      "status": "2027 edition",
      "category": "latest",
      "color": "#f8ba74",
      "image": "assets/landscape-2027.png",
      "venue": "GECCO & IEEE CEC",
      "tag": "Geometry",
      "summary": "How does an optimizer respond when the geometry changes?",
      "description": "GNBG-IV brings together 24 scalable, box-constrained functions arranged as 12 base configurations and their geometry-warped partners. The suite is designed for controlled comparisons of optimizer responses to spatial geometry, with target-region volumes and local optimum Hessians preserved within each pair.",
      "facts": [
        [
          "Suite",
          "24 functions · 12 paired configurations"
        ],
        [
          "Focus",
          "Spatial geometry and optimizer reliability"
        ],
        [
          "Venues",
          "GECCO and IEEE CEC 2027"
        ]
      ],
      "features": [
        "Single-component structure and competing components",
        "Asymmetric growth and heterogeneous landscapes",
        "Near-optimal competing components"
      ],
      "links": [
        {
          "label": "Open competition website",
          "url": "https://dsmlossf.github.io/GNBG-Competition-2027/"
        },
        {
          "label": "Benchmark repository",
          "url": "https://github.com/rohitsalgotra/GNBG-IV"
        }
      ]
    },
    {
      "id": "gnbg-2026",
      "year": 2026,
      "name": "GNBG-III",
      "title": "Property-aware benchmarking",
      "status": "Archive",
      "category": "archive",
      "color": "#c6a2ff",
      "image": "assets/landscape-2026.png",
      "venue": "GECCO & IEEE WCCI / CEC",
      "tag": "Properties",
      "summary": "Explore the search behavior behind the final solution.",
      "description": "The 2026 competition uses 24 GNBG-III problems to examine how global optimizers respond to conditioning, variable interactions, asymmetry, multimodality and deceptiveness. Its property-aware groups connect solution quality with the search behavior that produces it.",
      "facts": [
        [
          "Suite",
          "24 problems · 5 property groups"
        ],
        [
          "Protocol",
          "30 runs · 500,000 evaluations per run"
        ],
        [
          "Venues",
          "GECCO and IEEE WCCI / CEC 2026"
        ]
      ],
      "features": [
        "Foundational tests and coupled interactions",
        "Multimodality, asymmetry and hard static hybrids",
        "Robustness and dynamic adaptation tracks"
      ],
      "links": [
        {
          "label": "Open competition website",
          "url": "https://dsmlossf.github.io/GNBG-Competition-2026/"
        },
        {
          "label": "Benchmark repository",
          "url": "https://github.com/rohitsalgotra/GNBG-III"
        }
      ]
    },
    {
      "id": "gnbg-2025",
      "year": 2025,
      "name": "GNBG-II",
      "title": "More demanding landscapes",
      "status": "Archive",
      "category": "archive",
      "color": "#8aafff",
      "image": "assets/landscape-2025.png",
      "venue": "GECCO & IEEE CEC",
      "tag": "Complexity",
      "summary": "A new set of configurations. A deeper search challenge.",
      "description": "GNBG-II builds on the baseline function used in the 2024 competition, introducing changed problem configurations and further structural complexity. Its 24 instances span unimodal, single-component multimodal and multi-component multimodal landscapes.",
      "facts": [
        [
          "Suite",
          "24 problems · 3 landscape groups"
        ],
        [
          "Protocol",
          "31 independent runs per problem"
        ],
        [
          "Budget",
          "500,000 FEs for F1–F15; 1,000,000 for F16–F24"
        ]
      ],
      "features": [
        "Conditioning, ruggedness and variable interactions",
        "Asymmetry, basin linearity and deceptiveness",
        "Accuracy, evaluations to acceptance and success rate"
      ],
      "links": [
        {
          "label": "Open competition website",
          "url": "https://dsmlossf.github.io/GNBG-Competition-2025/"
        },
        {
          "label": "Benchmark repository",
          "url": "https://github.com/rohitsalgotra/GNBG-II"
        }
      ]
    },
    {
      "id": "gnbg-2024",
      "year": 2024,
      "name": "GNBG",
      "title": "Where the collection began",
      "status": "Archive",
      "category": "archive",
      "color": "#87e2cc",
      "image": "assets/landscape-2024.png",
      "venue": "GECCO",
      "tag": "Foundations",
      "summary": "From smooth basins to rugged multimodal terrain.",
      "description": "The GECCO 2024 competition introduced 24 GNBG-generated instances for numerical global optimization. The suite covers unimodal, single-component multimodal and multi-component multimodal landscapes, giving researchers a structured way to examine accuracy, search efficiency and reliability.",
      "facts": [
        [
          "Suite",
          "24 problems · 3 landscape groups"
        ],
        [
          "Protocol",
          "31 independent runs per problem"
        ],
        [
          "Budget",
          "500,000 FEs for F1–F15; 1,000,000 for F16–F24"
        ]
      ],
      "features": [
        "Smooth unimodal and rugged multimodal landscapes",
        "Controlled conditioning, interactions and asymmetry",
        "Acceptance threshold: absolute error below 10⁻⁸"
      ],
      "links": [
        {
          "label": "Open competition website",
          "url": "https://dsmlossf.github.io/GNBG-Competition-2024/"
        },
        {
          "label": "MATLAB implementation",
          "url": "https://github.com/Danial-Yazdani/GNBG_Instances.MATLAB"
        },
        {
          "label": "Python implementation",
          "url": "https://github.com/Danial-Yazdani/GNBG_Instances.Python"
        },
        {
          "label": "C++ implementation",
          "url": "https://github.com/VladimirStanovov/GNBG-Instance-C"
        }
      ]
    }
  ],
  "extras": [
    {
      "id": "future",
      "name": "The next landscape",
      "title": "Future editions & variants",
      "tag": "Looking ahead",
      "color": "#9babae",
      "description": "This collection is built to grow with GNBG. Further competition editions and specialist benchmark variants will be added when their official pages and protocols are available.",
      "facts": [
        [
          "Collection",
          "A continuing benchmark series"
        ],
        [
          "New entries",
          "Published here as they are announced"
        ]
      ],
      "features": [
        "New editions remain connected to their own rules and resources",
        "Each published variant receives its own overview and official link"
      ],
      "links": [
        {
          "label": "Contact the organizers",
          "url": "mailto:nicresearchgroup@gmail.com"
        }
      ]
    },
    {
      "id": "ace",
      "name": "ACE",
      "title": "AI, Computation & Evolution",
      "tag": "Research community",
      "color": "#8ce2c4",
      "image": "assets/ace-transparent.png",
      "logo": true,
      "description": "AI, Computation & Evolution: To Support the Society of the Future. Discover the ACE initiative and its wider research community.",
      "facts": [
        [
          "Focus",
          "AI, computation and evolutionary research"
        ]
      ],
      "links": [
        {
          "label": "Visit ACE",
          "url": "https://ace-ssf.github.io/"
        }
      ]
    },
    {
      "id": "ecxplain",
      "name": "EcXplain",
      "title": "Search dynamics to testable explanations",
      "tag": "Linked event",
      "color": "#b6a2ff",
      "description": "EcXplain is a GECCO workshop on search dynamics and testable explanations in evolutionary computation. Explore its dedicated website for the workshop scope, organizers and participation information.",
      "facts": [
        [
          "Event",
          "EcXplain workshop"
        ],
        [
          "Focus",
          "Search dynamics and explanations in evolutionary computation"
        ]
      ],
      "links": [
        {
          "label": "Visit EcXplain",
          "url": "https://ecxplain.github.io/"
        }
      ],
      "image": "assets/ecxplain-logo.png",
      "logo": true
    },
    {
      "id": "phybora",
      "name": "PHYBORA",
      "title": "Physics-derived benchmark generation",
      "tag": "Benchmark project",
      "color": "#83edcf",
      "description": "PHYBORA is a configurable physics-derived benchmark generator for continuous black-box optimization. Its energy models provide interpretable landscape controls for studying optimization regimes, search behavior and sensitivity to mathematical representations.",
      "facts": [
        [
          "Approach",
          "Physics-derived energy landscapes"
        ],
        [
          "Families",
          "Five energy-model families"
        ]
      ],
      "features": [
        "Elastic networks and sextic multiwell potentials",
        "Pinned lattices, disordered fields and Landau-type transitions",
        "Controlled analysis of optimizer behavior across problem regimes"
      ],
      "links": [
        {
          "label": "Visit PHYBORA",
          "url": "https://phybora.github.io/"
        },
        {
          "label": "Source code on GitHub",
          "url": "https://github.com/rohitsalgotra/PHYBORA"
        },
        {
          "label": "Read the PHYBORA preprint",
          "url": "https://arxiv.org/abs/2612.08162"
        }
      ],
      "image": "assets/phybora-logo.png",
      "logo": true
    }
  ],
  "organizers": [
    {
      "id": "rohit",
      "name": "Rohit Salgotra",
      "title": "GNBG competition organizer",
      "tag": "Organizer",
      "color": "#8ce2c4",
      "image": "assets/rohit.jpg",
      "portrait": true,
      "description": "Rohit Salgotra is one of the organizers of the GNBG competition series. His research includes evolutionary and hybrid optimization and numerical benchmarking. For participation, benchmark resources and general competition enquiries, use the shared team email address.",
      "facts": [
        [
          "Affiliation",
          "AGH University of Krakow, Poland"
        ],
        [
          "Competition enquiries",
          "nicresearchgroup@gmail.com"
        ]
      ],
      "links": [
        {
          "label": "Visit Rohit’s website",
          "url": "https://rohitsalgotra.github.io/"
        },
        {
          "label": "Email the competition team",
          "url": "mailto:nicresearchgroup@gmail.com"
        }
      ],
      "affiliation": "AGH University of Krakow, Poland",
      "scope": "2024–2027"
    },
    {
      "id": "kalyanmoy-deb",
      "name": "Kalyanmoy Deb",
      "title": "GNBG competition organizer",
      "tag": "Organizer",
      "affiliation": "Michigan State University, USA",
      "scope": "2024–2027",
      "color": "#8aafff",
      "portrait": true,
      "image": "assets/kalyanmoy-deb.jpg",
      "description": "Kalyanmoy Deb is an organizer of the GNBG competition series. His research spans evolutionary optimization, multiobjective optimization and optimization methodology.",
      "facts": [
        [
          "Affiliation",
          "Michigan State University, USA"
        ],
        [
          "GNBG editions",
          "2024, 2025, 2026 and 2027"
        ]
      ],
      "links": [
        {
          "label": "Visit Kalyanmoy’s website",
          "url": "https://www.egr.msu.edu/~kdeb/"
        }
      ]
    },
    {
      "id": "amir-gandomi",
      "name": "Amir H. Gandomi",
      "title": "GNBG competition organizer",
      "tag": "Organizer",
      "affiliation": "University of Technology Sydney, Australia",
      "scope": "2024–2027",
      "color": "#c6a2ff",
      "portrait": true,
      "image": "assets/amir-gandomi.webp",
      "description": "Amir H. Gandomi is an organizer of the GNBG competition series and Professor of Data Science at the University of Technology Sydney. His research includes global optimization, evolutionary computation and machine learning.",
      "facts": [
        [
          "Affiliation",
          "University of Technology Sydney, Australia"
        ],
        [
          "GNBG editions",
          "2024, 2025, 2026 and 2027"
        ]
      ],
      "links": [
        {
          "label": "Visit Amir’s university profile",
          "url": "https://profiles.uts.edu.au/amirhossein.gandomi"
        }
      ]
    }
  ]
};
