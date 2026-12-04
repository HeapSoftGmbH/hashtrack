import type { Catalog } from "@opencode/plugin/gui";

/**
 * The plugin's copy in every language OpenCode's interface ships: 63 locales,
 * keyed by the interface locale codes OpenCode stores (`de`, `zh`, `zht`).
 * English fills any key a locale lacks, so a partial catalog stays correct.
 */
export const catalog: Catalog = {
	en: {
		openDashboard: "Open the hashtrack dashboard",
		commandTitle: "Hashtrack: open dashboard",
		commandDescription:
			"Show detailed token and cost stats for this repository",
		openFailed: "Could not open the dashboard: {{error}}",
		loginTitle: "Hashtrack: log in",
		loginDescription:
			"Connect to your hashtrack cloud account (sign up if you have none) to sync usage",
		logoutTitle: "Hashtrack: log out",
		logoutDescription:
			"Stop syncing to the cloud and revoke this machine's token",
		loginPending: "Confirm code {{code}} in your browser",
		loginOpenAgain: "Open browser",
		loginDone: "Logged in. Usage now syncs to the cloud.",
		loginFailed: "Login failed: {{error}}",
		logoutDone: "Logged out.",
		logoutOffline:
			"Logged out here, but the cloud was unreachable. Revoke the token on the tokens page.",
		logoutFailed: "Could not log out: {{error}}",
		notLoggedIn: "Not logged in.",
	},
	zh: {
		openDashboard: "打开 Hashtrack 仪表板",
		commandTitle: "Hashtrack：打开仪表板",
		commandDescription: "显示此仓库的详细令牌和费用统计",
		openFailed: "无法打开仪表板：{{error}}",
		loginTitle: "Hashtrack：登录",
		loginDescription: "连接到你的 Hashtrack 云账户（没有账户则注册）以同步用量",
		logoutTitle: "Hashtrack：退出登录",
		logoutDescription: "停止同步到云端并撤销此设备的令牌",
		loginPending: "请在浏览器中确认代码 {{code}}",
		loginOpenAgain: "打开浏览器",
		loginDone: "已登录。用量现在会同步到云端。",
		loginFailed: "登录失败：{{error}}",
		logoutDone: "已退出登录。",
		logoutOffline: "已在本地退出登录，但无法连接云端。请在令牌页面撤销该令牌。",
		logoutFailed: "无法退出登录：{{error}}",
		notLoggedIn: "未登录。",
	},
	zht: {
		openDashboard: "開啟 Hashtrack 儀表板",
		commandTitle: "Hashtrack：開啟儀表板",
		commandDescription: "顯示此儲存庫的詳細權杖與費用統計",
		openFailed: "無法開啟儀表板：{{error}}",
		loginTitle: "Hashtrack：登入",
		loginDescription:
			"連線至你的 Hashtrack 雲端帳號（若沒有帳號請註冊）以同步用量",
		logoutTitle: "Hashtrack：登出",
		logoutDescription: "停止同步至雲端並撤銷此裝置的權杖",
		loginPending: "請在瀏覽器中確認代碼 {{code}}",
		loginOpenAgain: "開啟瀏覽器",
		loginDone: "已登入。用量現在會同步至雲端。",
		loginFailed: "登入失敗：{{error}}",
		logoutDone: "已登出。",
		logoutOffline: "已在本機登出，但無法連線至雲端。請在權杖頁面撤銷該權杖。",
		logoutFailed: "無法登出：{{error}}",
		notLoggedIn: "尚未登入。",
	},
	ko: {
		openDashboard: "Hashtrack 대시보드 열기",
		commandTitle: "Hashtrack: 대시보드 열기",
		commandDescription: "이 저장소의 자세한 토큰 및 비용 통계 표시",
		openFailed: "대시보드를 열 수 없습니다: {{error}}",
		loginTitle: "Hashtrack: 로그인",
		loginDescription:
			"사용량을 동기화하려면 Hashtrack 클라우드 계정에 연결(계정이 없으면 가입)",
		logoutTitle: "Hashtrack: 로그아웃",
		logoutDescription: "클라우드 동기화를 중지하고 이 기기의 토큰 취소",
		loginPending: "브라우저에서 코드 {{code}}를 확인하세요",
		loginOpenAgain: "브라우저 열기",
		loginDone: "로그인했습니다. 이제 사용량이 클라우드에 동기화됩니다.",
		loginFailed: "로그인 실패: {{error}}",
		logoutDone: "로그아웃했습니다.",
		logoutOffline:
			"이 기기에서는 로그아웃했지만 클라우드에 연결할 수 없습니다. 토큰 페이지에서 토큰을 취소하세요.",
		logoutFailed: "로그아웃할 수 없습니다: {{error}}",
		notLoggedIn: "로그인하지 않았습니다.",
	},
	de: {
		openDashboard: "Hashtrack-Dashboard öffnen",
		commandTitle: "Hashtrack: Dashboard öffnen",
		commandDescription:
			"Detaillierte Token- und Kostenstatistik für dieses Repository anzeigen",
		openFailed: "Dashboard konnte nicht geöffnet werden: {{error}}",
		loginTitle: "Hashtrack: anmelden",
		loginDescription:
			"Mit dem Hashtrack-Cloud-Konto verbinden (ohne Konto registrieren), um die Nutzung zu synchronisieren",
		logoutTitle: "Hashtrack: abmelden",
		logoutDescription:
			"Synchronisierung mit der Cloud beenden und das Token dieses Geräts widerrufen",
		loginPending: "Code {{code}} im Browser bestätigen",
		loginOpenAgain: "Browser öffnen",
		loginDone:
			"Angemeldet. Die Nutzung wird jetzt mit der Cloud synchronisiert.",
		loginFailed: "Anmeldung fehlgeschlagen: {{error}}",
		logoutDone: "Abgemeldet.",
		logoutOffline:
			"Lokal abgemeldet, aber die Cloud war nicht erreichbar. Bitte das Token auf der Token-Seite widerrufen.",
		logoutFailed: "Abmeldung nicht möglich: {{error}}",
		notLoggedIn: "Nicht angemeldet.",
	},
	es: {
		openDashboard: "Abrir el panel de Hashtrack",
		commandTitle: "Hashtrack: abrir panel",
		commandDescription:
			"Mostrar estadísticas detalladas de tokens y costes de este repositorio",
		openFailed: "No se pudo abrir el panel: {{error}}",
		loginTitle: "Hashtrack: iniciar sesión",
		loginDescription:
			"Conectar con tu cuenta en la nube de Hashtrack (o crear una) para sincronizar el uso",
		logoutTitle: "Hashtrack: cerrar sesión",
		logoutDescription:
			"Dejar de sincronizar con la nube y revocar el token de este equipo",
		loginPending: "Confirma el código {{code}} en tu navegador",
		loginOpenAgain: "Abrir navegador",
		loginDone: "Sesión iniciada. El uso ahora se sincroniza con la nube.",
		loginFailed: "Error al iniciar sesión: {{error}}",
		logoutDone: "Sesión cerrada.",
		logoutOffline:
			"Sesión cerrada en este equipo, pero no se pudo conectar con la nube. Revoca el token en la página de tokens.",
		logoutFailed: "No se pudo cerrar la sesión: {{error}}",
		notLoggedIn: "No has iniciado sesión.",
	},
	fr: {
		openDashboard: "Ouvrir le tableau de bord Hashtrack",
		commandTitle: "Hashtrack : ouvrir le tableau de bord",
		commandDescription:
			"Afficher les statistiques détaillées de jetons et de coûts de ce dépôt",
		openFailed: "Impossible d’ouvrir le tableau de bord : {{error}}",
		loginTitle: "Hashtrack : se connecter",
		loginDescription:
			"Se connecter à votre compte cloud Hashtrack (ou en créer un) pour synchroniser l’utilisation",
		logoutTitle: "Hashtrack : se déconnecter",
		logoutDescription:
			"Arrêter la synchronisation avec le cloud et révoquer le jeton de cet appareil",
		loginPending: "Confirmez le code {{code}} dans votre navigateur",
		loginOpenAgain: "Ouvrir le navigateur",
		loginDone:
			"Connecté. L’utilisation est désormais synchronisée avec le cloud.",
		loginFailed: "Échec de la connexion : {{error}}",
		logoutDone: "Déconnecté.",
		logoutOffline:
			"Déconnecté localement, mais le cloud était injoignable. Révoquez le jeton sur la page des jetons.",
		logoutFailed: "Impossible de se déconnecter : {{error}}",
		notLoggedIn: "Non connecté.",
	},
	da: {
		openDashboard: "Åbn Hashtrack-dashboardet",
		commandTitle: "Hashtrack: åbn dashboard",
		commandDescription:
			"Vis detaljeret statistik over tokens og omkostninger for dette repository",
		openFailed: "Dashboardet kunne ikke åbnes: {{error}}",
		loginTitle: "Hashtrack: log ind",
		loginDescription:
			"Opret forbindelse til din Hashtrack-cloudkonto (eller opret en) for at synkronisere forbrug",
		logoutTitle: "Hashtrack: log ud",
		logoutDescription:
			"Stop synkronisering til skyen, og tilbagekald denne maskines token",
		loginPending: "Bekræft koden {{code}} i din browser",
		loginOpenAgain: "Åbn browser",
		loginDone: "Logget ind. Forbrug synkroniseres nu til skyen.",
		loginFailed: "Login mislykkedes: {{error}}",
		logoutDone: "Logget ud.",
		logoutOffline:
			"Logget ud her, men skyen kunne ikke nås. Tilbagekald tokenet på token-siden.",
		logoutFailed: "Kunne ikke logge ud: {{error}}",
		notLoggedIn: "Ikke logget ind.",
	},
	ja: {
		openDashboard: "Hashtrack ダッシュボードを開く",
		commandTitle: "Hashtrack: ダッシュボードを開く",
		commandDescription: "このリポジトリの詳細なトークンとコストの統計を表示",
		openFailed: "ダッシュボードを開けませんでした: {{error}}",
		loginTitle: "Hashtrack: ログイン",
		loginDescription:
			"使用量を同期するため Hashtrack クラウドのアカウントに接続（アカウントがなければ登録）",
		logoutTitle: "Hashtrack: ログアウト",
		logoutDescription:
			"クラウドへの同期を停止し、このマシンのトークンを取り消す",
		loginPending: "ブラウザでコード {{code}} を確認してください",
		loginOpenAgain: "ブラウザを開く",
		loginDone: "ログインしました。使用量はクラウドに同期されます。",
		loginFailed: "ログインに失敗しました: {{error}}",
		logoutDone: "ログアウトしました。",
		logoutOffline:
			"このマシンではログアウトしましたが、クラウドに接続できませんでした。トークンページでトークンを取り消してください。",
		logoutFailed: "ログアウトできませんでした: {{error}}",
		notLoggedIn: "ログインしていません。",
	},
	pl: {
		openDashboard: "Otwórz panel Hashtrack",
		commandTitle: "Hashtrack: otwórz panel",
		commandDescription:
			"Pokaż szczegółowe statystyki tokenów i kosztów tego repozytorium",
		openFailed: "Nie udało się otworzyć panelu: {{error}}",
		loginTitle: "Hashtrack: zaloguj się",
		loginDescription:
			"Połącz się z kontem Hashtrack w chmurze (lub załóż je), aby synchronizować użycie",
		logoutTitle: "Hashtrack: wyloguj się",
		logoutDescription:
			"Zatrzymaj synchronizację z chmurą i unieważnij token tego komputera",
		loginPending: "Potwierdź kod {{code}} w przeglądarce",
		loginOpenAgain: "Otwórz przeglądarkę",
		loginDone: "Zalogowano. Użycie jest teraz synchronizowane z chmurą.",
		loginFailed: "Logowanie nie powiodło się: {{error}}",
		logoutDone: "Wylogowano.",
		logoutOffline:
			"Wylogowano lokalnie, ale chmura była niedostępna. Unieważnij token na stronie tokenów.",
		logoutFailed: "Nie udało się wylogować: {{error}}",
		notLoggedIn: "Nie zalogowano.",
	},
	ru: {
		openDashboard: "Открыть панель Hashtrack",
		commandTitle: "Hashtrack: открыть панель",
		commandDescription:
			"Показать подробную статистику токенов и затрат для этого репозитория",
		openFailed: "Не удалось открыть панель: {{error}}",
		loginTitle: "Hashtrack: войти",
		loginDescription:
			"Подключиться к облачному аккаунту Hashtrack (или зарегистрироваться) для синхронизации использования",
		logoutTitle: "Hashtrack: выйти",
		logoutDescription:
			"Остановить синхронизацию с облаком и отозвать токен этого компьютера",
		loginPending: "Подтвердите код {{code}} в браузере",
		loginOpenAgain: "Открыть браузер",
		loginDone:
			"Вход выполнен. Использование теперь синхронизируется с облаком.",
		loginFailed: "Не удалось войти: {{error}}",
		logoutDone: "Выход выполнен.",
		logoutOffline:
			"Выход выполнен локально, но облако недоступно. Отзовите токен на странице токенов.",
		logoutFailed: "Не удалось выйти: {{error}}",
		notLoggedIn: "Вход не выполнен.",
	},
	uk: {
		openDashboard: "Відкрити панель Hashtrack",
		commandTitle: "Hashtrack: відкрити панель",
		commandDescription:
			"Показати докладну статистику токенів і витрат для цього репозиторію",
		openFailed: "Не вдалося відкрити панель: {{error}}",
		loginTitle: "Hashtrack: увійти",
		loginDescription:
			"Під’єднатися до хмарного облікового запису Hashtrack (або зареєструватися) для синхронізації використання",
		logoutTitle: "Hashtrack: вийти",
		logoutDescription:
			"Зупинити синхронізацію з хмарою та відкликати токен цього комп’ютера",
		loginPending: "Підтвердьте код {{code}} у браузері",
		loginOpenAgain: "Відкрити браузер",
		loginDone: "Вхід виконано. Використання тепер синхронізується з хмарою.",
		loginFailed: "Не вдалося увійти: {{error}}",
		logoutDone: "Вихід виконано.",
		logoutOffline:
			"Вихід виконано локально, але хмара недоступна. Відкличте токен на сторінці токенів.",
		logoutFailed: "Не вдалося вийти: {{error}}",
		notLoggedIn: "Вхід не виконано.",
	},
	bs: {
		openDashboard: "Otvori Hashtrack nadzornu ploču",
		commandTitle: "Hashtrack: otvori nadzornu ploču",
		commandDescription:
			"Prikaži detaljnu statistiku tokena i troškova za ovaj repozitorij",
		openFailed: "Nadzornu ploču nije moguće otvoriti: {{error}}",
		loginTitle: "Hashtrack: prijava",
		loginDescription:
			"Poveži se s Hashtrack računom u oblaku (ili se registruj) radi sinhronizacije potrošnje",
		logoutTitle: "Hashtrack: odjava",
		logoutDescription:
			"Zaustavi sinhronizaciju s oblakom i opozovi token ovog računara",
		loginPending: "Potvrdi kod {{code}} u pregledniku",
		loginOpenAgain: "Otvori preglednik",
		loginDone: "Prijava uspjela. Potrošnja se sada sinhronizuje s oblakom.",
		loginFailed: "Prijava nije uspjela: {{error}}",
		logoutDone: "Odjava uspjela.",
		logoutOffline:
			"Odjava je izvršena lokalno, ali oblak nije dostupan. Opozovi token na stranici s tokenima.",
		logoutFailed: "Odjava nije moguća: {{error}}",
		notLoggedIn: "Niste prijavljeni.",
	},
	ar: {
		openDashboard: "فتح لوحة Hashtrack",
		commandTitle: "Hashtrack: فتح لوحة المعلومات",
		commandDescription: "عرض إحصاءات تفصيلية للرموز والتكاليف لهذا المستودع",
		openFailed: "تعذّر فتح لوحة المعلومات: {{error}}",
		loginTitle: "Hashtrack: تسجيل الدخول",
		loginDescription:
			"الاتصال بحسابك السحابي في Hashtrack (أو إنشاء حساب) لمزامنة الاستخدام",
		logoutTitle: "Hashtrack: تسجيل الخروج",
		logoutDescription: "إيقاف المزامنة مع السحابة وإبطال رمز هذا الجهاز",
		loginPending: "أكّد الرمز {{code}} في متصفحك",
		loginOpenAgain: "فتح المتصفح",
		loginDone: "تم تسجيل الدخول. تتم الآن مزامنة الاستخدام مع السحابة.",
		loginFailed: "فشل تسجيل الدخول: {{error}}",
		logoutDone: "تم تسجيل الخروج.",
		logoutOffline:
			"تم تسجيل الخروج هنا، لكن تعذّر الوصول إلى السحابة. أبطِل الرمز من صفحة الرموز.",
		logoutFailed: "تعذّر تسجيل الخروج: {{error}}",
		notLoggedIn: "لم تسجّل الدخول.",
	},
	he: {
		openDashboard: "פתיחת לוח הבקרה של Hashtrack",
		commandTitle: "Hashtrack: פתיחת לוח הבקרה",
		commandDescription:
			"הצגת סטטיסטיקות מפורטות של אסימונים ועלויות עבור מאגר זה",
		openFailed: "לא ניתן לפתוח את לוח הבקרה: {{error}}",
		loginTitle: "Hashtrack: התחברות",
		loginDescription:
			"התחברות לחשבון הענן של Hashtrack (או הרשמה) לסנכרון השימוש",
		logoutTitle: "Hashtrack: התנתקות",
		logoutDescription: "הפסקת הסנכרון לענן וביטול האסימון של מחשב זה",
		loginPending: "יש לאשר את הקוד {{code}} בדפדפן",
		loginOpenAgain: "פתיחת הדפדפן",
		loginDone: "התחברת. השימוש מסונכרן כעת לענן.",
		loginFailed: "ההתחברות נכשלה: {{error}}",
		logoutDone: "התנתקת.",
		logoutOffline:
			"התנתקת כאן, אך לא ניתן היה להגיע לענן. יש לבטל את האסימון בדף האסימונים.",
		logoutFailed: "לא ניתן להתנתק: {{error}}",
		notLoggedIn: "לא מחובר.",
	},
	no: {
		openDashboard: "Åpne Hashtrack-dashbordet",
		commandTitle: "Hashtrack: åpne dashbord",
		commandDescription:
			"Vis detaljert statistikk over tokens og kostnader for dette repositoriet",
		openFailed: "Kunne ikke åpne dashbordet: {{error}}",
		loginTitle: "Hashtrack: logg inn",
		loginDescription:
			"Koble til Hashtrack-skykontoen din (eller registrer deg) for å synkronisere forbruk",
		logoutTitle: "Hashtrack: logg ut",
		logoutDescription:
			"Stopp synkronisering til skyen og tilbakekall tokenet for denne maskinen",
		loginPending: "Bekreft koden {{code}} i nettleseren",
		loginOpenAgain: "Åpne nettleser",
		loginDone: "Logget inn. Forbruket synkroniseres nå til skyen.",
		loginFailed: "Innlogging mislyktes: {{error}}",
		logoutDone: "Logget ut.",
		logoutOffline:
			"Logget ut her, men skyen kunne ikke nås. Tilbakekall tokenet på token-siden.",
		logoutFailed: "Kunne ikke logge ut: {{error}}",
		notLoggedIn: "Ikke logget inn.",
	},
	br: {
		openDashboard: "Abrir o painel do Hashtrack",
		commandTitle: "Hashtrack: abrir painel",
		commandDescription:
			"Mostrar estatísticas detalhadas de tokens e custos deste repositório",
		openFailed: "Não foi possível abrir o painel: {{error}}",
		loginTitle: "Hashtrack: entrar",
		loginDescription:
			"Conectar à sua conta na nuvem do Hashtrack (ou criar uma) para sincronizar o uso",
		logoutTitle: "Hashtrack: sair",
		logoutDescription:
			"Parar de sincronizar com a nuvem e revogar o token desta máquina",
		loginPending: "Confirme o código {{code}} no navegador",
		loginOpenAgain: "Abrir navegador",
		loginDone: "Conectado. O uso agora é sincronizado com a nuvem.",
		loginFailed: "Falha ao entrar: {{error}}",
		logoutDone: "Desconectado.",
		logoutOffline:
			"Desconectado aqui, mas a nuvem estava inacessível. Revogue o token na página de tokens.",
		logoutFailed: "Não foi possível sair: {{error}}",
		notLoggedIn: "Não conectado.",
	},
	th: {
		openDashboard: "เปิดแดชบอร์ด Hashtrack",
		commandTitle: "Hashtrack: เปิดแดชบอร์ด",
		commandDescription: "แสดงสถิติโดยละเอียดของโทเค็นและค่าใช้จ่ายสำหรับที่เก็บนี้",
		openFailed: "ไม่สามารถเปิดแดชบอร์ดได้: {{error}}",
		loginTitle: "Hashtrack: เข้าสู่ระบบ",
		loginDescription:
			"เชื่อมต่อกับบัญชีคลาวด์ Hashtrack (หรือสมัครหากยังไม่มี) เพื่อซิงค์การใช้งาน",
		logoutTitle: "Hashtrack: ออกจากระบบ",
		logoutDescription: "หยุดซิงค์ไปยังคลาวด์และเพิกถอนโทเค็นของเครื่องนี้",
		loginPending: "ยืนยันรหัส {{code}} ในเบราว์เซอร์ของคุณ",
		loginOpenAgain: "เปิดเบราว์เซอร์",
		loginDone: "เข้าสู่ระบบแล้ว ตอนนี้การใช้งานจะซิงค์ไปยังคลาวด์",
		loginFailed: "เข้าสู่ระบบไม่สำเร็จ: {{error}}",
		logoutDone: "ออกจากระบบแล้ว",
		logoutOffline:
			"ออกจากระบบในเครื่องนี้แล้ว แต่ไม่สามารถเชื่อมต่อคลาวด์ได้ โปรดเพิกถอนโทเค็นในหน้าโทเค็น",
		logoutFailed: "ไม่สามารถออกจากระบบได้: {{error}}",
		notLoggedIn: "ยังไม่ได้เข้าสู่ระบบ",
	},
	tr: {
		openDashboard: "Hashtrack panosunu aç",
		commandTitle: "Hashtrack: panoyu aç",
		commandDescription:
			"Bu depo için ayrıntılı token ve maliyet istatistiklerini göster",
		openFailed: "Pano açılamadı: {{error}}",
		loginTitle: "Hashtrack: giriş yap",
		loginDescription:
			"Kullanımı eşitlemek için Hashtrack bulut hesabına bağlan (hesabın yoksa kaydol)",
		logoutTitle: "Hashtrack: çıkış yap",
		logoutDescription:
			"Buluta eşitlemeyi durdur ve bu makinenin token'ını iptal et",
		loginPending: "Tarayıcıda {{code}} kodunu onayla",
		loginOpenAgain: "Tarayıcıyı aç",
		loginDone: "Giriş yapıldı. Kullanım artık buluta eşitleniyor.",
		loginFailed: "Giriş başarısız: {{error}}",
		logoutDone: "Çıkış yapıldı.",
		logoutOffline:
			"Burada çıkış yapıldı ancak buluta ulaşılamadı. Token'ı tokenlar sayfasından iptal et.",
		logoutFailed: "Çıkış yapılamadı: {{error}}",
		notLoggedIn: "Giriş yapılmadı.",
	},
	hi: {
		openDashboard: "Hashtrack डैशबोर्ड खोलें",
		commandTitle: "Hashtrack: डैशबोर्ड खोलें",
		commandDescription: "इस रिपॉज़िटरी के विस्तृत टोकन और लागत आँकड़े दिखाएँ",
		openFailed: "डैशबोर्ड खोल नहीं सका: {{error}}",
		loginTitle: "Hashtrack: लॉग इन करें",
		loginDescription:
			"उपयोग सिंक करने के लिए अपने Hashtrack क्लाउड खाते से कनेक्ट करें (खाता न हो तो साइन अप करें)",
		logoutTitle: "Hashtrack: लॉग आउट करें",
		logoutDescription: "क्लाउड पर सिंक रोकें और इस मशीन का टोकन रद्द करें",
		loginPending: "अपने ब्राउज़र में कोड {{code}} की पुष्टि करें",
		loginOpenAgain: "ब्राउज़र खोलें",
		loginDone: "लॉग इन हो गया। उपयोग अब क्लाउड पर सिंक होता है।",
		loginFailed: "लॉग इन विफल: {{error}}",
		logoutDone: "लॉग आउट हो गया।",
		logoutOffline:
			"यहाँ लॉग आउट हो गया, लेकिन क्लाउड तक पहुँचा नहीं जा सका। टोकन पेज पर टोकन रद्द करें।",
		logoutFailed: "लॉग आउट नहीं हो सका: {{error}}",
		notLoggedIn: "लॉग इन नहीं है।",
	},
	nl: {
		openDashboard: "Hashtrack-dashboard openen",
		commandTitle: "Hashtrack: dashboard openen",
		commandDescription:
			"Gedetailleerde token- en kostenstatistieken voor deze repository tonen",
		openFailed: "Kan het dashboard niet openen: {{error}}",
		loginTitle: "Hashtrack: inloggen",
		loginDescription:
			"Verbinden met je Hashtrack-cloudaccount (of registreren) om gebruik te synchroniseren",
		logoutTitle: "Hashtrack: uitloggen",
		logoutDescription:
			"Synchronisatie met de cloud stoppen en het token van deze machine intrekken",
		loginPending: "Bevestig code {{code}} in je browser",
		loginOpenAgain: "Browser openen",
		loginDone: "Ingelogd. Gebruik wordt nu met de cloud gesynchroniseerd.",
		loginFailed: "Inloggen mislukt: {{error}}",
		logoutDone: "Uitgelogd.",
		logoutOffline:
			"Hier uitgelogd, maar de cloud was niet bereikbaar. Trek het token in op de tokenpagina.",
		logoutFailed: "Kan niet uitloggen: {{error}}",
		notLoggedIn: "Niet ingelogd.",
	},
	id: {
		openDashboard: "Buka dasbor Hashtrack",
		commandTitle: "Hashtrack: buka dasbor",
		commandDescription:
			"Tampilkan statistik token dan biaya terperinci untuk repositori ini",
		openFailed: "Tidak dapat membuka dasbor: {{error}}",
		loginTitle: "Hashtrack: masuk",
		loginDescription:
			"Hubungkan ke akun cloud Hashtrack Anda (atau daftar) untuk menyinkronkan penggunaan",
		logoutTitle: "Hashtrack: keluar",
		logoutDescription:
			"Hentikan sinkronisasi ke cloud dan cabut token perangkat ini",
		loginPending: "Konfirmasi kode {{code}} di browser Anda",
		loginOpenAgain: "Buka browser",
		loginDone: "Berhasil masuk. Penggunaan kini disinkronkan ke cloud.",
		loginFailed: "Gagal masuk: {{error}}",
		logoutDone: "Berhasil keluar.",
		logoutOffline:
			"Sudah keluar di perangkat ini, tetapi cloud tidak dapat dijangkau. Cabut token di halaman token.",
		logoutFailed: "Tidak dapat keluar: {{error}}",
		notLoggedIn: "Belum masuk.",
	},
	vi: {
		openDashboard: "Mở bảng điều khiển Hashtrack",
		commandTitle: "Hashtrack: mở bảng điều khiển",
		commandDescription:
			"Hiển thị số liệu thống kê chi tiết về token và chi phí của kho lưu trữ này",
		openFailed: "Không thể mở bảng điều khiển: {{error}}",
		loginTitle: "Hashtrack: đăng nhập",
		loginDescription:
			"Kết nối với tài khoản đám mây Hashtrack (hoặc đăng ký) để đồng bộ mức sử dụng",
		logoutTitle: "Hashtrack: đăng xuất",
		logoutDescription: "Ngừng đồng bộ lên đám mây và thu hồi token của máy này",
		loginPending: "Xác nhận mã {{code}} trong trình duyệt",
		loginOpenAgain: "Mở trình duyệt",
		loginDone: "Đã đăng nhập. Mức sử dụng giờ được đồng bộ lên đám mây.",
		loginFailed: "Đăng nhập thất bại: {{error}}",
		logoutDone: "Đã đăng xuất.",
		logoutOffline:
			"Đã đăng xuất trên máy này nhưng không thể kết nối đám mây. Hãy thu hồi token trên trang token.",
		logoutFailed: "Không thể đăng xuất: {{error}}",
		notLoggedIn: "Chưa đăng nhập.",
	},
	it: {
		openDashboard: "Apri la dashboard di Hashtrack",
		commandTitle: "Hashtrack: apri dashboard",
		commandDescription:
			"Mostra statistiche dettagliate su token e costi per questo repository",
		openFailed: "Impossibile aprire la dashboard: {{error}}",
		loginTitle: "Hashtrack: accedi",
		loginDescription:
			"Collegati al tuo account cloud di Hashtrack (o registrati) per sincronizzare l’utilizzo",
		logoutTitle: "Hashtrack: esci",
		logoutDescription:
			"Interrompi la sincronizzazione con il cloud e revoca il token di questo computer",
		loginPending: "Conferma il codice {{code}} nel browser",
		loginOpenAgain: "Apri il browser",
		loginDone:
			"Accesso effettuato. L’utilizzo ora viene sincronizzato con il cloud.",
		loginFailed: "Accesso non riuscito: {{error}}",
		logoutDone: "Disconnesso.",
		logoutOffline:
			"Disconnesso qui, ma il cloud non era raggiungibile. Revoca il token nella pagina dei token.",
		logoutFailed: "Impossibile uscire: {{error}}",
		notLoggedIn: "Accesso non effettuato.",
	},
	ur: {
		openDashboard: "Hashtrack ڈیش بورڈ کھولیں",
		commandTitle: "Hashtrack: ڈیش بورڈ کھولیں",
		commandDescription:
			"اس ریپوزٹری کے تفصیلی ٹوکن اور لاگت کے اعداد و شمار دکھائیں",
		openFailed: "ڈیش بورڈ کھولا نہیں جا سکا: {{error}}",
		loginTitle: "Hashtrack: لاگ ان کریں",
		loginDescription:
			"استعمال سنک کرنے کے لیے اپنے Hashtrack کلاؤڈ اکاؤنٹ سے جڑیں (اکاؤنٹ نہ ہو تو سائن اپ کریں)",
		logoutTitle: "Hashtrack: لاگ آؤٹ کریں",
		logoutDescription: "کلاؤڈ پر سنک روکیں اور اس مشین کا ٹوکن منسوخ کریں",
		loginPending: "اپنے براؤزر میں کوڈ {{code}} کی تصدیق کریں",
		loginOpenAgain: "براؤزر کھولیں",
		loginDone: "لاگ ان ہو گیا۔ استعمال اب کلاؤڈ پر سنک ہوتا ہے۔",
		loginFailed: "لاگ ان ناکام: {{error}}",
		logoutDone: "لاگ آؤٹ ہو گیا۔",
		logoutOffline:
			"یہاں لاگ آؤٹ ہو گیا، لیکن کلاؤڈ تک رسائی نہیں ہو سکی۔ ٹوکنز کے صفحے پر ٹوکن منسوخ کریں۔",
		logoutFailed: "لاگ آؤٹ نہیں ہو سکا: {{error}}",
		notLoggedIn: "لاگ ان نہیں ہے۔",
	},
	pa: {
		openDashboard: "Hashtrack ڈیش بورڈ کھولو",
		commandTitle: "Hashtrack: ڈیش بورڈ کھولو",
		commandDescription:
			"ایس ریپوزٹری دے تفصیلی ٹوکن تے لاگت دے اعداد و شمار وکھاؤ",
		openFailed: "ڈیش بورڈ کھول نئیں سکیا: {{error}}",
		loginTitle: "Hashtrack: لاگ ان کرو",
		loginDescription:
			"ورتوں سنک کرن لئی اپنے Hashtrack کلاؤڈ کھاتے نال جڑو (کھاتہ نئیں تے سائن اپ کرو)",
		logoutTitle: "Hashtrack: لاگ آؤٹ کرو",
		logoutDescription: "کلاؤڈ تے سنک روکو تے ایس مشین دا ٹوکن منسوخ کرو",
		loginPending: "اپنے براؤزر وچ کوڈ {{code}} دی تصدیق کرو",
		loginOpenAgain: "براؤزر کھولو",
		loginDone: "لاگ ان ہو گیا۔ ورتوں ہُن کلاؤڈ تے سنک ہوندی اے۔",
		loginFailed: "لاگ ان ناکام: {{error}}",
		logoutDone: "لاگ آؤٹ ہو گیا۔",
		logoutOffline:
			"ایتھے لاگ آؤٹ ہو گیا، پر کلاؤڈ تک پہنچ نئیں ہو سکی۔ ٹوکناں والے صفحے تے ٹوکن منسوخ کرو۔",
		logoutFailed: "لاگ آؤٹ نئیں ہو سکیا: {{error}}",
		notLoggedIn: "لاگ ان نئیں اے۔",
	},
	az: {
		openDashboard: "Hashtrack idarə panelini aç",
		commandTitle: "Hashtrack: idarə panelini aç",
		commandDescription:
			"Bu repozitoriya üçün ətraflı token və xərc statistikasını göstər",
		openFailed: "İdarə panelini açmaq mümkün olmadı: {{error}}",
		loginTitle: "Hashtrack: daxil ol",
		loginDescription:
			"İstifadəni sinxronlaşdırmaq üçün Hashtrack bulud hesabına qoşul (hesab yoxdursa, qeydiyyatdan keç)",
		logoutTitle: "Hashtrack: çıxış et",
		logoutDescription:
			"Buluda sinxronlaşdırmanı dayandır və bu cihazın tokenini ləğv et",
		loginPending: "Brauzerdə {{code}} kodunu təsdiqlə",
		loginOpenAgain: "Brauzeri aç",
		loginDone: "Daxil oldunuz. İstifadə artıq buluda sinxronlaşdırılır.",
		loginFailed: "Daxil olmaq mümkün olmadı: {{error}}",
		logoutDone: "Çıxış edildi.",
		logoutOffline:
			"Burada çıxış edildi, lakin buluda qoşulmaq mümkün olmadı. Tokeni tokenlər səhifəsində ləğv edin.",
		logoutFailed: "Çıxış etmək mümkün olmadı: {{error}}",
		notLoggedIn: "Daxil olunmayıb.",
	},
	fi: {
		openDashboard: "Avaa Hashtrack-koontinäkymä",
		commandTitle: "Hashtrack: avaa koontinäkymä",
		commandDescription:
			"Näytä tämän tietovaraston yksityiskohtaiset token- ja kustannustilastot",
		openFailed: "Koontinäkymää ei voitu avata: {{error}}",
		loginTitle: "Hashtrack: kirjaudu sisään",
		loginDescription:
			"Yhdistä Hashtrack-pilvitiliisi (tai rekisteröidy) käytön synkronoimiseksi",
		logoutTitle: "Hashtrack: kirjaudu ulos",
		logoutDescription: "Lopeta synkronointi pilveen ja peru tämän koneen token",
		loginPending: "Vahvista koodi {{code}} selaimessa",
		loginOpenAgain: "Avaa selain",
		loginDone: "Kirjauduttu sisään. Käyttö synkronoidaan nyt pilveen.",
		loginFailed: "Kirjautuminen epäonnistui: {{error}}",
		logoutDone: "Kirjauduttu ulos.",
		logoutOffline:
			"Kirjauduttu ulos täällä, mutta pilveen ei saatu yhteyttä. Peru token tokenisivulla.",
		logoutFailed: "Uloskirjautuminen epäonnistui: {{error}}",
		notLoggedIn: "Ei kirjautunut sisään.",
	},
	sv: {
		openDashboard: "Öppna Hashtrack-instrumentpanelen",
		commandTitle: "Hashtrack: öppna instrumentpanelen",
		commandDescription:
			"Visa detaljerad statistik över tokens och kostnader för detta repo",
		openFailed: "Det gick inte att öppna instrumentpanelen: {{error}}",
		loginTitle: "Hashtrack: logga in",
		loginDescription:
			"Anslut till ditt Hashtrack-molnkonto (eller registrera dig) för att synkronisera användning",
		logoutTitle: "Hashtrack: logga ut",
		logoutDescription:
			"Sluta synkronisera till molnet och återkalla den här datorns token",
		loginPending: "Bekräfta koden {{code}} i webbläsaren",
		loginOpenAgain: "Öppna webbläsaren",
		loginDone: "Inloggad. Användningen synkroniseras nu till molnet.",
		loginFailed: "Inloggningen misslyckades: {{error}}",
		logoutDone: "Utloggad.",
		logoutOffline:
			"Utloggad här, men molnet gick inte att nå. Återkalla token på tokensidan.",
		logoutFailed: "Det gick inte att logga ut: {{error}}",
		notLoggedIn: "Inte inloggad.",
	},
	am: {
		openDashboard: "የHashtrack ዳሽቦርድ ክፈት",
		commandTitle: "Hashtrack: ዳሽቦርድ ክፈት",
		commandDescription: "የዚህ ማከማቻ ዝርዝር የቶከን እና የወጪ ስታቲስቲክስ አሳይ",
		openFailed: "ዳሽቦርዱን መክፈት አልተቻለም: {{error}}",
		loginTitle: "Hashtrack: ግባ",
		loginDescription:
			"አጠቃቀምን ለማመሳሰል ከHashtrack ደመና መለያዎ ጋር ይገናኙ (መለያ ከሌለዎት ይመዝገቡ)",
		logoutTitle: "Hashtrack: ውጣ",
		logoutDescription: "ወደ ደመናው ማመሳሰልን አቁም እና የዚህን ማሽን ቶከን ሰርዝ",
		loginPending: "በአሳሽዎ ውስጥ ኮድ {{code}} ያረጋግጡ",
		loginOpenAgain: "አሳሽ ክፈት",
		loginDone: "ገብተዋል። አጠቃቀም አሁን ከደመናው ጋር ይመሳሰላል።",
		loginFailed: "መግባት አልተሳካም: {{error}}",
		logoutDone: "ወጥተዋል።",
		logoutOffline:
			"እዚህ ወጥተዋል፣ ነገር ግን ደመናው ሊደረስበት አልቻለም። ቶከኑን በቶከኖች ገጽ ላይ ይሰርዙ።",
		logoutFailed: "መውጣት አልተቻለም: {{error}}",
		notLoggedIn: "አልገቡም።",
	},
	bg: {
		openDashboard: "Отвори таблото на Hashtrack",
		commandTitle: "Hashtrack: отвори табло",
		commandDescription:
			"Покажи подробна статистика за токени и разходи за това хранилище",
		openFailed: "Таблото не може да бъде отворено: {{error}}",
		loginTitle: "Hashtrack: вход",
		loginDescription:
			"Свържи се с облачния си акаунт в Hashtrack (или се регистрирай) за синхронизиране на използването",
		logoutTitle: "Hashtrack: изход",
		logoutDescription:
			"Спри синхронизирането с облака и отмени токена на този компютър",
		loginPending: "Потвърди кода {{code}} в браузъра",
		loginOpenAgain: "Отвори браузъра",
		loginDone: "Влязохте. Използването вече се синхронизира с облака.",
		loginFailed: "Неуспешен вход: {{error}}",
		logoutDone: "Излязохте.",
		logoutOffline:
			"Излязохте локално, но облакът е недостъпен. Отменете токена на страницата с токени.",
		logoutFailed: "Изходът не беше успешен: {{error}}",
		notLoggedIn: "Не сте влезли.",
	},
	bn: {
		openDashboard: "Hashtrack ড্যাশবোর্ড খুলুন",
		commandTitle: "Hashtrack: ড্যাশবোর্ড খুলুন",
		commandDescription: "এই রিপোজিটরির বিস্তারিত টোকেন ও খরচের পরিসংখ্যান দেখান",
		openFailed: "ড্যাশবোর্ড খোলা যায়নি: {{error}}",
		loginTitle: "Hashtrack: লগ ইন করুন",
		loginDescription:
			"ব্যবহার সিঙ্ক করতে আপনার Hashtrack ক্লাউড অ্যাকাউন্টে সংযুক্ত হন (অ্যাকাউন্ট না থাকলে সাইন আপ করুন)",
		logoutTitle: "Hashtrack: লগ আউট করুন",
		logoutDescription: "ক্লাউডে সিঙ্ক বন্ধ করুন এবং এই মেশিনের টোকেন বাতিল করুন",
		loginPending: "আপনার ব্রাউজারে কোড {{code}} নিশ্চিত করুন",
		loginOpenAgain: "ব্রাউজার খুলুন",
		loginDone: "লগ ইন হয়েছে। ব্যবহার এখন ক্লাউডে সিঙ্ক হয়।",
		loginFailed: "লগ ইন ব্যর্থ: {{error}}",
		logoutDone: "লগ আউট হয়েছে।",
		logoutOffline:
			"এখানে লগ আউট হয়েছে, কিন্তু ক্লাউডে পৌঁছানো যায়নি। টোকেন পৃষ্ঠায় টোকেনটি বাতিল করুন।",
		logoutFailed: "লগ আউট করা যায়নি: {{error}}",
		notLoggedIn: "লগ ইন করা নেই।",
	},
	ca: {
		openDashboard: "Obre el tauler del Hashtrack",
		commandTitle: "Hashtrack: obre el tauler",
		commandDescription:
			"Mostra estadístiques detallades de tokens i costos d'aquest repositori",
		openFailed: "No s'ha pogut obrir el tauler: {{error}}",
		loginTitle: "Hashtrack: inicia la sessió",
		loginDescription:
			"Connecta't al teu compte del Hashtrack al núvol (o crea'n un) per sincronitzar l'ús",
		logoutTitle: "Hashtrack: tanca la sessió",
		logoutDescription:
			"Atura la sincronització amb el núvol i revoca el token d'aquest ordinador",
		loginPending: "Confirma el codi {{code}} al navegador",
		loginOpenAgain: "Obre el navegador",
		loginDone: "Sessió iniciada. L'ús ara se sincronitza amb el núvol.",
		loginFailed: "No s'ha pogut iniciar la sessió: {{error}}",
		logoutDone: "Sessió tancada.",
		logoutOffline:
			"Sessió tancada aquí, però no s'ha pogut accedir al núvol. Revoca el token a la pàgina de tokens.",
		logoutFailed: "No s'ha pogut tancar la sessió: {{error}}",
		notLoggedIn: "No has iniciat la sessió.",
	},
	cs: {
		openDashboard: "Otevřít panel Hashtrack",
		commandTitle: "Hashtrack: otevřít panel",
		commandDescription:
			"Zobrazit podrobné statistiky tokenů a nákladů pro toto úložiště",
		openFailed: "Panel se nepodařilo otevřít: {{error}}",
		loginTitle: "Hashtrack: přihlásit se",
		loginDescription:
			"Připojit se ke cloudovému účtu Hashtrack (nebo se zaregistrovat) a synchronizovat využití",
		logoutTitle: "Hashtrack: odhlásit se",
		logoutDescription:
			"Zastavit synchronizaci do cloudu a zneplatnit token tohoto počítače",
		loginPending: "Potvrďte kód {{code}} v prohlížeči",
		loginOpenAgain: "Otevřít prohlížeč",
		loginDone: "Přihlášeno. Využití se nyní synchronizuje do cloudu.",
		loginFailed: "Přihlášení se nezdařilo: {{error}}",
		logoutDone: "Odhlášeno.",
		logoutOffline:
			"Odhlášeno místně, ale cloud nebyl dostupný. Zneplatněte token na stránce tokenů.",
		logoutFailed: "Odhlášení se nezdařilo: {{error}}",
		notLoggedIn: "Nepřihlášeno.",
	},
	dv: {
		openDashboard: "Hashtrack ޑޭޝްބޯޑް ހުޅުވާ",
		commandTitle: "Hashtrack: ޑޭޝްބޯޑް ހުޅުވާ",
		commandDescription: "މި ރެޕޮޒިޓަރީގެ ޓޯކަން އަދި ޚަރަދުގެ ތަފްސީލް ތަފާސްހިސާބު ދައްކާ",
		openFailed: "ޑޭޝްބޯޑް ހުޅުވޭކަށް ނުވި: {{error}}",
		loginTitle: "Hashtrack: ލޮގިން ކުރޭ",
		loginDescription:
			"ބޭނުންކުރި މިންވަރު ސިންކް ކުރުމަށް Hashtrack ކްލައުޑް އެކައުންޓާ ގުޅާ (އެކައުންޓެއް ނެތްނަމަ ސައިން އަޕް ކުރޭ)",
		logoutTitle: "Hashtrack: ލޮގްއައުޓް ކުރޭ",
		logoutDescription: "ކްލައުޑާ ސިންކް ކުރުން ހުއްޓާލައި މި މެޝިނުގެ ޓޯކަން ބާތިލް ކުރޭ",
		loginPending: "ބްރައުޒަރުގައި ކޯޑް {{code}} ކަށަވަރު ކުރޭ",
		loginOpenAgain: "ބްރައުޒަރު ހުޅުވާ",
		loginDone: "ލޮގިން ވެއްޖެ. ބޭނުންކުރި މިންވަރު މިހާރު ކްލައުޑާ ސިންކް ވެއެވެ.",
		loginFailed: "ލޮގިން ނުވި: {{error}}",
		logoutDone: "ލޮގްއައުޓް ވެއްޖެ.",
		logoutOffline: "މިތާނގައި ލޮގްއައުޓް ވެއްޖެ، ނަމަވެސް ކްލައުޑާ ގުޅޭކަށް ނުވި. ޓޯކަންގެ ޞަފްޙާއިން ޓޯކަން ބާތިލް ކުރޭ.",
		logoutFailed: "ލޮގްއައުޓް ވޭކަށް ނުވި: {{error}}",
		notLoggedIn: "ލޮގިން ވެފައެއް ނުވޭ.",
	},
	dz: {
		openDashboard: "Hashtrack གི་ཌེཤ་བོརཌ་ཕྱེ་ཕྱེཝ",
		commandTitle: "Hashtrack: ཌེཤ་བོརཌ་ཕྱེ་ཕྱེཝ",
		commandDescription: "མཛོད་ཁང་འདི་གི་ཊོ་ཀེན་དང་ཟད་འགྲོའི་སྡོམ་ཚིག་ཞིབ་ཕྲ་སྟོན",
		openFailed: "ཌེཤ་བོརཌ་ཕྱེ་མ་ཚུགས: {{error}}",
		loginTitle: "Hashtrack: ནང་འཛུལ",
		loginDescription:
			"ལག་ལེན་མཉམ་སྦྲགས་འབད་ནིའི་དོན་ལུ་ Hashtrack ཀལའུཌི་རྩིས་ཐོ་དང་མཐུད (རྩིས་ཐོ་མེད་པ་ཅིན་ མིང་རྟགས་བཀོད)",
		logoutTitle: "Hashtrack: ཕྱིར་ཐོན",
		logoutDescription: "ཀལའུཌི་ལུ་མཉམ་སྦྲགས་བཀག་ཞིནམ་ལས་ གློག་འཕྲུལ་འདི་གི་ཊོ་ཀེན་ཆ་མེད་བཟོ",
		loginPending: "བརའུ་ཟར་ནང་ ཨང་རྟགས་ {{code}} ངེས་བདེན་བཟོ",
		loginOpenAgain: "བརའུ་ཟར་ཕྱེ",
		loginDone: "ནང་འཛུལ་ཡི། ལག་ལེན་ད་ལྟ་ཀལའུཌི་ལུ་མཉམ་སྦྲགས་འབདཝ་ཨིན།",
		loginFailed: "ནང་འཛུལ་མ་ཚུགས: {{error}}",
		logoutDone: "ཕྱིར་ཐོན་ཡི།",
		logoutOffline:
			"ནཱ་ལས་ཕྱིར་ཐོན་ཡི་ འདི་འབདཝ་ད་ ཀལའུཌི་ལུ་ལྷོད་མ་ཚུགས། ཊོ་ཀེན་ཤོག་ལེབ་ནང་ ཊོ་ཀེན་ཆ་མེད་བཟོ།",
		logoutFailed: "ཕྱིར་ཐོན་མ་ཚུགས: {{error}}",
		notLoggedIn: "ནང་འཛུལ་མ་འབད་བས།",
	},
	el: {
		openDashboard: "Άνοιγμα του πίνακα ελέγχου του Hashtrack",
		commandTitle: "Hashtrack: άνοιγμα πίνακα ελέγχου",
		commandDescription:
			"Εμφάνιση λεπτομερών στατιστικών token και κόστους για αυτό το αποθετήριο",
		openFailed: "Δεν ήταν δυνατό το άνοιγμα του πίνακα ελέγχου: {{error}}",
		loginTitle: "Hashtrack: σύνδεση",
		loginDescription:
			"Σύνδεση με τον λογαριασμό cloud του Hashtrack (ή εγγραφή) για συγχρονισμό της χρήσης",
		logoutTitle: "Hashtrack: αποσύνδεση",
		logoutDescription:
			"Διακοπή συγχρονισμού με το cloud και ανάκληση του token αυτού του υπολογιστή",
		loginPending: "Επιβεβαιώστε τον κωδικό {{code}} στο πρόγραμμα περιήγησης",
		loginOpenAgain: "Άνοιγμα προγράμματος περιήγησης",
		loginDone: "Συνδεθήκατε. Η χρήση συγχρονίζεται πλέον με το cloud.",
		loginFailed: "Η σύνδεση απέτυχε: {{error}}",
		logoutDone: "Αποσυνδεθήκατε.",
		logoutOffline:
			"Αποσυνδεθήκατε τοπικά, αλλά το cloud δεν ήταν προσβάσιμο. Ανακαλέστε το token στη σελίδα των tokens.",
		logoutFailed: "Δεν ήταν δυνατή η αποσύνδεση: {{error}}",
		notLoggedIn: "Δεν έχετε συνδεθεί.",
	},
	et: {
		openDashboard: "Ava Hashtracki juhtpaneel",
		commandTitle: "Hashtrack: ava juhtpaneel",
		commandDescription:
			"Näita selle hoidla üksikasjalikku tokeni- ja kulustatistikat",
		openFailed: "Juhtpaneeli ei saanud avada: {{error}}",
		loginTitle: "Hashtrack: logi sisse",
		loginDescription:
			"Ühenda oma Hashtracki pilvekontoga (või registreeru), et kasutust sünkroonida",
		logoutTitle: "Hashtrack: logi välja",
		logoutDescription:
			"Lõpeta pilve sünkroonimine ja tühista selle masina token",
		loginPending: "Kinnita brauseris kood {{code}}",
		loginOpenAgain: "Ava brauser",
		loginDone: "Sisse logitud. Kasutus sünkroonitakse nüüd pilve.",
		loginFailed: "Sisselogimine ebaõnnestus: {{error}}",
		logoutDone: "Välja logitud.",
		logoutOffline:
			"Siin välja logitud, kuid pilv polnud kättesaadav. Tühista token tokenite lehel.",
		logoutFailed: "Väljalogimine ebaõnnestus: {{error}}",
		notLoggedIn: "Pole sisse logitud.",
	},
	fa: {
		openDashboard: "باز کردن داشبورد Hashtrack",
		commandTitle: "Hashtrack: باز کردن داشبورد",
		commandDescription: "نمایش آمار دقیق توکن و هزینه برای این مخزن",
		openFailed: "داشبورد باز نشد: {{error}}",
		loginTitle: "Hashtrack: ورود",
		loginDescription:
			"اتصال به حساب ابری Hashtrack (یا ثبت‌نام) برای همگام‌سازی مصرف",
		logoutTitle: "Hashtrack: خروج",
		logoutDescription: "توقف همگام‌سازی با ابر و لغو توکن این دستگاه",
		loginPending: "کد {{code}} را در مرورگر تأیید کنید",
		loginOpenAgain: "باز کردن مرورگر",
		loginDone: "وارد شدید. مصرف اکنون با ابر همگام‌سازی می‌شود.",
		loginFailed: "ورود ناموفق بود: {{error}}",
		logoutDone: "خارج شدید.",
		logoutOffline:
			"در اینجا خارج شدید، اما دسترسی به ابر ممکن نبود. توکن را در صفحهٔ توکن‌ها لغو کنید.",
		logoutFailed: "خروج ممکن نشد: {{error}}",
		notLoggedIn: "وارد نشده‌اید.",
	},
	fo: {
		openDashboard: "Opna Hashtrack-stýriborðið",
		commandTitle: "Hashtrack: opna stýriborð",
		commandDescription:
			"Vís gjølligari hagtøl fyri token og kostnað fyri hesa goymsluna",
		openFailed: "Stýriborðið kundi ikki opnast: {{error}}",
		loginTitle: "Hashtrack: rita inn",
		loginDescription:
			"Knýt til tína Hashtrack-skýkontu (ella skráset teg) fyri at samstilla nýtslu",
		logoutTitle: "Hashtrack: rita út",
		logoutDescription:
			"Steðga samstilling við skýggið og afturkalla tokenið hjá hesi teldu",
		loginPending: "Vátta kotuna {{code}} í kagaranum",
		loginOpenAgain: "Opna kagara",
		loginDone: "Ritað inn. Nýtslan verður nú samstillað við skýggið.",
		loginFailed: "Innritan miseydnaðist: {{error}}",
		logoutDone: "Ritað út.",
		logoutOffline:
			"Ritað út her, men skýggið var ikki tøkt. Afturkalla tokenið á token-síðuni.",
		logoutFailed: "Kundi ikki rita út: {{error}}",
		notLoggedIn: "Ikki ritað inn.",
	},
	hr: {
		openDashboard: "Otvori Hashtrack nadzornu ploču",
		commandTitle: "Hashtrack: otvori nadzornu ploču",
		commandDescription:
			"Prikaži detaljnu statistiku tokena i troškova za ovaj repozitorij",
		openFailed: "Nadzornu ploču nije moguće otvoriti: {{error}}",
		loginTitle: "Hashtrack: prijava",
		loginDescription:
			"Poveži se s Hashtrack računom u oblaku (ili se registriraj) radi sinkronizacije potrošnje",
		logoutTitle: "Hashtrack: odjava",
		logoutDescription:
			"Zaustavi sinkronizaciju s oblakom i opozovi token ovog računala",
		loginPending: "Potvrdi kod {{code}} u pregledniku",
		loginOpenAgain: "Otvori preglednik",
		loginDone: "Prijava uspjela. Potrošnja se sada sinkronizira s oblakom.",
		loginFailed: "Prijava nije uspjela: {{error}}",
		logoutDone: "Odjava uspjela.",
		logoutOffline:
			"Odjava je provedena lokalno, ali oblak nije dostupan. Opozovi token na stranici s tokenima.",
		logoutFailed: "Odjava nije moguća: {{error}}",
		notLoggedIn: "Niste prijavljeni.",
	},
	hu: {
		openDashboard: "Hashtrack irányítópult megnyitása",
		commandTitle: "Hashtrack: irányítópult megnyitása",
		commandDescription:
			"Részletes token- és költségstatisztika megjelenítése ehhez a repóhoz",
		openFailed: "Nem sikerült megnyitni az irányítópultot: {{error}}",
		loginTitle: "Hashtrack: bejelentkezés",
		loginDescription:
			"Csatlakozás a Hashtrack felhőfiókhoz (vagy regisztráció) a használat szinkronizálásához",
		logoutTitle: "Hashtrack: kijelentkezés",
		logoutDescription:
			"A felhőbe történő szinkronizálás leállítása és a gép tokenjének visszavonása",
		loginPending: "Erősítsd meg a(z) {{code}} kódot a böngészőben",
		loginOpenAgain: "Böngésző megnyitása",
		loginDone:
			"Bejelentkezve. A használat mostantól szinkronizálódik a felhőbe.",
		loginFailed: "Sikertelen bejelentkezés: {{error}}",
		logoutDone: "Kijelentkezve.",
		logoutOffline:
			"Itt kijelentkeztél, de a felhő nem volt elérhető. Vond vissza a tokent a tokenek oldalán.",
		logoutFailed: "Nem sikerült kijelentkezni: {{error}}",
		notLoggedIn: "Nincs bejelentkezve.",
	},
	hy: {
		openDashboard: "Բացել Hashtrack-ի վահանակը",
		commandTitle: "Hashtrack: բացել վահանակը",
		commandDescription:
			"Ցուցադրել այս պահոցի թոքենների և ծախսերի մանրամասն վիճակագրությունը",
		openFailed: "Չհաջողվեց բացել վահանակը՝ {{error}}",
		loginTitle: "Hashtrack: մուտք գործել",
		loginDescription:
			"Միանալ Hashtrack-ի ամպային հաշվին (կամ գրանցվել)՝ օգտագործումը համաժամացնելու համար",
		logoutTitle: "Hashtrack: դուրս գալ",
		logoutDescription:
			"Դադարեցնել ամպի հետ համաժամացումը և չեղարկել այս սարքի թոքենը",
		loginPending: "Հաստատեք {{code}} կոդը դիտարկիչում",
		loginOpenAgain: "Բացել դիտարկիչը",
		loginDone: "Մուտքը կատարված է։ Օգտագործումն այժմ համաժամացվում է ամպի հետ։",
		loginFailed: "Մուտքը ձախողվեց՝ {{error}}",
		logoutDone: "Դուրս եկաք։",
		logoutOffline:
			"Այստեղ դուրս եկաք, բայց ամպը հասանելի չէր։ Չեղարկեք թոքենը թոքենների էջում։",
		logoutFailed: "Չհաջողվեց դուրս գալ՝ {{error}}",
		notLoggedIn: "Մուտք գործված չէ։",
	},
	is: {
		openDashboard: "Opna Hashtrack-mælaborðið",
		commandTitle: "Hashtrack: opna mælaborð",
		commandDescription:
			"Sýna ítarlegar tölfræði um tákn og kostnað fyrir þetta geymslu",
		openFailed: "Ekki tókst að opna mælaborðið: {{error}}",
		loginTitle: "Hashtrack: skrá inn",
		loginDescription:
			"Tengjast Hashtrack-skýjareikningnum þínum (eða nýskrá þig) til að samstilla notkun",
		logoutTitle: "Hashtrack: skrá út",
		logoutDescription:
			"Hætta samstillingu við skýið og afturkalla tákn þessarar tölvu",
		loginPending: "Staðfestu kóðann {{code}} í vafranum",
		loginOpenAgain: "Opna vafra",
		loginDone: "Innskráning tókst. Notkun er nú samstillt við skýið.",
		loginFailed: "Innskráning mistókst: {{error}}",
		logoutDone: "Útskráð.",
		logoutOffline:
			"Útskráð hér, en ekki náðist í skýið. Afturkallaðu táknið á táknasíðunni.",
		logoutFailed: "Ekki tókst að skrá út: {{error}}",
		notLoggedIn: "Ekki innskráð.",
	},
	ka: {
		openDashboard: "Hashtrack-ის დაფის გახსნა",
		commandTitle: "Hashtrack: დაფის გახსნა",
		commandDescription:
			"ამ რეპოზიტორიის ტოკენებისა და ხარჯების დეტალური სტატისტიკის ჩვენება",
		openFailed: "დაფის გახსნა ვერ მოხერხდა: {{error}}",
		loginTitle: "Hashtrack: შესვლა",
		loginDescription:
			"Hashtrack-ის ღრუბლოვან ანგარიშთან დაკავშირება (ან რეგისტრაცია) გამოყენების სინქრონიზაციისთვის",
		logoutTitle: "Hashtrack: გასვლა",
		logoutDescription:
			"ღრუბელთან სინქრონიზაციის შეწყვეტა და ამ მოწყობილობის ტოკენის გაუქმება",
		loginPending: "დაადასტურეთ კოდი {{code}} ბრაუზერში",
		loginOpenAgain: "ბრაუზერის გახსნა",
		loginDone: "შესვლა შესრულდა. გამოყენება ახლა ღრუბელთან სინქრონიზდება.",
		loginFailed: "შესვლა ვერ მოხერხდა: {{error}}",
		logoutDone: "გასვლა შესრულდა.",
		logoutOffline:
			"აქ გასვლა შესრულდა, მაგრამ ღრუბელი მიუწვდომელი იყო. გააუქმეთ ტოკენი ტოკენების გვერდზე.",
		logoutFailed: "გასვლა ვერ მოხერხდა: {{error}}",
		notLoggedIn: "არ ხართ შესული.",
	},
	km: {
		openDashboard: "បើកផ្ទាំងគ្រប់គ្រង Hashtrack",
		commandTitle: "Hashtrack: បើកផ្ទាំងគ្រប់គ្រង",
		commandDescription: "បង្ហាញស្ថិតិលម្អិតអំពីតូខេន និងថ្លៃដើមសម្រាប់ឃ្លាំងនេះ",
		openFailed: "មិនអាចបើកផ្ទាំងគ្រប់គ្រងបានទេ: {{error}}",
		loginTitle: "Hashtrack: ចូល",
		loginDescription:
			"ភ្ជាប់ទៅគណនីពពក Hashtrack របស់អ្នក (ឬចុះឈ្មោះ) ដើម្បីធ្វើសមកាលកម្មការប្រើប្រាស់",
		logoutTitle: "Hashtrack: ចាកចេញ",
		logoutDescription: "បញ្ឈប់ការធ្វើសមកាលកម្មទៅពពក ហើយដកហូតតូខេនរបស់ម៉ាស៊ីននេះ",
		loginPending: "បញ្ជាក់លេខកូដ {{code}} នៅក្នុងកម្មវិធីរុករករបស់អ្នក",
		loginOpenAgain: "បើកកម្មវិធីរុករក",
		loginDone: "បានចូលហើយ។ ការប្រើប្រាស់ឥឡូវនេះត្រូវបានធ្វើសមកាលកម្មទៅពពក។",
		loginFailed: "ការចូលបានបរាជ័យ: {{error}}",
		logoutDone: "បានចាកចេញ។",
		logoutOffline:
			"បានចាកចេញនៅទីនេះ ប៉ុន្តែមិនអាចភ្ជាប់ទៅពពកបានទេ។ សូមដកហូតតូខេននៅលើទំព័រតូខេន។",
		logoutFailed: "មិនអាចចាកចេញបានទេ: {{error}}",
		notLoggedIn: "មិនទាន់បានចូលទេ។",
	},
	lo: {
		openDashboard: "ເປີດແດຊບອດ Hashtrack",
		commandTitle: "Hashtrack: ເປີດແດຊບອດ",
		commandDescription: "ສະແດງສະຖິຕິໂທເຄັນ ແລະ ຄ່າໃຊ້ຈ່າຍແບບລະອຽດຂອງບ່ອນເກັບນີ້",
		openFailed: "ບໍ່ສາມາດເປີດແດຊບອດໄດ້: {{error}}",
		loginTitle: "Hashtrack: ເຂົ້າສູ່ລະບົບ",
		loginDescription: "ເຊື່ອມຕໍ່ກັບບັນຊີຄລາວ Hashtrack ຂອງທ່ານ (ຫຼື ສະໝັກ) ເພື່ອຊິງການໃຊ້ງານ",
		logoutTitle: "Hashtrack: ອອກຈາກລະບົບ",
		logoutDescription: "ຢຸດການຊິງໄປຍັງຄລາວ ແລະ ຖອນໂທເຄັນຂອງເຄື່ອງນີ້",
		loginPending: "ຢືນຢັນລະຫັດ {{code}} ໃນບຣາວເຊີຂອງທ່ານ",
		loginOpenAgain: "ເປີດບຣາວເຊີ",
		loginDone: "ເຂົ້າສູ່ລະບົບແລ້ວ. ຕອນນີ້ການໃຊ້ງານຈະຊິງໄປຍັງຄລາວ.",
		loginFailed: "ເຂົ້າສູ່ລະບົບບໍ່ສຳເລັດ: {{error}}",
		logoutDone: "ອອກຈາກລະບົບແລ້ວ.",
		logoutOffline:
			"ອອກຈາກລະບົບຢູ່ນີ້ແລ້ວ ແຕ່ບໍ່ສາມາດເຊື່ອມຕໍ່ຄລາວໄດ້. ກະລຸນາຖອນໂທເຄັນຢູ່ໜ້າໂທເຄັນ.",
		logoutFailed: "ບໍ່ສາມາດອອກຈາກລະບົບໄດ້: {{error}}",
		notLoggedIn: "ຍັງບໍ່ໄດ້ເຂົ້າສູ່ລະບົບ.",
	},
	lt: {
		openDashboard: "Atidaryti „Hashtrack“ valdymo skydelį",
		commandTitle: "Hashtrack: atidaryti valdymo skydelį",
		commandDescription:
			"Rodyti išsamią šios saugyklos žetonų ir išlaidų statistiką",
		openFailed: "Nepavyko atidaryti valdymo skydelio: {{error}}",
		loginTitle: "Hashtrack: prisijungti",
		loginDescription:
			"Prisijungti prie „Hashtrack“ debesies paskyros (arba užsiregistruoti), kad būtų sinchronizuojamas naudojimas",
		logoutTitle: "Hashtrack: atsijungti",
		logoutDescription:
			"Nutraukti sinchronizavimą su debesimi ir atšaukti šio kompiuterio žetoną",
		loginPending: "Patvirtinkite kodą {{code}} naršyklėje",
		loginOpenAgain: "Atidaryti naršyklę",
		loginDone: "Prisijungta. Naudojimas dabar sinchronizuojamas su debesimi.",
		loginFailed: "Nepavyko prisijungti: {{error}}",
		logoutDone: "Atsijungta.",
		logoutOffline:
			"Atsijungta čia, bet debesis buvo nepasiekiamas. Atšaukite žetoną žetonų puslapyje.",
		logoutFailed: "Nepavyko atsijungti: {{error}}",
		notLoggedIn: "Neprisijungta.",
	},
	lv: {
		openDashboard: "Atvērt Hashtrack informācijas paneli",
		commandTitle: "Hashtrack: atvērt informācijas paneli",
		commandDescription:
			"Rādīt detalizētu šīs krātuves marķieru un izmaksu statistiku",
		openFailed: "Nevarēja atvērt informācijas paneli: {{error}}",
		loginTitle: "Hashtrack: pieteikties",
		loginDescription:
			"Savienot ar savu Hashtrack mākoņa kontu (vai reģistrēties), lai sinhronizētu lietojumu",
		logoutTitle: "Hashtrack: atteikties",
		logoutDescription:
			"Pārtraukt sinhronizāciju ar mākoni un atsaukt šī datora marķieri",
		loginPending: "Apstipriniet kodu {{code}} pārlūkā",
		loginOpenAgain: "Atvērt pārlūku",
		loginDone:
			"Pieteikšanās veiksmīga. Lietojums tagad tiek sinhronizēts ar mākoni.",
		loginFailed: "Pieteikšanās neizdevās: {{error}}",
		logoutDone: "Atteikšanās veiksmīga.",
		logoutOffline:
			"Šeit atteikšanās veiksmīga, bet mākonis nebija sasniedzams. Atsauciet marķieri marķieru lapā.",
		logoutFailed: "Nevarēja atteikties: {{error}}",
		notLoggedIn: "Neesat pieteicies.",
	},
	mk: {
		openDashboard: "Отвори ја таблата на Hashtrack",
		commandTitle: "Hashtrack: отвори табла",
		commandDescription:
			"Прикажи детална статистика за токени и трошоци за ова складиште",
		openFailed: "Таблата не може да се отвори: {{error}}",
		loginTitle: "Hashtrack: најава",
		loginDescription:
			"Поврзи се со твојата Hashtrack сметка во облак (или регистрирај се) за синхронизација на користењето",
		logoutTitle: "Hashtrack: одјава",
		logoutDescription:
			"Запри ја синхронизацијата со облакот и отповикај го токенот на овој компјутер",
		loginPending: "Потврди го кодот {{code}} во прелистувачот",
		loginOpenAgain: "Отвори прелистувач",
		loginDone: "Најавени сте. Користењето сега се синхронизира со облакот.",
		loginFailed: "Најавата не успеа: {{error}}",
		logoutDone: "Одјавени сте.",
		logoutOffline:
			"Одјавени сте локално, но облакот беше недостапен. Отповикајте го токенот на страницата за токени.",
		logoutFailed: "Одјавата не успеа: {{error}}",
		notLoggedIn: "Не сте најавени.",
	},
	mn: {
		openDashboard: "Hashtrack-ийн хянах самбарыг нээх",
		commandTitle: "Hashtrack: хянах самбар нээх",
		commandDescription:
			"Энэ репозиторийн токен болон зардлын дэлгэрэнгүй статистикийг харуулах",
		openFailed: "Хянах самбарыг нээж чадсангүй: {{error}}",
		loginTitle: "Hashtrack: нэвтрэх",
		loginDescription:
			"Ашиглалтыг синк хийхийн тулд Hashtrack үүлэн бүртгэлдээ холбогдох (бүртгэлгүй бол бүртгүүлэх)",
		logoutTitle: "Hashtrack: гарах",
		logoutDescription:
			"Үүл рүү синк хийхийг зогсоож, энэ төхөөрөмжийн токеныг цуцлах",
		loginPending: "Хөтөч дээрээ {{code}} кодыг баталгаажуулна уу",
		loginOpenAgain: "Хөтөч нээх",
		loginDone: "Нэвтэрлээ. Ашиглалт одоо үүлтэй синк хийгдэнэ.",
		loginFailed: "Нэвтэрч чадсангүй: {{error}}",
		logoutDone: "Гарлаа.",
		logoutOffline:
			"Энд гарсан ч үүлтэй холбогдож чадсангүй. Токенуудын хуудаснаас токеныг цуцална уу.",
		logoutFailed: "Гарч чадсангүй: {{error}}",
		notLoggedIn: "Нэвтрээгүй байна.",
	},
	ms: {
		openDashboard: "Buka papan pemuka Hashtrack",
		commandTitle: "Hashtrack: buka papan pemuka",
		commandDescription:
			"Tunjukkan statistik token dan kos terperinci untuk repositori ini",
		openFailed: "Tidak dapat membuka papan pemuka: {{error}}",
		loginTitle: "Hashtrack: log masuk",
		loginDescription:
			"Sambung ke akaun awan Hashtrack anda (atau daftar) untuk menyegerakkan penggunaan",
		logoutTitle: "Hashtrack: log keluar",
		logoutDescription:
			"Hentikan penyegerakan ke awan dan batalkan token mesin ini",
		loginPending: "Sahkan kod {{code}} dalam pelayar anda",
		loginOpenAgain: "Buka pelayar",
		loginDone: "Log masuk berjaya. Penggunaan kini disegerakkan ke awan.",
		loginFailed: "Log masuk gagal: {{error}}",
		logoutDone: "Log keluar berjaya.",
		logoutOffline:
			"Telah log keluar di sini, tetapi awan tidak dapat dicapai. Batalkan token di halaman token.",
		logoutFailed: "Tidak dapat log keluar: {{error}}",
		notLoggedIn: "Belum log masuk.",
	},
	my: {
		openDashboard: "Hashtrack ဒက်ရှ်ဘုတ်ကို ဖွင့်ပါ",
		commandTitle: "Hashtrack: ဒက်ရှ်ဘုတ် ဖွင့်ပါ",
		commandDescription: "ဤသိုလှောင်ရုံအတွက် တိုကင်နှင့် ကုန်ကျစရိတ် အသေးစိတ် စာရင်းအင်းများကို ပြပါ",
		openFailed: "ဒက်ရှ်ဘုတ်ကို ဖွင့်၍မရပါ: {{error}}",
		loginTitle: "Hashtrack: ဝင်ရောက်ပါ",
		loginDescription:
			"အသုံးပြုမှုကို ထပ်တူပြုရန် သင့် Hashtrack cloud အကောင့်သို့ ချိတ်ဆက်ပါ (အကောင့်မရှိပါက စာရင်းသွင်းပါ)",
		logoutTitle: "Hashtrack: ထွက်ပါ",
		logoutDescription: "cloud သို့ ထပ်တူပြုခြင်းကို ရပ်ပြီး ဤစက်၏ တိုကင်ကို ရုပ်သိမ်းပါ",
		loginPending: "သင့်ဘရောက်ဇာတွင် ကုဒ် {{code}} ကို အတည်ပြုပါ",
		loginOpenAgain: "ဘရောက်ဇာ ဖွင့်ပါ",
		loginDone: "ဝင်ရောက်ပြီးပါပြီ။ အသုံးပြုမှုကို ယခု cloud သို့ ထပ်တူပြုပါသည်။",
		loginFailed: "ဝင်ရောက်၍ မရပါ: {{error}}",
		logoutDone: "ထွက်ပြီးပါပြီ။",
		logoutOffline:
			"ဤနေရာတွင် ထွက်ပြီးပါပြီ၊ သို့သော် cloud ကို ဆက်သွယ်၍ မရပါ။ တိုကင်စာမျက်နှာတွင် တိုကင်ကို ရုပ်သိမ်းပါ။",
		logoutFailed: "ထွက်၍ မရပါ: {{error}}",
		notLoggedIn: "ဝင်ရောက်ထားခြင်း မရှိပါ။",
	},
	ne: {
		openDashboard: "Hashtrack ड्यासबोर्ड खोल्नुहोस्",
		commandTitle: "Hashtrack: ड्यासबोर्ड खोल्नुहोस्",
		commandDescription: "यो रिपोजिटरीको विस्तृत टोकन र लागत तथ्याङ्क देखाउनुहोस्",
		openFailed: "ड्यासबोर्ड खोल्न सकिएन: {{error}}",
		loginTitle: "Hashtrack: लग इन गर्नुहोस्",
		loginDescription:
			"प्रयोग सिंक गर्न आफ्नो Hashtrack क्लाउड खातामा जडान गर्नुहोस् (खाता छैन भने साइन अप गर्नुहोस्)",
		logoutTitle: "Hashtrack: लग आउट गर्नुहोस्",
		logoutDescription: "क्लाउडमा सिंक रोक्नुहोस् र यो मेसिनको टोकन रद्द गर्नुहोस्",
		loginPending: "आफ्नो ब्राउजरमा कोड {{code}} पुष्टि गर्नुहोस्",
		loginOpenAgain: "ब्राउजर खोल्नुहोस्",
		loginDone: "लग इन भयो। प्रयोग अब क्लाउडमा सिंक हुन्छ।",
		loginFailed: "लग इन असफल: {{error}}",
		logoutDone: "लग आउट भयो।",
		logoutOffline:
			"यहाँ लग आउट भयो, तर क्लाउडमा पुग्न सकिएन। टोकन पृष्ठमा टोकन रद्द गर्नुहोस्।",
		logoutFailed: "लग आउट गर्न सकिएन: {{error}}",
		notLoggedIn: "लग इन गरिएको छैन।",
	},
	ro: {
		openDashboard: "Deschide panoul Hashtrack",
		commandTitle: "Hashtrack: deschide panoul",
		commandDescription:
			"Afișează statistici detaliate despre tokenuri și costuri pentru acest depozit",
		openFailed: "Panoul nu a putut fi deschis: {{error}}",
		loginTitle: "Hashtrack: conectare",
		loginDescription:
			"Conectează-te la contul cloud Hashtrack (sau înregistrează-te) pentru a sincroniza utilizarea",
		logoutTitle: "Hashtrack: deconectare",
		logoutDescription:
			"Oprește sincronizarea cu cloudul și revocă tokenul acestui dispozitiv",
		loginPending: "Confirmă codul {{code}} în browser",
		loginOpenAgain: "Deschide browserul",
		loginDone: "Conectat. Utilizarea se sincronizează acum cu cloudul.",
		loginFailed: "Conectarea a eșuat: {{error}}",
		logoutDone: "Deconectat.",
		logoutOffline:
			"Deconectat local, dar cloudul nu a putut fi accesat. Revocă tokenul pe pagina de tokenuri.",
		logoutFailed: "Deconectarea a eșuat: {{error}}",
		notLoggedIn: "Neconectat.",
	},
	si: {
		openDashboard: "Hashtrack උපකරණ පුවරුව විවෘත කරන්න",
		commandTitle: "Hashtrack: උපකරණ පුවරුව විවෘත කරන්න",
		commandDescription: "මෙම ගබඩාව සඳහා ටෝකන් සහ පිරිවැය පිළිබඳ සවිස්තර සංඛ්‍යාලේඛන පෙන්වන්න",
		openFailed: "උපකරණ පුවරුව විවෘත කළ නොහැකි විය: {{error}}",
		loginTitle: "Hashtrack: පුරනය වන්න",
		loginDescription:
			"භාවිතය සමමුහුර්ත කිරීමට ඔබේ Hashtrack වලාකුළු ගිණුමට සම්බන්ධ වන්න (ගිණුමක් නැත්නම් ලියාපදිංචි වන්න)",
		logoutTitle: "Hashtrack: වරනය වන්න",
		logoutDescription: "වලාකුළට සමමුහුර්ත කිරීම නවත්වා මෙම යන්ත්‍රයේ ටෝකනය අවලංගු කරන්න",
		loginPending: "ඔබේ බ්‍රවුසරයේ කේතය {{code}} තහවුරු කරන්න",
		loginOpenAgain: "බ්‍රවුසරය විවෘත කරන්න",
		loginDone: "පුරනය විය. භාවිතය දැන් වලාකුළට සමමුහුර්ත වේ.",
		loginFailed: "පුරනය අසාර්ථක විය: {{error}}",
		logoutDone: "වරනය විය.",
		logoutOffline:
			"මෙහි වරනය විය, නමුත් වලාකුළට ළඟා විය නොහැකි විය. ටෝකන පිටුවේ ටෝකනය අවලංගු කරන්න.",
		logoutFailed: "වරනය විය නොහැකි විය: {{error}}",
		notLoggedIn: "පුරනය වී නැත.",
	},
	sk: {
		openDashboard: "Otvoriť panel Hashtrack",
		commandTitle: "Hashtrack: otvoriť panel",
		commandDescription:
			"Zobraziť podrobné štatistiky tokenov a nákladov pre toto úložisko",
		openFailed: "Panel sa nepodarilo otvoriť: {{error}}",
		loginTitle: "Hashtrack: prihlásiť sa",
		loginDescription:
			"Pripojiť sa ku cloudovému účtu Hashtrack (alebo sa zaregistrovať) a synchronizovať využitie",
		logoutTitle: "Hashtrack: odhlásiť sa",
		logoutDescription:
			"Zastaviť synchronizáciu do cloudu a zrušiť token tohto počítača",
		loginPending: "Potvrďte kód {{code}} v prehliadači",
		loginOpenAgain: "Otvoriť prehliadač",
		loginDone: "Prihlásené. Využitie sa teraz synchronizuje do cloudu.",
		loginFailed: "Prihlásenie zlyhalo: {{error}}",
		logoutDone: "Odhlásené.",
		logoutOffline:
			"Odhlásené lokálne, ale cloud nebol dostupný. Zrušte token na stránke tokenov.",
		logoutFailed: "Odhlásenie zlyhalo: {{error}}",
		notLoggedIn: "Neprihlásené.",
	},
	sl: {
		openDashboard: "Odpri nadzorno ploščo Hashtrack",
		commandTitle: "Hashtrack: odpri nadzorno ploščo",
		commandDescription:
			"Prikaži podrobno statistiko žetonov in stroškov za to shrambo",
		openFailed: "Nadzorne plošče ni bilo mogoče odpreti: {{error}}",
		loginTitle: "Hashtrack: prijava",
		loginDescription:
			"Poveži se z računom Hashtrack v oblaku (ali se registriraj) za sinhronizacijo porabe",
		logoutTitle: "Hashtrack: odjava",
		logoutDescription:
			"Ustavi sinhronizacijo z oblakom in prekliči žeton tega računalnika",
		loginPending: "Potrdite kodo {{code}} v brskalniku",
		loginOpenAgain: "Odpri brskalnik",
		loginDone: "Prijavljeni ste. Poraba se zdaj sinhronizira z oblakom.",
		loginFailed: "Prijava ni uspela: {{error}}",
		logoutDone: "Odjavljeni ste.",
		logoutOffline:
			"Odjavljeni ste lokalno, vendar oblak ni bil dosegljiv. Prekličite žeton na strani z žetoni.",
		logoutFailed: "Odjava ni uspela: {{error}}",
		notLoggedIn: "Niste prijavljeni.",
	},
	sq: {
		openDashboard: "Hap panelin e Hashtrack",
		commandTitle: "Hashtrack: hap panelin",
		commandDescription:
			"Shfaq statistika të detajuara të tokenëve dhe kostove për këtë depo",
		openFailed: "Paneli nuk mund të hapej: {{error}}",
		loginTitle: "Hashtrack: hyr",
		loginDescription:
			"Lidhu me llogarinë tënde të Hashtrack në cloud (ose regjistrohu) për të sinkronizuar përdorimin",
		logoutTitle: "Hashtrack: dil",
		logoutDescription:
			"Ndalo sinkronizimin me cloud-in dhe revoko tokenin e kësaj pajisjeje",
		loginPending: "Konfirmo kodin {{code}} në shfletues",
		loginOpenAgain: "Hap shfletuesin",
		loginDone: "Hyrja u krye. Përdorimi tani sinkronizohet me cloud-in.",
		loginFailed: "Hyrja dështoi: {{error}}",
		logoutDone: "Dalja u krye.",
		logoutOffline:
			"Dalja u krye këtu, por cloud-i nuk ishte i arritshëm. Revoko tokenin në faqen e tokenëve.",
		logoutFailed: "Dalja nuk mund të kryhej: {{error}}",
		notLoggedIn: "Nuk keni hyrë.",
	},
	sr: {
		openDashboard: "Отвори Hashtrack таблу",
		commandTitle: "Hashtrack: отвори таблу",
		commandDescription:
			"Прикажи детаљну статистику токена и трошкова за ово складиште",
		openFailed: "Табла није могла да се отвори: {{error}}",
		loginTitle: "Hashtrack: пријава",
		loginDescription:
			"Повежи се са Hashtrack налогом у облаку (или се региструј) ради синхронизације потрошње",
		logoutTitle: "Hashtrack: одјава",
		logoutDescription:
			"Заустави синхронизацију са облаком и опозови токен овог рачунара",
		loginPending: "Потврди код {{code}} у прегледачу",
		loginOpenAgain: "Отвори прегледач",
		loginDone: "Пријава успела. Потрошња се сада синхронизује са облаком.",
		loginFailed: "Пријава није успела: {{error}}",
		logoutDone: "Одјава успела.",
		logoutOffline:
			"Одјава је извршена локално, али облак није доступан. Опозови токен на страници са токенима.",
		logoutFailed: "Одјава није успела: {{error}}",
		notLoggedIn: "Нисте пријављени.",
	},
	tg: {
		openDashboard: "Кушодани лавҳаи Hashtrack",
		commandTitle: "Hashtrack: кушодани лавҳа",
		commandDescription:
			"Нишон додани омори муфассали токенҳо ва хароҷот барои ин анбор",
		openFailed: "Лавҳаро кушодан муяссар нашуд: {{error}}",
		loginTitle: "Hashtrack: ворид шудан",
		loginDescription:
			"Пайваст шудан ба ҳисоби абрии Hashtrack (ё бақайдгирӣ) барои ҳамоҳангсозии истифода",
		logoutTitle: "Hashtrack: баромадан",
		logoutDescription:
			"Қатъ кардани ҳамоҳангсозӣ бо абр ва бекор кардани токени ин дастгоҳ",
		loginPending: "Рамзи {{code}}-ро дар браузер тасдиқ кунед",
		loginOpenAgain: "Кушодани браузер",
		loginDone: "Ворид шудед. Истифода акнун бо абр ҳамоҳанг мешавад.",
		loginFailed: "Ворид шудан муяссар нашуд: {{error}}",
		logoutDone: "Баромадед.",
		logoutOffline:
			"Дар ин ҷо баромадед, вале абр дастрас набуд. Токенро дар саҳифаи токенҳо бекор кунед.",
		logoutFailed: "Баромадан муяссар нашуд: {{error}}",
		notLoggedIn: "Ворид нашудаед.",
	},
	tk: {
		openDashboard: "Hashtrack panelini aç",
		commandTitle: "Hashtrack: paneli aç",
		commandDescription:
			"Bu saklawy üçin jikme-jik token we çykdajy statistikasyny görkez",
		openFailed: "Paneli açyp bolmady: {{error}}",
		loginTitle: "Hashtrack: içeri gir",
		loginDescription:
			"Ulanyşy sinhronlamak üçin Hashtrack bulut hasabyňa birik (hasabyň ýok bolsa, hasaba dur)",
		logoutTitle: "Hashtrack: çyk",
		logoutDescription:
			"Bulut bilen sinhronlamagy bes et we bu enjamyň tokenini ýatyr",
		loginPending: "Brauzerde {{code}} koduny tassykla",
		loginOpenAgain: "Brauzeri aç",
		loginDone: "Içeri girildi. Ulanyş indi bulut bilen sinhronlanýar.",
		loginFailed: "Içeri girip bolmady: {{error}}",
		logoutDone: "Çykyldy.",
		logoutOffline:
			"Bu ýerde çykyldy, emma bulut elýeterli däldi. Tokeni tokenler sahypasynda ýatyr.",
		logoutFailed: "Çykyp bolmady: {{error}}",
		notLoggedIn: "Içeri girilmedi.",
	},
	uz: {
		openDashboard: "Hashtrack panelini ochish",
		commandTitle: "Hashtrack: panelni ochish",
		commandDescription:
			"Ushbu repozitoriy uchun token va xarajat statistikasini batafsil ko‘rsatish",
		openFailed: "Panelni ochib bo‘lmadi: {{error}}",
		loginTitle: "Hashtrack: kirish",
		loginDescription:
			"Foydalanishni sinxronlash uchun Hashtrack bulut hisobingizga ulaning (hisobingiz bo‘lmasa, ro‘yxatdan o‘ting)",
		logoutTitle: "Hashtrack: chiqish",
		logoutDescription:
			"Bulutga sinxronlashni to‘xtatish va ushbu qurilma tokenini bekor qilish",
		loginPending: "Brauzerda {{code}} kodini tasdiqlang",
		loginOpenAgain: "Brauzerni ochish",
		loginDone: "Tizimga kirildi. Foydalanish endi bulut bilan sinxronlanadi.",
		loginFailed: "Kirish amalga oshmadi: {{error}}",
		logoutDone: "Tizimdan chiqildi.",
		logoutOffline:
			"Bu yerda chiqildi, lekin bulutga ulanib bo‘lmadi. Tokenni tokenlar sahifasida bekor qiling.",
		logoutFailed: "Chiqib bo‘lmadi: {{error}}",
		notLoggedIn: "Tizimga kirilmagan.",
	},
};
