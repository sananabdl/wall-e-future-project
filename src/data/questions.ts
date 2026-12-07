import { EvaluationQuestion } from '../types';

export const EVALUATION_QUESTIONS: EvaluationQuestion[] = [
  {
    id: 1,
    code: 'SORU 01',
    category: 'Çevresel Kriz ve Toplumsal Yansımalar',
    text: "Filmde Dünya'nın yaşanamaz hâle gelmesine neden olan temel sorunlar nelerdir? Bu sorunların günümüz dünyasındaki karşılıklarını ve toplumsal sonuçlarını nasıl değerlendiriyorsunuz?",
    reflectionHint:
      'Tüketim kültürü, atık krizi, kaynak kullanımı ve günümüzdeki toplumsal etkiler üzerine kendi gözlemlerinizi yazınız.',
  },
  {
    id: 2,
    code: 'SORU 02',
    category: 'Teknoloji ve İnsan İlişkisi',
    text: 'Filmde insanların teknolojiyle kurduğu ilişkiyi nasıl yorumluyorsunuz? Teknoloji insan yaşamını kolaylaştırırken hangi noktalarda insanı pasifleştiren bir unsura dönüşmektedir?',
    reflectionHint:
      'Konfor, ekran bağımlılığı, otomasyon ve bireysel irade arasındaki dengeye dair kendi yorumunuzu paylaşınız.',
  },
  {
    id: 3,
    code: 'SORU 03',
    category: 'Yapay Zekâ ve Robotik',
    text: 'WALL-E ve EVE karakterlerini yapay zekâ ve robotik teknolojiler açısından değerlendiriniz. Bu karakterlerin davranışları, görevleri ve karar verme biçimleri günümüzdeki yapay zekâ uygulamalarıyla nasıl ilişkilendirilebilir?',
    reflectionHint:
      'Otonom sistemler, görev öncelikleri, öğrenme ve günümüz yapay zekâ sistemleriyle benzerlik/farklılıkları değerlendiriniz.',
  },
  {
    id: 4,
    code: 'SORU 04',
    category: 'Görsel Anlatım ve Atmosfer',
    text: 'Filmde çevresel sorunlar ve teknoloji bağımlılığı hangi görsel anlatım yöntemleriyle aktarılmıştır? Renk, mekân, karakter tasarımı ve görsel atmosferin izleyici üzerindeki etkisini değerlendiriniz.',
    reflectionHint:
      'Renk kontrastları, mekân ölçeği, ışık kullanımı ve karakter biçimlerinin oluşturduğu etkiyi analiz ediniz.',
  },
  {
    id: 5,
    code: 'SORU 05',
    category: 'Sözsüz İletişim ve Hikâye Anlatımı',
    text: 'WALL-E karakterinin neredeyse hiç konuşmadan izleyiciyle duygusal bir bağ kurabilmesini görsel iletişim ve hikâye anlatımı açısından nasıl açıklarsınız?',
    reflectionHint:
      'Beden dili, bakış yönü, ses tasarımı, ritim ve görsel metaforların duygusal aktarımı nasıl sağladığını açıklayınız.',
  },
  {
    id: 6,
    code: 'SORU 06',
    category: 'Sosyal Farkındalık Tasarımı',
    text: 'Bir görsel iletişim tasarımcısı olarak filmde ele alınan toplumsal veya çevresel sorunlardan hangisine yönelik bir sosyal farkındalık projesi geliştirmek isterdiniz? Projenizin temel mesajını, hedef kitlesini ve iletişim yöntemini açıklayınız.',
    reflectionHint:
      'Seçtiğiniz odak sorunu, ana mesajı, hedef kitle özelliklerini ve kullanacağınız iletişim mecralarını tanımlayınız.',
  },
  {
    id: 7,
    code: 'SORU 07',
    category: 'HTML Uygulaması Değerlendirmesi',
    text: 'Ders kapsamında geliştirdiğiniz yapay zekâ destekli HTML uygulamasını sosyal farkındalık oluşturma amacı, etkileşim tasarımı, kullanıcı deneyimi ve bilgi aktarımı açısından değerlendiriniz. Uygulamanızın hedef kitlesine nasıl bir katkı sağlamasını amaçladınız?',
    reflectionHint:
      'Kendi geliştirdiğiniz HTML uygulamasındaki etkileşim kararlarını ve kullanıcı deneyimi hedeflerinizi açıklayınız.',
  },
  {
    id: 8,
    code: 'SORU 08',
    category: 'Web Sitesi Tasarım Kararları',
    text: 'Geliştirdiğiniz yapay zekâ destekli web sitesinin sosyal farkındalık mesajını aktarma biçimini değerlendiriniz. İçerik düzeni, görsel hiyerarşi, tasarım dili ve erişilebilirlik açısından hangi kararları aldınız?',
    reflectionHint:
      'Tipografi, düzen, renk, erişilebilirlik ve mesaj hiyerarşisi konusunda verdiğiniz özgün tasarım kararlarını anlatınız.',
  },
  {
    id: 9,
    code: 'SORU 09',
    category: 'Yapay Zekâ Süreci ve Tasarımcı Rolü',
    text: 'HTML uygulaması ve web sitesi üretim sürecinde yapay zekâ araçlarından nasıl yararlandınız? Yapay zekânın katkılarını, sınırlılıklarını ve kendi tasarım kararlarınızın üretim sürecindeki rolünü açıklayınız.',
    reflectionHint:
      'Yapay zekânın güçlü yönlerini, karşılaştığınız sınırları ve tasarımcı olarak yaptığınız yönlendirmeleri değerlendiriniz.',
  },
  {
    id: 10,
    code: 'SORU 10',
    category: 'Sosyal Farkındalık Videosu',
    text: 'WALL-E filminden ve dönem boyunca gerçekleştirdiğiniz projelerden hareketle hazırladığınız yapay zekâ destekli sosyal farkındalık videosunu değerlendiriniz. Videonuzun temel mesajını, hedef kitlesini ve toplumsal farkındalık oluşturma potansiyelini açıklayınız. Filmdeki hangi düşünce, tema veya görsel anlatım unsurlarından yararlandınız? Yapay zekâ üretim sürecinde nasıl bir rol üstlendi?',
    reflectionHint:
      'Video kurgunuzun mesajını, filmden esinlenen görsel/düşünsel öğeleri ve yapay zekânın üretimdeki rolünü değerlendiriniz.',
  },
];
