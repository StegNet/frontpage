import { org } from '@/content/organisation';
import { effective, policyVersion, type PolicyText } from './policy';
import {
  Box,
  Code,
  Facts,
  linkClass,
  List,
  Mail,
  Strong,
  Table,
} from '@/components/privacy/policy-parts';

const date = effective.hr;
const a = org.address;
// formattedAddress ends in "Croatia"; the Croatian text names the country in Croatian.
const address = `${a.street}, ${a.postalCode} ${a.city}, ${a.region}, Hrvatska`;

// Keep in step with en.tsx: same sections, same facts.
export const hr: PolicyText = {
  lang: 'hr',
  page: {
    title: 'Politika privatnosti — StegNet',
    description:
      'Kako Udruga za digitalne tehnologije StegNet obrađuje osobne podatke na stegnet.com i u e-pošti te kako kontaktirati našeg službenika za zaštitu podataka.',
  },
  badge: 'Privatnost',
  title: 'Politika privatnosti',
  meta: `Verzija ${policyVersion} · Na snazi od ${date}`,
  contents: 'Sadržaj',
  other: { href: '/privacy', label: 'English version', lang: 'en' },
  sections: [
    {
      id: 'who-we-are',
      title: 'Tko smo mi',
      body: (
        <>
          <p>
            Voditelj obrade vaših osobnih podataka je {org.legalName} (
            {org.alternateName}), neprofitna udruga registrirana u Republici
            Hrvatskoj.
          </p>
          <Facts
            rows={[
              { label: 'Sjedište', value: address },
              {
                label: 'OIB',
                value: <span className="font-mono">{org.oib}</span>,
              },
              {
                label: 'Registarski broj',
                value: (
                  <>
                    <span className="font-mono">{org.registryNumber}</span>{' '}
                    (Registar udruga Republike Hrvatske)
                  </>
                ),
              },
              { label: 'Opći kontakt', value: <Mail to={org.policyEmail} /> },
              {
                label: 'Službenik za zaštitu podataka',
                value: (
                  <>
                    {org.dpo.name}, <Mail to={org.dpo.policyEmail} />
                  </>
                ),
              },
            ]}
          />
          <p>
            Za sve što se tiče vaših osobnih podataka obratite se našem
            službeniku za zaštitu podataka. Možete pisati i na adresu sjedišta,
            s naznakom &bdquo;Za službenika za zaštitu podataka&ldquo;.
          </p>
        </>
      ),
    },
    {
      id: 'scope',
      title: 'Na što se odnosi ova politika',
      body: (
        <>
          <p>
            Ova politika objašnjava kako obrađujemo osobne podatke kada
            posjetite stegnet.com ili nam pišete e-poštom. Primjenjuje se u
            skladu s Općom uredbom o zaštiti podataka (Uredba (EU) 2016/679,
            GDPR), Zakonom o provedbi Opće uredbe o zaštiti podataka (NN 42/18)
            i Zakonom o elektroničkim komunikacijama (ZEK, NN 76/22, 14/24,
            45/26).
          </p>
          <p>
            Internetska stranica nema korisničke račune, obrasce za prijavu ni
            newsletter. Članovi udruge dobivaju zasebnu obavijest o tome kako
            vodimo evidenciju članova.
          </p>
          <p>
            Ova je politika objavljena na hrvatskom i engleskom jeziku. Ako se
            verzije razlikuju, mjerodavna je hrvatska verzija.
          </p>
        </>
      ),
    },
    {
      id: 'what-we-collect',
      title: 'Koje podatke prikupljamo, zašto i na kojoj pravnoj osnovi',
      body: (
        <>
          <p>
            Prikupljamo samo ono što nam je potrebno za rad internetske stranice
            i odgovaranje na vaše poruke. Ne prodajemo podatke, ne prikazujemo
            oglase, ne izrađujemo profile i ne donosimo automatizirane odluke o
            vama.
          </p>
          <Table
            caption="Svrhe, osobni podaci i pravne osnove"
            head={['Svrha', 'Osobni podaci', 'Pravna osnova']}
            minWidth="min-w-[40rem]"
            rows={[
              [
                'Isporuka internetske stranice i zaštita od napada',
                'IP adresa, vrsta preglednika i uređaja, zatražena stranica, vrijeme, stranica s koje dolazite; izvješća kada se stranica ne uspije učitati',
                'Legitimni interes, čl. 6. st. 1. t. (f) GDPR-a: ispravna i sigurna internetska stranica',
              ],
              [
                'Pronalaženje i ispravljanje pogrešaka i sporih stranica, samo uz vašu privolu',
                'Adresa stranice, poruke o pogreškama, preglednik, operacijski sustav, vrijeme učitavanja stranica i približna lokacija (država i grad) određena iz vaše IP adrese. Sama IP adresa ne pohranjuje se.',
                'Privola, čl. 6. st. 1. t. (a) GDPR-a i čl. 43. st. 4. ZEK-a',
              ],
              [
                'Snimka posjeta (session replay), samo uz vašu privolu',
                'Klikovi, pomicanje i promjene stranica tijekom posjeta; sav je tekst prikriven, a slike blokirane u vašem pregledniku prije slanja',
                'Privola, čl. 6. st. 1. t. (a) GDPR-a i čl. 43. st. 4. ZEK-a',
              ],
              [
                'Odgovaranje na vašu e-poštu (članstvo, suradnja, opća pitanja)',
                'Adresa e-pošte, ime, poruka i sve što priložite',
                'Legitimni interes, čl. 6. st. 1. t. (f) GDPR-a; za upite o članstvu radnje na vaš zahtjev prije učlanjenja, čl. 6. st. 1. t. (b) GDPR-a',
              ],
              [
                'Obrada prijava sigurnosnih propusta',
                'Vaši kontaktni podaci i prijava',
                'Legitimni interes, čl. 6. st. 1. t. (f) GDPR-a: sigurnost naših sustava',
              ],
              [
                'Računi, donacije i službena korespondencija',
                'Ime, kontaktni podaci i podaci za naplatu',
                'Pravna obveza, čl. 6. st. 1. t. (c) GDPR-a: hrvatski propisi o računovodstvu neprofitnih organizacija',
              ],
            ]}
          />
          <p>
            Ništa neobavezno ne pokreće se dok ne pristanete, a odbijanje ni na
            koji način ne ograničava korištenje stranice. Kada se oslanjamo na
            legitimni interes, u svakom trenutku možete uložiti prigovor (vidi{' '}
            <a href="#rights" className={linkClass}>
              odjeljak 8
            </a>
            ). Slanje e-pošte je dobrovoljno; vašu adresu trebamo samo da bismo
            vam odgovorili.
          </p>
          <p>
            Ako imate manje od 16 godina, prije pristanka na neobavezne stavke
            pitajte roditelja ili skrbnika: u Hrvatskoj privola djeteta za
            internetske usluge vrijedi tek od 16. godine (čl. 8. GDPR-a i čl.
            19. Zakona o provedbi Opće uredbe o zaštiti podataka).
          </p>
        </>
      ),
    },
    {
      id: 'cookies',
      title: 'Kolačići i pohrana u pregledniku',
      body: (
        <>
          <p>
            Ne koristimo kolačiće za oglašavanje ni praćenje. U vašem
            pregledniku pohranjuju se samo niže navedene stavke.
          </p>
          <Table
            caption="Stavke pohranjene u vašem pregledniku"
            head={[
              'Naziv',
              'Postavlja',
              'Čemu služi',
              'Trajanje',
              'Potrebna privola',
            ]}
            minWidth="min-w-[44rem]"
            rows={[
              [
                <>
                  <Code>theme</Code> (lokalna pohrana)
                </>,
                'StegNet',
                'Pamti jeste li odabrali svijetli ili tamni prikaz. Nikada se ne šalje nama.',
                'Dok je ne izbrišete',
                'Ne, služi samo onome što ste zatražili',
              ],
              [
                <>
                  <Code>privacy-choices</Code> (lokalna pohrana)
                </>,
                'StegNet',
                'Pamti vaše postavke privatnosti kako vas ne bismo ponovno pitali. Nikada se ne šalje nama.',
                'Dok je ne izbrišete ili promijenite',
                'Ne, samo pamti vaš izbor',
              ],
              [
                <>
                  <Code>__cf_bm</Code>, <Code>cf_clearance</Code> (kolačići)
                </>,
                'Cloudflare',
                'Postavljaju se uz kratku provjeru u pregledniku kako bi se razlikovali ljudi od botova i blokirali napadi',
                '30 minuta od vaše posljednje aktivnosti (zadano)',
                'Ne, nužno za sigurnost',
              ],
              [
                <>
                  <Code>sentryReplaySession</Code> (pohrana sesije)
                </>,
                'Sentry',
                'Povezuje stranice jednog posjeta u jednu snimku',
                'Dok ne zatvorite karticu',
                'Da, postavlja se tek nakon vašeg pristanka',
              ],
            ]}
          />
          <p>
            Sentryjevo praćenje pogrešaka i performansi ne pohranjuje ništa u
            vašem pregledniku, ali njegova skripta čita podatke o vašem
            pregledniku i uređaju, pa i ono radi samo uz vašu privolu. Svoje
            odabire možete u svakom trenutku promijeniti putem poveznice{' '}
            <Strong>Privacy settings</Strong> (postavke privatnosti) na dnu
            svake stranice.
          </p>
          <p>
            Fontovi se poslužuju s našeg poslužitelja, pa se učitavanjem
            stranice ništa ne šalje Googleu ni drugim servisima za fontove.
            Pohranjene stavke možete u svakom trenutku izbrisati u postavkama
            preglednika.
          </p>
        </>
      ),
    },
    {
      id: 'recipients',
      title: 'Tko prima vaše podatke',
      body: (
        <>
          <p>
            Sljedeći pružatelji usluga obrađuju podatke za nas kao izvršitelji
            obrade, na temelju ugovora o obradi podataka i isključivo prema
            našim uputama.
          </p>
          <Table
            caption="Pružatelji usluga"
            head={['Pružatelj', 'Uloga', 'Gdje se podaci pohranjuju']}
            minWidth="min-w-[36rem]"
            rows={[
              [
                'Cloudflare, Inc.',
                'Isporuka sadržaja, zaštita od DDoS napada i botova, prikrivanje adresa e-pošte',
                'Globalna mreža; tvrtka sa sjedištem u SAD-u',
              ],
              [
                'Functional Software, Inc. (Sentry)',
                'Praćenje pogrešaka i performansi te snimke posjeta, samo uz vašu privolu',
                'Podatkovna regija EU (Njemačka); tvrtka sa sjedištem u SAD-u',
              ],
              [
                'Google Cloud EMEA Limited (Google Workspace)',
                'E-pošta za sve adrese @stegnet.com',
                'Googleovi podatkovni centri u EU-u i drugdje; matično društvo Google LLC ima sjedište u SAD-u',
              ],
            ]}
          />
          <p>
            Unutar udruge vaše poruke vide samo članovi vodstva udruge kojima su
            potrebne za njihovu ulogu. Podatke otkrivamo tijelima vlasti samo
            kada to zahtijeva zakon.
          </p>
        </>
      ),
    },
    {
      id: 'transfers',
      title: 'Prijenos izvan EU-a',
      body: (
        <p>
          Cloudflare i Sentry američke su tvrtke, a Google Cloud EMEA pripada
          američkoj grupi Google LLC, pa se podacima može pristupiti iz SAD-a i
          kada su pohranjeni u EU-u. Sva su tri pružatelja certificirana u
          okviru Okvira za privatnost podataka EU-a i SAD-a, na kojem se ti
          prijenosi temelje (čl. 45. GDPR-a). Njihovi ugovori o obradi podataka
          sadrže i standardne ugovorne klauzule Europske komisije (čl. 46. st.
          2. t. (c) GDPR-a) kao rezervnu zaštitu. Kopiju odgovarajućih zaštitnih
          mjera možete zatražiti od našeg službenika za zaštitu podataka.
        </p>
      ),
    },
    {
      id: 'retention',
      title: 'Koliko dugo čuvamo podatke',
      body: (
        <>
          <p>
            Podatke brišemo kada se ispuni svrha, osim ako zakon ne zahtijeva
            dulje čuvanje.
          </p>
          <Table
            caption="Rokovi čuvanja"
            head={['Podaci', 'Rok čuvanja']}
            rows={[
              ['Zapisi poslužitelja i sigurnosni zapisi', '30 dana'],
              [
                'Izvješća o pogreškama i performansama (Sentry)',
                'Najviše 90 dana',
              ],
              [
                'Snimke posjeta, ako ste pristali',
                'Najviše 90 dana (Sentry ne dopušta kraći rok)',
              ],
              [
                'Opća e-pošta i prijave sigurnosnih propusta',
                '12 mjeseci nakon zatvaranja predmeta',
              ],
              [
                'Računi, donacije i računovodstvena evidencija',
                'Najmanje 11 godina za isprave na temelju kojih su podaci uneseni u dnevnik, glavnu knjigu ili knjigu primitaka i izdataka; najmanje 7 godina za isprave unesene samo u pomoćne knjige te za knjigu blagajne, knjige ulaznih i izlaznih računa i popis dugotrajne nefinancijske imovine; trajno za godišnje financijske izvještaje. Rokovi teku od isteka poslovne godine (Zakon o financijskom poslovanju i računovodstvu neprofitnih organizacija, NN 121/14, 114/22, čl. 16., 18. i 30.)',
              ],
            ]}
          />
        </>
      ),
    },
    {
      id: 'rights',
      title: 'Vaša prava',
      body: (
        <>
          <p>
            Ova prava možete ostvariti besplatno, slanjem e-pošte na{' '}
            <Mail to={org.dpo.email} />. Odgovaramo u roku od mjesec dana. Kod
            složenih ili brojnih zahtjeva rok možemo produljiti za najviše još
            dva mjeseca, o čemu ćemo vas s razlozima obavijestiti u prvom
            mjesecu (čl. 12. st. 3. GDPR-a). Prije toga možemo zatražiti potvrdu
            vašeg identiteta.
          </p>
          <List
            items={[
              <>
                <Strong>Pristup (čl. 15.):</Strong> dobiti kopiju podataka koje
                o vama imamo.
              </>,
              <>
                <Strong>Ispravak (čl. 16.):</Strong> ispraviti netočne podatke.
              </>,
              <>
                <Strong>Brisanje (čl. 17.):</Strong> izbrisati vaše podatke kada
                nam više nisu potrebni ili kada povučete privolu.
              </>,
              <>
                <Strong>Ograničenje obrade (čl. 18.):</Strong> privremeno
                obustaviti upotrebu vaših podataka dok se spor ne riješi.
              </>,
              <>
                <Strong>Prenosivost (čl. 20.):</Strong> dobiti podatke koje ste
                nam dali u strojno čitljivom obliku.
              </>,
              <>
                <Strong>Prigovor (čl. 21.):</Strong> uložiti prigovor na obradu
                koja se temelji na našem legitimnom interesu.
              </>,
              <>
                <Strong>Povlačenje privole (čl. 7. st. 3.):</Strong> u svakom
                trenutku, jednako lako kao što ste je dali, putem poveznice{' '}
                <Strong>Privacy settings</Strong> na dnu svake stranice. Obrada
                prije povlačenja ostaje zakonita.
              </>,
            ]}
          />
        </>
      ),
    },
    {
      id: 'complaints',
      title: 'Pritužbe',
      body: (
        <>
          <p>
            Ako smatrate da smo pogrešno postupili s vašim podacima, molimo vas
            da se najprije obratite našem službeniku za zaštitu podataka kako
            bismo to ispravili. Imate i pravo podnijeti pritužbu nadzornom
            tijelu, posebno u državi članici EU-a u kojoj živite ili radite ili
            u kojoj je došlo do povrede (čl. 77. GDPR-a). U Hrvatskoj je to:
          </p>
          <Box>
            <address className="not-italic">
              <p className="font-medium text-foreground">
                Agencija za zaštitu osobnih podataka (AZOP)
              </p>
              <p>Ulica Metela Ožegovića 16, 10000 Zagreb, Hrvatska</p>
              <p className="mt-2">
                <Mail to="azop@azop.hr" /> &middot;{' '}
                <a href="tel:+38514609000" className={linkClass}>
                  +385 1 4609 000
                </a>{' '}
                &middot;{' '}
                <a href="https://azop.hr" className={linkClass}>
                  azop.hr
                </a>
              </p>
            </address>
          </Box>
        </>
      ),
    },
    {
      id: 'security',
      title: 'Sigurnost, vanjske poveznice i izmjene',
      body: (
        <>
          <p>
            Stranica se poslužuje isključivo putem HTTPS-a, radi kao statična
            stranica bez baze podataka i šalje sigurnosna zaglavlja koja
            blokiraju uobičajene napade. Pristup našim računima kod pružatelja
            usluga ograničen je na vodstvo udruge.
          </p>
          <p>
            Stranica sadrži poveznice na Google Maps i GitHub. Kada ih otvorite,
            primjenjuju se njihova pravila privatnosti.
          </p>
          <p>
            Ovu ćemo politiku ažurirati kada se promijeni naša obrada podataka i
            na vrhu prikazati novi datum. Ako promjena utječe na ono na što ste
            pristali, ponovno ćemo vas pitati. Verzija {policyVersion}, na snazi
            od {date}.
          </p>
        </>
      ),
    },
  ],
};
