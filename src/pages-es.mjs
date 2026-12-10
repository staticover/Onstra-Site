// Spanish pages (US Spanish, usted form). Drafted for a fluent review before launch, see plans/spanish-review-notes.md.
import { SITE } from './config.mjs';
import { leadFormEs, faq, faqSchema, icon, tel, book, reviewsBlockEs, ES_TRUST } from './layout.mjs';

const photoEs = (w, h, sizes) => `<picture><source type="image/avif" srcset="/assets/img/christopher-nieves-320.avif 320w, /assets/img/christopher-nieves-640.avif 640w" sizes="${sizes}"><source type="image/webp" srcset="/assets/img/christopher-nieves-320.webp 320w, /assets/img/christopher-nieves-640.webp 640w" sizes="${sizes}"><img src="/assets/img/christopher-nieves-640.webp" width="${w}" height="${h}" alt="Christopher Nieves, fundador de Onstra" loading="lazy" decoding="async"></picture>`;
const smallPhotoEs = `<picture><source type="image/avif" srcset="/assets/img/christopher-nieves-160.avif"><img src="/assets/img/christopher-nieves-160.webp" width="80" height="84" alt="Christopher Nieves, fundador de Onstra" loading="lazy" decoding="async"></picture>`;

const CONTRACT = 'No hay contratos a largo plazo más allá de un mínimo de 3 meses, que nos da una ventana justa de 90 días para ver resultados. Después es mes a mes. Usted avisa con 1 mes (30 días) de anticipación antes de cancelar.';
const COST = 'Cada plan tiene una tarifa mensual fija, nunca un porcentaje de la inversión en anuncios. Cuando los anuncios pagados forman parte del plan, la inversión publicitaria (al menos $1,000 al mes) va directo a Google o a Meta, en su propia cuenta.';
const WHERE = 'Estamos en Clayton, en el condado de Johnston, Carolina del Norte. Este es nuestro mercado local y trabajamos con empresas de HVAC en todo el estado y en todo el país. Si usted está cerca, nos podemos reunir en persona. En los demás lugares trabajamos por teléfono y por videollamada.';

const guaranteeEs = (dark = true) => `<section class="${dark ? 'dark' : 'bg-grey'}" id="garantia" aria-labelledby="g-h"><div class="wrap split">
<div><span class="eyebrow">Nuestra garantía</span><h2 id="g-h">Ponemos nuestra tarifa en juego, no la suya.</h2>
<p class="promise">Al menos un trabajo agendado en sus primeros 30 días, o el segundo mes de administración es gratis.</p>
<p class="lead">Aplica a los planes que incluyen anuncios pagados (Google Ads, Anuncios de Servicios Locales o anuncios en Meta) con una inversión publicitaria de al menos $1,000 al mes. Nos parece justo que una agencia comparta el riesgo cuando usted está probando algo nuevo.</p></div>
<ul class="terms">
<li><strong>Cuándo empieza a contar el tiempo:</strong> el día en que sus anuncios salen al aire, no el día en que usted firma.</li>
<li><strong>Qué cuenta como trabajo agendado:</strong> el trabajo está en su calendario, su técnico va y el trabajo se hace. Una llamada o un formulario por sí solos no cuentan.</li>
<li><strong>Qué cubre:</strong> nuestra tarifa de administración del segundo mes. La inversión en anuncios va directo a las plataformas de anuncios, así que no es algo que podamos reembolsar.</li>
<li><strong>Qué necesitamos de usted:</strong> al menos $1,000 al mes en inversión publicitaria activa durante los 30 días completos, y alguien que conteste (o devuelva pronto) las llamadas.</li>
</ul></div></section>`;

const homeFaq = [
  ['¿Qué tan rápido empiezan a llegar las llamadas?', 'Los anuncios pagados pueden empezar a traer llamadas poco después de salir al aire, normalmente de 5 a 7 días hábiles después del inicio. El SEO y el trabajo en el Perfil de Empresa de Google tardan más en dar resultados. En la primera llamada le damos expectativas honestas para su mercado.'],
  ['¿Cuánto cuesta?', COST],
  ['¿Hay contrato?', CONTRACT],
  ['¿Quién es dueño de las cuentas de anuncios?', 'Usted. Sus cuentas de Google Ads, de Anuncios de Servicios Locales y de Meta están a su nombre. Si algún día se va, las cuentas, las campañas y los datos se quedan con usted.'],
  ['¿Los clientes potenciales se comparten con otros contratistas?', 'No. Los anuncios salen con el nombre de su empresa y las llamadas van directo a su teléfono. Nadie más las recibe.'],
  ['¿Dónde trabajan?', WHERE],
];

