// Every text of the site, in Brazilian Portuguese, in the same shape as en.ts; `{name}`
// placeholders are filled in by format().
import type { Messages } from './en.ts';

export const ptBR: Messages = {
	meta: {
		title: 'Anyamp: toda a sua música, todas as fontes, um só player',
		description:
			'O Anyamp é um player de música gratuito para macOS, Windows e Linux: seus arquivos, Spotify, YouTube, Apple Music, SoundCloud e rádio ao vivo num só app, com skins clássicas do Winamp, visualizadores e um deck de DJ.',
		ogAlt: 'O mapa de rádios do Anyamp, com as palavras: Toda a sua música. Todas as fontes. Um só player.'
	},
	nav: {
		skip: 'Pular para o conteúdo',
		home: 'Anyamp, início',
		features: 'Recursos',
		skins: 'Skins',
		pricing: 'Preço',
		faq: 'Dúvidas',
		download: 'Baixar',
		language: 'Idioma'
	},
	download: {
		forPlatform: 'Baixar para {name}',
		generic: 'Baixar o Anyamp',
		other: 'Outras plataformas',
		choose: 'Escolha uma plataforma',
		free: 'Grátis',
		everywhere: 'macOS, Windows e Linux'
	},
	platforms: {
		macos: {
			detail: 'Apple silicon · macOS 14 ou posterior',
			note: 'Abra a imagem de disco e arraste o Anyamp para Aplicativos. Na primeira vez, clique nele com o botão direito e escolha Abrir.'
		},
		windows: {
			detail: '64 bits · Windows 10 (1809) ou 11',
			note: 'Descompacte em qualquer pasta e execute o Anyamp.exe. Se o SmartScreen perguntar, escolha Mais informações e depois Executar assim mesmo.'
		},
		linux: {
			detail: 'x86_64 · GTK 4.14+, por ex. Ubuntu 24.04',
			note: 'Extraia e execute ./Anyamp. Ele precisa do GTK 4.14 e do WebKitGTK 6, como no Ubuntu 24.04 ou mais recente.'
		}
	},
	hero: {
		badge: 'Grátis',
		badgeText: 'Sem anúncios, sem conta, em todas as plataformas',
		line1: 'Toda a sua música.',
		line2: 'Todas as fontes.',
		line3: 'Um só player.',
		body: 'Seus arquivos, Spotify, YouTube, Apple Music, SoundCloud e milhares de rádios ao vivo, num só app, lindo de ver. Vestido com as skins do Winamp da sua época. Grátis, para macOS, Windows e Linux.',
		shotAlt: 'A página Rádio do Anyamp: um mapa-múndi pontilhado de estações ao vivo e uma lista do que está no ar.',
		winampAlt: 'O clássico player Winamp 2.91, tocando no Anyamp.'
	},
	sources: {
		title: 'Uma biblioteca, tudo o que você ouve',
		files: 'Seus arquivos de música',
		radio: 'Rádio ao vivo',
		links: 'Links colados'
	},
	features: {
		eyebrow: 'Recursos',
		title: 'Um player que faz mais do que tocar.',
		body: 'Veja a sua música, faça scratch, mude o visual. Tudo dentro de um só app, rápido e nativo.',
		visualizer: {
			title: 'Visualizadores que ouvem a música',
			body: 'Mundos em shader que se mexem com o grave, a batida e os agudos do que está tocando. Escolha Horizonte, Aurora, Nebulosa e outros, em tela cheia ou ao lado da sua música. No macOS, eles ouvem o Spotify e o YouTube também.',
			video: 'O visualizador Horizonte: um vale synthwave em neon correndo rumo a um sol poente, no ritmo da música.'
		},
		dj: {
			title: 'Um deck de DJ para cada música',
			body: 'Ponha um disco e faça scratch, para a frente e para trás. Fader de pitch, filtro, eco e backspin, com a agulha na sua própria faixa.',
			alt: 'O deck de DJ do Anyamp: um toca-discos com um disco girando, um braço, botões de filtro e eco e um fader de pitch.'
		},
		themes: {
			title: 'Do seu jeito',
			body: 'Synthwave, Frutiger Aero, Vinyl Café e outros, claros ou escuros. Ou escolha suas próprias cores e uma imagem de fundo, e compartilhe o tema como texto.',
			label: 'Temas prontos'
		},
		files: {
			title: 'Seus arquivos, já encontrados',
			body: 'O Anyamp procura em Música, Downloads, Mesa e Documentos e lista cada música. Digite para filtrar.'
		},
		radio: {
			title: 'As rádios do mundo num mapa',
			body: 'Milhares de estações ao vivo do Radio Browser. Dê zoom num país, toque num ponto e ouça.'
		},
		languages: {
			title: 'Fala a sua língua',
			body: 'English, Español, Português e 简体中文, seguindo o seu sistema ou a sua escolha.'
		},
		keys: {
			title: 'Teclas que simplesmente funcionam',
			body: 'Espaço toca e pausa, ⌘← e ⌘→ pulam de faixa, e as teclas de mídia do seu teclado também.'
		},
		updates: {
			title: 'Se atualiza sozinho',
			body: 'Novas versões chegam sozinhas, assinadas, e são instaladas quando você quiser.'
		},
		links: {
			title: 'Cole um link, aperte o play',
			body: 'Um link do Spotify, do YouTube ou do SoundCloud colado na Busca vira uma faixa. Sem precisar de conta.'
		}
	},
	skins: {
		eyebrow: 'Skins do Winamp',
		title: 'Ainda chicoteia a lhama… você sabe onde.',
		body: 'O Anyamp veste skins clássicas .wsz e modernas .wal do Winamp, com janelas de formato próprio e tudo. Baixe uma aqui embaixo e solte no app para experimentar.',
		list: 'Skins',
		classic: 'Skin clássica',
		modern: 'Skin moderna',
		alt: 'O Anyamp tocando com a skin {name}.',
		download: 'Baixar {ext}',
		more: 'Milhares de outras moram no {museum}. As skins pertencem aos seus autores.',
		museum: 'Winamp Skin Museum',
		blurbs: {
			'base-2.91': 'A que começou tudo: o visual do próprio Winamp 2.91, pixel por pixel.',
			classified: 'O aço escovado e o vidro azul do Winamp 5, como skin clássica.',
			syrogenesis: 'Um cockpit de mostradores ciano e cinza-chumbo, direto de 2003.',
			headamp: 'Uma skin moderna em forma de cabeça, com caixas de som no lugar das orelhas e uma tela de vídeo no rosto.',
			vanhelsing: 'Um player que é uma serra circular girando, com um formato transparente só dele.'
		}
	},
	pricing: {
		eyebrow: 'Preço',
		title: 'Grátis. De verdade.',
		body: 'O Anyamp é feito com amor, por uma pessoa só. Não custa nada e nunca vai custar. Se ele deixa seus dias com um som melhor, você pode dar uma força.',
		forever: 'para sempre',
		included: [
			'Todos os recursos, em todas as plataformas',
			'Spotify, YouTube, Apple Music, SoundCloud e rádio',
			'Skins do Winamp, temas e visualizadores',
			'Atualizações, para sempre',
			'Sem anúncios, sem conta, sem rastreamento'
		],
		get: 'Baixar o Anyamp',
		supportTitle: 'Apoie o Anyamp',
		supportBody: 'Um café, um disco, o que achar justo. Cada contribuição ajuda a trazer novos recursos e novas plataformas.',
		donate: 'Doe pelo Stripe',
		soon: 'Doações abrem em breve',
		secure: 'Pagamento seguro pelo Stripe. Qualquer valor.'
	},
	downloads: {
		eyebrow: 'Baixar',
		title: 'Dê o play em um minuto.',
		body: 'Para todo computador. Ele se mantém atualizado sozinho.',
		yours: 'Seu sistema'
	},
	faq: {
		eyebrow: 'Perguntas',
		title: 'Bom saber.',
		items: [
			{
				id: 'free',
				q: 'O Anyamp é grátis mesmo?',
				a: 'Sim. Todos os recursos, em todas as plataformas, sem anúncios e sem conta. Se quiser apoiar, tem um botão de doação lá em cima, totalmente opcional.'
			},
			{
				id: 'spotify',
				q: 'Preciso de Spotify Premium ou de uma chave de API?',
				a: 'Nenhuma chave de API. Para tocar sua biblioteca e suas playlists do Spotify, entre no Spotify dentro do Anyamp; o próprio Spotify exige Premium para tocar as músicas completas. Links do YouTube e do SoundCloud colados tocam sem conta nenhuma, e links do Spotify colados tocam prévias de 30 segundos.'
			},
			{
				id: 'skins',
				q: 'Quais skins do Winamp funcionam?',
				a: 'Skins clássicas .wsz e modernas .wal, com janelas de formato próprio, equalizador e editor de playlist. Solte o arquivo no Anyamp ou instale pela página Skins.'
			},
			{
				id: 'warning',
				q: 'Meu sistema mostra um aviso na primeira vez que abro. É seguro?',
				a: 'O app ainda não é assinado com um certificado pago da Apple ou da Microsoft, então o macOS e o Windows perguntam uma vez. No macOS, clique no Anyamp com o botão direito e escolha Abrir. No Windows, escolha Mais informações e depois Executar assim mesmo. As atualizações são assinadas e verificadas antes de serem instaladas.'
			},
			{
				id: 'updates',
				q: 'Como funcionam as atualizações?',
				a: 'O Anyamp procura uma nova versão pouco depois de abrir e a cada poucas horas. Ele pergunta antes de instalar, ou instala sozinho se você preferir. Em Ajustes também tem Procurar atualizações.'
			},
			{
				id: 'privacy',
				q: 'O que ele sabe sobre mim?',
				a: 'Nada sai do seu computador. Sua biblioteca, suas playlists e seus ajustes ficam na sua máquina, e seus logins ficam no armazenamento seguro do sistema.'
			}
		]
	},
	footer: {
		tagline: 'Toda a sua música. Todas as fontes. Um só player.',
		sub: 'Grátis para macOS, Windows e Linux.',
		label: 'Rodapé',
		github: 'Anyamp no GitHub',
		trademark: 'Winamp é uma marca dos seus respectivos donos. O Anyamp não tem vínculo com o Winamp.'
	}
};
