// Every text of the site, in Spanish (neutral, informal tú). Same shape as en.ts; `{name}`
// placeholders are filled in by format().
import type { Messages } from './en.ts';

export const es: Messages = {
	meta: {
		title: 'Anyamp: toda tu música, todas las fuentes, un solo reproductor',
		description:
			'Anyamp es un reproductor de música gratis para macOS, Windows y Linux: tus archivos, Spotify, YouTube, Apple Music, SoundCloud y radio en vivo en una sola app, con skins clásicas de Winamp, visualizadores y una mesa de DJ.',
		ogAlt: 'El mapa de radio de Anyamp, con las palabras: Toda tu música. Todas las fuentes. Un solo reproductor.'
	},
	nav: {
		skip: 'Saltar al contenido',
		home: 'Anyamp, inicio',
		features: 'Funciones',
		skins: 'Skins',
		pricing: 'Precio',
		faq: 'Preguntas',
		download: 'Descargar',
		language: 'Idioma'
	},
	download: {
		forPlatform: 'Descargar para {name}',
		generic: 'Descargar Anyamp',
		other: 'Otras plataformas',
		choose: 'Elige una plataforma',
		free: 'Gratis',
		everywhere: 'macOS, Windows y Linux'
	},
	platforms: {
		macos: {
			detail: 'Apple silicon · macOS 14 o posterior',
			note: 'Abre la imagen de disco y arrastra Anyamp a Aplicaciones. La primera vez, haz clic derecho sobre la app y elige Abrir.'
		},
		windows: {
			detail: '64 bits · Windows 10 (1809) u 11',
			note: 'Descomprímelo donde quieras y ejecuta Anyamp.exe. Si SmartScreen pregunta, elige Más información y luego Ejecutar de todas formas.'
		},
		linux: {
			detail: 'x86_64 · GTK 4.14+, por ejemplo Ubuntu 24.04',
			note: 'Extráelo y ejecuta ./Anyamp. Necesita GTK 4.14 y WebKitGTK 6, como en Ubuntu 24.04 o posterior.'
		}
	},
	hero: {
		badge: 'Gratis',
		badgeText: 'Sin anuncios, sin cuenta, en todas las plataformas',
		line1: 'Toda tu música.',
		line2: 'Todas las fuentes.',
		line3: 'Un solo reproductor.',
		body: 'Tus archivos, Spotify, YouTube, Apple Music, SoundCloud y miles de radios en vivo, en una sola app hermosa. Vestida con las skins de Winamp con las que creciste. Gratis, para macOS, Windows y Linux.',
		shotAlt: 'La página Radio de Anyamp: un mapa del mundo salpicado de emisoras en vivo y una lista de lo que suena ahora.',
		winampAlt: 'El clásico reproductor Winamp 2.91, sonando en Anyamp.'
	},
	sources: {
		title: 'Una biblioteca para todo lo que escuchas',
		files: 'Tus archivos de música',
		radio: 'Radio en vivo',
		links: 'Enlaces pegados'
	},
	features: {
		eyebrow: 'Funciones',
		title: 'Un reproductor que hace mucho más que reproducir.',
		body: 'Mira tu música, hazle scratch, vístela a tu gusto. Todo viene en una sola app nativa y rápida.',
		visualizer: {
			title: 'Visualizadores que la escuchan',
			body: 'Mundos de shaders que se mueven con los graves, el ritmo y los agudos de lo que suena. Elige Horizonte, Aurora, Nebulosa y más, a pantalla completa o junto a tu música. En macOS también escuchan Spotify y YouTube.',
			video: 'El visualizador Horizonte: un valle synthwave de neón que corre hacia el atardecer, al ritmo de la música.'
		},
		dj: {
			title: 'Una mesa de DJ para cada canción',
			body: 'Pon un disco y hazle scratch, hacia adelante y hacia atrás. Fader de pitch, filtro, eco y backspin, con la aguja sobre tu propia canción.',
			alt: 'La mesa de DJ de Anyamp: un tocadiscos con un disco girando, un brazo, perillas de filtro y eco y un fader de pitch.'
		},
		themes: {
			title: 'Hazlo tuyo',
			body: 'Synthwave, Frutiger Aero, Vinyl Café y más, en claro u oscuro. O elige tus propios colores y una imagen de fondo, y comparte el tema como texto.',
			label: 'Temas predefinidos'
		},
		files: {
			title: 'Tus archivos, sin buscarlos',
			body: 'Anyamp revisa Música, Descargas, Escritorio y Documentos y te muestra todas tus canciones. Escribe para filtrar.'
		},
		radio: {
			title: 'La radio del mundo en un mapa',
			body: 'Miles de emisoras en vivo de Radio Browser. Haz zoom en un país, presiona un punto y escucha.'
		},
		languages: {
			title: 'Habla tu idioma',
			body: 'English, Español, Português y 简体中文, según tu sistema o lo que tú elijas.'
		},
		keys: {
			title: 'Teclas que simplemente funcionan',
			body: 'La barra espaciadora reproduce y pausa, ⌘← y ⌘→ cambian de canción, y las teclas multimedia de tu teclado también.'
		},
		updates: {
			title: 'Se actualiza solo',
			body: 'Las versiones nuevas llegan solas, firmadas, y se instalan cuando tú digas.'
		},
		links: {
			title: 'Pega un enlace, dale play',
			body: 'Un enlace de Spotify, YouTube o SoundCloud pegado en Buscar se convierte en una canción. Sin necesidad de cuenta.'
		}
	},
	skins: {
		eyebrow: 'Skins de Winamp',
		title: 'De verdad le patea el… a la llama. Ya sabes.',
		body: 'Anyamp se viste con skins clásicas .wsz y modernas .wal de Winamp, con sus ventanas de formas raras y todo. Descarga una aquí abajo y suéltala sobre la app para probarla.',
		list: 'Skins',
		classic: 'Skin clásica',
		modern: 'Skin moderna',
		alt: 'Anyamp sonando con la skin {name}.',
		download: 'Descargar {ext}',
		more: 'Miles más viven en el {museum}. Las skins pertenecen a sus autores.',
		museum: 'Winamp Skin Museum',
		blurbs: {
			'base-2.91': 'La que lo empezó todo: el look original de Winamp 2.91, píxel por píxel.',
			classified: 'El acero cepillado y el vidrio azul de Winamp 5, como skin clásica.',
			syrogenesis: 'Una cabina de indicadores cian y gris metálico, salida directo de 2003.',
			headamp: 'Una skin moderna con forma de cabeza, con altavoces por orejas y una pantalla de video por cara.',
			vanhelsing: 'Un reproductor que es una sierra circular girando, con su propia forma transparente.'
		}
	},
	pricing: {
		eyebrow: 'Precio',
		title: 'Gratis. Del todo.',
		body: 'Anyamp es un proyecto hecho con cariño por una sola persona. No cuesta nada y nunca lo hará. Si hace que tus días suenen mejor, puedes poner tu granito de arena.',
		forever: 'para siempre',
		included: [
			'Todas las funciones, en todas las plataformas',
			'Spotify, YouTube, Apple Music, SoundCloud y radio',
			'Skins de Winamp, temas y visualizadores',
			'Actualizaciones, para siempre',
			'Sin anuncios, sin cuenta, sin rastreo'
		],
		get: 'Obtén Anyamp',
		supportTitle: 'Apoya a Anyamp',
		supportBody: 'Un café, un disco, lo que te parezca. Cada aporte ayuda a que sigan llegando funciones y plataformas nuevas.',
		donate: 'Donar con Stripe',
		soon: 'Las donaciones abren pronto',
		secure: 'Pago seguro con Stripe. La cantidad que quieras.'
	},
	downloads: {
		eyebrow: 'Descargar',
		title: 'A sonar en un minuto.',
		body: 'Para cualquier computadora. Se mantiene al día solo.',
		yours: 'Tu sistema'
	},
	faq: {
		eyebrow: 'Preguntas',
		title: 'Bueno saberlo.',
		items: [
			{
				id: 'free',
				q: '¿Anyamp es gratis de verdad?',
				a: 'Sí. Todas las funciones, en todas las plataformas, sin anuncios y sin cuenta. Si quieres apoyarlo, hay un botón para donar más arriba, totalmente opcional.'
			},
			{
				id: 'spotify',
				q: '¿Necesito Spotify Premium o una clave de API?',
				a: 'Ninguna clave de API. Para reproducir tu biblioteca y tus listas de Spotify, inicia sesión en Spotify dentro de Anyamp; el propio Spotify exige Premium para la reproducción completa. Los enlaces de YouTube y SoundCloud que pegues suenan sin cuenta, y los de Spotify reproducen avances de 30 segundos.'
			},
			{
				id: 'skins',
				q: '¿Qué skins de Winamp funcionan?',
				a: 'Las skins clásicas .wsz y las modernas .wal, con sus ventanas con forma, el ecualizador y el editor de listas. Suelta el archivo sobre Anyamp o instálalo desde la página Skins.'
			},
			{
				id: 'warning',
				q: 'Mi sistema me avisa la primera vez que lo abro. ¿Es seguro?',
				a: 'La app todavía no está firmada con un certificado pagado de Apple o Microsoft, así que macOS y Windows preguntan una vez. En macOS, haz clic derecho en Anyamp y elige Abrir. En Windows, elige Más información y luego Ejecutar de todas formas. Las actualizaciones vienen firmadas y se verifican antes de instalarse.'
			},
			{
				id: 'updates',
				q: '¿Cómo funcionan las actualizaciones?',
				a: 'Anyamp busca una versión nueva poco después de abrirse y cada pocas horas. Te pregunta antes de instalarla, o la instala solo si así lo eliges. En Ajustes también tienes Buscar actualizaciones.'
			},
			{
				id: 'privacy',
				q: '¿Qué sabe de mí?',
				a: 'Nada sale de tu computadora. Tu biblioteca, tus listas y tus ajustes se quedan en tu equipo, y tus inicios de sesión se guardan en el almacén seguro de tu sistema.'
			}
		]
	},
	footer: {
		tagline: 'Toda tu música. Todas las fuentes. Un solo reproductor.',
		sub: 'Gratis para macOS, Windows y Linux.',
		label: 'Pie de página',
		github: 'Anyamp en GitHub',
		trademark: 'Winamp es una marca comercial de sus propietarios. Anyamp no está afiliado a Winamp.'
	}
};
