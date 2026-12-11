import { brand, navItems } from "../../data/brand";
import { buildGeneralWhatsAppUrl } from "../../lib/whatsapp";
import { RevealText } from "../motion/RevealText";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  const year = new Date().getFullYear();
  const utilityLinks = [
    {
      id: "privacidade",
      label: "Política de privacidade",
      text: "O site direciona o atendimento para canais externos, como WhatsApp e Instagram. Não há coleta de dados por formulário nesta versão."
    },
    {
      id: "termos",
      label: "Termos",
      text: "Produtos, preços, tamanhos e disponibilidade devem ser confirmados diretamente com a Juli Modas antes da compra."
    },
    {
      id: "trocas",
      label: "Trocas e devoluções",
      text: "As condições de troca e devolução devem ser consultadas com a equipe da loja no momento do atendimento."
    },
    {
      id: "acessibilidade",
      label: "Acessibilidade",
      text: "O site possui foco visível, navegação por teclado, textos alternativos e suporte a redução de movimento."
    }
  ];

  return (
    <footer className="relative overflow-hidden bg-ink px-4 py-16 text-warm-white md:px-8 lg:px-16">
      <span className="pointer-events-none absolute -bottom-10 left-4 font-display text-[9rem] font-bold leading-none text-white/5 md:text-[16rem]">
        Juli
      </span>
      <div className="relative z-10 mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <RevealText>
          <BrandLogo className="text-white" />
          <h2 className="font-display text-6xl font-semibold leading-none">Juli Modas</h2>
          <p className="mt-5 max-w-sm text-white/72">Moda feminina em Porangaba, SP.</p>
          <p className="mt-8 text-white/82">Juli Modas. Moda que realça sua essência.</p>
          <p className="mt-6 text-sm text-white/55">
            © {year} {brand.name}. {brand.credit}.
          </p>
        </RevealText>

        <RevealText delay={0.08}>
          <h3 className="text-sm font-bold uppercase text-petal">Links</h3>
          <ul className="mt-5 space-y-3">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-white/74 no-underline transition hover:text-white">
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a href={brand.instagramUrl} target="_blank" rel="noreferrer" className="text-white/74 no-underline hover:text-white">
                Instagram
              </a>
            </li>
            <li>
              <a href={buildGeneralWhatsAppUrl()} target="_blank" rel="noreferrer" className="text-white/74 no-underline hover:text-white">
                WhatsApp
              </a>
            </li>
          </ul>
        </RevealText>

        <RevealText delay={0.14}>
          <h3 className="text-sm font-bold uppercase text-petal">Contato</h3>
          <address className="mt-5 not-italic text-white/74">
            <a href={buildGeneralWhatsAppUrl()} target="_blank" rel="noreferrer" className="text-white no-underline">
              {brand.whatsappDisplay}
            </a>
            <br />
            {brand.address.street} — {brand.address.district}
            <br />
            {brand.address.city} — {brand.address.state}
          </address>
          <div className="mt-8 flex flex-wrap gap-3 text-xs text-white/52">
            {utilityLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`} className="no-underline hover:text-white">
                {link.label}
              </a>
            ))}
          </div>
        </RevealText>
      </div>
      <div className="relative z-10 mx-auto mt-12 grid max-w-7xl gap-3 border-t border-white/10 pt-8 md:grid-cols-4">
        {utilityLinks.map((link) => (
          <section key={link.id} id={link.id} className="rounded-[18px] border border-white/10 p-4">
            <h3 className="text-sm font-bold text-white">{link.label}</h3>
            <p className="mt-3 text-xs leading-5 text-white/58">{link.text}</p>
          </section>
        ))}
      </div>
    </footer>
  );
}
