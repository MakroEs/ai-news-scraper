import newsData from '../../n8n-Haber-Sitesi.json';

export interface NewsItem {
    Id: number;
    Title: string;
    Description: string;
    "Source Name": string;
    Published_time: string;
    Date: string;
    Link: string;
    Image: string;
}

const normalizeUrl = (url: string) => {
    if (!url) return "";
    let normalized = url.trim();
    if (normalized.endsWith('/')) {
        normalized = normalized.slice(0, -1);
    }
    return normalized;
};

// Deduplication and initialization
const rawNews = newsData as NewsItem[];
const processedNews: NewsItem[] = [];
const seenLinks = new Set<string>();
const seenGeneralKeys = new Set<string>();

rawNews.forEach(item => {
    const link = normalizeUrl(item.Link);
    if (link) {
        if (!seenLinks.has(link)) {
            seenLinks.add(link);
            processedNews.push(item);
        }
    } else {
        // Dedupe by title+date if link is empty
        const generalKey = `${item.Title?.trim()}-${item.Date}`;
        if (!seenGeneralKeys.has(generalKey)) {
            seenGeneralKeys.add(generalKey);
            processedNews.push(item);
        }
    }
});

const allNews = processedNews;

export type AICategory =
    | 'Yapay Zekâ'
    | 'Ürün & Platformlar'
    | 'Donanım & Çipler'
    | 'Start-up & Yatırım'
    | 'Güvenlik & Gizlilik'
    | 'Regülasyon & Politika'
    | 'Araştırma & Bilim'
    | 'Uygulamalar'
    | 'Türkiye Gündemi'
    | 'Genel';

const CAT_KEYWORDS: Record<Exclude<AICategory, 'Genel'>, string[]> = {
    'Yapay Zekâ': ['ai', 'yapay zeka', 'llm', 'model', 'gpt', 'openai', 'claude', 'gemini', 'deep learning', 'makine öğrenimi', 'artificial intelligence'],
    'Ürün & Platformlar': ['google', 'microsoft', 'apple', 'meta', 'facebook', 'instagram', 'whatsapp', 'amazon', 'platform', 'servis', 'arayüz', 'özellik', 'web', 'browser'],
    'Donanım & Çipler': ['chip', 'çip', 'gpu', 'nvidia', 'intel', 'amd', 'donanım', 'hardware', 'asml', 'tsmc', 'yarı iletken', 'hbm', 'bellek'],
    'Start-up & Yatırım': ['startup', 'yatırım', 'fon', 'funding', 'unicorn', 'girişim', 'melek yatırım', 'halka arz', 'ipo', 'series a', 'vc', 'venture'],
    'Güvenlik & Gizlilik': ['güvenlik', 'security', 'gizlilik', 'privacy', 'hack', 'siber', 'cyber', 'şifreleme', 'encryption', 'veri ihlali', 'malware', 'fidye'],
    'Regülasyon & Politika': ['regülasyon', 'politika', 'yasa', 'kanun', 'hükümet', 'avrupa birliği', 'us', 'usa', 'regulation', 'ethics', 'etik', 'davacı', 'telif'],
    'Araştırma & Bilim': ['araştırma', 'bilim', 'science', 'research', 'paper', 'laboratuvar', 'deney', 'kuantum', 'quantum', 'dna', 'genetik'],
    'Uygulamalar': ['mobil', 'app', 'uygulama', 'web', 'ios', 'android', 'yazılım', 'software', 'apk', 'mağaza'],
    'Türkiye Gündemi': ['türkiye', 'turkey', 'tr', 'yerli', 'togg', 'baykar', 'aselsan', 'tübitak', 'istanbul', 'ankara']
};

