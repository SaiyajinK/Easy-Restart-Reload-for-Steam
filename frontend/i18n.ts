export type TextKey =
  | "restart"
  | "reload"
  | "restartDescription"
  | "reloadDescription"
  | "reloadRequiredTitle"
  | "reloadRequiredDescription"
  | "reloadNow"
  | "cancel";

export type TranslationSet =
  Record<TextKey, string>;

export const TEXT:
  Record<string, TranslationSet> = {
  schinese: {
    restart: "重启 Steam",
    reload: "重新加载界面",
    restartDescription:
      "完全重启 Steam 客户端。",
    reloadDescription:
      "仅重新加载 Steam 界面，不重启客户端。",
    reloadRequiredTitle: "需要重新加载",
    reloadRequiredDescription:
      "要启用或禁用所选选项，需要重新加载。确定要继续吗？",
    reloadNow: "立即重新加载",
    cancel: "取消",
  },

  tchinese: {
    restart: "重新啟動 Steam",
    reload: "重新載入介面",
    restartDescription:
      "完整重新啟動 Steam 用戶端。",
    reloadDescription:
      "僅重新載入 Steam 介面，不重新啟動用戶端。",
    reloadRequiredTitle: "需要重新載入",
    reloadRequiredDescription:
      "若要啟用或停用所選選項，需要重新載入。確定要繼續嗎？",
    reloadNow: "立即重新載入",
    cancel: "取消",
  },

  japanese: {
    restart: "Steam を再起動",
    reload: "UI を再読み込み",
    restartDescription:
      "Steam クライアントを完全に再起動します。",
    reloadDescription:
      "Steam クライアントを再起動せずにインターフェースのみを再読み込みします。",
    reloadRequiredTitle:
      "再読み込みが必要です",
    reloadRequiredDescription:
      "選択したオプションを有効または無効にするには、再読み込みが必要です。続行してもよろしいですか？",
    reloadNow: "今すぐ再読み込み",
    cancel: "キャンセル",
  },

  koreana: {
    restart: "Steam 재시작",
    reload: "UI 새로고침",
    restartDescription:
      "Steam 클라이언트를 완전히 다시 시작합니다.",
    reloadDescription:
      "클라이언트를 다시 시작하지 않고 Steam 인터페이스만 다시 불러옵니다.",
    reloadRequiredTitle:
      "새로고침 필요",
    reloadRequiredDescription:
      "선택한 옵션을 활성화하거나 비활성화하려면 새로고침이 필요합니다. 계속하시겠습니까?",
    reloadNow: "지금 새로고침",
    cancel: "취소",
  },

  thai: {
    restart: "รีสตาร์ท Steam",
    reload: "โหลดอินเทอร์เฟซใหม่",
    restartDescription:
      "รีสตาร์ทไคลเอนต์ Steam อย่างสมบูรณ์",
    reloadDescription:
      "โหลดเฉพาะอินเทอร์เฟซ Steam ใหม่โดยไม่รีสตาร์ทไคลเอนต์",
    reloadRequiredTitle:
      "จำเป็นต้องโหลดใหม่",
    reloadRequiredDescription:
      "จำเป็นต้องโหลดใหม่เพื่อเปิดหรือปิดตัวเลือกที่เลือก คุณแน่ใจหรือไม่ว่าต้องการดำเนินการต่อ",
    reloadNow: "โหลดใหม่ตอนนี้",
    cancel: "ยกเลิก",
  },

  bulgarian: {
    restart: "Рестартирай Steam",
    reload: "Презареди интерфейса",
    restartDescription:
      "Рестартира напълно Steam клиента.",
    reloadDescription:
      "Презарежда само интерфейса на Steam, без да рестартира клиента.",
    reloadRequiredTitle:
      "Необходимо е презареждане",
    reloadRequiredDescription:
      "За да активирате или деактивирате избраните опции, е необходимо презареждане. Сигурни ли сте, че искате да продължите?",
    reloadNow: "Презареди сега",
    cancel: "Отказ",
  },

  czech: {
    restart: "Restartovat Steam",
    reload: "Znovu načíst rozhraní",
    restartDescription:
      "Kompletně restartuje klienta Steam.",
    reloadDescription:
      "Znovu načte pouze rozhraní Steam bez restartování klienta.",
    reloadRequiredTitle:
      "Je vyžadováno nové načtení",
    reloadRequiredDescription:
      "Pro aktivaci nebo deaktivaci vybraných možností je nutné nové načtení. Opravdu chcete pokračovat?",
    reloadNow: "Načíst znovu",
    cancel: "Zrušit",
  },

  danish: {
    restart: "Genstart Steam",
    reload: "Genindlæs brugerfladen",
    restartDescription:
      "Genstarter Steam-klienten fuldstændigt.",
    reloadDescription:
      "Genindlæser kun Steam-brugerfladen uden at genstarte klienten.",
    reloadRequiredTitle:
      "Genindlæsning påkrævet",
    reloadRequiredDescription:
      "For at aktivere eller deaktivere de valgte indstillinger kræves en genindlæsning. Er du sikker på, at du vil fortsætte?",
    reloadNow: "Genindlæs nu",
    cancel: "Annuller",
  },

  german: {
    restart: "Steam neu starten",
    reload: "Oberfläche neu laden",
    restartDescription:
      "Startet den Steam-Client vollständig neu.",
    reloadDescription:
      "Lädt nur die Steam-Oberfläche neu, ohne den Client neu zu starten.",
    reloadRequiredTitle:
      "Neuladen erforderlich",
    reloadRequiredDescription:
      "Zum Aktivieren oder Deaktivieren der ausgewählten Optionen ist ein Neuladen erforderlich. Möchten Sie wirklich fortfahren?",
    reloadNow: "Jetzt neu laden",
    cancel: "Abbrechen",
  },

  english: {
    restart: "Restart Steam",
    reload: "Reload UI",
    restartDescription:
      "Fully restarts the Steam client.",
    reloadDescription:
      "Reloads only the Steam interface without restarting the client.",
    reloadRequiredTitle:
      "Reload required",
    reloadRequiredDescription:
      "To enable or disable the selected options, a reload is required. Are you sure you want to continue?",
    reloadNow: "Reload now",
    cancel: "Cancel",
  },

  spanish: {
    restart: "Reiniciar Steam",
    reload: "Recargar interfaz",
    restartDescription:
      "Reinicia completamente el cliente de Steam.",
    reloadDescription:
      "Recarga únicamente la interfaz de Steam sin reiniciar el cliente.",
    reloadRequiredTitle:
      "Es necesario recargar",
    reloadRequiredDescription:
      "Para activar o desactivar las opciones seleccionadas, es necesario recargar. ¿Seguro que quieres continuar?",
    reloadNow: "Recargar ahora",
    cancel: "Cancelar",
  },

  latam: {
    restart: "Reiniciar Steam",
    reload: "Recargar interfaz",
    restartDescription:
      "Reinicia completamente el cliente de Steam.",
    reloadDescription:
      "Recarga únicamente la interfaz de Steam sin reiniciar el cliente.",
    reloadRequiredTitle:
      "Se requiere recargar",
    reloadRequiredDescription:
      "Para activar o desactivar las opciones seleccionadas, es necesario recargar. ¿Estás seguro de que quieres continuar?",
    reloadNow: "Recargar ahora",
    cancel: "Cancelar",
  },

  greek: {
    restart: "Επανεκκίνηση Steam",
    reload: "Επαναφόρτωση διεπαφής",
    restartDescription:
      "Επανεκκινεί πλήρως τον πελάτη Steam.",
    reloadDescription:
      "Επαναφορτώνει μόνο τη διεπαφή του Steam χωρίς επανεκκίνηση του πελάτη.",
    reloadRequiredTitle:
      "Απαιτείται επαναφόρτωση",
    reloadRequiredDescription:
      "Για να ενεργοποιήσετε ή να απενεργοποιήσετε τις επιλεγμένες επιλογές, απαιτείται επαναφόρτωση. Είστε βέβαιοι ότι θέλετε να συνεχίσετε;",
    reloadNow: "Επαναφόρτωση τώρα",
    cancel: "Ακύρωση",
  },

  french: {
    restart: "Redémarrer Steam",
    reload: "Recharger l’interface",
    restartDescription:
      "Redémarre complètement le client Steam.",
    reloadDescription:
      "Recharge uniquement l’interface Steam sans redémarrer le client.",
    reloadRequiredTitle:
      "Rechargement requis",
    reloadRequiredDescription:
      "Pour activer ou désactiver les options sélectionnées, un rechargement est nécessaire. Êtes-vous sûr de vouloir continuer ?",
    reloadNow: "Recharger maintenant",
    cancel: "Annuler",
  },

  indonesian: {
    restart: "Mulai ulang Steam",
    reload: "Muat ulang antarmuka",
    restartDescription:
      "Memulai ulang klien Steam sepenuhnya.",
    reloadDescription:
      "Hanya memuat ulang antarmuka Steam tanpa memulai ulang klien.",
    reloadRequiredTitle:
      "Perlu memuat ulang",
    reloadRequiredDescription:
      "Untuk mengaktifkan atau menonaktifkan opsi yang dipilih, diperlukan pemuatan ulang. Yakin ingin melanjutkan?",
    reloadNow: "Muat ulang sekarang",
    cancel: "Batal",
  },

  malay: {
    restart: "Mulakan semula Steam",
    reload: "Muat semula antara muka",
    restartDescription:
      "Mulakan semula klien Steam sepenuhnya.",
    reloadDescription:
      "Muat semula antara muka Steam sahaja tanpa memulakan semula klien.",
    reloadRequiredTitle:
      "Muat semula diperlukan",
    reloadRequiredDescription:
      "Untuk mengaktifkan atau menyahaktifkan pilihan yang dipilih, muat semula diperlukan. Adakah anda pasti mahu meneruskan?",
    reloadNow: "Muat semula sekarang",
    cancel: "Batal",
  },

  italian: {
    restart: "Riavvia Steam",
    reload: "Ricarica interfaccia",
    restartDescription:
      "Riavvia completamente il client Steam.",
    reloadDescription:
      "Ricarica solo l’interfaccia di Steam senza riavviare il client.",
    reloadRequiredTitle:
      "Ricaricamento richiesto",
    reloadRequiredDescription:
      "Per attivare o disattivare le opzioni selezionate è necessario ricaricare. Vuoi continuare?",
    reloadNow: "Ricarica ora",
    cancel: "Annulla",
  },

  hungarian: {
    restart: "Steam újraindítása",
    reload: "Felület újratöltése",
    restartDescription:
      "Teljesen újraindítja a Steam klienst.",
    reloadDescription:
      "Csak a Steam felületét tölti újra a kliens újraindítása nélkül.",
    reloadRequiredTitle:
      "Újratöltés szükséges",
    reloadRequiredDescription:
      "A kijelölt beállítások engedélyezéséhez vagy letiltásához újratöltés szükséges. Biztosan folytatja?",
    reloadNow: "Újratöltés most",
    cancel: "Mégse",
  },

  dutch: {
    restart: "Steam opnieuw starten",
    reload: "Interface herladen",
    restartDescription:
      "Start de Steam-client volledig opnieuw.",
    reloadDescription:
      "Herlaadt alleen de Steam-interface zonder de client opnieuw te starten.",
    reloadRequiredTitle:
      "Herladen vereist",
    reloadRequiredDescription:
      "Om de geselecteerde opties in of uit te schakelen, moet de interface worden herladen. Weet je zeker dat je wilt doorgaan?",
    reloadNow: "Nu herladen",
    cancel: "Annuleren",
  },

  norwegian: {
    restart: "Start Steam på nytt",
    reload: "Last inn grensesnittet på nytt",
    restartDescription:
      "Starter Steam-klienten fullstendig på nytt.",
    reloadDescription:
      "Laster bare Steam-grensesnittet på nytt uten å starte klienten på nytt.",
    reloadRequiredTitle:
      "Ny innlasting kreves",
    reloadRequiredDescription:
      "For å aktivere eller deaktivere de valgte alternativene kreves en ny innlasting. Er du sikker på at du vil fortsette?",
    reloadNow: "Last inn på nytt nå",
    cancel: "Avbryt",
  },

  polish: {
    restart: "Uruchom ponownie Steam",
    reload: "Przeładuj interfejs",
    restartDescription:
      "Całkowicie ponownie uruchamia klienta Steam.",
    reloadDescription:
      "Przeładowuje tylko interfejs Steam bez ponownego uruchamiania klienta.",
    reloadRequiredTitle:
      "Wymagane przeładowanie",
    reloadRequiredDescription:
      "Aby włączyć lub wyłączyć wybrane opcje, wymagane jest przeładowanie. Czy na pewno chcesz kontynuować?",
    reloadNow: "Przeładuj teraz",
    cancel: "Anuluj",
  },

  portuguese: {
    restart: "Reiniciar Steam",
    reload: "Recarregar interface",
    restartDescription:
      "Reinicia completamente o cliente Steam.",
    reloadDescription:
      "Recarrega apenas a interface do Steam sem reiniciar o cliente.",
    reloadRequiredTitle:
      "É necessário recarregar",
    reloadRequiredDescription:
      "Para ativar ou desativar as opções selecionadas, é necessário recarregar. Tem a certeza de que pretende continuar?",
    reloadNow: "Recarregar agora",
    cancel: "Cancelar",
  },

  brazilian: {
    restart: "Reiniciar Steam",
    reload: "Recarregar interface",
    restartDescription:
      "Reinicia completamente o cliente Steam.",
    reloadDescription:
      "Recarrega apenas a interface do Steam sem reiniciar o cliente.",
    reloadRequiredTitle:
      "É necessário recarregar",
    reloadRequiredDescription:
      "Para ativar ou desativar as opções selecionadas, é necessário recarregar. Tem certeza de que deseja continuar?",
    reloadNow: "Recarregar agora",
    cancel: "Cancelar",
  },

  romanian: {
    restart: "Repornește Steam",
    reload: "Reîncarcă interfața",
    restartDescription:
      "Repornește complet clientul Steam.",
    reloadDescription:
      "Reîncarcă doar interfața Steam fără a reporni clientul.",
    reloadRequiredTitle:
      "Este necesară reîncărcarea",
    reloadRequiredDescription:
      "Pentru a activa sau dezactiva opțiunile selectate, este necesară o reîncărcare. Sigur doriți să continuați?",
    reloadNow: "Reîncarcă acum",
    cancel: "Anulează",
  },

  russian: {
    restart: "Перезапустить Steam",
    reload: "Перезагрузить интерфейс",
    restartDescription:
      "Полностью перезапускает клиент Steam.",
    reloadDescription:
      "Перезагружает только интерфейс Steam без перезапуска клиента.",
    reloadRequiredTitle:
      "Требуется перезагрузка",
    reloadRequiredDescription:
      "Для включения или отключения выбранных параметров требуется перезагрузка интерфейса. Продолжить?",
    reloadNow: "Перезагрузить сейчас",
    cancel: "Отмена",
  },

  finnish: {
    restart: "Käynnistä Steam uudelleen",
    reload: "Lataa käyttöliittymä uudelleen",
    restartDescription:
      "Käynnistää Steam-asiakasohjelman kokonaan uudelleen.",
    reloadDescription:
      "Lataa vain Steamin käyttöliittymän uudelleen käynnistämättä asiakasohjelmaa uudelleen.",
    reloadRequiredTitle:
      "Uudelleenlataus vaaditaan",
    reloadRequiredDescription:
      "Valittujen asetusten ottaminen käyttöön tai poistaminen käytöstä vaatii uudelleenlatauksen. Haluatko varmasti jatkaa?",
    reloadNow: "Lataa nyt uudelleen",
    cancel: "Peruuta",
  },

  swedish: {
    restart: "Starta om Steam",
    reload: "Ladda om gränssnittet",
    restartDescription:
      "Startar om Steam-klienten helt.",
    reloadDescription:
      "Laddar endast om Steam-gränssnittet utan att starta om klienten.",
    reloadRequiredTitle:
      "Omladdning krävs",
    reloadRequiredDescription:
      "För att aktivera eller inaktivera de valda alternativen krävs en omladdning. Är du säker på att du vill fortsätta?",
    reloadNow: "Ladda om nu",
    cancel: "Avbryt",
  },

  turkish: {
    restart: "Steam’i yeniden başlat",
    reload: "Arayüzü yenile",
    restartDescription:
      "Steam istemcisini tamamen yeniden başlatır.",
    reloadDescription:
      "İstemciyi yeniden başlatmadan yalnızca Steam arayüzünü yeniden yükler.",
    reloadRequiredTitle:
      "Yeniden yükleme gerekli",
    reloadRequiredDescription:
      "Seçili seçenekleri etkinleştirmek veya devre dışı bırakmak için yeniden yükleme gereklidir. Devam etmek istediğinizden emin misiniz?",
    reloadNow: "Şimdi yeniden yükle",
    cancel: "İptal",
  },

  vietnamese: {
    restart: "Khởi động lại Steam",
    reload: "Tải lại giao diện",
    restartDescription:
      "Khởi động lại hoàn toàn ứng dụng Steam.",
    reloadDescription:
      "Chỉ tải lại giao diện Steam mà không khởi động lại ứng dụng.",
    reloadRequiredTitle:
      "Cần tải lại",
    reloadRequiredDescription:
      "Để bật hoặc tắt các tùy chọn đã chọn, bạn cần tải lại. Bạn có chắc chắn muốn tiếp tục không?",
    reloadNow: "Tải lại ngay",
    cancel: "Hủy",
  },

  ukrainian: {
    restart: "Перезапустити Steam",
    reload: "Перезавантажити інтерфейс",
    restartDescription:
      "Повністю перезапускає клієнт Steam.",
    reloadDescription:
      "Перезавантажує лише інтерфейс Steam без перезапуску клієнта.",
    reloadRequiredTitle:
      "Потрібне перезавантаження",
    reloadRequiredDescription:
      "Для ввімкнення або вимкнення вибраних параметрів потрібне перезавантаження інтерфейсу. Продовжити?",
    reloadNow:
      "Перезавантажити зараз",
    cancel: "Скасувати",
  },
};