const ABOUT_ES = `<p>Onstra fue fundada por Christopher Nieves, quien ha estado creando negocios desde los 13 años. Algunos funcionaron y otros no, y de cada uno aprendió algo. Después de años en trabajos manuales y en ventas, entendió lo duro que trabajan los dueños de negocios y lo que hace falta para ganarse su confianza.</p>
<p>Por eso existe Onstra: para quitarle el marketing de encima al dueño del negocio. Miramos todo su negocio y escogemos la mezcla correcta, ya sea SEO, anuncios pagados u oportunidades más allá de lo digital, como socios locales de publicidad.</p>
<p>Somos una empresa basada en la fe, y eso influye en cómo trabajamos. Somos honestos aun cuando nos cueste la venta. Si un servicio no le va a ayudar a su negocio, se lo decimos. Tratamos su negocio como si fuera nuestro.</p>
<p>Simplificamos el crecimiento de las empresas de servicios del hogar, para que usted pueda dedicarse a dirigir su negocio.</p>`;

const serviceSchema = (name) => ({ '@type': 'Service', name, serviceType: 'Marketing para empresas de HVAC', provider: { '@id': `${SITE.origin}/#business` }, areaServed: [{ '@type': 'State', name: 'North Carolina' }, { '@type': 'Country', name: 'United States' }] });
const faqEs = (items) => ({ ...faqSchema(items), inLanguage: 'es' });

