export interface PasswordResetCopy {
  readonly forgotTitle: string;
  readonly forgotDesc: string;
  readonly emailLabel: string;
  readonly emailPlaceholder: string;
  readonly sendResetLinkBtn: string;
  readonly sendingResetLinkBtn: string;
  readonly forgotSentTitle: string;
  readonly forgotSentFallback: string;
  readonly forgotSentHint: string;
  readonly backToLogin: string;
  readonly contactSupportLink: string;
  readonly invalidEmailError: string;
  readonly requestFailedError: string;
  readonly networkError: string;
  readonly pageTitle: string;
  readonly pageSubtitle: string;
  readonly validatingText: string;
  readonly accountEmailLabel: string;
  readonly newPasswordLabel: string;
  readonly confirmPasswordLabel: string;
  readonly newPasswordPlaceholder: string;
  readonly passwordMinLengthError: string;
  readonly passwordMismatchError: string;
  readonly submitNewPasswordBtn: string;
  readonly submittingNewPasswordBtn: string;
  readonly invalidLinkTitle: string;
  readonly invalidLinkDesc: string;
  readonly expiredLinkDesc: string;
  readonly successTitle: string;
  readonly successDesc: string;
  readonly returnToStoreBtn: string;
  readonly showPasswordLabel: string;
  readonly hidePasswordLabel: string;
}

