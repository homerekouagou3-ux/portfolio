import React, { useState, useEffect } from 'react';
import { Article, Category } from './types';
import { ARTICLES } from './constants';
import { 
  Menu, 
  X, 
  ChevronRight, 
  Linkedin, 
  Mail, 
  ArrowLeft, 
  FileText,
  Globe,
  Layout,
  Target,
  Search,
  Brain,
  MessageSquare,
  Star
} from 'lucide-react';

const WHATSAPP_LINK = "https://wa.me/33780932202";
const EMAIL = "homerekouagou3@gmail.com";
const LINKEDIN_LINK = "https://www.linkedin.com/in/hom%C3%A8re-kouagou-4426ab238?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app";

const WhatsAppIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);

type View = 'home' | 'about' | 'services' | 'portfolio' | 'contact' | 'article';

const Navbar: React.FC<{
  currentView: View;
  onNavigate: (view: View) => void;
}> = ({ currentView, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);

  const links: { label: string; view: View }[] = [
    { label: 'Accueil', view: 'home' },
    { label: 'Qui suis-je ?', view: 'about' },
    { label: 'Mes services', view: 'services' },
    { label: 'Portfolio', view: 'portfolio' },
    { label: 'Contact', view: 'contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-zinc-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-end">
        <div className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <button
              key={link.view}
              onClick={() => onNavigate(link.view)}
              className={`text-sm font-semibold uppercase tracking-widest transition-colors ${
                currentView === link.view ? 'text-royal-blue font-bold' : 'text-zinc-500 hover:text-royal-blue'
              }`}
            >
              {link.label}
            </button>
          ))}
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#25D366] text-white px-5 py-2.5 rounded-full text-sm font-bold hover:shadow-lg transition-all"
          >
            <WhatsAppIcon size={18} />
            WhatsApp
          </a>
        </div>

        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-b border-zinc-100 p-6 space-y-4">
          {links.map((link) => (
            <button
              key={link.view}
              onClick={() => {
                onNavigate(link.view);
                setIsOpen(false);
              }}
              className="block w-full text-left py-2 text-lg font-bold"
            >
              {link.label}
            </button>
          ))}
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-[#25D366] text-white py-4 rounded-xl font-bold"
          >
            <WhatsAppIcon size={20} />
            WhatsApp
          </a>
        </div>
      )}
    </nav>
  );
};