const SYNONYMS: Record<string, string[]> = {
    'ai': ['yapay zeka', 'artificial intelligence', 'makine öğrenimi', 'llm'],
    'yapay zeka': ['ai', 'artificial intelligence', 'llm'],
    'çin': ['china', 'pekin', 'beijing', 'shanghai', 'xi jinping'],
    'crypto': ['kripto', 'bitcoin', 'btc', 'ethereum', 'eth', 'blockchain'],
    'abd': ['usa', 'us', 'america', 'amerika', 'washington'],
    'tr': ['türkiye', 'turkey', 'yerli'],
    'hardware': ['donanım', 'chip', 'çip', 'parça'],
};

// Turkish character normalization
const normalizeText = (text: string) => {
    return text
        .toLowerCase()
        .replace(/ğ/g, 'g')
        .replace(/ü/g, 'u')
        .replace(/ş/g, 's')
        .replace(/ı/g, 'i')
        .replace(/ö/g, 'o')
        .replace(/ç/g, 'c')
        .replace(/â/g, 'a')
        .replace(/î/g, 'i')
        .replace(/û/g, 'u');
};

export const matchesSearch = (item: NewsItem, query: string): boolean => {
    if (!query) return true;

    const normalizedQuery = normalizeText(query);
    const searchTerms = normalizedQuery.split(/\s+/).filter(t => t.length > 1);
    const content = normalizeText(item.Title + ' ' + item.Description + ' ' + item["Source Name"]);

    return searchTerms.every(term => {
        if (content.includes(term)) return true;
        const synonyms = SYNONYMS[term] || [];
        return synonyms.some(syn => normalizeText(syn).includes(term) || content.includes(normalizeText(syn)));
    });
};

export const getCategory = (item: NewsItem): AICategory => {
    const text = (item.Title + ' ' + item.Description).toLowerCase();
    let bestMatch: AICategory = 'Genel';
    let maxHits = 0;

    for (const [cat, keywords] of Object.entries(CAT_KEYWORDS)) {
        const hits = keywords.filter(kw => text.includes(kw.toLowerCase())).length;
        if (hits > maxHits) {
            maxHits = hits;
            bestMatch = cat as AICategory;
        }
    }
    return bestMatch;
};

export const getUniqueKey = (item: NewsItem, index: number): string => {
    const normalizedLink = normalizeUrl(item.Link) || 'nolink';
    const publishedTime = item.Published_time || item.Date || 'notime';
    const id = item.Id || 'noid';

    return `${normalizedLink}::${publishedTime}::${id}::${index}`;
};

