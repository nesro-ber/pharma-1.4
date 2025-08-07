import { firebaseProductService } from '../services/firebaseService';

export const algerianTestProducts = [
  // Common Pain Relief & Anti-inflammatory
  {
    name: "Doliprane 1000mg",
    category: "Antalgiques",
    subcategory: "Paracétamol",
    price: 180,
    inStock: true,
    laboratory: "Sanofi",
    description: "Comprimés de paracétamol 1000mg pour douleurs et fièvre",
    activeIngredient: "Paracétamol",
    dosage: "1000mg",
    form: "Comprimés",
    packSize: "8 comprimés",
    prescription: false,
    pharmacyId: ""
  },
  {
    name: "Aspégic 1000",
    category: "Antalgiques", 
    subcategory: "Aspirine",
    price: 220,
    inStock: true,
    laboratory: "Sanofi",
    description: "Sachets d'aspirine pour douleurs et inflammation",
    activeIngredient: "Acide acétylsalicylique",
    dosage: "1000mg",
    form: "Sachets",
    packSize: "20 sachets",
    prescription: false,
    pharmacyId: ""
  },
  {
    name: "Profénid 100mg",
    category: "Anti-inflammatoires",
    subcategory: "AINS",
    price: 340,
    inStock: true,
    laboratory: "Sanofi",
    description: "Anti-inflammatoire non stéroïdien",
    activeIngredient: "Kétoprofène",
    dosage: "100mg",
    form: "Comprimés",
    packSize: "20 comprimés",
    prescription: true,
    pharmacyId: ""
  },

  // Antibiotics
  {
    name: "Augmentin 1g",
    category: "Antibiotiques",
    subcategory: "Pénicillines",
    price: 580,
    inStock: true,
    laboratory: "GlaxoSmithKline",
    description: "Antibiotique à large spectre",
    activeIngredient: "Amoxicilline + Acide clavulanique",
    dosage: "1g",
    form: "Comprimés pelliculés",
    packSize: "12 comprimés",
    prescription: true,
    pharmacyId: ""
  },
  {
    name: "Zinnat 250mg",
    category: "Antibiotiques",
    subcategory: "Céphalosporines",
    price: 680,
    inStock: true,
    laboratory: "GlaxoSmithKline",
    description: "Antibiotique de la famille des céphalosporines",
    activeIngredient: "Céfuroxime",
    dosage: "250mg",
    form: "Comprimés",
    packSize: "12 comprimés",
    prescription: true,
    pharmacyId: ""
  },
  {
    name: "Flagyl 500mg",
    category: "Antibiotiques",
    subcategory: "Métronidazole",
    price: 380,
    inStock: true,
    laboratory: "Sanofi",
    description: "Antiprotozoaire et antibactérien",
    activeIngredient: "Métronidazole",
    dosage: "500mg",
    form: "Comprimés",
    packSize: "20 comprimés",
    prescription: true,
    pharmacyId: ""
  },

  // Cardiovascular
  {
    name: "Cardiosel 5mg",
    category: "Cardiovasculaire",
    subcategory: "Bêta-bloquants",
    price: 420,
    inStock: true,
    laboratory: "Biopharm",
    description: "Traitement de l'hypertension artérielle",
    activeIngredient: "Bisoprolol",
    dosage: "5mg",
    form: "Comprimés",
    packSize: "30 comprimés",
    prescription: true,
    pharmacyId: ""
  },
  {
    name: "Aprovel 150mg",
    category: "Cardiovasculaire",
    subcategory: "Sartans",
    price: 780,
    inStock: true,
    laboratory: "Sanofi",
    description: "Antagoniste des récepteurs de l'angiotensine II",
    activeIngredient: "Irbésartan",
    dosage: "150mg",
    form: "Comprimés",
    packSize: "28 comprimés",
    prescription: true,
    pharmacyId: ""
  },
  {
    name: "Amlor 5mg",
    category: "Cardiovasculaire",
    subcategory: "Inhibiteurs calciques",
    price: 520,
    inStock: true,
    laboratory: "Pfizer",
    description: "Traitement de l'hypertension et de l'angine de poitrine",
    activeIngredient: "Amlodipine",
    dosage: "5mg",
    form: "Comprimés",
    packSize: "30 comprimés",
    prescription: true,
    pharmacyId: ""
  },

  // Digestive
  {
    name: "Mopral 20mg",
    category: "Gastro-entérologie",
    subcategory: "IPP",
    price: 890,
    inStock: true,
    laboratory: "AstraZeneca",
    description: "Inhibiteur de la pompe à protons",
    activeIngredient: "Oméprazole",
    dosage: "20mg",
    form: "Gélules",
    packSize: "14 gélules",
    prescription: true,
    pharmacyId: ""
  },
  {
    name: "Smecta vanille",
    category: "Gastro-entérologie",
    subcategory: "Antidiarrhéiques",
    price: 280,
    inStock: true,
    laboratory: "Ipsen",
    description: "Traitement symptomatique de la diarrhée",
    activeIngredient: "Diosmectite",
    dosage: "3g",
    form: "Sachets",
    packSize: "18 sachets",
    prescription: false,
    pharmacyId: ""
  },
  {
    name: "Débridat 100mg",
    category: "Gastro-entérologie",
    subcategory: "Antispasmodiques",
    price: 520,
    inStock: true,
    laboratory: "Biocodex",
    description: "Régulateur de la motricité intestinale",
    activeIngredient: "Trimébutine",
    dosage: "100mg",
    form: "Comprimés",
    packSize: "30 comprimés",
    prescription: false,
    pharmacyId: ""
  },

  // Respiratory
  {
    name: "Ventoline spray",
    category: "Pneumologie",
    subcategory: "Bronchodilatateurs",
    price: 450,
    inStock: true,
    laboratory: "GlaxoSmithKline",
    description: "Bronchodilatateur d'action rapide",
    activeIngredient: "Salbutamol",
    dosage: "100µg/dose",
    form: "Spray",
    packSize: "200 doses",
    prescription: true,
    pharmacyId: ""
  },
  {
    name: "Celestène 0.05%",
    category: "Pneumologie",
    subcategory: "Corticoïdes",
    price: 380,
    inStock: true,
    laboratory: "MSD",
    description: "Solution nasale anti-inflammatoire",
    activeIngredient: "Bétaméthasone",
    dosage: "0.05%",
    form: "Solution nasale",
    packSize: "1 flacon",
    prescription: true,
    pharmacyId: ""
  },

  // Vitamins & Supplements
  {
    name: "Calcium Sandoz 500mg",
    category: "Vitamines et minéraux",
    subcategory: "Calcium",
    price: 420,
    inStock: true,
    laboratory: "Sandoz",
    description: "Supplément de calcium",
    activeIngredient: "Calcium",
    dosage: "500mg",
    form: "Comprimés effervescents",
    packSize: "20 comprimés",
    prescription: false,
    pharmacyId: ""
  },
  {
    name: "Vitamine D3 Bon",
    category: "Vitamines et minéraux",
    subcategory: "Vitamine D",
    price: 320,
    inStock: true,
    laboratory: "Biopharm",
    description: "Supplément de vitamine D3",
    activeIngredient: "Cholécalciférol",
    dosage: "1000 UI",
    form: "Comprimés",
    packSize: "30 comprimés",
    prescription: false,
    pharmacyId: ""
  },
  {
    name: "Fer Tardyferon",
    category: "Vitamines et minéraux",
    subcategory: "Fer",
    price: 580,
    inStock: true,
    laboratory: "Pierre Fabre",
    description: "Supplément de fer à libération prolongée",
    activeIngredient: "Sulfate ferreux",
    dosage: "80mg",
    form: "Comprimés",
    packSize: "30 comprimés",
    prescription: false,
    pharmacyId: ""
  },

  // Diabetes
  {
    name: "Glucophage 850mg",
    category: "Endocrinologie",
    subcategory: "Antidiabétiques",
    price: 180,
    inStock: true,
    laboratory: "Merck Serono",
    description: "Antidiabétique oral",
    activeIngredient: "Metformine",
    dosage: "850mg",
    form: "Comprimés",
    packSize: "30 comprimés",
    prescription: true,
    pharmacyId: ""
  },
  {
    name: "Lantus SoloStar",
    category: "Endocrinologie",
    subcategory: "Insulines",
    price: 2800,
    inStock: true,
    laboratory: "Sanofi",
    description: "Insuline basale à action prolongée",
    activeIngredient: "Insuline glargine",
    dosage: "100 UI/ml",
    form: "Stylo prérempli",
    packSize: "5 stylos",
    prescription: true,
    pharmacyId: ""
  },

  // Dermatology
  {
    name: "Locoid crème",
    category: "Dermatologie",
    subcategory: "Corticoïdes topiques",
    price: 680,
    inStock: true,
    laboratory: "Leo Pharma",
    description: "Corticoïde d'activité modérée",
    activeIngredient: "Hydrocortisone butyrate",
    dosage: "0.1%",
    form: "Crème",
    packSize: "30g",
    prescription: true,
    pharmacyId: ""
  },
  {
    name: "Bépanthène pommade",
    category: "Dermatologie",
    subcategory: "Cicatrisants",
    price: 420,
    inStock: true,
    laboratory: "Bayer",
    description: "Favorise la cicatrisation",
    activeIngredient: "Dexpanthénol",
    dosage: "5%",
    form: "Pommade",
    packSize: "30g",
    prescription: false,
    pharmacyId: ""
  },

  // Gynecology
  {
    name: "Gynéfam supra",
    category: "Gynécologie",
    subcategory: "Compléments grossesse",
    price: 1200,
    inStock: true,
    laboratory: "Laboratoires Effik",
    description: "Complément alimentaire pour femmes enceintes",
    activeIngredient: "Acide folique, Fer, Vitamines",
    dosage: "Multi-vitamines",
    form: "Comprimés",
    packSize: "30 comprimés",
    prescription: false,
    pharmacyId: ""
  },

  // Pediatrics
  {
    name: "Doliprane sirop enfant",
    category: "Pédiatrie",
    subcategory: "Antalgiques pédiatriques",
    price: 280,
    inStock: true,
    laboratory: "Sanofi",
    description: "Paracétamol pour enfants",
    activeIngredient: "Paracétamol",
    dosage: "200mg/10ml",
    form: "Sirop",
    packSize: "100ml",
    prescription: false,
    pharmacyId: ""
  },
  {
    name: "Fluimucil granulés",
    category: "Pédiatrie",
    subcategory: "Mucolytiques",
    price: 380,
    inStock: true,
    laboratory: "Zambon",
    description: "Fluidifiant bronchique",
    activeIngredient: "Acétylcystéine",
    dosage: "200mg",
    form: "Granulés",
    packSize: "20 sachets",
    prescription: false,
    pharmacyId: ""
  }
];

