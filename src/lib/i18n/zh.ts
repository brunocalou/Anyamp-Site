import type { Messages } from './en.ts';

// Every text of the site, in Simplified Chinese, with the same shape as en.ts; `{name}` placeholders
// are filled in by format().

export const zh: Messages = {
	meta: {
		title: 'Anyamp：你的全部音乐，每一个来源，一个播放器',
		description:
			'Anyamp 是一款适用于 macOS、Windows 和 Linux 的免费音乐播放器：你的文件、Spotify、YouTube、Apple Music、SoundCloud 和电台直播，尽在一个应用中，还有经典 Winamp 皮肤、可视化效果和 DJ 唱盘。',
		ogAlt: 'Anyamp 的电台地图，配有文字：你的全部音乐。每一个来源。一个播放器。'
	},
	nav: {
		skip: '跳到正文',
		home: 'Anyamp 首页',
		features: '功能',
		skins: '皮肤',
		pricing: '价格',
		faq: '常见问题',
		download: '下载',
		language: '语言'
	},
	download: {
		forPlatform: '下载 {name} 版',
		generic: '下载 Anyamp',
		other: '其他平台',
		choose: '选择平台',
		free: '免费',
		everywhere: 'macOS、Windows 和 Linux'
	},
	platforms: {
		macos: {
			detail: 'Apple silicon · macOS 14 或更高版本',
			note: '打开磁盘映像，将 Anyamp 拖到“应用程序”文件夹。首次打开时，请右键点按它，然后选择“打开”。'
		},
		windows: {
			detail: '64 位 · Windows 10（1809）或 11',
			note: '解压到任意位置，然后运行 Anyamp.exe。如果出现 SmartScreen 提示，请选择“更多信息”，然后选择“仍要运行”。'
		},
		linux: {
			detail: 'x86_64 · GTK 4.14+，例如 Ubuntu 24.04',
			note: '解压后运行 ./Anyamp。需要 GTK 4.14 和 WebKitGTK 6，Ubuntu 24.04 及更高版本均已满足。'
		}
	},
	hero: {
		badge: '免费',
		badgeText: '无广告，免注册，全平台',
		line1: '你的全部音乐。',
		line2: '每一个来源。',
		line3: '一个播放器。',
		body: '你的文件、Spotify、YouTube、Apple Music、SoundCloud，还有数千个电台直播，尽在一个精美的应用中。再配上陪你长大的 Winamp 皮肤。免费，支持 macOS、Windows 和 Linux。',
		shotAlt: 'Anyamp 的“电台”页面：世界地图上布满直播电台，旁边列出正在播出的节目。',
		winampAlt: '经典的 Winamp 2.91 播放器，正在 Anyamp 中播放。'
	},
	sources: {
		title: '一个资料库，收纳你听的一切',
		files: '你的音乐文件',
		radio: '电台直播',
		links: '粘贴的链接'
	},
	features: {
		eyebrow: '功能',
		title: '不止于播放的音乐播放器。',
		body: '看得见音乐，搓得了唱片，还能随心装扮。一切都集成在一个快速的原生应用中。',
		visualizer: {
			title: '听得懂音乐的可视化效果',
			body: '着色器打造的视觉世界，随低音、节拍和高音律动。地平线、极光、星云 等多款任选，可全屏显示，也可伴在音乐旁。在 macOS 上，它们还能听见 Spotify 和 YouTube。',
			video: '“地平线”可视化效果：霓虹合成波山谷随着音乐节奏，奔向落日。'
		},
		dj: {
			title: '每首歌都能上 DJ 唱盘',
			body: '放上唱片，前后搓碟。音调推子、滤波、回声和倒旋一应俱全，唱针落在你自己的歌上。',
			alt: 'Anyamp 的 DJ 唱盘：转动的唱片、唱臂、滤波和回声旋钮，以及音调推子。'
		},
		themes: {
			title: '随心定制',
			body: 'Synthwave、Frutiger Aero、Vinyl Café 等多款主题，浅色深色皆可。也可以自选颜色和背景图片，再把主题以文本形式分享出去。',
			label: '主题预设'
		},
		files: {
			title: '你的文件，自动找到',
			body: 'Anyamp 会查找“音乐”“下载”“桌面”和“文稿”文件夹，列出每一首歌曲。输入即可筛选。'
		},
		radio: {
			title: '地图上的全球电台',
			body: '来自 Radio Browser 的数千个直播电台。放大到某个国家，点一下圆点，即可收听。'
		},
		languages: {
			title: '说你的语言',
			body: 'English、Español、Português 和简体中文，跟随系统，或由你选择。'
		},
		keys: {
			title: '按键，一按就灵',
			body: '空格键播放和暂停，⌘← 和 ⌘→ 切换歌曲，键盘上的媒体键也同样好用。'
		},
		updates: {
			title: '自动更新',
			body: '新版本自动送达，经过签名，并在你同意时安装。'
		},
		links: {
			title: '粘贴链接，即刻播放',
			body: '在搜索中粘贴 Spotify、YouTube 或 SoundCloud 链接，它就会变成一首歌曲。无需账号。'
		}
	},
	skins: {
		eyebrow: 'Winamp 皮肤',
		title: '它真的能狠抽美洲驼的……你懂的。',
		body: 'Anyamp 支持经典 .wsz 和现代 .wal Winamp 皮肤，连异形窗口也原样呈现。在下方下载一款，拖到应用上即可试用。',
		list: '皮肤',
		classic: '经典皮肤',
		modern: '现代皮肤',
		alt: '使用 {name} 皮肤的 Anyamp。',
		download: '下载 {ext}',
		more: '{museum}里还有成千上万款。皮肤版权归各自作者所有。',
		museum: 'Winamp 皮肤博物馆',
		blurbs: {
			'base-2.91': '一切的起点：Winamp 2.91 的原生外观，像素级还原。',
			classified: 'Winamp 5 的拉丝钢与蓝色玻璃质感，化身经典皮肤。',
			syrogenesis: '青色读数与枪灰金属打造的驾驶舱，原汁原味的 2003 年风格。',
			headamp: '一款头部造型的现代皮肤，扬声器做耳朵，视频屏幕做脸。',
			vanhelsing: '一台旋转圆锯般的播放器，自带透明异形外观。'
		}
	},
	pricing: {
		eyebrow: '价格',
		title: '免费。完全免费。',
		body: 'Anyamp 是一个人用爱发电做出来的作品。它分文不取，永远如此。如果它让你的日子更动听，欢迎随手支持。',
		forever: '永久',
		included: [
			'所有功能，所有平台',
			'Spotify、YouTube、Apple Music、SoundCloud 和电台',
			'Winamp 皮肤、主题和可视化效果',
			'更新，永久提供',
			'无广告，免注册，无跟踪'
		],
		get: '获取 Anyamp',
		supportTitle: '支持 Anyamp',
		supportBody: '一杯咖啡，一张唱片，心意随你。每一份支持，都让新功能和新平台源源不断。',
		donate: '通过 Stripe 捐赠',
		soon: '捐赠即将开放',
		secure: '由 Stripe 提供安全支付。金额不限。'
	},
	downloads: {
		eyebrow: '下载',
		title: '一分钟，即可开播。',
		body: '适用于所有桌面系统。自动保持最新。',
		yours: '你的系统'
	},
	faq: {
		eyebrow: '常见问题',
		title: '你可能想知道。',
		items: [
			{
				id: 'free',
				q: 'Anyamp 真的免费吗？',
				a: '是的。所有功能，所有平台，没有广告，无需账号。如果你想支持它，上方有捐赠按钮，完全自愿。'
			},
			{
				id: 'spotify',
				q: '我需要 Spotify Premium 或 API 密钥吗？',
				a: '无需 API 密钥。要播放你的 Spotify 资料库和播放列表，在 Anyamp 中登录 Spotify 即可；完整播放需要 Spotify Premium（这是 Spotify 自己的规定）。粘贴的 YouTube 和 SoundCloud 链接无需任何账号即可播放，粘贴的 Spotify 链接可播放 30 秒试听。'
			},
			{
				id: 'skins',
				q: '哪些 Winamp 皮肤可以使用？',
				a: '经典 .wsz 皮肤和现代 .wal 皮肤均可，包括它们的异形窗口、均衡器和播放列表编辑器。把文件拖到 Anyamp 上，或在“皮肤”页面中安装。'
			},
			{
				id: 'warning',
				q: '首次打开时系统发出警告，安全吗？',
				a: '这款应用暂未使用付费的 Apple 或 Microsoft 证书签名，所以 macOS 和 Windows 会询问一次。在 macOS 上，右键点按 Anyamp，然后选择“打开”。在 Windows 上，选择“更多信息”，然后选择“仍要运行”。更新均已签名，并会在安装前经过校验。'
			},
			{
				id: 'updates',
				q: '更新是如何进行的？',
				a: 'Anyamp 会在启动后不久以及之后每隔几小时检查一次新版本。它会在安装前询问你，你也可以选择让它自动安装。在“设置”中也可以“检查更新”。'
			},
			{
				id: 'privacy',
				q: '它会知道我的哪些信息？',
				a: '任何数据都不会离开你的电脑。你的资料库、播放列表和设置都保存在本机，登录信息则保存在系统的安全存储中。'
			}
		]
	},
	footer: {
		tagline: '你的全部音乐。每一个来源。一个播放器。',
		sub: '免费，支持 macOS、Windows 和 Linux。',
		label: '页脚',
		github: 'GitHub 上的 Anyamp',
		trademark: 'Winamp 是其所有者的商标。Anyamp 与 Winamp 无任何关联。'
	}
};