interface SteamClientWindow extends Window {
  SteamClient?: {
    Settings?: {
      GetCurrentLanguage?:
        () => string | Promise<string>;
    };
  };
}

const steamWindow =
  window as SteamClientWindow;

function normalizeLanguage(
  language: string,
): string {
  const normalized =
    String(language || "english")
      .toLowerCase();

  if (TEXT[normalized]) {
    return normalized;
  }

  const shortLanguage =
    normalized.split(/[-_]/)[0];

  const aliases:
    Record<string, string> = {
    zh:
      normalized.includes("tw") ||
      normalized.includes("hk") ||
      normalized.includes("hant")
        ? "tchinese"
        : "schinese",
    ja: "japanese",
    ko: "koreana",
    th: "thai",
    bg: "bulgarian",
    cs: "czech",
    da: "danish",
    de: "german",
    en: "english",
    es: "spanish",
    el: "greek",
    fr: "french",
    id: "indonesian",
    ms: "malay",
    it: "italian",
    hu: "hungarian",
    nl: "dutch",
    no: "norwegian",
    nb: "norwegian",
    pl: "polish",
    pt:
      normalized.includes("br")
        ? "brazilian"
        : "portuguese",
    ro: "romanian",
    ru: "russian",
    fi: "finnish",
    sv: "swedish",
    tr: "turkish",
    vi: "vietnamese",
    uk: "ukrainian",
  };

  return (
    aliases[shortLanguage] ||
    "english"
  );
}

export async function getLanguageKey(
  documentRef: Document = document,
): Promise<string> {
  try {
    const result =
      steamWindow.SteamClient?.Settings
        ?.GetCurrentLanguage?.();

    const steamLanguage =
      result &&
      typeof (result as Promise<string>)
        ?.then === "function"
        ? await result
        : result;

    if (steamLanguage) {
      return normalizeLanguage(
        String(steamLanguage),
      );
    }
  } catch {
    // Fall back to the document or system language.
  }

  const htmlLanguage =
    documentRef.documentElement
      ?.getAttribute("lang") ||
    documentRef.documentElement?.lang ||
    document.documentElement
      ?.getAttribute("lang") ||
    document.documentElement?.lang ||
    navigator.language ||
    "english";

  return normalizeLanguage(
    String(htmlLanguage),
  );
}

export async function translate(
  key: TextKey,
  documentRef: Document = document,
): Promise<string> {
  const languageKey =
    await getLanguageKey(documentRef);

  return (
    TEXT[languageKey] || TEXT.english
  )[key];
}
