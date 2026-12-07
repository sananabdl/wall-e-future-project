import {
  AnalysisCardData,
  CharacterProfile,
  ComparisonPillar,
  NavItem,
  ProcessStageData,
  StoryBlockData,
} from '../types';

export const NAV_ITEMS: NavItem[] = [
  { id: 'ana-sayfa', label: 'Ana Sayfa' },
  { id: 'film-analizi', label: 'Film Analizi' },
  { id: 'karakterler', label: 'Karakterler' },
  { id: 'tasarim-yaklasimi', label: 'Tasarım Yaklaşımı' },
  { id: 'degerlendirme', label: 'Değerlendirme' },
  { id: 'sonuc', label: 'Sonuç' },
];

export const ANALYSIS_CARDS: AnalysisCardData[] = [
  {
    number: '01',
    title: 'ÇEVRESEL YIKIM',
    subtitle: 'Ekolojik Denge ve Atık Çağı',
    description:
      'İnsanlığın tüketim alışkanlıkları, atık yönetimi ve doğaya karşı sorumsuzluğu.',
    footnote:
      'Sınırsız üretim ve hız odaklı tüketim kültürü, yaşam alanlarını sessiz bir beton ve pas yığınına dönüştürür.',
    accent: 'sunset',
    imageKey: 'cardWaste',
  },
  {
    number: '02',
    title: 'TEKNOLOJİ VE İNSAN',
    subtitle: 'Konfor ve Pasifleşme Eşiği',
    description:
      'Teknolojinin hayatı kolaylaştırırken insanı nasıl pasifleştirebildiği.',
    footnote:
      'Her kararı otomasyona ve ekranlara devreden birey, fiziksel varlığıyla birlikte toplumsal temasını da kaybeder.',
    accent: 'orbital',
    imageKey: 'cardTech',
  },
  {
    number: '03',
    title: 'GELECEK VE SORUMLULUK',
    subtitle: 'Yeniden İnşa ve Etik Seçim',
    description:
      'İnsanlığın kendi geleceğini yeniden şekillendirme sorumluluğu.',
    footnote:
      'Teknoloji tek başına kurtarıcı değildir; yaşanabilir bir gezegen, bilinçli insan iradesi ve ortak sorumluluk gerektirir.',
    accent: 'organic',
    imageKey: 'cardHope',
  },
];

export const CHARACTERS: CharacterProfile[] = [
  {
    id: 'walle',
    name: 'WALL-E',
    classification: 'ATIK DÜZENLEME VE GÖZLEM BİRİMİ',
    tagline: 'Yalnızlık içinde anlam biriktiren ısrarlı bir tanık.',
    summary:
      'Terk edilmiş Dünya’da tek başına görevini sürdürürken yalnızca atıkları ayrıştırmaz; geride kalan insanlık izlerine merakla dokunur, küçük şeylerde değer görür ve empati kurar.',
    themes: ['Merak', 'Empati', 'Israr', 'Çevresel Sorumluluk'],
    accent: 'sunset',
    imageKey: 'charWalle',
  },
  {
    id: 'eve',
    name: 'EVE',
    classification: 'OTONOM KEŞİF VE ANALİZ PROBU',
    tagline: 'Hassas hedef odağından insani bağa uzanan ileri zekâ.',
    summary:
      'Yüksek teknolojili, doğrudan görev protokollerine bağlı ve hızlı karar veren bir otonom sistemdir. Yaşam belirtisi arayışı sırasında soğuk algoritmik disiplinin ötesinde koruyucu bir bilinç geliştirir.',
    themes: ['Yapay Zekâ', 'Görev Odaklı Davranış', 'İleri Robotik', 'Karar Verme'],
    accent: 'orbital',
    imageKey: 'charEve',
  },
];

export const COMPARISON_PILLARS: ComparisonPillar[] = [
  {
    label: '01 / YAPAY ZEKÂ',
    title: 'Algoritmik Keskinlik ve Öğrenme',
    description:
      'EVE’in veri tarama ve önceliklendirme mimarisi, çağdaş yapay zekâ modellerinin yüksek hızda örüntü tanıma ve hedefe odaklanma biçimini yansıtır.',
  },
  {
    label: '02 / OTONOM SİSTEMLER',
    title: 'Protokol ve Esneklik Gerilimi',
    description:
      'Otonom sistemler tanımlı kurallar içinde kusursuz işler; ancak beklenmedik ahlaki veya duygusal durumlarda yön tayini hâlâ derin bir sorgulama alanıdır.',
  },
  {
    label: '03 / İNSAN DUYGULARI',
    title: 'Bağ Kurma ve Anlam Arayışı',
    description:
      'WALL-E’nin konuşmaksızın sergilediği şefkat, merak ve bağlılık; teknolojinin soğuk işlevselliğine karşı insani duyguların dönüştürücü gücünü görünür kılar.',
  },
  {
    label: '04 / KARAR VERME',
    title: 'Veri Odaklılık ve Vicdani Muhakeme',
    description:
      'Sadece verimlilik odaklı kararlar sistemi ayakta tutabilir; fakat doğru yönü seçebilmek için etik sezgi, bağlam okuma ve eleştirel düşünme şarttır.',
  },
  {
    label: '05 / İNSAN SORUMLULUĞU',
    title: 'Aracın Değil, Kullanıcının İradesi',
    description:
      'Makineler insanlığın yarattığı krizin izlerini temizleyebilir ya da yaşam arayabilir; ancak dünyayı dönüştürme ve koruma sorumluluğu nihayetinde insana aittir.',
  },
];