// Mock Translation Helper for Headlines
export const getTranslatedTitle = (title: string, lng: string): string => {
    if (lng === 'tr') return title;

    // Comprehensive tech/business term and phrase mapping
    const mapping: Record<string, string> = {
        'Yapay Zeka': 'Artificial Intelligence',
        'Yapay Zekâ': 'Artificial Intelligence',
        'arkadaşınız değil': 'is not your friend',
        'arkadaşınız': 'friend',
        'arkadaş': 'friend',
        'Zeka': 'Intelligence',
        'Zekâ': 'Intelligence',
        'bilimsel araştırma': 'scientific research',
        'Scientific': 'Scientific',
        'ücretsiz': 'free',
        'Free': 'Free',
        'çalışma alanı': 'workspace',
        'Workspace': 'Workspace',
        'piyasaya sürdü': 'launched',
        'Launched': 'Launched',
        'kullanıma sundu': 'launched',
        'için': 'for',
        'yüzde 15\'ini': '15 percent of',
        'çalışanlarının': 'of its employees',
        'işten çıkaracak': 'to lay off',
        'test etti': 'tested',
        'desteklenen': 'powered by',
        'yüzünden': 'due to',
        'yazacağız': 'will rewrite',
        'yazdı': 'wrote',
        'getirme kararı aldı': 'decided to bring',
        'geliyor': 'is coming',
        'karşı karşıya': 'face to face',
        'mezarı kazıyor': 'digging its grave',
        'yol açacak': 'will cause',
        'nabzını tutun': 'keep your pulse',
        'son dakika': 'last minute',
        'ekonomi haberleri': 'economy news',
        'teknoloji dünyasının': 'of the tech world',
        'en çok konuşulan': 'the most talked about',
        'projelerinden biri': 'one of the projects',
        'haline geldi': 'became',
        'dönemi': 'era',
        'başlıyor': 'starting',
        'katıldı': 'attended',
        'yükseldi': 'rose',
        'altına girmeyin': 'do not enter',
        'açıkladı': 'announced',
        'verdi': 'gave',
        'yineledi': 'reiterated',
        'övdü': 'praised',
        'övgü': 'praise',
        'Haberleri': 'News',
        'Haber': 'News',
        'Yeni': 'New',
        'Eski': 'Old',
        'Gelişme': 'Development',
        'Sistem': 'System',
        'Türkiye': 'Turkey',
        'Çip': 'Chip',
        'Yatırım': 'Investment',
        'Dolar': 'Dollar',
        'Milyar': 'Billion',
        'Milyon': 'Million',
        'Borsa': 'Stock Exchange',
        'Ekonomi': 'Economy',
        'Teknoloji': 'Technology',
        'Bilimsel': 'Scientific',
        'Ordu': 'Army',
        'Milyarder': 'Billionaire',
        'Neden Oldu': 'Caused',
        'Hafta': 'Week',
        'Hisse': 'Stock',
        'Poliçe': 'Policy',
        'Eritiyor': 'Melting',
        'Ortaklığı': 'Partnership',
        'Uzay': 'Space',
        'Kararı': 'Decision',
        'Başladı': 'Started',
        'Çevirmen': 'Translator',
        'Gidiyor': 'Going',
        'İnsan': 'Human',
        'İş Birliği': 'Collaboration',
        'Artış': 'Increase',
        'Ajan': 'Agent',
        'Bulundu': 'Found',
        'Projesi': 'Project',
        'Ortaya Çıktı': 'Revealed',
        'Uyarı': 'Warning',
        'Fırtına': 'Storm',
        'Tahmin': 'Forecast',
        'Ortamında': 'Environment',
        'İvmesi': 'Momentum',
        'değil': 'not',
        'piyasa': 'market',
        'kurdu': 'established'
    };

    let translated = title;

    // Sort keys by length descending to handle phrases before single words
    const sortedKeys = Object.keys(mapping).sort((a, b) => b.length - a.length);

    sortedKeys.forEach(key => {
        const regex = new RegExp(key, 'gi');
        translated = translated.replace(regex, mapping[key]);
    });

    return translated;
};

export const formatDate = (dateStr: string): string => {
    if (!dateStr) return "";
    // Input format: "2026-01-27 20:47:08" or "2026-01-27"
    const [datePart] = dateStr.split(' ');
    const [year, month, day] = datePart.split('-');

    if (!year || !month || !day) return dateStr;

    return `${day}.${month}.${year}`;
};

export const getRelativeTime = (publishedTime: string, lng: string, t: any): string => {
    if (!publishedTime) return '';

    if (publishedTime === 'Az önce' || publishedTime === 'Just now') {
        return t('newsFeed.justNow');
    }

    const num = parseInt(publishedTime);
    if (isNaN(num)) return publishedTime;

    if (publishedTime.includes('saat')) {
        return t('newsFeed.hoursAgo', { count: num });
    }
    if (publishedTime.includes('dakika')) {
        return t('newsFeed.minutesAgo', { count: num });
    }
    if (publishedTime.includes('gün')) {
        return t('newsFeed.daysAgo', { count: num });
    }

    return publishedTime;
};

export const getAllNews = (): NewsItem[] => {
    return allNews;
};

export const getNewsById = (id: number): NewsItem | undefined => {
    return allNews.find(item => item.Id === id);
};

export const getGroupedNews = (): Record<AICategory, NewsItem[]> => {
    const groups: Record<string, NewsItem[]> = {};

    allNews.forEach(item => {
        const cat = getCategory(item);
        if (!groups[cat]) groups[cat] = [];
        groups[cat].push(item);
    });

    return groups as Record<AICategory, NewsItem[]>;
};