export const homeEs = {
  path: '/es/', lang: 'es', en: '/', file: 'es/index.html',
  title: 'Marketing para Contratistas de Aire Acondicionado | Onstra',
  desc: 'Publicidad en Google y marketing para contratistas de aire acondicionado y calefacción. Más trabajos agendados. Con base en Carolina del Norte. Llamada gratis.',
  schema: [faqEs(homeFaq), serviceSchema('Marketing para contratistas de aire acondicionado y calefacción')],
  body: `<section class="hero" aria-labelledby="hero-h"><div class="wrap hero-grid">
<div><span class="eyebrow">Marketing para contratistas de HVAC en Carolina del Norte y todo el país</span>
<h1 id="hero-h">Más trabajos agendados para su negocio de HVAC. <span class="hl">Con garantía en sus primeros 30 días.</span></h1>
<p class="lead">Le ayudamos a conseguir más clientes para su negocio de aire acondicionado y calefacción con publicidad en Google, anuncios y seguimiento a su propia lista de clientes. Somos un socio de crecimiento, no gurús que le hablan de "escalar su marca".</p>
<div class="btn-row">${book('Reservar una llamada gratis de 15 minutos')}${tel('Llama al ' + SITE.phoneDisplay)}</div>
<p class="es-line">${ES_TRUST}</p>
<ul class="facts"><li>Una tarifa mensual fija, nunca un porcentaje de la inversión en anuncios</li><li>Usted es dueño de sus cuentas de anuncios</li><li>Seguimiento de llamadas incluido</li><li>Anuncios activos en 5 a 7 días hábiles</li></ul></div>
${leadFormEs({ location: 'es_home_hero', page: '/es/' })}
</div></section>

<section aria-labelledby="src-h"><div class="wrap">
<span class="eyebrow">De dónde salen los trabajos agendados</span>
<h2 id="src-h">Tres lugares de donde vendrán sus próximos trabajos.</h2>
<p class="lead">La mayor parte del marketing para HVAC se queda en hacer sonar el teléfono. Nosotros trabajamos las tres fuentes de trabajo y nos aseguramos de que las llamadas se conviertan en trabajos en su calendario.</p>
<div class="grid g3">
<div class="card accent">${icon('search')}<h3>Google</h3><p>Aparezca cuando los dueños de casa busquen reparación de aire acondicionado, reparación de calefacción o un sistema nuevo. Eso incluye su Perfil de Empresa de Google, los Anuncios de Servicios Locales y el SEO para los pueblos donde usted trabaja.</p></div>
<div class="card accent">${icon('chart')}<h3>Anuncios</h3><p>Publicidad en Google y anuncios en Meta (Facebook e Instagram) dirigidos a los trabajos que usted más quiere: reparaciones, emergencias y cambios de sistema, en las ciudades donde quiere trabajar.</p></div>
<div class="card warm">${icon('chat')}<h3>Su propia lista de clientes</h3><p>Los clientes que ya atendió son los trabajos más baratos que va a conseguir. Los recordatorios de temporada, las solicitudes de reseñas y el seguimiento de estimados los hacen volver.</p></div>
</div></div></section>

<section class="bg-grey" aria-labelledby="leak-h"><div class="wrap split">
<div><span class="eyebrow">Lo que muchas agencias dejan de lado</span>
<h2 id="leak-h">De nada sirven más llamadas si el seguimiento se pierde.</h2>
<p class="lead">Muchos negocios de HVAC pagan por llamadas y luego las pierden cuando termina de sonar el teléfono. Una llamada perdida en una tarde ocupada. Un estimado al que nadie volvió a llamar. Un cliente de hace tres veranos que ya no se acuerda de su nombre.</p>
<p>Configuramos un seguimiento sencillo que trabaja en segundo plano, para que más del trabajo por el que ya pagó termine en su agenda.</p></div>
<div class="grid g2" style="margin-top:0">
<div class="card">${icon('phone')}<h3>Mensaje de texto a llamadas perdidas</h3><p>Cuando usted no puede contestar, quien llamó recibe de inmediato un texto de su negocio y lo espera a usted en lugar de llamar a la competencia.</p></div>
<div class="card">${icon('clock')}<h3>Seguimiento de estimados</h3><p>Los estimados abiertos reciben un seguimiento amable por texto y por correo electrónico, para que el estimado de un cambio de sistema no se quede en silencio.</p></div>
<div class="card">${icon('star')}<h3>Solicitudes de reseñas</h3><p>Cuando termina un trabajo, el cliente recibe un enlace sencillo para dejar una reseña en Google. Más reseñas honestas le ayudan a ganar la próxima llamada.</p></div>
<div class="card">${icon('cal')}<h3>Recordatorios de temporada</h3><p>Sus clientes anteriores saben de usted antes del verano y del invierno para el mantenimiento, y las semanas lentas se llenan con gente que ya confía en usted.</p></div>
</div></div></section>

<section aria-labelledby="partner-h"><div class="wrap split">
<div><span class="eyebrow">Un socio de crecimiento</span>
<h2 id="partner-h">Sin palabras rebuscadas. Trabajos agendados y respuestas claras.</h2>
<p class="lead">No estamos aquí para "escalar su marca". Estamos aquí para ayudarle a llenar la agenda y decirle con franqueza qué está funcionando y qué no.</p></div>
<ul class="check">
<li>Reportes en lenguaje sencillo: cuánto gastó, cuántas llamadas entraron y cuántas se volvieron trabajos agendados.</li>
<li>Seguimiento de llamadas incluido, para que cada cliente potencial se cuente y usted pueda escuchar qué pasó.</li>
<li>Sus cuentas siempre están a su nombre.</li>
<li>Una tarifa mensual fija, nunca un porcentaje de su inversión en anuncios, y sin recargo sobre sus anuncios.</li>
<li>Si un servicio no le va a ayudar a su negocio, se lo decimos, aunque nos cueste la venta.</li>
</ul></div></section>

<section class="bg-grey" aria-labelledby="how-h"><div class="wrap">
<span class="eyebrow">Cómo funciona</span><h2 id="how-h">Sencillo, y usted siempre sabe lo que está pasando.</h2>
<ol class="steps four">
<li><h3>Llamada gratis de 15 minutos</h3><p>Hablamos de sus pueblos, de los trabajos que quiere más y de su presupuesto. Si no somos la mejor opción para usted, se lo decimos.</p></li>
<li><h3>Auditoría y plan gratis</h3><p>Revisamos sus anuncios, su perfil de Google, su sitio web y cómo se les da seguimiento a las llamadas, y le recomendamos la mezcla correcta.</p></li>
<li><h3>Activo en 5 a 7 días hábiles</h3><p>Cuentas a su nombre, seguimiento de llamadas listo, seguimiento a clientes activado y campañas en marcha dentro de 5 a 7 días hábiles después del inicio.</p></li>
<li><h3>Reporte mensual y ajustes</h3><p>Cada mes usted ve lo que se gastó, las llamadas y los trabajos agendados, además de lo que vamos a cambiar después.</p></li>
</ol></div></section>

${guaranteeEs(true)}

<section aria-labelledby="pk-h"><div class="wrap">
<div class="center"><span class="eyebrow">Planes</span><h2 id="pk-h">Starter, Growth y Summit.</h2>
<p class="lead">Tres planes, cada uno con una tarifa mensual fija, nunca un porcentaje de su inversión en anuncios. Sin contratos a largo plazo más allá de un mínimo de 3 meses, y usted avisa con 1 mes (30 días) de anticipación antes de cancelar.</p></div>
<div class="grid g3">
<div class="card"><h3>Starter</h3><p>Aparezca en Google y deje de perder las llamadas que ya recibe. Perfil de Empresa de Google, Anuncios de Servicios Locales, mensaje de texto a llamadas perdidas y solicitudes de reseñas.</p></div>
<div class="card accent"><h3>Growth</h3><p>Todo lo de Starter, más Google Ads y el sistema completo de seguimiento, pensado para sumar trabajos agendados cada mes.</p></div>
<div class="card"><h3>Summit</h3><p>Todo lo de Growth, más anuncios en Meta, páginas de SEO local y trabajo en su sitio web, para negocios listos para crecer en más pueblos.</p></div>
</div>
<p class="center" style="margin-top:24px"><a class="btn btn-solid" href="/packages/" hreflang="en" lang="en">Compare packages</a></p>
<p class="center">Esta página de planes está en inglés.</p></div></section>

<section class="bg-grey" aria-labelledby="rev-h"><div class="wrap">
<span class="eyebrow">Reseñas en Google</span><h2 id="rev-h">5.0 en Google, de 5 reseñas.</h2>
${reviewsBlockEs()}
</div></section>

<section aria-labelledby="nc-h"><div class="wrap">
<span class="eyebrow">Raíces locales</span><h2 id="nc-h">Marketing para HVAC en Carolina del Norte y en todo el país.</h2>
<p class="lead">${WHERE}</p>
</div></section>

<section class="bg-grey" aria-labelledby="ab-h"><div class="wrap split">
<div><span class="eyebrow">Sobre Onstra</span><h2 id="ab-h">Una empresa basada en la fe que trata su negocio como si fuera propio.</h2>
<div class="prose">${ABOUT_ES}</div>
<ul class="values"><li>Servir primero</li><li>Números honestos</li><li>Sin contratos largos</li><li>Hecho para servicios del hogar</li><li>Usted es dueño de sus cuentas</li></ul></div>
<figure class="portrait sm" style="margin:0">${photoEs(640, 678, '(min-width: 900px) 360px, 92vw')}<figcaption>Christopher Nieves, fundador y director general (CEO)</figcaption></figure>
</div></section>

<section aria-labelledby="faq-h"><div class="wrap"><div class="center"><span class="eyebrow">Preguntas frecuentes</span><h2 id="faq-h">Respuestas directas</h2></div>${faq(homeFaq)}</div></section>

<section class="dark" id="empezar" aria-labelledby="cta-h"><div class="wrap hero-grid">
<div><span class="eyebrow">Para empezar</span><h2 id="cta-h">Veamos qué hace falta para llenar su agenda.</h2>
<p class="lead">Cuéntenos un poco de su empresa. Le respondemos con un análisis honesto de su mercado: qué buscan los dueños de casa, qué haría falta y si le conviene ahora.</p>
<ul class="facts"><li>Sin contratos a largo plazo (mínimo de 3 meses)</li><li>Llamada gratis de 15 minutos</li><li>Anuncios activos en 5 a 7 días hábiles</li><li>Seguimiento de llamadas incluido</li></ul>
<div class="btn-row">${book('Reservar una llamada gratis de 15 minutos')}${tel('Llama al ' + SITE.phoneDisplay)}</div>
<p class="es-line">${ES_TRUST}</p></div>
${leadFormEs({ location: 'es_home_bottom', page: '/es/', heading: 'Envíenos unos datos' })}
</div></section>`,
};

