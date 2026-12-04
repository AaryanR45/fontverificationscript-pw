export type PageTarget = {
  path: string;
  name: string;
  maskSelectors?: string[];
};

export const pages: PageTarget[] = [
  { path: "/", name: "home-page" },

  // Main pages
  { name: "About", path: "/about/" },
  { name: "Sustainability", path: "/sustainability/" },
  { name: "Careers", path: "/careers/" },
  { name: "Contact", path: "/contact/" },
  { name: "Sample Request", path: "/sample-request/" },
  { name: "Info Request", path: "/info-request/" },
  { name: "Sales Manager Locator", path: "/sales-manager-locator/" },
  { name: "Privacy Policy", path: "/privacy-policy/" },
  { name: "Cookie Policy", path: "/cookie-policy/" },

  // Products
  { name: "All Products", path: "/all-products/" },
  { name: "Reynoplate 3mm Solid Aluminum Plate", path: "/products/reynoplate-3mm-solid-aluminum-plate/" },
  { name: "Reynoclad Aluminum Sheets", path: "/products/reynoclad-aluminum-sheets/" },
  { name: "Reynoclad Profiled Aluminum Sheets", path: "/products/reynoclad-profiled-aluminum-sheets/" },
  { name: "Reynodual 3mm Bonded Sheet", path: "/products/reynodual-3mm-bonded-sheet/" },
  { name: "Reynobond Composite Material", path: "/products/reynobond-composite-material/" },

  // Colors & finishes
  { name: "Colors & Finishes", path: "/colors-finishes/" },
  { name: "Finishes", path: "/finishes/" },
  { name: "Brushed Aluminum Finishes", path: "/finishes/brushed-aluminum-finishes/" },
  { name: "Brite Mirror", path: "/finishes/brite-mirror/" },
  { name: "Anodized Finishes", path: "/finishes/anodized-finishes/" },
  { name: "Design Line Finishes", path: "/finishes/design-line-finishes/" },
  { name: "Durabold Finishes", path: "/finishes/duragloss-finishes/" },
  { name: "Colorweld 500/500XL", path: "/finishes/colorweld-500-500xl/" },

  // Applications & industries
  { name: "Applications", path: "/applications/" },
  { name: "Applications Architecture", path: "/applications/architecture/" },
  { name: "Applications Retail", path: "/applications/retail/" },
  { name: "Industries Retail", path: "/industries/retail/" },
  { name: "Industries Education", path: "/industries/education/" },
  { name: "Industries Public Buildings", path: "/industries/public-buildings/" },
  { name: "Industries Multi-use & Commercial", path: "/industries/multi-use-commercial/" },
  { name: "Industries Healthcare", path: "/industries/healthcare/" },

  // Resources
  { name: "Resources", path: "/resources/" },
  { name: "Stocking List", path: "/resources/stocking-list/" },
  { name: "Warranties", path: "/resources/warranties/" },
  { name: "Brochures", path: "/resources/brochures/" },
  { name: "Color Charts", path: "/resources/color-charts/" },
  { name: "Technical Downloads", path: "/resources/technical-downloads/" },
  { name: "Historical Test Reports", path: "/resources/historical-test-reports/" },
  { name: "Terms and Conditions", path: "/resources/terms-and-conditions/" },
  { name: "Testing Documentation", path: "/resources/testing-documentation/" },
  { name: "Testing Reynodual Bonded Sheet", path: "/resources/testing-documentation/reynodual-bonded-sheet/" },
  { name: "Testing Reynoplate 3mm Solid Aluminum Plate", path: "/resources/testing-documentation/reynoplate-3mm-solid-aluminum-plate/" },
  { name: "Testing Reynobond Composite Material", path: "/resources/testing-documentation/reynobond-composite-material/" },

  // Projects
  { name: "Projects", path: "/projects/" },
  { name: "Projects Entertainment", path: "/projects/entertainment/" },
  { name: "Porsche Design Tower", path: "/projects/porsche-design-tower/" },
  { name: "Holmen High School Fine Arts Center", path: "/projects/holmen-high-school-fine-arts-center/" },
  { name: "UAB Science & Engineering Complex", path: "/projects/uab-science-engineering-complex/" },
  { name: "Porsche Cars North America Headquarters", path: "/projects/porsche-cars-north-america-headquarters/" },
  { name: "Duke Energy Center", path: "/projects/duke-energy-center/" },
  { name: "Boston University Center for Computing & Data Sciences", path: "/projects/boston-university-center-for-computing-data-sciences/" },
  { name: "University of Chicago Medicine Center for Care & Discovery", path: "/projects/university-of-chicago-medicine-center-for-care-discovery/" },
  { name: "Westside Paper", path: "/projects/westside-paper/" },
  { name: "Dennis Maes Justice Center", path: "/projects/dennis-maes-justice-center/" },
  { name: "Cedar Rapids Public Library", path: "/projects/cedar-rapids-public-library/" },
  { name: "900 West", path: "/projects/900-west/" },
  { name: "Verge Apartments", path: "/projects/verge-apartments/" },
  { name: "Mile Square Health Center", path: "/projects/mile-square-health-center/" },
  { name: "Holiday Inn Manhattan Financial District", path: "/projects/holiday-inn-manhattan-financial-district/" },
  { name: "The Wyndham Margaritaville", path: "/projects/the-wyndham-margaritaville/" },
  { name: "MGM National Harbor", path: "/projects/mgm-national-harbor/" },
  { name: "Lakeland Regional Health Medical Center", path: "/projects/lakeland-regional-health-medical-center/" },
  { name: "Baccarat Hotel & Residences", path: "/projects/baccarat-hotel-residences/" },
  { name: "Mille Lacs District 1 Health Center", path: "/projects/mille-lacs-district-1-health-center/" },
  { name: "JW Marriott Clearwater", path: "/projects/jw-marriott-clearwater/" },
  { name: "Penn Medicine", path: "/projects/penn-medicine/" },
  { name: "SRQ Observation Deck", path: "/projects/srq-observation-deck/" },
  { name: "Sanford Stadium", path: "/projects/sanford-stadium/" },
  { name: "PGA of America HQ", path: "/projects/pga-of-america-hq/" },
];