const Reviews: React.FC = () => {
  const reviews = [
    {
      name: "Marc D.",
      company: "SaaS Enterprise",
      text: "Grâce à Homère, nos conversions ont bondi de 22% en seulement 3 mois. Une expertise sémantique inégalée."
    },
    {
      name: "Julie R.",
      company: "E-commerce Mode",
      text: "Les fiches produits rédigées sont de vraies machines à vendre. Nos clients se sentent enfin compris."
    },
    {
      name: "Thomas L.",
      company: "Agence Web Lyon",
      text: "Un stratège qui comprend les enjeux business. Ses audits SEO sont d'une précision chirurgicale."
    },
    {
      name: "Sarah M.",
      company: "Startup Fintech",
      text: "Le storytelling pour notre SaaS a tout changé. Nous avons enfin une âme et une autorité réelle."
    },
    {
      name: "Kevin B.",
      company: "Commerce Local",
      text: "Premier sur Google Maps en 2 mois. Notre trafic en magasin a doublé. Merci Homère !"
    },
    {
      name: "Léa P.",
      company: "Blog High-Tech",
      text: "Le recyclage de contenu nous fait gagner 10h par semaine tout en triplant notre portée sociale."
    }
  ];

  const extendedReviews = [...reviews, ...reviews];

  return (
    <section className="py-24 bg-zinc-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <h2 className="text-4xl font-black uppercase tracking-tighter text-royal-blue">Ils m'ont fait confiance</h2>
      </div>
      <div className="flex w-full relative">
        <div className="flex gap-10 animate-scroll whitespace-nowrap px-6">
          {extendedReviews.map((review, idx) => (
            <div 
              key={idx} 
              className="w-[380px] min-w-[380px] bg-white p-10 rounded-[2.5rem] shadow-sm border border-zinc-100 flex flex-col gap-6 whitespace-normal"
            >
              <div>
                <h4 className="font-black text-zinc-900 text-xl mb-1">{review.name}</h4>
                <p className="text-xs text-zinc-400 font-bold uppercase tracking-[0.2em] mb-4">{review.company}</p>
                <div className="flex gap-1 text-yellow-400">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
              </div>
              <p className="text-zinc-600 italic leading-relaxed text-lg">"{review.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Home: React.FC<{ onStart: () => void }> = ({ onStart }) => (
  <section className="relative min-h-screen flex items-center px-6 home-bg">
    <div className="absolute inset-0 home-overlay"></div>
    <div className="relative max-w-6xl mx-auto z-10 w-full py-20">
      <div className="inline-block bg-royal-blue text-white text-[11px] font-black tracking-[0.4em] px-4 py-1.5 mb-10 uppercase rounded-sm">
        Stratège SEO & Contenu
      </div>
      <h1 className="text-6xl md:text-[9rem] font-black leading-[0.9] mb-12 tracking-tight text-zinc-900 drop-shadow-sm">
        L’autorité <br />
        <span className="text-royal-blue">par les mots.</span>
      </h1>
      <p className="text-2xl md:text-3xl text-zinc-700 max-w-3xl mb-16 font-medium leading-relaxed">
        Bâtissez une présence digitale <span className="text-royal-blue font-bold">inattaquable</span> grâce à une stratégie de contenu humaine, experte et orientée ROI.
      </p>
      <div className="flex flex-col sm:flex-row gap-8">
        <button 
          onClick={onStart}
          className="bg-royal-blue text-white px-12 py-6 rounded-full font-black text-xl hover:shadow-[0_20px_50px_rgba(0,35,149,0.3)] transition-all transform hover:-translate-y-1"
        >
          Voir le Portfolio
        </button>
        <a 
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-4 bg-white border-2 border-zinc-200 px-12 py-6 rounded-full font-black text-xl hover:bg-zinc-50 transition-all shadow-sm"
        >
          <WhatsAppIcon size={28} /> Me contacter
        </a>
      </div>
    </div>
  </section>
);

const About: React.FC = () => (
  <section className="pt-48 pb-24 px-6 animate-in fade-in slide-in-from-bottom-6 duration-1000">
    <div className="max-w-5xl mx-auto">
      <h2 className="text-5xl md:text-8xl font-black mb-16 uppercase tracking-tighter text-zinc-900">Qui suis-je ?</h2>
      <div className="text-2xl md:text-3xl text-zinc-500 font-medium leading-relaxed mb-16 border-l-8 border-royal-blue pl-12 italic">
        "Le web ne pardonne plus l'amateurisme. Google exige de l'Expérience, de l'Expertise, de l'Autorité et de la Confiance. Je suis là pour vous les donner."
      </div>
      <div className="grid md:grid-cols-2 gap-16 text-xl text-zinc-700 leading-relaxed">
        <p className="text-justify">
          Je m'appelle <strong>Homère</strong>. Je ne me contente pas d'écrire des textes ; je conçois des systèmes de conversion. Mon expertise réside dans la fusion entre la rigueur sémantique du SEO et la psychologie comportementale du copywriting.
        </p>
        <p className="text-justify">
          Dans un monde saturé par l'IA générative médiocre, je vous aide à vous démarquer en injectant de l'authenticité et de la valeur ajoutée réelle dans chaque phrase. Votre succès est ma seule métrique de performance.
        </p>
      </div>
    </div>
  </section>
);

const ServiceCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="bg-white border-2 border-zinc-50 p-12 rounded-[3rem] hover:border-royal-blue hover:shadow-3xl transition-all group flex flex-col h-full">
    <div className="text-royal-blue mb-10 group-hover:scale-110 transition-transform">{icon}</div>
    <h3 className="text-2xl font-black mb-6 uppercase tracking-tight">{title}</h3>
    <p className="text-zinc-500 text-lg leading-relaxed text-justify flex-1">{description}</p>
  </div>
);

const Services: React.FC = () => (
  <section className="pt-48 pb-24 px-6 bg-white">
    <div className="max-w-7xl mx-auto">
      <h2 className="text-5xl md:text-8xl font-black mb-24 uppercase tracking-tighter text-center">Mes services</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <ServiceCard 
          icon={<FileText size={56} />}
          title="Rédaction d'articles"
          description="Contenus optimisés pour l'algorithme E-E-A-T. Je crée des articles qui informent et positionnent votre marque comme une autorité incontestable."
        />
        <ServiceCard 
          icon={<Globe size={56} />}
          title="Rédaction de page web"
          description="Copywriting stratégique pour vos pages de services. Mon objectif : réduire le taux de rebond et transformer chaque visiteur en prospect."
        />
        <ServiceCard 
          icon={<Layout size={56} />}
          title="Intégration WordPress"
          description="De la plume au code. J'assure une intégration technique parfaite de vos contenus, optimisant chaque balise pour une performance SEO maximale."
        />
        <ServiceCard 
          icon={<MessageSquare size={56} />}
          title="Gestion de blog"
          description="Calendrier éditorial complet. Je m'occupe de la régularité et de la mise à jour stratégique de vos textes pour maintenir votre croissance."
        />
      </div>
    </div>
  </section>
);

const ArticleCard: React.FC<{
  article: Article;
  onClick: () => void;
}> = ({ article, onClick }) => (
  <div 
    onClick={onClick}
    className="group cursor-pointer bg-white border border-zinc-100 rounded-[2rem] overflow-hidden hover:shadow-2xl transition-all h-full flex flex-col"
  >
    <div className="h-72 overflow-hidden relative">
      <img 
        src={article.image} 
        alt={article.title} 
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
      />
      <div className="absolute top-6 left-6">
        <span className="bg-white/90 backdrop-blur-sm text-royal-blue px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
          {article.category.split(' ')[0]}
        </span>
      </div>
    </div>
    <div className="p-10 flex-1 flex flex-col">
      <h3 className="text-2xl font-black leading-tight mb-8 group-hover:text-royal-blue transition-colors">
        {article.title}
      </h3>
      <div className="mt-auto flex items-center gap-3 text-royal-blue font-bold text-sm uppercase tracking-[0.2em]">
        Explorer l'analyse <ChevronRight size={18} />
      </div>
    </div>
  </div>
);

const ArticleDetail: React.FC<{
  article: Article;
  onBack: () => void;
}> = ({ article, onBack }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleAnchorClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.tagName === 'A' && target.getAttribute('href')?.startsWith('#')) {
      e.preventDefault();
      const id = target.getAttribute('href')?.substring(1);
      const element = document.getElementById(id || '');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="pt-40 pb-32 px-6">
      <div className="max-w-4xl mx-auto">
        <button 
          onClick={onBack}
          className="flex items-center gap-3 text-zinc-400 hover:text-royal-blue mb-16 transition-colors font-bold uppercase tracking-[0.3em] text-[10px]"
        >
          <ArrowLeft size={18} /> Retour au portfolio
        </button>

        <header className="mb-20">
          <div className="text-royal-blue font-black uppercase tracking-[0.5em] text-xs mb-6">
            {article.category}
          </div>
          <h1 className="text-5xl md:text-7xl font-black leading-[1.1] mb-12 tracking-tight">
            {article.title}
          </h1>
        </header>

        <div className="mb-20 rounded-[3rem] overflow-hidden shadow-3xl ring-1 ring-zinc-100">
          <img src={article.image} alt={article.title} className="w-full h-auto" />
        </div>

        <article className="max-w-none">
          <div 
            className="article-body"
            onClick={handleAnchorClick}
            dangerouslySetInnerHTML={{ __html: article.content }}
          />
        </article>

        <footer className="mt-32 pt-20 border-t border-zinc-100">
          <div className="bg-royal-blue text-white p-16 rounded-[4rem]">
            <h4 className="text-4xl font-black mb-8 tracking-tight">Votre contenu mérite cette autorité.</h4>
            <p className="text-xl mb-12 opacity-80 font-medium">
              Ne laissez pas vos futurs clients à la concurrence par manque de relief éditorial.
            </p>
            <div className="flex flex-col md:flex-row gap-6">
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-4 bg-[#25D366] text-white px-10 py-5 rounded-2xl font-black text-lg hover:shadow-xl transition-all"
              >
                <WhatsAppIcon size={28} /> WhatsApp
              </a>
              <a 
                href={LINKEDIN_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-4 border-2 border-white/20 bg-white/5 text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-white/10 transition-all"
              >
                <Linkedin size={24} /> LinkedIn
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

const Portfolio: React.FC<{
  onSelectArticle: (a: Article) => void;
}> = ({ onSelectArticle }) => {
  const categories: { name: Category; icon: React.ReactNode }[] = [
    { name: 'STRATÉGIE BUSINESS & ROI', icon: <Target size={32} /> },
    { name: 'SEO MODERNE & IA', icon: <Search size={32} /> },
    { name: 'PSYCHOLOGIE DE VENTE & INFLUENCE', icon: <Brain size={32} /> },
  ];

  return (
    <section className="pt-48 pb-32 px-6 bg-zinc-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="mb-32 text-center">
          <h2 className="text-5xl md:text-9xl font-black mb-10 uppercase tracking-tighter text-zinc-900">Portfolio</h2>
          <p className="text-zinc-500 text-2xl font-medium max-w-3xl mx-auto leading-relaxed">Analyses de cas et stratégies appliquées.</p>
        </header>

        <div className="space-y-48">
          {categories.map(cat => (
            <div key={cat.name}>
              <div className="flex items-center gap-6 mb-16 pb-6 border-b-2 border-zinc-200">
                <span className="text-royal-blue">{cat.icon}</span>
                <h3 className="text-3xl font-black uppercase tracking-tight">{cat.name}</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                {ARTICLES.filter(a => a.category === cat.name).map(article => (
                  <ArticleCard 
                    key={article.id} 
                    article={article} 
                    onClick={() => onSelectArticle(article)} 
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact: React.FC = () => (
  <section className="py-48 px-6 min-h-screen flex flex-col justify-center bg-white">
    <div className="max-w-6xl mx-auto text-center w-full">
      <h2 className="text-6xl md:text-[10rem] font-black mb-12 uppercase tracking-tighter text-zinc-900">Contact</h2>
      <p className="text-2xl md:text-3xl text-zinc-400 font-medium mb-24 max-w-3xl mx-auto">
        Prêt à dominer votre secteur par la rédaction stratégique ?
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="bg-zinc-50 p-16 rounded-[4rem] flex flex-col items-center hover:bg-zinc-100 transition-all border border-transparent hover:border-zinc-200">
          <div className="bg-[#25D366] text-white p-6 rounded-[2rem] mb-10 shadow-lg">
            <WhatsAppIcon size={40} />
          </div>
          <h3 className="text-2xl font-black mb-4 uppercase">WhatsApp</h3>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="text-xl font-bold text-royal-blue hover:underline underline-offset-8">
            Démarrer le chat
          </a>
        </div>
        <div className="bg-zinc-50 p-16 rounded-[4rem] flex flex-col items-center hover:bg-zinc-100 transition-all border border-transparent hover:border-zinc-200">
          <div className="bg-royal-blue text-white p-6 rounded-[2rem] mb-10 shadow-lg">
            <Mail size={40} />
          </div>
          <h3 className="text-2xl font-black mb-4 uppercase">Email</h3>
          <a href={`mailto:${EMAIL}`} className="text-xl font-bold text-royal-blue hover:underline underline-offset-8 break-all">
            {EMAIL}
          </a>
        </div>
        <div className="bg-zinc-50 p-16 rounded-[4rem] flex flex-col items-center hover:bg-zinc-100 transition-all border border-transparent hover:border-zinc-200">
          <div className="bg-royal-blue text-white p-6 rounded-[2rem] mb-10 shadow-lg">
            <Linkedin size={40} />
          </div>
          <h3 className="text-2xl font-black mb-4 uppercase">LinkedIn</h3>
          <a href={LINKEDIN_LINK} target="_blank" rel="noopener noreferrer" className="text-xl font-bold text-royal-blue hover:underline underline-offset-8">
            Profil Officiel
          </a>
        </div>
      </div>
    </div>
  </section>
);

const App: React.FC = () => {
  const [view, setView] = useState<View>('home');
  const [currentArticle, setCurrentArticle] = useState<Article | null>(null);

  const handleNavigate = (v: View) => {
    setView(v);
    setCurrentArticle(null);
    window.scrollTo(0, 0);
  };

  const handleSelectArticle = (article: Article) => {
    setCurrentArticle(article);
    setView('article');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-white selection:bg-royal-blue selection:text-white">
      <Navbar currentView={view} onNavigate={handleNavigate} />
      
      <main>
        {view === 'home' && (
          <>
            <Home onStart={() => handleNavigate('portfolio')} />
            <Reviews />
          </>
        )}

        {view === 'about' && (
          <About />
        )}

        {view === 'services' && (
          <>
            <Services />
            <Reviews />
          </>
        )}

        {view === 'portfolio' && (
          <Portfolio onSelectArticle={handleSelectArticle} />
        )}

        {view === 'contact' && (
          <Contact />
        )}

        {view === 'article' && currentArticle && (
          <ArticleDetail 
            article={currentArticle} 
            onBack={() => setView('portfolio')} 
          />
        )}
      </main>

      <footer className="bg-white text-zinc-900 py-24 px-6 border-t border-zinc-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-16">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-black uppercase tracking-[0.2em] mb-4">Homère</h3>
            <p className="text-zinc-500 text-sm tracking-widest uppercase font-semibold">
              Stratégie de Contenu • SEO • Copywriting
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-10">
            {['home', 'about', 'services', 'portfolio', 'contact'].map((v) => (
              <button 
                key={v}
                onClick={() => handleNavigate(v as View)} 
                className="text-xs uppercase font-black text-zinc-400 hover:text-royal-blue transition-colors tracking-[0.3em]"
              >
                {v === 'home' ? 'Accueil' : v === 'about' ? 'À propos' : v === 'services' ? 'Services' : v === 'portfolio' ? 'Portfolio' : 'Contact'}
              </button>
            ))}
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-24 pt-10 border-t border-zinc-100 text-zinc-400 text-[10px] flex flex-col md:flex-row justify-between gap-6 font-bold uppercase tracking-[0.5em]">
          <p>© 2026 Homère. Tous droits réservés.</p>
          <p>L'autorité par les mots</p>
        </div>
      </footer>
    </div>
  );
};

export default App;