const lpFaq = [
  ['¿Qué incluye la auditoría gratis?', 'Revisamos su Perfil de Empresa de Google, su sitio web, los anuncios que tenga ahora y cómo se les da seguimiento a las llamadas perdidas y a los estimados abiertos. Usted recibe una lista corta y en lenguaje sencillo de lo que arreglaríamos primero, contrate o no con nosotros.'],
  ['¿Cuánto cuesta?', COST],
  ['¿Tienen reseñas o casos de estudio que pueda leer?', 'Sí, tenemos reseñas de 5 estrellas en Google. Nuestro Perfil de Empresa de Google muestra una calificación de 5.0 con 5 reseñas, y usted las puede leer ahí. Todavía no tenemos casos de estudio públicos con números concretos, y los compartiremos cuando los tengamos.'],
  ['¿Tengo que firmar un contrato largo?', CONTRACT],
  ['¿Solo trabajan en Carolina del Norte?', 'No. Estamos en Clayton, en el condado de Johnston, y trabajamos con empresas de HVAC en toda Carolina del Norte y en todo el país. Si usted está cerca, nos podemos reunir en persona. En los demás lugares trabajamos por teléfono y por videollamada.'],
];

export const landingEs = {
  path: '/es/anuncios-en-google-hvac-carolina-del-norte/', lang: 'es', en: '/google-ads-for-hvac-companies-north-carolina/',
  title: 'Anuncios en Google para Empresas de HVAC en Carolina del Norte | Onstra',
  desc: 'Marketing para negocios de HVAC: anuncios en Google, Anuncios de Servicios Locales, SEO local y seguimiento de clientes. Llamada y auditoría gratis.',
  crumbs: [['Marketing para HVAC', '/es/anuncios-en-google-hvac-carolina-del-norte/']],
  schema: [faqEs(lpFaq), serviceSchema('Marketing para HVAC')],
  body: `<section class="hero" aria-labelledby="lp-h"><div class="wrap hero-grid">
<div>{{crumbs}}<span class="eyebrow">Para dueños de negocios de HVAC</span>
<h1 id="lp-h">Anuncios en Google para empresas de HVAC en Carolina del Norte que agendan trabajos, <span class="hl">no solo clics.</span></h1>
<p class="lead">Manejamos anuncios en Google para empresas de HVAC en Carolina del Norte y en todo el país. Reserve una llamada gratis de 15 minutos y reciba una auditoría gratis de sus anuncios y de su seguimiento. Le mostramos dónde se están escapando las llamadas y los estimados, y qué haríamos al respecto.</p>
<ul class="facts"><li>Al menos un trabajo agendado en 30 días, o el segundo mes de administración es gratis</li><li>Usted es dueño de sus cuentas de anuncios</li><li>Seguimiento de llamadas incluido</li><li>Activo en 5 a 7 días hábiles</li></ul>
<div class="btn-row">${book('Reservar mi auditoría gratis')}${tel('Llama al ' + SITE.phoneDisplay)}</div>
<p class="es-line">${ES_TRUST}</p></div>
${leadFormEs({ location: 'es_lp_hero', page: '/es/anuncios-en-google-hvac-carolina-del-norte/', heading: 'Reciba su auditoría gratis', sub: 'Toma cerca de un minuto. Revisamos sus anuncios, su perfil de Google y su seguimiento, y le llamamos con lo que encontramos.' })}
</div></section>

<section aria-labelledby="au-h"><div class="wrap split">
<div><span class="eyebrow">La auditoría gratis</span><h2 id="au-h">Qué revisamos, sin costo</h2>
<p class="lead">Usted se queda con los resultados, trabaje con nosotros o no.</p></div>
<ul class="check"><li><strong>Sus anuncios:</strong> en qué está gastando, qué búsquedas los activan y dónde se desperdicia dinero.</li><li><strong>Su Perfil de Empresa de Google:</strong> categorías, área de servicio, fotos y reseñas.</li><li><strong>Su sitio web:</strong> velocidad en el celular, llamar con un toque y si los visitantes pueden pedir un estimado en segundos.</li><li><strong>Su seguimiento:</strong> qué pasa con una llamada perdida, un estimado abierto y los clientes del año pasado.</li></ul>
</div></section>

<section class="bg-grey" aria-labelledby="ga-h"><div class="wrap split">
<div><span class="eyebrow">Publicidad en Google</span><h2 id="ga-h">Anuncios en Google para contratistas de aire acondicionado y calefacción</h2>
<p class="lead">Cuando el aire acondicionado deja de enfriar o la calefacción falla, la gente busca en Google y llama a uno de los primeros resultados. Estar ahí, con el mensaje correcto y en los pueblos correctos, es lo que hace sonar el teléfono.</p></div>
<ul class="check"><li>Anuncios de búsqueda en Google para reparaciones, emergencias y cambios de sistema en su zona.</li><li>Anuncios de Servicios Locales de Google, en la parte de arriba de los resultados.</li><li>Los anuncios corren en su propia cuenta, y la inversión publicitaria va directo a Google.</li><li>Nosotros cobramos una tarifa mensual fija, nunca un porcentaje de lo que usted invierte en anuncios.</li></ul>
</div></section>

<section aria-labelledby="pr-h"><div class="wrap">
<div class="center"><span class="eyebrow">Por qué confían en nosotros</span><h2 id="pr-h">Pruebas que sí podemos respaldar</h2>
<p class="lead">Sin reseñas falsas ni logos prestados. Esto es lo que podemos prometer y mostrar hoy.</p></div>
<div class="grid g3">
<div class="card warm">${icon('shield')}<h3>Una garantía real</h3><p>Al menos un trabajo agendado en sus primeros 30 días, o el segundo mes de administración es gratis, en los planes de anuncios pagados con al menos $1,000 al mes en inversión publicitaria.</p></div>
<div class="card accent">${icon('key')}<h3>Usted es dueño de todo</h3><p>Las cuentas de anuncios, el perfil de Google, los números de seguimiento y los datos quedan a su nombre. Si algún día se va, usted se queda con todo.</p></div>
<div class="card accent">${icon('phone')}<h3>Cada llamada se cuenta</h3><p>El seguimiento de llamadas está incluido, así que usted ve cuántas llamadas entraron, de dónde vinieron y cuáles se perdieron.</p></div>
<div class="card accent">${icon('chart')}<h3>Trabajos agendados, no clics</h3><p>Un trabajo agendado está en su calendario, su técnico va y el trabajo se hace. Eso es lo que le reportamos.</p></div>
<div class="card accent">${icon('clock')}<h3>Arranque rápido</h3><p>Los anuncios salen al aire de 5 a 7 días hábiles después del inicio, con el seguimiento activado desde el primer día.</p></div>
<div class="card accent">${icon('hand')}<h3>Honestos por convicción</h3><p>Somos una empresa basada en la fe. Si un servicio no le va a ayudar a su negocio, se lo vamos a decir, aunque nos cueste la venta.</p></div>
</div></div></section>

<section class="bg-grey" aria-labelledby="fx-h"><div class="wrap">
<span class="eyebrow">Qué arreglamos</span><h2 id="fx-h">Anuncios en Google para empresas de HVAC en Carolina del Norte: cómo conseguir más clientes</h2>
<p class="lead">Dos cosas hacen la diferencia: que lo encuentren cuando buscan, y que no se pierda el trabajo después de la llamada.</p>
<div class="grid g2">
<div class="card"><h3>Que lo encuentren</h3><ul class="check"><li>Google Ads para reparaciones, emergencias y cambios de sistema</li><li>Anuncios de Servicios Locales en la parte de arriba de Google</li><li>Perfil de Empresa de Google y SEO local</li><li>Anuncios en Meta para mantenimientos y ofertas de temporada</li></ul></div>
<div class="card"><h3>Que no se pierda el trabajo</h3><ul class="check"><li>Mensaje de texto a llamadas perdidas</li><li>Seguimiento de estimados por texto y por correo electrónico</li><li>Solicitud de reseñas después de cada trabajo</li><li>Recordatorios de temporada a clientes anteriores</li></ul></div>
</div></div></section>

<section class="dark" aria-labelledby="hw-h"><div class="wrap"><span class="eyebrow">Cómo funciona</span><h2 id="hw-h">Cuatro pasos, sin sorpresas</h2>
<ol class="steps four"><li><h3>Llamada gratis</h3><p>15 minutos sobre sus pueblos, sus trabajos y su presupuesto.</p></li><li><h3>Auditoría gratis</h3><p>Un análisis honesto de sus anuncios, su perfil, su sitio y su seguimiento.</p></li><li><h3>Lanzamiento</h3><p>Cuentas a su nombre, seguimiento listo, activo en 5 a 7 días hábiles.</p></li><li><h3>Reporte</h3><p>Cada mes: inversión, llamadas, trabajos agendados y próximos pasos.</p></li></ol></div></section>

<section aria-labelledby="ck-h"><div class="wrap split">
<div><span class="eyebrow">¿Nos está investigando?</span><h2 id="ck-h">Bien. Debería hacerlo.</h2>
<p class="lead">Antes de contratar a alguien para que gaste su dinero, búsquelo. Aquí tiene por dónde empezar con nosotros.</p>
<div class="mini-founder">${smallPhotoEs.replace('alt="Christopher Nieves, fundador de Onstra"', 'alt="Christopher Nieves, fundador de Onstra, que maneja anuncios en Google para empresas de HVAC en Carolina del Norte"')}<div><strong>Christopher Nieves</strong><br>Fundador y director general (CEO).</div></div>
<p style="margin-top:18px"><a href="/es/">Conozca más sobre Onstra en la página de inicio</a>.</p></div>
<div class="card accent"><h3>Lo que puede exigirnos</h3><ul class="check"><li>Una garantía por escrito: al menos un trabajo agendado en 30 días, o el segundo mes de administración es gratis</li><li>Cuentas de anuncios y números de seguimiento de llamadas a su nombre</li><li>Un reporte mensual con inversión, llamadas, llamadas perdidas y trabajos agendados</li><li>Sin contratos a largo plazo más allá de un mínimo de 3 meses. Usted avisa con 1 mes (30 días) de anticipación antes de cancelar</li><li>Alguien a quien llamar: <a href="tel:${SITE.phoneE164}">${SITE.phoneDisplay}</a></li></ul></div>
</div></section>

<section class="bg-grey" aria-labelledby="rev-h"><div class="wrap">
<span class="eyebrow">Reseñas en Google</span><h2 id="rev-h">5.0 en Google, de 5 reseñas.</h2>
${reviewsBlockEs()}
</div></section>
${guaranteeEs(false).replace('class="bg-grey"', 'class=""')}

<section aria-labelledby="lf-h"><div class="wrap"><div class="center"><h2 id="lf-h">Preguntas de los dueños de negocios</h2></div>
${faq(lpFaq)}</div></section>

<section class="dark" aria-labelledby="lc-h"><div class="wrap hero-grid">
<div><span class="eyebrow">Auditoría gratis</span><h2 id="lc-h">Descubra dónde se le están escapando las llamadas.</h2>
<p class="lead">Quince minutos, sin presión. Si no somos la mejor opción, se lo decimos y lo orientamos hacia algo mejor.</p>
<div class="btn-row">${book('Reservar mi auditoría gratis')}${tel('Llama al ' + SITE.phoneDisplay)}</div>
<p class="es-line">${ES_TRUST}</p></div>
${leadFormEs({ location: 'es_lp_bottom', page: '/es/anuncios-en-google-hvac-carolina-del-norte/', heading: 'Envíe sus datos para una auditoría gratis', sub: 'Le llamamos con lo que encontramos.' })}
</div></section>`,
};

export const thanksEs = {
  path: '/es/gracias/', lang: 'es', en: '/thanks/', noindex: true,
  title: 'Gracias, recibimos su información | Onstra',
  desc: 'Gracias por comunicarse con Onstra.',
  body: `<section class="page-hero"><div class="wrap center"><h1>Gracias, ya recibimos su información.</h1>
<p class="lead">Christopher o alguien de nuestro equipo revisará su área de servicio y se comunicará pronto con un análisis honesto de lo que nuestro marketing podría hacer por usted.</p>
<p class="lead">¿Prefiere hablar ya?</p>
<div class="btn-row" style="justify-content:center">${book('Reservar una llamada gratis de 15 minutos')}${tel('Llama al ' + SITE.phoneDisplay)}</div></div></section>
<section><div class="wrap center"><p><a class="btn btn-ghost" href="/es/">Volver al inicio</a></p></div></section>`,
};