const PASSWORD_RESET_TRANSLATIONS: Record<string, PasswordResetCopy> = {
  tr: {
    forgotTitle: "Şifre Sıfırlama Bağlantısı Gönder",
    forgotDesc:
      "Kayıtlı e-posta adresinizi girin. Size 1 saat geçerli tek kullanımlık bir şifre sıfırlama bağlantısı gönderelim.",
    emailLabel: "E-Posta Adresi",
    emailPlaceholder: "ornek@sirketiniz.com",
    sendResetLinkBtn: "Sıfırlama Bağlantısı Gönder",
    sendingResetLinkBtn: "Gönderiliyor...",
    forgotSentTitle: "Talep Alındı",
    forgotSentFallback:
      "E-posta adresiniz sistemimizde kayıtlıysa, şifre sıfırlama bağlantısı gönderilmiştir.",
    forgotSentHint: "Lütfen gelen kutunuzu ve spam/gereksiz klasörünü kontrol ediniz.",
    backToLogin: "Giriş Ekranına Dön",
    contactSupportLink: "Müşteri Hizmetleri ile İletişime Geç",
    invalidEmailError: "Lütfen geçerli bir e-posta adresi giriniz.",
    requestFailedError: "İşlem tamamlanamadı. Lütfen tekrar deneyin.",
    networkError: "Sunucuya bağlanılamadı. Lütfen internet bağlantınızı kontrol edin.",
    pageTitle: "Yeni Şifre Belirle",
    pageSubtitle: "Merter Vitrini B2B müşteri hesabınız için yeni şifrenizi oluşturun.",
    validatingText: "Sıfırlama bağlantısı doğrulanıyor...",
    accountEmailLabel: "Hesap",
    newPasswordLabel: "Yeni Şifre",
    confirmPasswordLabel: "Yeni Şifre (Tekrar)",
    newPasswordPlaceholder: "En az 8 karakter",
    passwordMinLengthError: "Yeni şifreniz en az 8 karakter olmalıdır.",
    passwordMismatchError: "Girdiğiniz şifreler eşleşmiyor.",
    submitNewPasswordBtn: "Şifremi Güncelle",
    submittingNewPasswordBtn: "Güncelleniyor...",
    invalidLinkTitle: "Bağlantı Geçersiz veya Süresi Dolmuş",
    invalidLinkDesc: "Bu şifre sıfırlama bağlantısı geçersiz veya daha önce kullanılmış.",
    expiredLinkDesc:
      "Bu şifre sıfırlama bağlantısının 1 saatlik süresi dolmuş. Lütfen yeni bir bağlantı talep edin.",
    successTitle: "Şifreniz Güncellendi",
    successDesc:
      "Şifreniz başarıyla değiştirildi. Şimdi mağazaya dönüp yeni şifrenizle giriş yapabilirsiniz.",
    returnToStoreBtn: "Mağazaya Dön ve Giriş Yap",
    showPasswordLabel: "Şifreyi göster",
    hidePasswordLabel: "Şifreyi gizle",
  },
  en: {
    forgotTitle: "Send Password Reset Link",
    forgotDesc:
      "Enter your registered email address and we will send you a single-use password reset link valid for 1 hour.",
    emailLabel: "Email Address",
    emailPlaceholder: "name@company.com",
    sendResetLinkBtn: "Send Reset Link",
    sendingResetLinkBtn: "Sending...",
    forgotSentTitle: "Request Received",
    forgotSentFallback:
      "If your email address is registered in our system, a password reset link has been sent.",
    forgotSentHint: "Please check your inbox as well as your spam/junk folder.",
    backToLogin: "Back to Sign In",
    contactSupportLink: "Contact B2B Support",
    invalidEmailError: "Please enter a valid email address.",
    requestFailedError: "Could not complete the request. Please try again.",
    networkError: "Unable to reach the server. Please check your connection and try again.",
    pageTitle: "Set a New Password",
    pageSubtitle: "Create a new password for your Merter Vitrini B2B customer account.",
    validatingText: "Validating your reset link...",
    accountEmailLabel: "Account",
    newPasswordLabel: "New Password",
    confirmPasswordLabel: "Confirm New Password",
    newPasswordPlaceholder: "At least 8 characters",
    passwordMinLengthError: "Your new password must be at least 8 characters long.",
    passwordMismatchError: "Passwords do not match.",
    submitNewPasswordBtn: "Update Password",
    submittingNewPasswordBtn: "Updating...",
    invalidLinkTitle: "Invalid or Expired Link",
    invalidLinkDesc: "This password reset link is invalid or has already been used.",
    expiredLinkDesc:
      "This password reset link has expired (1-hour limit). Please request a new reset email.",
    successTitle: "Password Updated",
    successDesc:
      "Your password has been updated successfully. You can now return to the store and sign in with your new password.",
    returnToStoreBtn: "Return to Store & Sign In",
    showPasswordLabel: "Show password",
    hidePasswordLabel: "Hide password",
  },
  bg: {
    forgotTitle: "Изпращане на връзка за нулиране на парола",
    forgotDesc:
      "Въведете регистрирания си имейл адрес и ще ви изпратим еднократна връзка за нулиране на паролата, валидна 1 час.",
    emailLabel: "Имейл адрес",
    emailPlaceholder: "ime@firma.com",
    sendResetLinkBtn: "Изпрати връзка за нулиране",
    sendingResetLinkBtn: "Изпращане...",
    forgotSentTitle: "Заявката е приета",
    forgotSentFallback:
      "Ако вашият имейл адрес е регистриран в системата ни, изпратихме връзка за нулиране на паролата.",
    forgotSentHint: "Моля, проверете входящата си поща, както и папка Спам.",
    backToLogin: "Обратно към вход",
    contactSupportLink: "Свържете се с B2B поддръжката",
    invalidEmailError: "Моля, въведете валиден имейл адрес.",
    requestFailedError: "Заявката не можа да бъде завършена. Моля, опитайте отново.",
    networkError: "Няма връзка със сървъра. Моля, проверете интернет връзката си.",
    pageTitle: "Задаване на нова парола",
    pageSubtitle: "Създайте нова парола за вашия B2B клиентски акаунт в Merter Vitrini.",
    validatingText: "Проверка на връзката за нулиране...",
    accountEmailLabel: "Акаунт",
    newPasswordLabel: "Нова парола",
    confirmPasswordLabel: "Потвърдете новата парола",
    newPasswordPlaceholder: "Поне 8 символа",
    passwordMinLengthError: "Новата парола трябва да съдържа поне 8 символа.",
    passwordMismatchError: "Въведените пароли не съвпадат.",
    submitNewPasswordBtn: "Обнови паролата",
    submittingNewPasswordBtn: "Обновяване...",
    invalidLinkTitle: "Невалидна или изтекла връзка",
    invalidLinkDesc: "Тази връзка за нулиране на парола е невалидна или вече е използвана.",
    expiredLinkDesc:
      "Валидността на тази връзка (1 час) е изтекла. Моля, заявете нова връзка.",
    successTitle: "Паролата е обновена",
    successDesc:
      "Паролата ви беше сменена успешно. Вече можете да се върнете в магазина и да влезете с новата си парола.",
    returnToStoreBtn: "Към магазина и вход",
    showPasswordLabel: "Покажи паролата",
    hidePasswordLabel: "Скрий паролата",
  },
  ru: {
    forgotTitle: "Отправить ссылку для сброса пароля",
    forgotDesc:
      "Введите зарегистрированный email, и мы отправим одноразовую ссылку для сброса пароля (действительна 1 час).",
    emailLabel: "Электронная почта",
    emailPlaceholder: "name@company.com",
    sendResetLinkBtn: "Отправить ссылку",
    sendingResetLinkBtn: "Отправка...",
    forgotSentTitle: "Запрос получен",
    forgotSentFallback:
      "Если этот адрес зарегистрирован в нашей системе, ссылка для сброса пароля уже отправлена.",
    forgotSentHint: "Проверьте папку «Входящие», а также «Спам».",
    backToLogin: "Вернуться ко входу",
    contactSupportLink: "Связаться со службой поддержки B2B",
    invalidEmailError: "Пожалуйста, введите корректный email.",
    requestFailedError: "Не удалось выполнить запрос. Попробуйте еще раз.",
    networkError: "Ошибка соединения с сервером. Проверьте интернет и повторите.",
    pageTitle: "Новый пароль",
    pageSubtitle: "Задайте новый пароль для вашего B2B-аккаунта Merter Vitrini.",
    validatingText: "Проверка ссылки для сброса...",
    accountEmailLabel: "Аккаунт",
    newPasswordLabel: "Новый пароль",
    confirmPasswordLabel: "Повторите новый пароль",
    newPasswordPlaceholder: "Минимум 8 символов",
    passwordMinLengthError: "Новый пароль должен содержать не менее 8 символов.",
    passwordMismatchError: "Пароли не совпадают.",
    submitNewPasswordBtn: "Обновить пароль",
    submittingNewPasswordBtn: "Обновление...",
    invalidLinkTitle: "Ссылка недействительна или устарела",
    invalidLinkDesc: "Эта ссылка для сброса пароля недействительна или уже использована.",
    expiredLinkDesc: "Срок действия ссылки (1 час) истек. Запросите новую ссылку.",
    successTitle: "Пароль обновлен",
    successDesc: "Ваш пароль успешно изменен. Теперь вы можете вернуться в магазин и войти.",
    returnToStoreBtn: "Вернуться в магазин и войти",
    showPasswordLabel: "Показать пароль",
    hidePasswordLabel: "Скрыть пароль",
  },
  de: {
    forgotTitle: "Link zum Zurücksetzen senden",
    forgotDesc:
      "Geben Sie Ihre registrierte E-Mail-Adresse ein. Wir senden Ihnen einen 1 Stunde gültigen Einmal-Link.",
    emailLabel: "E-Mail-Adresse",
    emailPlaceholder: "name@firma.de",
    sendResetLinkBtn: "Link senden",
    sendingResetLinkBtn: "Wird gesendet...",
    forgotSentTitle: "Anfrage erhalten",
    forgotSentFallback:
      "Falls Ihre E-Mail-Adresse bei uns registriert ist, wurde ein Link zum Zurücksetzen gesendet.",
    forgotSentHint: "Bitte prüfen Sie Ihren Posteingang sowie den Spam-Ordner.",
    backToLogin: "Zurück zur Anmeldung",
    contactSupportLink: "B2B-Kundensupport kontaktieren",
    invalidEmailError: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
    requestFailedError: "Anfrage konnte nicht abgeschlossen werden. Bitte erneut versuchen.",
    networkError: "Verbindung zum Server fehlgeschlagen. Bitte prüfen Sie Ihre Verbindung.",
    pageTitle: "Neues Passwort festlegen",
    pageSubtitle: "Erstellen Sie ein neues Passwort für Ihr Merter Vitrini B2B-Konto.",
    validatingText: "Link wird überprüft...",
    accountEmailLabel: "Konto",
    newPasswordLabel: "Neues Passwort",
    confirmPasswordLabel: "Neues Passwort bestätigen",
    newPasswordPlaceholder: "Mindestens 8 Zeichen",
    passwordMinLengthError: "Das neue Passwort muss mindestens 8 Zeichen lang sein.",
    passwordMismatchError: "Die Passwörter stimmen nicht überein.",
    submitNewPasswordBtn: "Passwort aktualisieren",
    submittingNewPasswordBtn: "Wird aktualisiert...",
    invalidLinkTitle: "Ungültiger oder abgelaufener Link",
    invalidLinkDesc: "Dieser Link zum Zurücksetzen ist ungültig oder wurde bereits verwendet.",
    expiredLinkDesc:
      "Dieser Link ist abgelaufen (1 Stunde Gültigkeit). Bitte fordern Sie einen neuen Link an.",
    successTitle: "Passwort aktualisiert",
    successDesc:
      "Ihr Passwort wurde erfolgreich geändert. Sie können sich jetzt mit Ihrem neuen Passwort anmelden.",
    returnToStoreBtn: "Zurück zum Shop & Anmelden",
    showPasswordLabel: "Passwort anzeigen",
    hidePasswordLabel: "Passwort verbergen",
  },
  fr: {
    forgotTitle: "Envoyer un lien de réinitialisation",
    forgotDesc:
      "Saisissez votre adresse e-mail enregistrée pour recevoir un lien unique valable 1 heure.",
    emailLabel: "Adresse e-mail",
    emailPlaceholder: "nom@entreprise.fr",
    sendResetLinkBtn: "Envoyer le lien",
    sendingResetLinkBtn: "Envoi...",
    forgotSentTitle: "Demande reçue",
    forgotSentFallback:
      "Si votre adresse e-mail est enregistrée, un lien de réinitialisation vient d'être envoyé.",
    forgotSentHint: "Veuillez vérifier votre boîte de réception et vos courriers indésirables.",
    backToLogin: "Retour à la connexion",
    contactSupportLink: "Contacter le support B2B",
    invalidEmailError: "Veuillez saisir une adresse e-mail valide.",
    requestFailedError: "Impossible de traiter la demande. Veuillez réessayer.",
    networkError: "Impossible de joindre le serveur. Vérifiez votre connexion.",
    pageTitle: "Définir un nouveau mot de passe",
    pageSubtitle: "Créez un nouveau mot de passe pour votre compte B2B Merter Vitrini.",
    validatingText: "Vérification du lien en cours...",
    accountEmailLabel: "Compte",
    newPasswordLabel: "Nouveau mot de passe",
    confirmPasswordLabel: "Confirmer le nouveau mot de passe",
    newPasswordPlaceholder: "Au moins 8 caractères",
    passwordMinLengthError: "Le nouveau mot de passe doit contenir au moins 8 caractères.",
    passwordMismatchError: "Les mots de passe ne correspondent pas.",
    submitNewPasswordBtn: "Mettre à jour le mot de passe",
    submittingNewPasswordBtn: "Mise à jour...",
    invalidLinkTitle: "Lien invalide ou expiré",
    invalidLinkDesc: "Ce lien de réinitialisation est invalide ou a déjà été utilisé.",
    expiredLinkDesc: "Ce lien a expiré (validité 1 heure). Veuillez faire une nouvelle demande.",
    successTitle: "Mot de passe mis à jour",
    successDesc:
      "Votre mot de passe a été modifié avec succès. Vous pouvez maintenant vous connecter.",
    returnToStoreBtn: "Retourner à la boutique",
    showPasswordLabel: "Afficher le mot de passe",
    hidePasswordLabel: "Masquer le mot de passe",
  },
  pl: {
    forgotTitle: "Wyślij link do resetowania hasła",
    forgotDesc:
      "Podaj zarejestrowany adres e-mail, a wyślemy jednorazowy link ważny przez 1 godzinę.",
    emailLabel: "Adres e-mail",
    emailPlaceholder: "nazwa@firma.pl",
    sendResetLinkBtn: "Wyślij link",
    sendingResetLinkBtn: "Wysyłanie...",
    forgotSentTitle: "Zgłoszenie przyjęte",
    forgotSentFallback:
      "Jeśli Twój adres e-mail jest w naszym systemie, wysłaliśmy link do resetowania hasła.",
    forgotSentHint: "Sprawdź skrzynkę odbiorczą oraz folder spam.",
    backToLogin: "Powrót do logowania",
    contactSupportLink: "Skontaktuj się ze wsparciem B2B",
    invalidEmailError: "Podaj prawidłowy adres e-mail.",
    requestFailedError: "Nie udało się wykonać operacji. Spróbuj ponownie.",
    networkError: "Nie można połączyć z serwerem. Sprawdź połączenie z internetem.",
    pageTitle: "Ustaw nowe hasło",
    pageSubtitle: "Utwórz nowe hasło dla swojego konta B2B w Merter Vitrini.",
    validatingText: "Sprawdzanie linku resetującego...",
    accountEmailLabel: "Konto",
    newPasswordLabel: "Nowe hasło",
    confirmPasswordLabel: "Potwierdź nowe hasło",
    newPasswordPlaceholder: "Minimum 8 znaków",
    passwordMinLengthError: "Nowe hasło musi mieć co najmniej 8 znaków.",
    passwordMismatchError: "Podane hasła nie są identyczne.",
    submitNewPasswordBtn: "Zaktualizuj hasło",
    submittingNewPasswordBtn: "Aktualizowanie...",
    invalidLinkTitle: "Link nieprawidłowy lub wygasł",
    invalidLinkDesc: "Ten link do resetowania hasła jest nieprawidłowy lub został już użyty.",
    expiredLinkDesc: "Ten link wygasł (ważność 1 godzina). Wygeneruj nowy link.",
    successTitle: "Hasło zostało zaktualizowane",
    successDesc: "Twoje hasło zostało zmienione. Możesz teraz wrócić do sklepu i się zalogować.",
    returnToStoreBtn: "Wróć do sklepu i zaloguj się",
    showPasswordLabel: "Pokaż hasło",
    hidePasswordLabel: "Ukryj hasło",
  },
  ar: {
    forgotTitle: "إرسال رابط إعادة تعيين كلمة المرور",
    forgotDesc:
      "أدخل بريدك الإلكتروني المسجل وسنرسل لك رابطاً صالحاً للاستخدام مرة واحدة لمدة ساعة.",
    emailLabel: "البريد الإلكتروني",
    emailPlaceholder: "name@company.com",
    sendResetLinkBtn: "إرسال رابط التعيين",
    sendingResetLinkBtn: "جارٍ الإرسال...",
    forgotSentTitle: "تم استلام الطلب",
    forgotSentFallback:
      "إذا كان بريدك الإلكتروني مسجلاً لدينا، فقد تم إرسال رابط إعادة تعيين كلمة المرور.",
    forgotSentHint: "يرجى التحقق من البريد الوارد ومجلد الرسائل غير المرغوب فيها (Spam).",
    backToLogin: "العودة لتسجيل الدخول",
    contactSupportLink: "التواصل مع دعم العملاء B2B",
    invalidEmailError: "يرجى إدخال بريد إلكتروني صحيح.",
    requestFailedError: "تعذر إتمام الطلب. يرجى المحاولة مرة أخرى.",
    networkError: "تعذر الاتصال بالخادم. يرجى التحقق من اتصالك بالإنترنت.",
    pageTitle: "تعيين كلمة مرور جديدة",
    pageSubtitle: "أنشئ كلمة مرور جديدة لحسابك B2B في Merter Vitrini.",
    validatingText: "جارٍ التحقق من صحة الرابط...",
    accountEmailLabel: "الحساب",
    newPasswordLabel: "كلمة المرور الجديدة",
    confirmPasswordLabel: "تأكيد كلمة المرور الجديدة",
    newPasswordPlaceholder: "8 أحرف على الأقل",
    passwordMinLengthError: "يجب أن تتكون كلمة المرور الجديدة من 8 أحرف على الأقل.",
    passwordMismatchError: "كلمتا المرور غير متطابقتين.",
    submitNewPasswordBtn: "تحديث كلمة المرور",
    submittingNewPasswordBtn: "جارٍ التحديث...",
    invalidLinkTitle: "الرابط غير صالح أو منتهي الصلاحية",
    invalidLinkDesc: "رابط إعادة تعيين كلمة المرور غير صالح أو تم استخدامه مسبقاً.",
    expiredLinkDesc: "انتهت صلاحية هذا الرابط (ساعة واحدة). يرجى طلب رابط جديد.",
    successTitle: "تم تحديث كلمة المرور",
    successDesc: "تم تغيير كلمة المرور بنجاح. يمكنك الآن العودة إلى المتجر وتسجيل الدخول.",
    returnToStoreBtn: "العودة إلى المتجر وتسجيل الدخول",
    showPasswordLabel: "إظهار كلمة المرور",
    hidePasswordLabel: "إخفاء كلمة المرور",
  },
};

export function getPasswordResetCopy(lang: string): PasswordResetCopy {
  const normalized = (lang || "tr").trim().toLowerCase();
  return PASSWORD_RESET_TRANSLATIONS[normalized] || PASSWORD_RESET_TRANSLATIONS.tr;
}