export const STORY_BLOCKS: StoryBlockData[] = [
  {
    chapter: 'BÖLÜM 01',
    tag: 'ATIKLARLA KAPLI BİR DÜNYA',
    title: 'Sessizleşen Şehirlerin Gölgesinde',
    lead: 'Gökdelenlerle yarışan sıkıştırılmış atık kuleleri, sınırsız tüketimin unutulmuş anıtlarına dönüşür.',
    body: 'Film, ekolojik çöküşü abartılı felaket sahneleriyle değil, gündelik tüketim kalıntılarının dingin ama ürpertici yığınıyla anlatır. Turuncu toz bulutları altında kalan yeryüzü, bugünün tek kullanımlık alışkanlıklarının olası bir uzantısını gözler önüne serer.',
    atmosphere: 'waste',
    imageKey: 'storyWaste',
  },
  {
    chapter: 'BÖLÜM 02',
    tag: 'TEKNOLOJİ VE PASİF TÜKETİM',
    title: 'Ekranların Ardında Kaybolan Temas',
    lead: 'Her ihtiyacın anında karşılandığı kusursuz konfor, bireyin düşünme ve hareket etme refleksini köreltir.',
    body: 'Yüzen koltuklar, kesintisiz bildirimler ve yönlendirilmiş tüketim akışı; insanı kendi yaşamının öznesi olmaktan çıkarıp edilgen bir izleyiciye dönüştürür. Teknoloji yardımcı bir araç olmaktan çıkıp gerçekliğin önüne geçen bir perdeye evrilir.',
    atmosphere: 'tech',
    imageKey: 'storyPassive',
  },
  {
    chapter: 'BÖLÜM 03',
    tag: 'İNSAN VE DOĞA İLİŞKİSİ',
    title: 'Koparılan Bağın Yeniden Hatırlanması',
    lead: 'Topraktan, gökyüzünden ve mevsimlerden uzaklaşan bir uygarlık yalnızca çevreyi değil, kendi anlamını da yitirir.',
    body: 'Doğayla kurulan ilişki salt kaynak kullanımı değildir; kimlik, hafıza ve birlikte yaşama kültürüdür. İnsanlığın yeryüzüne dönüş arzusu, kaybedilen aidiyet duygusunun yeniden filizlenmesini simgeler.',
    atmosphere: 'nature',
    imageKey: 'storyNature',
  },
  {
    chapter: 'BÖLÜM 04',
    tag: 'BÜYÜYEN KÜÇÜK BİR BİTKİNİN UMUDU',
    title: 'Külün İçinden Doğan İlk Yeşil İz',
    lead: 'Paslanmış metalin ve kurumuş toprağın ortasında filizlenen tek bir bitki, tüm geleceğin ağırlığını taşır.',
    body: 'Anlatıdaki renk paleti, çorak turuncu ve karanlık metal grilerden canlı bir yeşile doğru kırıldığında yalnızca biyolojik bir yaşam değil; değişimin hâlâ mümkün olduğuna dair güçlü bir görsel manifesto ortaya çıkar.',
    atmosphere: 'hope',
    imageKey: 'storyPlant',
  },
];

export const PROCESS_STAGES: ProcessStageData[] = [
  {
    step: '01',
    title: 'FİLM ANALİZİ',
    summary:
      'Anlatı yapısının, görsel metaforların, ekolojik temaların ve karakter dinamiklerinin eleştirel biçimde çözümlenmesi.',
    focus: 'Gözlem & Eleştirel Okuma',
    iconName: 'film',
  },
  {
    step: '02',
    title: 'FİKİR GELİŞTİRME',
    summary:
      'Belirlenen toplumsal veya çevresel soruna yönelik temel mesajın, hedef kitlenin ve kavramsal tasarım yaklaşımının kurgulanması.',
    focus: 'Kavram & Strateji',
    iconName: 'lightbulb',
  },
  {
    step: '03',
    title: 'YAPAY ZEKÂ DESTEKLİ TASARIM',
    summary:
      'Üretken yapay zekâ araçlarının bir yardımcı ortak olarak sürece dahil edilmesi; görsel dil, prompt disiplini ve tasarımcı kontrolünün dengelenmesi.',
    focus: 'İnsan-Yapay Zekâ İş Birliği',
    iconName: 'sparkles',
  },
  {
    step: '04',
    title: 'HTML UYGULAMASI',
    summary:
      'Sosyal farkındalık odağında etkileşimli arayüz bileşenlerinin, kullanıcı deneyimi akışının ve bilgi aktarım mimarisinin geliştirilmesi.',
    focus: 'Etkileşim & Deneyim',
    iconName: 'code',
  },
  {
    step: '05',
    title: 'WEB SİTESİ',
    summary:
      'İçerik düzeni, tipografik hiyerarşi, duyarlı tasarım ve erişilebilirlik ilkeleriyle bütünleşik bir dijital yayın deneyimi oluşturulması.',
    focus: 'Hiyerarşi & Erişilebilirlik',
    iconName: 'globe',
  },
  {
    step: '06',
    title: 'FARKINDALIK VİDEOSU',
    summary:
      'Görsel-işitsel ritim, sinematik anlatım ve duygusal etki üzerinden izleyiciyi düşünmeye ve eyleme davet eden kapanış üretimi.',
    focus: 'Görsel-İşitsel Anlatım',
    iconName: 'clapperboard',
  },
];