export async function addTestProducts(pharmacyId: string): Promise<boolean> {
  try {
    console.log('Adding Algerian test products...');
    
    // Map laboratory names to valid types
    const labMap: Record<string, 'Seidal' | 'Merinar' | 'Biopharm' | 'Sanofi' | 'Pfizer' | 'Novartis' | 'Autre'> = {
      'Sanofi': 'Sanofi',
      'GlaxoSmithKline': 'Autre',
      'Biopharm': 'Biopharm',
      'Pfizer': 'Pfizer',
      'AstraZeneca': 'Autre',
      'Ipsen': 'Autre',
      'Biocodex': 'Autre',
      'MSD': 'Autre',
      'Sandoz': 'Autre',
      'Pierre Fabre': 'Autre',
      'Merck Serono': 'Autre',
      'Leo Pharma': 'Autre',
      'Bayer': 'Autre',
      'Laboratoires Effik': 'Autre',
      'Zambon': 'Autre'
    };
    
    for (const productData of algerianTestProducts) {
      const product = {
        ...productData,
        type: 'Pharmaceutique' as const,
        laboratory: labMap[productData.laboratory] || 'Autre' as const,
        pharmacyId,
        pharmacyLocation: '',
        pharmacyComment: '',
        createdAt: new Date().toISOString(),
        searchCount: Math.floor(Math.random() * 50)
      };
      
      await firebaseProductService.addProduct(product);
      console.log(`Added: ${product.name}`);
    }
    
    console.log(`Successfully added ${algerianTestProducts.length} test products!`);
    return true;
  } catch (error) {
    console.error('Error adding test products:', error);
    return false;
  }
}