
import { Product, BlogArticle } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Tajine en Céramique de Safi",
    nameAr: "طاجين سيراميك آسفي",
    price: 450,
    category: "Cuisine",
    categoryAr: "مطبخ",
    image: "tajine-safi.jpg", // À placer dans /public/tajine-safi.jpg
    inStock: true,
    rating: 4.8,
    description: "Un authentique tajine fabriqué à la main par les maîtres potiers de Safi. Parfait pour une cuisson lente et savoureuse.",
    descriptionAr: "طاجين أصيل مصنوع يدوياً من قبل أمهر حرفيي الفخار في آسفي. مثالي للطهي البطيء واللذيذ.",
    story: "Chaque pièce est unique, ornée de motifs traditionnels transmis de génération en génération.",
    storyAr: "كل قطعة فريدة من نوعها، مزينة بزخارف تقليدية متوارثة عبر الأجيال.",
    artisan: "Maître Ahmed",
    artisanAr: "المعلم أحمد",
    stockCount: 12
  },
  {
    id: 2,
    name: "Babouches en Cuir de Marrakech",
    nameAr: "بلغة جلدية مراكشية",
    price: 280,
    category: "Mode",
    categoryAr: "موضة",
    image: "babouches-cuir.jpg", // À placer dans /public/babouches-cuir.jpg
    inStock: true,
    rating: 4.5,
    description: "Babouches traditionnelles en cuir souple de haute qualité, teintes naturellement au cœur des tanneries de la Médina.",
    descriptionAr: "بلغة تقليدية مصنوعة من جلد ناعم عالي الجودة، مصبوغة طبيعياً في قلب دار الدباغ بالمدينة العتيقة.",
    story: "Le cuir est tanné selon des méthodes ancestrales vieilles de plus de 900 ans.",
    storyAr: "يتم دباغة الجلد وفق طرق الأجداد التي تعود لأكثر من 900 عام.",
    artisan: "Moustafa le Tanneur",
    artisanAr: "مصطفى الدباغ",
    stockCount: 25
  },
  {
    id: 3,
    name: "Lanterne en Cuivre Ciselé",
    nameAr: "فانوس نحاسي منقوش",
    price: 850,
    category: "Décoration",
    categoryAr: "ديكور",
    image: "lanterne-cuivre.jpg", // À placer dans /public/lanterne-cuivre.jpg
    inStock: true,
    rating: 4.9,
    description: "Luminaires traditionnels créant un jeu d'ombres fascinant sur vos murs. Entièrement sculptée à la main.",
    descriptionAr: "إضاءة تقليدية تخلق ظلالاً ساحرة على جدرانك. منحوتة بالكامل يدوياً.",
    story: "Inspirée des palais de Fès, cette lanterne transforme toute pièce en oasis orientale.",
    storyAr: "مستوحى من قصور فاس، يحول هذا الفانوس أي غرفة إلى واحة شرقية.",
    artisan: "L'atelier El-Bahia",
    artisanAr: "مشغل الباهية",
    stockCount: 5
  },
  {
    id: 4,
    name: "Tapis Beni Ouarain",
    nameAr: "زربية بني ورين",
    price: 3200,
    category: "Décoration",
    categoryAr: "ديكور",
    image: "tapis-ouarain.jpg", // À placer dans /public/tapis-ouarain.jpg
    inStock: true,
    rating: 5.0,
    description: "Tapis en laine pure des montagnes du Moyen Atlas. Motifs minimalistes et confort exceptionnel.",
    descriptionAr: "زربية من الصوف الخالص من جبال الأطلس المتوسط. نقوش بسيطة وراحة استثنائية.",
    story: "Tissé à la main par les femmes berbères, chaque tapis raconte une story personnelle.",
    storyAr: "منسوجة يدوياً من قبل النساء الأمازيغيات، كل زربية تحكي قصة شخصية.",
    artisan: "Coopérative Tithrit",
    artisanAr: "تعاونية تيثريت",
    stockCount: 2
  },
  {
    id: 5,
    name: "Théière en Maillechort",
    nameAr: "براد مغربي أصيل",
    price: 520,
    category: "Cuisine",
    categoryAr: "مطبخ",
    image: "theiere.jpg",
    inStock: true,
    rating: 4.7,
    description: "Théière traditionnelle marocaine pour servir le thé à la menthe avec élégance.",
    descriptionAr: "إبريق شاي مغربي تقليدي لتقديم الشاي بالنعناع بأناقة.",
    story: "Le maillechort est l'alliage noble utilisé historiquement par les orfèvres juifs de la médina.",
    storyAr: "الميلشور هو خليط نبيل استخدمه صاغة الذهب والفضة تاريخياً في المدينة.",
    artisan: "Brahim l'Orfèvre",
    artisanAr: "براهيم الصائغ",
    stockCount: 15
  },
  {
    id: 6,
    name: "Pouf en Cuir Naturel",
    nameAr: "بوف جلدي طبيعي",
    price: 650,
    category: "Décoration",
    categoryAr: "ديكور",
    image: "pouf-cuir.jpg",
    inStock: true,
    rating: 4.6,
    description: "Siège bas authentique en cuir de chèvre, brodé à la main. Vendu vide pour faciliter le transport.",
    descriptionAr: "مقعد منخفض أصيل من جلد الماعز، مطرز يدوياً. يباع فارغاً لتسهيل النقل.",
    story: "Un indispensable du salon marocain, alliant confort et héritage nomade.",
    storyAr: "عنصر أساسي في الصالون المغربي، يجمع بين الراحة والتراث البدوي.",
    artisan: "Coopérative Beldi",
    artisanAr: "تعاونية بلدي",
    stockCount: 30
  }
];

export const BLOG_POSTS: BlogArticle[] = [
  {
    id: 1,
    title: "Les Secrets du Tannage Traditionnel",
    titleAr: "أسرار الدباغة التقليدية",
    excerpt: "Plongez au cœur des tanneries de Chouara à Fès, où le temps semble s'être arrêté au 11ème siècle.",
    excerptAr: "انغمس في قلب دار الدباغ شوارة بفاس، حيث يبدو أن الزمن قد توقف في القرن الحادي عشر.",
    content: "...",
    contentAr: "...",
    image: "blog-tannerie.jpg", // À placer dans /public/blog-tannerie.jpg
    author: "Zineb B.",
    authorAr: "زينب ب.",
    date: "12 Octobre 2024",
    dateAr: "12 أكتوبر 2024"
  }
];
