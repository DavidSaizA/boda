/**
 * Textos de la web y del panel, en español y en japonés.
 * El español es el idioma por defecto. La elección se guarda
 * en localStorage con la clave "lang" ("es" o "ja").
 */
(function () {
  var PAIRS = [
    ["skip", "Saltar al contenido", "本文へスキップ"],
    ["langGroup", "Idioma", "言語"],
    ["menuOpen", "Abrir el menú", "メニューを開く"],
    ["menuClose", "Cerrar el menú", "メニューを閉じる"],
    ["newTab", "Se abre en una pestaña nueva.", "新しいタブで開きます。"],
    ["metaTitle", "David & Nana · Boda en Kioto · 28 de noviembre de 2027", "David & Nana · 京都での結婚式 · 2027年11月28日"],
    ["metaDescription", "Ceremonia sintoísta en el Santuario Toyokuni y banquete en Tōkansō. Domingo 28 de noviembre de 2027, en Kioto. Confirma tu asistencia.", "豊国神社での神前式と、東観荘での披露宴。2027年11月28日（日）、京都にて。出欠をお知らせください。"],
    ["navHistoria", "Historia", "歩み"],
    ["navCeremonia", "Ceremonia", "挙式"],
    ["navBanquete", "Banquete", "披露宴"],
    ["navPrograma", "Programa", "当日"],
    ["navViaje", "Viaje", "旅行"],
    ["navGaleria", "Galería", "写真"],
    ["navFaq", "Preguntas", "質問"],
    ["navLabel", "Secciones de la página", "ページ内のセクション"],
    ["ctaRsvp", "Confirmar asistencia", "出欠を回答する"],
    ["ctaDetails", "Ver detalles", "詳細を見る"],
    ["heroTagline", "Nuestra historia comienza aquí", "私たちの物語は、ここから始まります"],
    ["heroDate", "Domingo, 28 de noviembre de 2027", "2027年11月28日（日曜日）"],
    ["heroPlace", "Kioto, Japón", "京都、日本"],
    ["cdDays", "Días", "日"],
    ["cdHours", "Horas", "時間"],
    ["cdMinutes", "Minutos", "分"],
    ["cdLive", "Faltan {d} días, {h} horas y {m} minutos para la ceremonia.", "挙式まで、あと{d}日{h}時間{m}分です。"],
    ["cdDone", "La ceremonia ya ha comenzado.", "挙式の時間を迎えました。"],
    ["badge", "Foto de muestra", "サンプル写真"],
    ["welcomeTitle", "Bienvenida", "ご挨拶"],
    ["welcomeBody", "Nos conocimos en Perth, en la otra punta del mundo, cuando ambos buscábamos comenzar una nueva etapa de nuestras vidas. Lo que empezó como un encuentro inesperado acabó convirtiéndose en el viaje más importante de nuestras vidas. Hoy queremos celebrarlo junto a vosotros en un lugar muy especial para nosotros: Kioto. Será un honor compartir este momento con las personas que han formado parte de nuestro camino.", "私たちは、新しい人生の一歩を求めていたとき、世界の反対側にあるパースで出会いました。思いがけない出会いから始まったこのご縁は、やがて私たちの人生で最も大切な旅となりました。今日、私たちにとって特別な場所である京都で、皆さまとともにこの日を祝いたく願っております。これまでの道のりを共に歩んでくださった皆さまと、このひとときを分かち合えますことは、私たちの誉れです。"],
    ["goenTitle", "ご縁 - Los vínculos que nos unen", "ご縁 — 私たちを結ぶ絆"],
    ["goenBody", "En Japón existe la palabra «Go-en» (ご縁), que representa los encuentros y conexiones especiales que surgen en la vida. Creemos que cada una de las personas que nos acompañará en este viaje forma parte de esos vínculos únicos que han marcado nuestra historia. Gracias por formar parte de ella.", "日本には「ご縁」という言葉があります。人生のなかで巡りあう、特別な出会いやつながりを表す言葉です。この旅にお立ち会いくださるお一人おひとりは、私たちの歩みを形づくってくださった、かけがえのないご縁です。その物語に加わってくださり、心より感謝申し上げます。"],
    ["goenAlt", "Ilustración de un círculo y un hilo que une dos puntos, una imagen del go-en.", "二つの点を結ぶ糸と円のイラスト。ご縁を表しています。"],
    ["historiaTitle", "Nuestra historia", "私たちの歩み"],
    ["historiaIntro", "De Barcelona a Kioto.", "バルセロナから京都へ。"],
    ["st1k", "Barcelona", "バルセロナ"],
    ["st1d", "El punto de partida.", "旅の出発点。"],
    ["st2k", "Perth", "パース"],
    ["st2d", "La otra punta del mundo.", "世界の反対側で。"],
    ["st3k", "Nuestro encuentro", "私たちの出会い"],
    ["st3d", "Un cruce inesperado que lo cambió todo.", "すべてを変えた、思いがけない出会い。"],
    ["st4k", "Japón", "日本"],
    ["st4d", "El país que nos reúne con quienes queremos.", "大切な人たちと再び出会う場所。"],
    ["st5k", "Kioto 2027", "京都 2027"],
    ["st5d", "La celebración, entre momiji y santuarios.", "紅葉と神社に包まれた、お祝いの日。"],
    ["altHero", "Foto de muestra: el templo Kiyomizu-dera en otoño. No es el lugar de la ceremonia.", "サンプル写真：秋の清水寺。挙式会場ではありません。"],
    ["altShrine", "Foto de muestra de un santuario de Kioto. No es el Santuario Toyokuni.", "サンプル写真：京都の神社。豊国神社ではありません。"],
    ["altFood", "Foto de muestra de un plato japonés. No es el menú de Tōkansō.", "サンプル写真：日本料理の一例。東観荘の料理ではありません。"],
    ["altDesert", "David y Nana en el desierto de los Pinnacles, en Australia Occidental.", "西オーストラリアのピナクルズで、David と Nana。"],
    ["altPier", "David y Nana en el muelle de Busselton, Australia.", "オーストラリア、バッセルトンの桟橋で、David と Nana。"],
    ["altNight", "David y Nana de noche, frente al horizonte de Perth.", "夜のパースを背景に、David と Nana。"],
    ["altBali", "David y Nana saltando, durante un viaje juntos.", "旅先で跳ぶ David と Nana。"],
    ["altBarcelona", "Foto de muestra del horizonte de Barcelona al atardecer. Sustituir por una foto vuestra.", "サンプル写真：夕暮れのバルセロナ。おふたりの写真に差し替えてください。"],
    ["altJapon", "Foto de muestra de una calle de Kioto. No es un lugar de la boda.", "サンプル写真：京都の路地。式の会場ではありません。"],
    ["altMomiji", "Foto de muestra de hojas de momiji en Kioto.", "サンプル写真：京都の紅葉。"],
    ["capNight", "Perth, de noche", "夜のパース"],
    ["capDesert", "Los Pinnacles", "ピナクルズ"],
    ["capPier", "Busselton", "バッセルトン"],
    ["capBali", "De viaje", "旅先で"],
    ["capBarcelona", "Barcelona", "バルセロナ"],
    ["capJapon", "Kioto", "京都"],
    ["capMomiji", "Momiji", "紅葉"],
    ["cerTitle", "Ceremonia sintoísta", "神前式"],
    ["cerTime", "11:30 h", "11時30分"],
    ["cerName", "Santuario Toyokuni (豊国神社)", "豊国神社"],
    ["cerAddress", "530 Chaya-cho, Higashiyama-ku, Kioto 605-0931", "〒605-0931 京都府京都市東山区茶屋町530"],
    ["cerButton", "Cómo llegar", "行き方"],
    ["banTitle", "Banquete", "披露宴"],
    ["banTime", "13:00 h", "13時"],
    ["banName", "Restaurante Tōkansō (京料理 東観荘)", "京料理 東観荘"],
    ["banAddress", "614 Maruyama-cho, Higashiyama-ku, Kioto 605-0071", "〒605-0071 京都府京都市東山区円山町614"],
    ["banNote", "Junto al parque Maruyama y el barrio histórico de Gion.", "円山公園と、歴史ある祇園のそばです。"],
    ["banButton", "Ver ubicación", "会場を見る"],
    ["web", "Sitio web de Tōkansō", "東観荘の公式サイト"],
    ["mapCer", "Mapa del Santuario Toyokuni", "豊国神社の地図"],
    ["mapBan", "Mapa del restaurante Tōkansō", "東観荘の地図"],
    ["qrCerAlt", "Código QR para abrir la ubicación de la ceremonia en Google Maps.", "挙式会場の地図を開くQRコード。"],
    ["qrBanAlt", "Código QR para abrir la ubicación del banquete en Google Maps.", "披露宴会場の地図を開くQRコード。"],
    ["qrHint", "Escanéalo con el móvil", "スマートフォンで読み取れます"],
    ["progTitle", "Programa del día", "当日の流れ"],
    ["p1", "Llegada de invitados", "ゲストの到着"],
    ["p2", "Ceremonia sintoísta", "神前式"],
    ["p3", "Fotografías", "記念撮影"],
    ["p4", "Banquete", "披露宴"],
    ["p5", "Brindis y celebración", "乾杯とお祝い"],
    ["p6", "Fin del evento", "お開き"],
    ["dressTitle", "Vestimenta", "服装"],
    ["dressMen", "Caballeros", "紳士"],
    ["dressMenBody", "Kimono tradicional japonés o traje formal.", "伝統的な着物、またはフォーマルなスーツ。"],
    ["dressWomen", "Damas", "レディース"],
    ["dressWomenBody", "Kimono tradicional, furisode, hōmongi o vestido elegante.", "伝統的な着物、振袖、訪問着、またはエレガントなドレス。"],
    ["dressNote", "Queremos mantener una estética elegante y acorde con una ceremonia tradicional japonesa.", "伝統的な日本の式にふさわしい、上品な装いでお越しくださいましたら幸いです。"],
    ["travelTitle", "Guía de viaje", "旅行のご案内"],
    ["tr1t", "Llegar a Japón", "日本への行き方"],
    ["tr1d", "La puerta más cómoda es Kansai International Airport (KIX). Osaka Itami (ITM) recibe sobre todo vuelos nacionales.", "最も便利な玄関口は関西国際空港（KIX）です。大阪伊丹空港（ITM）は、主に国内線が発着します。"],
    ["tr2t", "Transporte", "交通"],
    ["tr2d", "Desde KIX, el JR Haruka Express llega hasta Kioto. El shinkansen conecta con Tokio y Osaka. Dentro de la ciudad, el metro y el autobús acercan a Higashiyama y a Gion.", "関西空港からは、JRはるかで京都までお越しいただけます。新幹線は東京や大阪との行き来に便利です。市内は地下鉄とバスで、東山や祇園へアクセスできます。"],
    ["tr3t", "Dónde alojarse", "宿泊"],
    ["tr3d", "Recomendamos Gion, Higashiyama o los alrededores de Kyoto Station.", "祇園、東山、または京都駅の周辺がおすすめです。"],
    ["tr4t", "Internet", "インターネット"],
    ["tr4d", "Una eSIM de viaje suele ser lo más sencillo. Si venís en grupo, un Pocket WiFi también funciona bien.", "旅行用のeSIMが手軽です。グループでお越しの場合は、ポケットWi-Fiも便利です。"],
    ["tr5t", "Dinero", "お金"],
    ["tr5d", "Las tarjetas internacionales se aceptan cada vez más, y hay cajeros compatibles. Conviene llevar algo de efectivo para santuarios, pequeños restaurantes y taxis.", "海外発行のカードが使える店が増え、対応しているATMもあります。神社や小さな飲食店、タクシーのために、現金も少しご用意ください。"],
    ["giftTitle", "Regalos", "ご祝儀"],
    ["giftIntro", "Vuestra presencia será el mejor regalo. Para quienes deseen tener un detalle adicional, podrán hacerlo mediante la siguiente información.", "ご出席いただくことが、何よりの贈り物です。もしお気持ちを添えてくださる場合は、下記の案内をご利用ください。"],
    ["giftBank", "Transferencia bancaria", "銀行振込"],
    ["giftHolderL", "Titular", "口座名義"],
    ["giftBankL", "Banco", "銀行"],
    ["giftIbanL", "IBAN", "IBAN"],
    ["giftBicL", "BIC / SWIFT", "BIC / SWIFT"],
    ["giftConceptL", "Concepto", "振込名目"],
    ["giftConceptV", "Boda David y Nana", "David & Nana 結婚式"],
    ["giftQr", "QR de regalo", "ご祝儀のQR"],
    ["giftQrNote", "PLACEHOLDER. Aquí irá el código QR del regalo cuando lo tengáis.", "PLACEHOLDER。ご祝儀用のQRコードができましたら、こちらに掲載します。"],
    ["giftList", "Lista de bodas", "ギフトリスト"],
    ["giftListNote", "PLACEHOLDER. Enlace o nombre de la lista de bodas.", "PLACEHOLDER。ギフトリストのリンクまたは名称。"],
    ["phFlag", "PLACEHOLDER", "PLACEHOLDER"],
    ["galTitle", "Galería", "ギャラリー"],
    ["galIntro", "Barcelona, Japón, Perth y los viajes que hicimos juntos.", "バルセロナ、日本、パース、そして一緒に出かけた旅。"],
    ["faqTitle", "Preguntas frecuentes", "よくあるご質問"],
    ["q1", "¿Cuándo debo confirmar mi asistencia?", "出欠はいつまでにお知らせすればよいですか？"],
    ["a1", "La fecha límite es el {deadline}.", "ご回答の期限は{deadline}までです。"],
    ["q2", "¿Puedo llevar acompañante?", "同伴者を連れて行ってもよいですか？"],
    ["a2", "Podréis indicarlo en el formulario de confirmación.", "確認フォームにご人数をご記入ください。"],
    ["q3", "¿Qué tiempo hace en Kioto en noviembre?", "11月の京都の天気はいかがですか？"],
    ["a3", "Temperaturas suaves y paisajes espectaculares gracias al momiji.", "穏やかな気候で、紅葉の美しい季節です。"],
    ["q4", "¿Necesito hablar japonés?", "日本語は必要ですか？"],
    ["a4", "No. Habrá información disponible en español e inglés.", "いいえ。スペイン語と英語のご案内をご用意します。"],
    ["q5", "¿Qué aeropuerto es el más recomendable?", "どの空港が一番便利ですか？"],
    ["a5", "Kansai International Airport (KIX).", "関西国際空港（KIX）です。"],
    ["q6", "¿Habrá opciones para alergias o restricciones alimentarias?", "アレルギーや食事制限への対応はありますか？"],
    ["a6", "Sí. Podréis indicarlo en el formulario.", "はい。フォームにご記入ください。"],
    ["q7", "¿Cuál es el dress code?", "ドレスコードは何ですか？"],
    ["a7", "Kimono o traje para hombres. Kimono o vestido elegante para mujeres.", "男性は着物またはスーツ、女性は着物またはエレガントなドレスです。"],
    ["q8", "¿Dónde puedo alojarme?", "どこに宿泊すればよいですか？"],
    ["a8", "Recomendamos Gion, Higashiyama o Kyoto Station.", "祇園、東山、または京都駅周辺がおすすめです。"],
    ["rsvpTitle", "Confirmación de asistencia", "出欠のご回答"],
    ["rsvpIntro", "Nos hará mucha ilusión saber si podrás acompañarnos.", "ご一緒できるかどうか、お知らせいただけましたら幸いです。"],
    ["rsvpDeadline", "Confirma tu asistencia antes del {deadline}.", "{deadline}までにお知らせください。"],
    ["rsvpReminder", "Os enviaremos un recordatorio el {reminder1} y el {reminder2}.", "出欠がまだの方には、{reminder1}と{reminder2}に改めてご案内をお送りします。"],
    ["fAttend", "¿Podrás acompañarnos?", "ご出席いただけますか？"],
    ["yes", "Sí asistiré", "出席します"],
    ["no", "No podré asistir", "欠席いたします"],
    ["fName", "Nombre y apellidos", "お名前（フルネーム）"],
    ["fEmail", "Correo electrónico", "メールアドレス"],
    ["fCountry", "País de procedencia (opcional)", "ご出身の国（任意）"],
    ["fGuests", "Número de asistentes", "ご出席人数"],
    ["fGuestsHelp", "Incluyéndote a ti.", "ご本人を含みます。"],
    ["fDiet", "Restricciones alimentarias (opcional)", "食事の制限（任意）"],
    ["fAllergy", "Alergias (opcional)", "アレルギー（任意）"],
    ["fNeeds", "Necesidades especiales (opcional)", "特別なご配慮（任意）"],
    ["fMsg", "Mensaje para los novios (opcional)", "おふたりへのメッセージ（任意）"],
    ["reqNote", "Los campos con * son obligatorios.", "* の項目は必須です。"],
    ["sending", "Enviando…", "送信しています…"],
    ["okYes", "Gracias por acompañarnos en este momento tan especial.", "この特別なひとときを共にしてくださり、ありがとうございます。"],
    ["okNo", "Gracias por avisarnos. Aunque no puedas venir, formas parte de esta historia.", "ご連絡ありがとうございます。お越しになれなくても、私たちの物語の大切な一部です。"],
    ["errConfig", "La confirmación en línea todavía no está activa. Muy pronto podrás enviarla desde aquí. Si lo necesitas antes, escríbenos.", "オンラインでの出欠回答は、まもなく始まります。それまでは、おふたりへ直接ご連絡ください。"],
    ["errNet", "No hemos podido enviar tu respuesta. Inténtalo de nuevo en unos minutos.", "送信できませんでした。しばらくしてから、もう一度お試しください。"],
    ["errForm", "Revisa los campos marcados antes de enviar.", "送信の前に、印のついた項目をご確認ください。"],
    ["hp", "Sitio web", "ウェブサイト"],
    ["footerLine", "David & Nana · 28 de noviembre de 2027 · Kioto", "David & Nana · 2027年11月28日 · 京都"],
    ["footerThanks", "Gracias por formar parte de nuestra historia.", "私たちの物語の一部でいてくださり、ありがとうございます。"],
    ["footerCredit", "Las imágenes marcadas como «Foto de muestra» son de Pexels, con licencia libre. El resto son fotografías de David y Nana.", "「サンプル写真」と記した画像は Pexels のフリー素材です。それ以外は David と Nana の写真です。"],
    ["close", "Cerrar", "閉じる"],
    ["prev", "Foto anterior", "前の写真"],
    ["next", "Foto siguiente", "次の写真"],
    ["adminMetaTitle", "Admin · David y Nana", "管理 · David & Nana"],
    ["adminHeading", "Confirmaciones", "出欠の管理"],
    ["notConfigured", "El panel todavía no está conectado. Cuando completes js/config.js con la URL y la clave anónima de Supabase, aquí podrás entrar con tu correo y tu contraseña. Los pasos están en SETUP.md, en la raíz del repositorio. La web no guarda ninguna contraseña en el código.", "管理画面は、まだ接続されていません。js/config.js に Supabase の URL と anon キーを記入すると、メールアドレスとパスワードで入れます。手順はリポジトリ直下の SETUP.md にあります。パスワードをコードに書くことはありません。"],
    ["loginTitle", "Entrar", "ログイン"],
    ["fPassword", "Contraseña", "パスワード"],
    ["loginBtn", "Entrar", "ログイン"],
    ["logout", "Cerrar sesión", "ログアウト"],
    ["backSite", "Volver a la web", "サイトに戻る"],
    ["loginError", "No hemos podido entrar. Revisa el correo y la contraseña.", "ログインできませんでした。メールアドレスとパスワードをご確認ください。"],
    ["notAdmin", "Esta cuenta no tiene permiso de administración.", "このアカウントには管理権限がありません。"],
    ["loading", "Cargando…", "読み込んでいます…"],
    ["loadError", "No se han podido leer los datos.", "データを読み込めませんでした。"],
    ["statYes", "Confirmaciones", "出席の回答"],
    ["statYesHelp", "Respuestas de quienes sí vendrán", "ご出席と答えられた件数"],
    ["statPending", "Pendientes", "未回答"],
    ["statPendingHelp", "Invitados que aún no responden", "まだ返信のない招待客"],
    ["statNo", "Cancelaciones", "欠席"],
    ["statNoHelp", "Respuestas de quienes no podrán venir", "ご欠席と答えられた件数"],
    ["statTotal", "Total de asistentes", "出席者の合計"],
    ["statTotalHelp", "Personas, acompañantes incluidos", "同伴者を含めた人数"],
    ["statPlus", "Acompañantes", "同伴者"],
    ["statPlusHelp", "Personas de más, además de quien confirma", "回答者以外の人数"],
    ["remindTitle", "Recordatorios", "リマインダー"],
    ["remindBody", "La web no envía estos correos. Copia o exporta los pendientes y envíalos tú.", "このページからメールは送信されません。未回答の方をコピーまたは書き出して、ご自身でお送りください。"],
    ["remindLine1", "Primer recordatorio: {reminder1full}", "1回目：{reminder1full}"],
    ["remindLine2", "Segundo recordatorio: {reminder2full}", "2回目：{reminder2full}"],
    ["copyPending", "Copiar pendientes", "未回答をコピー"],
    ["exportPending", "Exportar pendientes", "未回答を書き出す"],
    ["exportAll", "Exportar todo a Excel", "すべてを Excel に書き出す"],
    ["copied", "Copiado.", "コピーしました。"],
    ["copyFail", "No se ha podido copiar solo. El texto está seleccionado para que lo copies a mano.", "自動でコピーできませんでした。下の文字を選択して、手動でコピーしてください。"],
    ["copyEmpty", "No hay invitados pendientes. Añade la lista de invitados para saber a quién escribir.", "未回答の方はいません。ご案内する相手が分かるよう、招待客リストを追加してください。"],
    ["dietTitle", "Restricciones, alergias y necesidades", "食事制限・アレルギー・ご配慮"],
    ["dietEmpty", "Nadie ha indicado restricciones, alergias o necesidades.", "食事制限、アレルギー、特別なご配慮の記入はまだありません。"],
    ["rsvpTableTitle", "Todas las respuestas", "すべての回答"],
    ["emptyRsvp", "Todavía no hay respuestas.", "まだ回答はありません。"],
    ["guestTitle", "Lista de invitados", "招待客リスト"],
    ["guestHelp", "Añade a las personas invitadas. Quien no tenga una respuesta asociada a su correo, o a su nombre si no hay correo, aparecerá como pendiente. El correo es la forma más segura de emparejar.", "招待した方を追加してください。メールアドレスで、メールが無い場合はお名前で、回答と一致しない方は未回答になります。メールアドレスがある方が確実です。"],
    ["guestName", "Nombre y apellidos", "名前"],
    ["guestEmail", "Correo (recomendado)", "メール（推奨）"],
    ["guestNotes", "Notas (opcional)", "メモ（任意）"],
    ["guestAdd", "Añadir invitado", "招待客を追加"],
    ["guestEmpty", "La lista de invitados está vacía.", "招待客リストは空です。"],
    ["savedGuest", "Invitado añadido.", "招待客を追加しました。"],
    ["guestError", "No se ha podido guardar. Revisa el nombre.", "保存できませんでした。お名前をご確認ください。"],
    ["dupEmail", "Ese correo ya está en la lista.", "このメールアドレスは、すでに名簿にあります。"],
    ["statusPending", "Pendiente", "未回答"],
    ["statusYes", "Confirmado", "出席"],
    ["statusNo", "Cancelado", "欠席"],
    ["yesWord", "Sí", "出席"],
    ["noWord", "No", "欠席"],
    ["colDate", "Fecha", "日時"],
    ["colName", "Nombre", "名前"],
    ["colEmail", "Correo", "メール"],
    ["colCountry", "País", "国"],
    ["colAttend", "Asistencia", "出欠"],
    ["colCount", "Asistentes", "人数"],
    ["colPlus", "Acompañantes", "同伴"],
    ["colDiet", "Restricciones", "食事制限"],
    ["colAllergy", "Alergias", "アレルギー"],
    ["colNeeds", "Necesidades", "ご配慮"],
    ["colMessage", "Mensaje", "メッセージ"],
    ["colNotes", "Notas", "メモ"],
    ["colStatus", "Estado", "状態"],
    ["delete", "Eliminar", "削除"],
    ["confirmDelete", "¿Eliminar esta fila? No se puede deshacer.", "この行を削除しますか？元に戻せません。"],
    ["refresh", "Actualizar", "更新"],
    ["tableScroll", "Puedes deslizar la tabla hacia los lados.", "表は横にスクロールできます。"],
    ["deleteError", "No se ha podido borrar.", "削除できませんでした。"],
    ["exportSheetRsvp", "Confirmaciones", "出欠"],
    ["exportSheetGuests", "Invitados", "招待客"],
    ["copyHeader", "Pendientes de respuesta", "未回答の皆さま"]
  ];

  var STR = { es: {}, ja: {} };
  PAIRS.forEach(function (row) {
    STR.es[row[0]] = row[1];
    STR.ja[row[0]] = row[2];
  });

  var state = "es";
  var bound = false;

  function parts(iso) {
    var match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || "").trim());
    if (!match) return null;
    return { y: +match[1], m: +match[2], d: +match[3] };
  }

  function formatWith(iso, lang, options) {
    var p = parts(iso);
    if (!p) return "";
    try {
      var date = new Date(Date.UTC(p.y, p.m - 1, p.d));
      return new Intl.DateTimeFormat(lang === "ja" ? "ja-JP" : "es-ES", options).format(date);
    } catch (err) {
      return lang === "ja" ? p.y + "年" + p.m + "月" + p.d + "日" : p.d + "/" + p.m + "/" + p.y;
    }
  }

  function formatFull(iso, lang) {
    return formatWith(iso, lang, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  }

  function formatDayMonth(iso, lang) {
    return formatWith(iso, lang, { day: "numeric", month: "long", timeZone: "UTC" });
  }

  function fill(str, lang) {
    var cfg = window.WEDDING_CONFIG || {};
    var deadline = cfg.rsvpDeadline || "2027-07-31";
    var reminders = Array.isArray(cfg.reminderDates) ? cfg.reminderDates : [];
    var first = reminders[0] || "2027-06-15";
    var second = reminders[1] || "2027-07-13";
    return String(str == null ? "" : str)
      .replaceAll("{deadline}", formatFull(deadline, lang))
      .replaceAll("{reminder1full}", formatFull(first, lang))
      .replaceAll("{reminder2full}", formatFull(second, lang))
      .replaceAll("{reminder1}", formatDayMonth(first, lang))
      .replaceAll("{reminder2}", formatDayMonth(second, lang));
  }

  function preference() {
    try {
      if (localStorage.getItem("lang") === "ja") return "ja";
    } catch (err) {}
    return "es";
  }

  function t(key) {
    var dict = STR[state] || STR.es;
    if (!(key in dict)) return "";
    return fill(dict[key], state);
  }

  function apply(lang) {
    state = lang === "ja" ? "ja" : "es";
    try { localStorage.setItem("lang", state); } catch (err) {}
    document.documentElement.lang = state;
    var dict = STR[state];

    document.querySelectorAll("[data-i]").forEach(function (el) {
      var key = el.getAttribute("data-i");
      if (!(key in dict)) return;
      el.textContent = fill(dict[key], state);
    });
    document.querySelectorAll("[data-aria]").forEach(function (el) {
      var key = el.getAttribute("data-aria");
      if (!(key in dict)) return;
      el.setAttribute("aria-label", fill(dict[key], state));
    });
    document.querySelectorAll("[data-alt]").forEach(function (el) {
      var key = el.getAttribute("data-alt");
      if (!(key in dict)) return;
      el.alt = fill(dict[key], state);
    });
    document.querySelectorAll("[data-title]").forEach(function (el) {
      var key = el.getAttribute("data-title");
      if (!(key in dict)) return;
      el.setAttribute("title", fill(dict[key], state));
    });

    var titleKey = document.body && document.body.getAttribute("data-page-title");
    if (titleKey && dict[titleKey]) document.title = fill(dict[titleKey], state);

    var desc = document.getElementById("meta-desc");
    if (desc && dict.metaDescription) desc.setAttribute("content", fill(dict.metaDescription, state));
    var ogTitle = document.getElementById("og-title");
    if (ogTitle && dict.metaTitle) ogTitle.setAttribute("content", fill(dict.metaTitle, state));
    var ogDesc = document.getElementById("og-desc");
    if (ogDesc && dict.metaDescription) ogDesc.setAttribute("content", fill(dict.metaDescription, state));
    var ogLocale = document.getElementById("og-locale");
    if (ogLocale) ogLocale.setAttribute("content", state === "ja" ? "ja_JP" : "es_ES");
    var twTitle = document.getElementById("tw-title");
    if (twTitle && dict.metaTitle) twTitle.setAttribute("content", fill(dict.metaTitle, state));
    var twDesc = document.getElementById("tw-desc");
    if (twDesc && dict.metaDescription) twDesc.setAttribute("content", fill(dict.metaDescription, state));

    document.querySelectorAll(".lang [data-set]").forEach(function (btn) {
      var on = btn.getAttribute("data-set") === state;
      btn.classList.toggle("on", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });

    document.documentElement.classList.remove("i18n-pending");
    document.dispatchEvent(new CustomEvent("wedding:lang", { detail: { lang: state } }));
  }

  function init() {
    apply(preference());
    if (bound) return;
    bound = true;
    document.querySelectorAll(".lang [data-set]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        apply(btn.getAttribute("data-set") === "ja" ? "ja" : "es");
      });
    });
  }

  window.WeddingI18n = {
    t: t,
    apply: apply,
    init: init,
    getLang: function () { return state; },
    has: function (key) { return Object.prototype.hasOwnProperty.call(STR.es, key) && Object.prototype.hasOwnProperty.call(STR.ja, key); },
    keys: function () { return Object.keys(STR.es); }
  };
})();
