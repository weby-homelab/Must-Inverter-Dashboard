(() => {
  "use strict";

  const translations = {
    uk: {
      "page.title": "MUST Енергопанель",
      "page.description": "Локальний моніторинг та безпечне керування PV18-3224 VPM II",
      "brand.subtitle": "ЕНЕРГОПАНЕЛЬ",
      "footer.version": "в. 0.4.1",
      "language.label": "Мова",
      "language.uk": "УКР",
      "language.en": "АНГЛ",
      "style.switcher": "Стиль інтерфейсу",
      "style.classic": "КЛАСИКА",
      "style.carbon": "КАРБОН",
      "style.solar": "СОНЦЕ",
      "style.classic_desc": "Класичний · Панель MUST",
      "style.carbon_desc": "Карбон · Промислова телеметрія",
      "style.solar_desc": "Сонце · Енергетичний стиль",
      "mode.switcher": "Колірний режим",
      "mode.dark": "ТЕМНА",
      "mode.light": "СВІТЛА",
      "mode.dark_desc": "Темна тема",
      "mode.light_desc": "Світла тема",
      "common.refresh": "Оновити дані",
      "common.waiting": "очікування...",
      "common.source_usb": "Послідовний порт",
      "common.error": "Помилка",
      "common.code": "код",
      "common.none": "немає",
      "common.registers": "регістрів",
      "common.state": "стан",
      "common.not_available": "--",
      "hero.device": "PV18-3224 VPM II",
      "hero.live": "ТЕЛЕМЕТРІЯ НАЖИВО",
      "hero.title": "Енергія",
      "hero.title2": "під контролем.",
      "hero.description": "Локальний моніторинг та захищене керування інвертором через локальний послідовний канал.",
      "hero.last": "Останній знімок",
      "hero.source": "Джерело",
      "hero.address": "адреса",
      "hero.mode": "Режим",
      "schematic.aria": "Схема потоку енергії",
      "schematic.pv": "СОНЦЕ",
      "schematic.grid": "МЕРЕЖА",
      "schematic.load": "СПОЖИВАННЯ",
      "schematic.battery": "БАТАРЕЯ",
      "schematic.inverter_fallback": "Інвертор",
      "snapshot.note": "Дані оновлюються автоматично кожні 10 секунд",
      "section.now": "01 / ЗАРАЗ",
      "section.flow": "Потік енергії",
      "metric.pv.label": "Сонячний вхід",
      "metric.pv.unit": "сонячна генерація",
      "metric.inverter.label": "Інвертор",
      "metric.load.label": "Навантаження",
      "metric.load.unit": "поточне навантаження",
      "metric.grid.label": "Мережа",
      "metric.grid.unit": "потік мережі",
      "metric.grid.outage": "Мережа відсутня",
      "metric.grid.outage_badge": "ВІДКЛЮЧЕННЯ",
      "metric.battery.label": "Батарея",
      "metric.battery.unit": "напруга батареї",
      "metric.battery.track_title": "Оцінка за напругою в робочому діапазоні, не точний заряд батареї",
      "metric.live": "НАЖИВО",
      "metric.group_power": "Потік потужності",
      "metric.group_voltage": "Напруга",
      "metric.group_current": "Струм / частота",
      "metric.group_temperature": "Температура",
      "metric.option_load_power": "Навантаження, Вт",
      "metric.option_pv_power": "Сонячна генерація, Вт",
      "metric.option_inverter_power": "Потужність інвертора, Вт",
      "metric.option_grid_power": "Потік мережі, Вт",
      "metric.option_battery_power": "Потужність батареї, Вт",
      "metric.option_load_percent": "Навантаження, %",
      "metric.option_battery_voltage": "Батарея, В",
      "metric.option_pv_voltage": "Напруга сонця, В",
      "metric.option_inverter_voltage": "Вихід змін. струму, В",
      "metric.option_grid_voltage": "Мережа, В",
      "metric.option_bus_voltage": "Шина пост. струму, В",
      "metric.option_pv_current": "Струм сонця, А",
      "metric.option_inverter_current": "Вихідний струм, А",
      "metric.option_grid_current": "Струм мережі, А",
      "metric.option_load_current": "Струм навантаження, А",
      "metric.option_inverter_frequency": "Частота інвертора, Гц",
      "metric.option_grid_frequency": "Частота мережі, Гц",
      "metric.option_ac_temp": "Радіатор змін. струму, °C",
      "metric.option_transformer_temp": "Трансформатор, °C",
      "metric.option_dc_temp": "Радіатор пост. струму, °C",
      "operations.kicker": "02 / ОПЕРАТИВНО",
      "operations.title": "Оперативні графіки",
      "operations.note": "Вибраний період · дані наживо кожні 10 секунд",
      "operations.aria_label": "Оперативні графіки моніторингу",
      "operations.live": "НАЖИВО · 10 С",
      "operations.power.kicker": "ПОТІК ПОТУЖНОСТІ",
      "operations.power.title": "Потік потужності",
      "operations.power.aria_label": "Графік потоку потужності",
      "operations.battery.kicker": "БАТАРЕЯ",
      "operations.battery.title": "Напруга батареї",
      "operations.battery.aria_label": "Графік напруги батареї",
      "operations.battery.caption": "Порогові значення з конфігурації",
      "operations.battery.low": "МІН",
      "operations.battery.high": "МАКС",
      "operations.thermal.kicker": "ТЕМПЕРАТУРА",
      "operations.thermal.title": "Температури",
      "operations.thermal.aria_label": "Графік температур",
      "operations.legend.pv": "Сонце",
      "operations.legend.load": "Навантаження",
      "operations.legend.inverter": "Інвертор",
      "operations.legend.grid": "Мережа",
      "operations.legend.battery": "Батарея",
      "operations.legend.ac": "Радіатор змін. струму",
      "operations.legend.transformer": "Трансформатор",
      "operations.legend.dc": "Радіатор пост. струму",
      "history.kicker": "03 / ІСТОРІЯ",
      "history.title": "Поведінка системи",
      "history.range_aria": "Період історії",
      "history.chart_aria": "Графік історичних показників",
      "range.1h": "1 год",
      "range.6h": "6 год",
      "range.24h": "24 год",
      "range.7d": "7 днів",
      "range.30d": "30 днів",
      "range.1y": "1 рік",
      "range.all": "Усе",
      "history.metric": "Показник",
      "history.resolution": "Роздільність",
      "period.minute": "1 хв",
      "period.30m": "30 хв",
      "period.hour": "Година",
      "period.day": "День",
      "period.week": "Тиждень",
      "period.month": "Місяць",
      "period.raw": "Сирі виміри",
      "history.export": "Експорт таблиці",
      "history.empty": "Історія з'явиться після перших збережених записів",
      "history.no_data": "Немає збережених даних",
      "history.points_one": "точка",
      "history.points_many": "точок",
      "history.shown_limit": "показано ліміт сирих точок",
      "history.summary_kicker": "ПІДСУМОК ПЕРІОДУ",
      "history.load_energy": "Спожито (оцінка)",
      "history.grid_import": "Мережа (оцінка)",
      "history.peak_load": "Пік навантаження",
      "history.battery_range": "Діапазон батареї",
      "history.summary_waiting": "Аналіз діапазону...",
      "history.summary_no_data": "Немає даних для цього діапазону",
      "history.data_quality": "Якість даних",
      "history.samples": "записів",
      "history.gaps": "розривів",
      "history.longest_gap": "найдовший",
      "history.no_pv": "Сонячний сигнал відсутній у вибраному періоді",
      "history.grid_unavailable": "Мережа недоступна у",
      "history.intervals": "інтервалах",
      "history.energy_estimate": "Енергія оцінена за потужністю; довгі розриви виключені.",
      "status.kicker": "04 / СТАН",
      "status.title": "Система",
      "status.model": "Модель",
      "status.nominal": "Номінал",
      "status.serial": "Серійний номер",
      "status.firmware": "Прошивка",
      "status.poll": "Останнє опитування",
      "system.waiting": "Очікування",
      "system.connecting": "Підключення до інвертора",
      "system.connected": "Підключено",
      "system.ok": "Система в нормі",
      "system.channel_ok": "Канал відповідає",
      "system.partial": "Часткові дані",
      "system.degraded": "Деградований режим",
      "system.partial_detail": "Окремі блоки не відповідають",
      "system.offline": "Немає зв'язку",
      "system.offline_detail": "Очікування відповіді від порту",
      "system.starting": "Запуск сервісу",
      "system.starting_detail": "Перше опитування ще не завершено",
      "system.stale": "Дані застаріли",
      "system.stale_detail": "Останній запис надто старий",
      "system.sse_lost": "Втрачено з'єднання потоку подій",
      "health.active": "Канал активний",
      "health.stale_age": "Останній запис",
      "outages.kicker": "04Б / МЕРЕЖА",
      "outages.title": "Відключення",
      "outages.range_aria": "Період відключень",
      "outages.range_24h": "24 год",
      "outages.range_7d": "7 дн",
      "outages.range_30d": "30 дн",
      "outages.count": "Подій",
      "outages.duration": "Без світла",
      "outages.autonomy": "Автономність",
      "outages.none": "Відключень мережі за період не зафіксовано",
      "outages.ongoing": "Триває зараз",
      "outages.min_batt": "мін. АКБ",
      "outages.peak": "пік",
      "outages.est_prefix": "оцінка",
      "telemetry.kicker": "05 / ТЕЛЕМЕТРІЯ",
      "telemetry.title": "Деталі сигналу",
      "telemetry.glyph_ac": "~",
      "telemetry.glyph_dc": "⎓",
      "telemetry.ac": "Вихід змінного струму",
      "telemetry.dc": "Шина постійного струму",
      "telemetry.temperatures": "Температури",
      "telemetry.accumulated": "Накопичене навантаження",
      "telemetry.current": "Струм",
      "telemetry.frequency": "Частота",
      "telemetry.reactive": "Реактивна",
      "telemetry.battery_current": "Струм батареї",
      "telemetry.pv_voltage": "Напруга сонця",
      "telemetry.pv_current": "Струм сонця",
      "telemetry.ac_radiator": "Радіатор змін. струму",
      "telemetry.dc_radiator": "Радіатор пост. струму",
      "telemetry.transformer": "Трансформатор",
      "telemetry.charger_radiator": "Радіатор зарядного",
      "telemetry.charged": "Заряд батареї",
      "telemetry.discharged": "Розряд батареї",
      "telemetry.uptime": "Час роботи зарядного (д:г:хв)",
      "config.kicker": "06 / НАЛАШТУВАННЯ ТА КЕРУВАННЯ",
      "config.title": "Параметри та керування",
      "config.readonly": "ЛИШЕ ЧИТАННЯ",
      "config.setup_required": "ПОТРІБЕН ПАРОЛЬ",
      "config.locked": "ЗАБЛОКОВАНО",
      "config.locked_out": "БЛОК ВХОДУ",
      "config.unlocked": "РОЗБЛОКОВАНО",
      "config.charger": "Зарядний контур",
      "config.inverter": "Інверторний контур",
      "config.charger_work": "Зарядний пристрій",
      "config.absorb_voltage": "Напруга насичення",
      "config.float_voltage": "Напруга підтримки",
      "config.battery_low": "Нижня межа батареї",
      "config.battery_high": "Верхня межа батареї",
      "config.max_current": "Макс. струм зарядки",
      "config.capacity": "Ємність батареї",
      "config.battery_type": "Тип батареї",
      "config.equalization": "Вирівнювання",
      "config.offgrid": "Автономний режим",
      "config.output": "Вихідна напруга",
      "config.frequency": "Частота",
      "config.search_mode": "Режим пошуку",
      "config.energy_mode": "Режим роботи",
      "config.grid_standard": "Діапазон входу мережі",
      "config.max_discharge": "Макс. струм розряду",
      "config.grid_charge": "Струм зарядки від мережі",
      "config.max_combine_current": "Макс. сумарний струм",
      "config.source_priority": "Пріоритет зарядки",
      "opt.energy.1": "1 · Сонце–АКБ–Мережа",
      "opt.energy.2": "2 · Сонце–Мережа–АКБ",
      "opt.energy.3": "3 · Пріоритет мережі",
      "opt.energy.4": "4 · Лише сонце",
      "opt.priority.0": "0 · Спочатку сонце",
      "opt.priority.2": "2 · Сонце + мережа",
      "opt.priority.3": "3 · Лише сонце",
      "opt.grid.0": "0 · Стандарт (184–253 В)",
      "opt.grid.1": "1 · ДБЖ (170–280 В)",
      "opt.grid.2": "2 · Побутовий (90–280 В)",
      "opt.grid.3": "3 · Генератор",
      "control.setup": "Налаштувати пароль",
      "control.unlock": "Розблокувати",
      "control.lock": "Заблокувати",
      "control.change_password": "Змінити пароль",
      "control.presets": "Швидкі пресети",
      "control.tier1_title": "Рівень 1 · Оперативні налаштування",
      "control.preview_tier1": "Перевірити зміни",
      "control.tier2_title": "Рівень 2 · Пороги напруг батареї 24 В (підвищений ризик)",
      "control.tier2_hint": "Правило для 24 В: відсічка < перехід на мережу < повернення на батарею ≤ підтримка ≤ насичення ≤ верхня межа.",
      "control.cutoff_v": "Відсічка розряду (20127)",
      "control.back_to_grid_v": "Перехід на мережу (20118)",
      "control.back_to_batt_v": "Повернення на АКБ (20119)",
      "control.float_v": "Напруга підтримки (10103)",
      "control.bulk_v": "Напруга насичення (10104)",
      "control.preview_tier2": "Перевірити пороги (Рівень 2)",
      "control.audit_title": "Журнал змін конфігурації",
      "control.audit_empty": "Зміни конфігурації ще не виконувались",
      "control.rollback": "Відкотити",
      "control.banner_readonly": "Сервер у режимі лише читання. Керування вимкнено на рівні конфігурації.",
      "control.banner_setup": "Перший запуск: задайте пароль для захисту керування інвертором. Моніторинг доступний без пароля.",
      "control.banner_interlock": "Керування тимчасово заблоковано: телеметрія недоступна або застаріла.",
      "control.banner_locked": "Запис захищений паролем. Натисніть «Розблокувати» для безпечного редагування (автоблокування через {min} хв).",
      "control.banner_lockout": "Вхід тимчасово заблоковано через невдалі спроби. Повторна спроба через {time}.",
      "control.banner_lockout_recidivism": "Виявлено рецидив підбору пароля — керування заблоковано на 24 год. Залишилось: {time}.",
      "control.banner_unlocked": "Режим редагування активний. Усі зміни проходять передперегляд та підтвердження утриманням.",
      "control.no_changes": "Значення не змінилися — запис у пам'ять інвертора не потрібен.",
      "control.budget": "Ліміт записів",
      "control.per_hour": "за год",
      "control.reg_short": "рег.",
      "onboarding.kicker": "ПЕРШИЙ ЗАПУСК",
      "onboarding.title": "Ласкаво просимо до енергопанелі MUST",
      "onboarding.step1": "1 · Вигляд",
      "onboarding.step2": "2 · Пароль",
      "onboarding.intro": "Оберіть мову та стиль панелі, а потім створіть пароль захисту для керування інвертором. Моніторинг завжди залишається доступним без пароля.",
      "onboarding.password_intro": "Встановіть пароль для керування інвертором (зберігається у захищеному хешованому вигляді). Після 5 невдалих спроб вхід блокується на 30 хв, при рецидиві — на 24 год.",
      "onboarding.setup_token": "Токен первинного налаштування",
      "onboarding.setup_token_placeholder": "Введіть токен первинного налаштування",
      "onboarding.skip": "Пропустити (лише перегляд)",
      "onboarding.next": "Далі · Задати пароль",
      "onboarding.back": "Назад",
      "onboarding.submit": "Зберегти та увійти",
      "auth.kicker": "АВТОРИЗАЦІЯ КЕРУВАННЯ",
      "auth.unlock_title": "Розблокувати керування",
      "auth.unlock_intro": "Введіть пароль керування, щоб тимчасово дозволити безпечний запис параметрів в інвертор.",
      "auth.change_title": "Змінити пароль керування",
      "auth.password": "Пароль керування",
      "auth.current_password": "Поточний пароль",
      "auth.new_password": "Новий пароль (від 8 символів)",
      "auth.confirm_password": "Підтвердьте пароль",
      "auth.save_password": "Оновити пароль",
      "auth.show": "Показати",
      "auth.hide": "Сховати",
      "auth.policy_hint": "Мінімум 8 символів (можна використовувати зручну парольну фразу з пробілами).",
      "auth.hint_length": "Довжина: {len}/{min}+ символів.",
      "auth.hint_strong": "Добре: довга парольна фраза ({len} симв.).",
      "auth.hint_mismatch": "Паролі не співпадають.",
      "auth.attempts_left": "Залишилось спроб до блокування (30 хв): {count}.",
      "auth.lockout_title": "Тимчасове блокування (30 хв)",
      "auth.lockout_title_recidivism": "Блокування за рецидив (24 год)",
      "auth.lockout_countdown": "Спробуйте знову через {time}.",
      "auth.password_updated": "Пароль оновлено, сесію перевипущено.",
      "auth.error_invalid_password": "Невірний пароль керування.",
      "auth.error_invalid_setup_token": "Невірний токен первинного налаштування.",
      "auth.error_password_too_short": "Пароль має містити щонайменше 8 символів.",
      "auth.error_password_common": "Цей пароль надто поширений або простий. Оберіть інший.",
      "auth.error_password_mismatch": "Паролі не співпадають.",
      "auth.error_password_too_simple": "Пароль має містити щонайменше два різні символи.",
      "auth.error_password_unchanged": "Новий пароль має відрізнятися від поточного.",
      "modal.close": "Закрити",
      "preset.fast_charge": "Швидка зарядка (30 А)",
      "preset.gentle_charge": "Щадна зарядка (15 А)",
      "preset.ups_utility": "ДБЖ · Пріоритет мережі",
      "preset.solar_first": "Пріоритет сонця",
      "flag.buzz": "Звуковий зумер",
      "flag.grid_buzz": "Сигнал зникнення мережі",
      "flag.lcd_light": "Підсвітка дисплея",
      "flag.overload_restart": "Автоперезапуск (перевантаж.)",
      "flag.overtemp_restart": "Автоперезапуск (перегрів)",
      "flag.overload_bypass": "Байпас на мережу при перевантаж.",
      "flag.auto_page": "Автопрокрутка сторінок дисплея",
      "modal.kicker": "ЗАХИЩЕНИЙ ЗАПИС",
      "modal.title": "Підтвердження запису в інвертор",
      "modal.param": "Параметр",
      "modal.before": "Було",
      "modal.after": "Стане",
      "modal.tier2_check": "Я перевірив(ла) специфікацію 24 В батареї та розумію ризик зміни порогів.",
      "modal.cancel": "Скасувати",
      "modal.hold": "Утримуйте для запису",
      "modal.hold_progress": "Утримуйте...",
      "modal.sending": "Запис в інвертор...",
      "modal.warn_tier2": "Увага: зміна порогів напруги батареї (Рівень 2) впливає на захист та ресурс АКБ.",
      "modal.warn_mode": "Зміна режиму роботи може перемкнути джерело живлення навантаження.",
      "diagnostics.kicker": "07 / ДІАГНОСТИКА",
      "diagnostics.title": "Діагностика",
      "diagnostics.nominal": "НОРМА",
      "diagnostics.status_degraded": "ДЕГРАДАЦІЯ",
      "diagnostics.status_offline": "НЕМАЄ ЗВ'ЯЗКУ",
      "diagnostics.status_starting": "ЗАПУСК",
      "diagnostics.status_stale": "ЗАСТАРІЛО",
      "diagnostics.channel": "Послідовний канал",
      "diagnostics.latency": "Затримка відповіді",
      "diagnostics.charger_error": "Помилки зарядного",
      "diagnostics.charger_warning": "Попередження зарядного",
      "diagnostics.telegram": "Сповіщення Телеграм",
      "diagnostics.telegram_on": "УВІМК.",
      "diagnostics.telegram_off": "ВИМК.",
      "diagnostics.telegram_no_token": "БЕЗ ТОКЕНА",
      "diagnostics.frames": "Кадри",
      "diagnostics.section_errors": "Помилки секцій",
      "diagnostics.raw": "Сирі кадри регістрів",
      "diagnostics.expand": "розгорнути",
      "footer": "Локальний сервіс · протокол обміну · архів часу",
    },
    en: {
      "page.title": "MUST Power Desk",
      "page.description": "Local monitoring and safe control for MUST PV18-3224 VPM II",
      "brand.subtitle": "POWER DESK",
      "footer.version": "v0.4.1",
      "language.label": "Language",
      "language.uk": "UKR",
      "language.en": "ENG",
      "style.switcher": "Interface style",
      "style.classic": "CLASSIC",
      "style.carbon": "CARBON",
      "style.solar": "SOLAR",
      "style.classic_desc": "Classic · MUST Power Desk",
      "style.carbon_desc": "Carbon · IBM SCADA Telemetry",
      "style.solar_desc": "Solar · Apple / Tesla Energy",
      "mode.switcher": "Color mode",
      "mode.dark": "DARK",
      "mode.light": "LIGHT",
      "mode.dark_desc": "Dark mode",
      "mode.light_desc": "Light mode",
      "common.refresh": "Refresh data",
      "common.waiting": "waiting...",
      "common.source_usb": "USB serial",
      "common.error": "Error",
      "common.code": "code",
      "common.none": "none",
      "common.registers": "registers",
      "common.state": "state",
      "common.not_available": "--",
      "hero.device": "PV18-3224 VPM II",
      "hero.live": "LIVE TELEMETRY",
      "hero.title": "Energy",
      "hero.title2": "under control.",
      "hero.description": "Local inverter monitoring and write-protected control over your USB Modbus channel.",
      "hero.last": "Last snapshot",
      "hero.source": "Source",
      "hero.address": "ID",
      "hero.mode": "Mode",
      "schematic.aria": "Power flow schematic",
      "schematic.pv": "PV SOLAR",
      "schematic.grid": "GRID",
      "schematic.load": "LOAD",
      "schematic.battery": "BATTERY",
      "schematic.inverter_fallback": "PV1800",
      "snapshot.note": "Data refresh automatically every 10 seconds",
      "section.now": "01 / NOW",
      "section.flow": "Energy flow",
      "metric.pv.label": "PV input",
      "metric.pv.unit": "solar generation",
      "metric.inverter.label": "Inverter",
      "metric.load.label": "Load",
      "metric.load.unit": "current demand",
      "metric.grid.label": "Grid",
      "metric.grid.unit": "grid flow",
      "metric.grid.outage": "Grid unavailable",
      "metric.grid.outage_badge": "OUTAGE",
      "metric.battery.label": "Battery",
      "metric.battery.unit": "battery voltage",
      "metric.battery.track_title": "Voltage position within operating range, not exact BMS SOC",
      "metric.live": "LIVE",
      "metric.group_power": "Power flow",
      "metric.group_voltage": "Voltage",
      "metric.group_current": "Current / frequency",
      "metric.group_temperature": "Temperature",
      "metric.option_load_power": "Load, W",
      "metric.option_pv_power": "PV generation, W",
      "metric.option_inverter_power": "Inverter power, W",
      "metric.option_grid_power": "Grid flow, W",
      "metric.option_battery_power": "Battery power, W",
      "metric.option_load_percent": "Load, %",
      "metric.option_battery_voltage": "Battery, V",
      "metric.option_pv_voltage": "PV voltage, V",
      "metric.option_inverter_voltage": "AC output, V",
      "metric.option_grid_voltage": "Grid, V",
      "metric.option_bus_voltage": "DC bus, V",
      "metric.option_pv_current": "PV current, A",
      "metric.option_inverter_current": "AC output current, A",
      "metric.option_grid_current": "Grid current, A",
      "metric.option_load_current": "Load current, A",
      "metric.option_inverter_frequency": "Inverter frequency, Hz",
      "metric.option_grid_frequency": "Grid frequency, Hz",
      "metric.option_ac_temp": "AC radiator, °C",
      "metric.option_transformer_temp": "Transformer, °C",
      "metric.option_dc_temp": "DC radiator, °C",
      "operations.kicker": "02 / OPERATIONS",
      "operations.title": "Operational charts",
      "operations.note": "Selected range · live data every 10 seconds",
      "operations.aria_label": "Operational monitoring charts",
      "operations.live": "LIVE · 10 S",
      "operations.power.kicker": "POWER FLOW",
      "operations.power.title": "Power flow",
      "operations.power.aria_label": "Power flow chart",
      "operations.battery.kicker": "BATTERY",
      "operations.battery.title": "Battery voltage",
      "operations.battery.aria_label": "Battery voltage chart",
      "operations.battery.caption": "Thresholds from configuration",
      "operations.battery.low": "LOW",
      "operations.battery.high": "HIGH",
      "operations.thermal.kicker": "THERMAL",
      "operations.thermal.title": "Temperatures",
      "operations.thermal.aria_label": "Temperature chart",
      "operations.legend.pv": "PV",
      "operations.legend.load": "Load",
      "operations.legend.inverter": "Inverter",
      "operations.legend.grid": "Grid",
      "operations.legend.battery": "Battery",
      "operations.legend.ac": "AC radiator",
      "operations.legend.transformer": "Transformer",
      "operations.legend.dc": "DC radiator",
      "history.kicker": "03 / HISTORY",
      "history.title": "System behavior",
      "history.range_aria": "History range",
      "history.chart_aria": "Historical metrics chart",
      "range.1h": "1 hr",
      "range.6h": "6 hrs",
      "range.24h": "24 hrs",
      "range.7d": "7 days",
      "range.30d": "30 days",
      "range.1y": "1 year",
      "range.all": "All",
      "history.metric": "Metric",
      "history.resolution": "Resolution",
      "period.minute": "1 min",
      "period.30m": "30 min",
      "period.hour": "Hour",
      "period.day": "Day",
      "period.week": "Week",
      "period.month": "Month",
      "period.raw": "Raw samples",
      "history.export": "CSV export",
      "history.empty": "History will appear after the first saved samples",
      "history.no_data": "No saved data",
      "history.points_one": "point",
      "history.points_many": "points",
      "history.shown_limit": "raw point limit shown",
      "history.summary_kicker": "RANGE SUMMARY",
      "history.load_energy": "Load energy (estimate)",
      "history.grid_import": "Grid draw (estimate)",
      "history.peak_load": "Peak load",
      "history.battery_range": "Battery range",
      "history.summary_waiting": "Analyzing range...",
      "history.summary_no_data": "No data for this range",
      "history.data_quality": "Data quality",
      "history.samples": "samples",
      "history.gaps": "gaps",
      "history.longest_gap": "longest",
      "history.no_pv": "No PV signal in the selected range",
      "history.grid_unavailable": "Grid unavailable in",
      "history.intervals": "intervals",
      "history.energy_estimate": "Energy is estimated from power; long gaps are excluded.",
      "status.kicker": "04 / STATUS",
      "status.title": "System",
      "status.model": "Model",
      "status.nominal": "Rated",
      "status.serial": "Serial number",
      "status.firmware": "Firmware",
      "status.poll": "Last poll",
      "system.waiting": "Waiting",
      "system.connecting": "Connecting to inverter",
      "system.connected": "Connected",
      "system.ok": "System nominal",
      "system.channel_ok": "Channel responding",
      "system.partial": "Partial data",
      "system.degraded": "Degraded mode",
      "system.partial_detail": "Some sections are not responding",
      "system.offline": "No connection",
      "system.offline_detail": "Waiting for a port response",
      "system.starting": "Starting service",
      "system.starting_detail": "First poll is not complete",
      "system.stale": "Data is stale",
      "system.stale_detail": "The last sample is too old",
      "system.sse_lost": "SSE connection lost",
      "health.active": "Channel active",
      "health.stale_age": "Last sample",
      "outages.kicker": "04B / GRID",
      "outages.title": "Outages",
      "outages.range_aria": "Outages range",
      "outages.range_24h": "24h",
      "outages.range_7d": "7d",
      "outages.range_30d": "30d",
      "outages.count": "Events",
      "outages.duration": "Downtime",
      "outages.autonomy": "Autonomy",
      "outages.none": "No grid outages recorded in this window",
      "outages.ongoing": "Ongoing",
      "outages.min_batt": "min batt",
      "outages.peak": "peak",
      "outages.est_prefix": "est.",
      "telemetry.kicker": "05 / TELEMETRY",
      "telemetry.title": "Signal details",
      "telemetry.glyph_ac": "AC",
      "telemetry.glyph_dc": "DC",
      "telemetry.ac": "AC output",
      "telemetry.dc": "DC / bus",
      "telemetry.temperatures": "Temperatures",
      "telemetry.accumulated": "Accumulated load",
      "telemetry.current": "Current",
      "telemetry.frequency": "Frequency",
      "telemetry.reactive": "Reactive",
      "telemetry.battery_current": "Battery current",
      "telemetry.pv_voltage": "PV voltage",
      "telemetry.pv_current": "PV current",
      "telemetry.ac_radiator": "AC radiator",
      "telemetry.dc_radiator": "DC radiator",
      "telemetry.transformer": "Transformer",
      "telemetry.charger_radiator": "Charger radiator",
      "telemetry.charged": "Battery charged",
      "telemetry.discharged": "Battery discharged",
      "telemetry.uptime": "Charger uptime (D:H:M)",
      "config.kicker": "06 / CONFIG & CONTROL",
      "config.title": "Configuration & Control",
      "config.readonly": "READ ONLY",
      "config.setup_required": "SETUP REQUIRED",
      "config.locked": "LOCKED",
      "config.locked_out": "LOCKED OUT",
      "config.unlocked": "UNLOCKED",
      "config.charger": "Charger circuit",
      "config.inverter": "Inverter circuit",
      "config.charger_work": "Charger",
      "config.absorb_voltage": "Absorb voltage",
      "config.float_voltage": "Float voltage",
      "config.battery_low": "Battery low",
      "config.battery_high": "Battery high",
      "config.max_current": "Max current",
      "config.capacity": "Battery capacity",
      "config.battery_type": "Battery type",
      "config.equalization": "Equalization",
      "config.offgrid": "Off-grid",
      "config.output": "Output",
      "config.frequency": "Frequency",
      "config.search_mode": "Search mode",
      "config.energy_mode": "Energy mode",
      "config.grid_standard": "AC input range",
      "config.max_discharge": "Max discharge",
      "config.grid_charge": "Grid charge current",
      "config.max_combine_current": "Max combine current",
      "config.source_priority": "Charger priority",
      "opt.energy.1": "1 · SBU (Solar-Batt-Grid)",
      "opt.energy.2": "2 · SUB (Solar-Grid-Batt)",
      "opt.energy.3": "3 · UTI (Utility first)",
      "opt.energy.4": "4 · SOL (Solar only)",
      "opt.priority.0": "0 · CSO (Solar first)",
      "opt.priority.2": "2 · SNU (Solar + Grid)",
      "opt.priority.3": "3 · OSO (Solar only)",
      "opt.grid.0": "0 · VDE4105 (184–253V)",
      "opt.grid.1": "1 · UPS (170–280V)",
      "opt.grid.2": "2 · APL (90–280V)",
      "opt.grid.3": "3 · GEN (Generator)",
      "control.setup": "Set password",
      "control.unlock": "Unlock",
      "control.lock": "Lock",
      "control.change_password": "Change password",
      "control.presets": "Quick presets",
      "control.tier1_title": "Tier 1 · Operational settings",
      "control.preview_tier1": "Preview changes",
      "control.tier2_title": "Tier 2 · 24V Battery thresholds (elevated risk)",
      "control.tier2_hint": "24V invariant: cutoff < back-to-grid < back-to-battery <= float <= bulk <= high limit.",
      "control.cutoff_v": "Cutoff voltage (20127)",
      "control.back_to_grid_v": "Back to grid (20118)",
      "control.back_to_batt_v": "Back to battery (20119)",
      "control.float_v": "Float voltage (10103)",
      "control.bulk_v": "Bulk / Absorb (10104)",
      "control.preview_tier2": "Preview thresholds (Tier 2)",
      "control.audit_title": "Configuration audit log",
      "control.audit_empty": "No configuration changes recorded yet",
      "control.rollback": "Rollback",
      "control.banner_readonly": "Server is in Read-Only mode (MUST_ENABLE_WRITE=false). Inverter writes are disabled.",
      "control.banner_setup": "First run: create a password to protect inverter control. Monitoring remains available without a password.",
      "control.banner_interlock": "Control locked by safety interlock: telemetry unavailable or stale.",
      "control.banner_locked": "Writes are password-protected. Click Unlock to stage changes (auto-locks in {min} min).",
      "control.banner_lockout": "Control unlock is temporarily locked after failed attempts. Retry in {time}.",
      "control.banner_lockout_recidivism": "Repeated failed attempts detected — locked for 24 hours. Remaining: {time}.",
      "control.banner_unlocked": "Edit session unlocked. Changes require Before→After preview and Hold-to-Confirm.",
      "control.no_changes": "No values changed — skipping EEPROM write.",
      "control.budget": "Write budget",
      "control.per_hour": "/h",
      "control.reg_short": "reg",
      "onboarding.kicker": "FIRST RUN",
      "onboarding.title": "Welcome to MUST Power Desk",
      "onboarding.step1": "1 · Appearance",
      "onboarding.step2": "2 · Password",
      "onboarding.intro": "Pick your language and dashboard style, then create a password to protect inverter control. Monitoring is always available without a password.",
      "onboarding.password_intro": "Set a control password (stored as an OWASP scrypt hash). Five failed attempts trigger a 30-minute lockout; repeat offenses escalate to 24 hours.",
      "onboarding.setup_token": "Setup token (MUST_SETUP_TOKEN)",
      "onboarding.setup_token_placeholder": "Enter the initial setup token",
      "onboarding.skip": "Skip (view only)",
      "onboarding.next": "Next · Set password",
      "onboarding.back": "Back",
      "onboarding.submit": "Save & unlock",
      "auth.kicker": "CONTROL AUTHENTICATION",
      "auth.unlock_title": "Unlock control",
      "auth.unlock_intro": "Enter your control password to temporarily enable safe writes to the inverter.",
      "auth.change_title": "Change control password",
      "auth.password": "Control password",
      "auth.current_password": "Current password",
      "auth.new_password": "New password (8+ characters)",
      "auth.confirm_password": "Confirm password",
      "auth.save_password": "Update password",
      "auth.show": "Show",
      "auth.hide": "Hide",
      "auth.policy_hint": "Minimum 8 characters (passphrases with spaces are supported).",
      "auth.hint_length": "Length: {len}/{min}+ characters.",
      "auth.hint_strong": "Good: strong passphrase length ({len} chars).",
      "auth.hint_mismatch": "Passwords do not match.",
      "auth.attempts_left": "Attempts remaining before 30-minute lockout: {count}.",
      "auth.lockout_title": "Temporary lockout (30 min)",
      "auth.lockout_title_recidivism": "Repeat-offense lockout (24h)",
      "auth.lockout_countdown": "Try again in {time}.",
      "auth.password_updated": "Password updated and session rotated.",
      "auth.error_invalid_password": "Invalid control password.",
      "auth.error_invalid_setup_token": "Invalid initial setup token.",
      "auth.error_password_too_short": "Password must be at least 8 characters long.",
      "auth.error_password_common": "This password is too common or predictable. Choose a stronger one.",
      "auth.error_password_mismatch": "Passwords do not match.",
      "auth.error_password_too_simple": "Password must contain at least two distinct characters.",
      "auth.error_password_unchanged": "New password must differ from the current password.",
      "modal.close": "Close",
      "preset.fast_charge": "Fast charge (30A)",
      "preset.gentle_charge": "Gentle charge (15A)",
      "preset.ups_utility": "UPS · Utility (UTI)",
      "preset.solar_first": "Solar first (SBU)",
      "flag.buzz": "Audible buzzer",
      "flag.grid_buzz": "Grid loss alarm beep",
      "flag.lcd_light": "LCD backlight",
      "flag.overload_restart": "Overload auto-restart",
      "flag.overtemp_restart": "Overtemp auto-restart",
      "flag.overload_bypass": "Overload bypass to grid",
      "flag.auto_page": "Auto-cycle LCD pages",
      "modal.kicker": "SAFE WRITE INTERLOCK",
      "modal.title": "Confirm inverter write",
      "modal.param": "Parameter",
      "modal.before": "Before",
      "modal.after": "After",
      "modal.tier2_check": "I verified my 24V battery specification and accept the risk of modifying voltage thresholds.",
      "modal.cancel": "Cancel",
      "modal.hold": "Hold to write",
      "modal.hold_progress": "Holding...",
      "modal.sending": "Writing Modbus...",
      "modal.warn_tier2": "Warning: Tier 2 battery voltage thresholds directly affect battery protection.",
      "modal.warn_mode": "Changing energy mode may transfer the load power source.",
      "diagnostics.kicker": "07 / DIAGNOSTICS",
      "diagnostics.title": "Diagnostics",
      "diagnostics.nominal": "NOMINAL",
      "diagnostics.status_degraded": "DEGRADED",
      "diagnostics.status_offline": "OFFLINE",
      "diagnostics.status_starting": "STARTING",
      "diagnostics.status_stale": "STALE",
      "diagnostics.channel": "Serial channel",
      "diagnostics.latency": "Response latency",
      "diagnostics.charger_error": "Charger errors",
      "diagnostics.charger_warning": "Charger warnings",
      "diagnostics.telegram": "Telegram alerts",
      "diagnostics.telegram_on": "ON",
      "diagnostics.telegram_off": "OFF",
      "diagnostics.telegram_no_token": "NO TOKEN",
      "diagnostics.frames": "Frames",
      "diagnostics.section_errors": "Section errors",
      "diagnostics.raw": "Raw register frames",
      "diagnostics.expand": "expand",
      "footer": "Local service · Modbus RTU · UTC storage",
    },
  };

  const flagLabels = {
    uk: {
      pv_voltage_low: "Низька напруга сонця (немає генерації)",
      pv_voltage_high: "Зависока напруга сонця",
      hardware_protection: "Апаратний захист зарядного",
      over_current: "Перевищення струму",
      current_sensor_error: "Помилка датчика струму",
      over_temperature: "Перегрів",
      battery_voltage_high: "Перевищення напруги АКБ",
      battery_voltage_low: "Низька напруга АКБ",
      current_uncontrollable: "Некерований струм",
      parameter_error: "Помилка параметрів",
      fan_error: "Помилка вентилятора зарядного",
      fan_locked: "Блокування вентилятора",
      output_short: "Коротке замикання виходу",
      inverter_voltage_high: "Висока вихідна напруга інвертора",
      overload_timeout: "Перевантаження (таймаут)",
      bus_voltage_high: "Висока напруга шини пост. струму",
      bus_soft_start_fail: "Збій плавного старту шини пост. струму",
      main_relay_fail: "Несправність головного реле",
      inverter_output_voltage_sensor_error: "Помилка датчика вихідної напруги",
      grid_voltage_sensor_error: "Помилка датчика напруги мережі",
      inverter_output_current_sensor_error: "Помилка датчика вихідного струму",
      grid_current_sensor_error: "Помилка датчика струму мережі",
      load_current_sensor_error: "Помилка датчика струму навантаження",
      grid_over_current: "Перевищення струму мережі",
      radiator_over_temperature: "Перегрів радіатора інвертора",
      solar_charger_battery_voltage_class_error: "Невідповідність класу напруги АКБ зарядного",
      solar_charger_current_sensor_error: "Помилка датчика струму зарядного",
      solar_charger_current_uncontrollable: "Некерований струм зарядного",
      grid_voltage_low: "Низька напруга мережі",
      grid_voltage_high: "Висока напруга мережі",
      grid_under_frequency: "Низька частота мережі",
      grid_over_frequency: "Висока частота мережі",
      inverter_over_current: "Захист від перевантаження струмом інвертора",
      bus_voltage_low: "Низька напруга шини пост. струму",
      inverter_soft_start_fail: "Збій плавного старту інвертора",
      dc_offset_high: "Висока постійна складова на виході",
      battery_open: "АКБ відключена (обрив)",
      control_current_sensor_error: "Помилка датчика струму керування",
      inverter_voltage_low: "Низька вихідна напруга інвертора",
      fan_warning: "Попередження вентилятора",
      fan2_warning: "Попередження вентилятора 2",
      battery_overcharged: "Перезаряд АКБ",
      battery_low_warning: "Низький заряд АКБ",
      overload_warning: "Попередження про перевантаження",
      output_power_derating: "Зниження вихідної потужності",
      solar_charger_stop_low_battery: "Зарядне зупинено (низька АКБ)",
      solar_charger_stop_high_pv: "Зарядне зупинено (висока напруга сонця)",
      solar_charger_stop_overload: "Зарядне зупинено (перевантаження)",
      solar_charger_over_temperature: "Перегрів сонячного зарядного",
      pv_charger_comm_error: "Помилка зв'язку із сонячним зарядним",
    },
    en: {
      pv_voltage_low: "PV voltage too low (no solar)",
      pv_voltage_high: "PV voltage too high",
      hardware_protection: "Charger hardware protection",
      over_current: "Over-current",
      current_sensor_error: "Current sensor error",
      over_temperature: "Over-temperature",
      battery_voltage_high: "Battery voltage too high",
      battery_voltage_low: "Battery voltage too low",
      current_uncontrollable: "Uncontrollable current",
      parameter_error: "Parameter error",
      fan_error: "Charger fan error",
      fan_locked: "Fan locked",
      output_short: "Output short circuit",
      inverter_voltage_high: "Inverter output voltage high",
      overload_timeout: "Overload timeout",
      bus_voltage_high: "DC bus over-voltage",
      bus_soft_start_fail: "DC bus soft-start failed",
      main_relay_fail: "Main relay failed",
      inverter_output_voltage_sensor_error: "Inverter output voltage sensor error",
      grid_voltage_sensor_error: "Grid voltage sensor error",
      inverter_output_current_sensor_error: "Inverter output current sensor error",
      grid_current_sensor_error: "Grid current sensor error",
      load_current_sensor_error: "Load current sensor error",
      grid_over_current: "Grid over-current",
      radiator_over_temperature: "Inverter radiator over-temperature",
      solar_charger_battery_voltage_class_error: "Solar charger battery voltage class error",
      solar_charger_current_sensor_error: "Solar charger current sensor error",
      solar_charger_current_uncontrollable: "Solar charger current uncontrollable",
      grid_voltage_low: "Grid voltage low",
      grid_voltage_high: "Grid voltage high",
      grid_under_frequency: "Grid under-frequency",
      grid_over_frequency: "Grid over-frequency",
      inverter_over_current: "Inverter over-current protection",
      bus_voltage_low: "DC bus voltage low",
      inverter_soft_start_fail: "Inverter soft-start failed",
      dc_offset_high: "High DC offset on AC output",
      battery_open: "Battery connection open",
      control_current_sensor_error: "Control current sensor error",
      inverter_voltage_low: "Inverter output voltage low",
      fan_warning: "Fan warning",
      fan2_warning: "Fan 2 warning",
      battery_overcharged: "Battery over-charged",
      battery_low_warning: "Low battery warning",
      overload_warning: "Overload warning",
      output_power_derating: "Output power derating",
      solar_charger_stop_low_battery: "Solar charger stopped (low battery)",
      solar_charger_stop_high_pv: "Solar charger stopped (high PV voltage)",
      solar_charger_stop_overload: "Solar charger stopped (overload)",
      solar_charger_over_temperature: "Solar charger over-temperature",
      pv_charger_comm_error: "PV charger communication error",
    },
  };

  const REFRESH_INTERVAL_MS = 10_000;
  const LIVE_BUFFER_MS = 6 * 60 * 60 * 1000;
  const MAX_OPERATIONAL_POINTS = 2400;

  const VALID_STYLES = ["classic", "carbon", "solar"];
  const VALID_MODES = ["dark", "light"];
  const THEME_META_COLORS = {
    "classic:dark": "#0b0f14",
    "classic:light": "#f3f6f9",
    "carbon:dark": "#161616",
    "carbon:light": "#f4f4f4",
    "solar:dark": "#09090b",
    "solar:light": "#f5f5f7",
  };
  const THEME_PALETTES = {
    "classic:dark": {
      cyan: "#56d8db",
      amber: "#efb35b",
      green: "#71d39a",
      red: "#ef7272",
      blue: "#91a8ff",
      purple: "#c18bff",
      grid: "rgba(173, 194, 208, .10)",
      axis: "#647482",
      zero: "rgba(232, 237, 240, .26)",
      fillAlpha: 0.24,
      lineWidth: 2,
    },
    "classic:light": {
      cyan: "#0b8a94",
      amber: "#b86e00",
      green: "#198754",
      red: "#c93b3b",
      blue: "#3f5bd9",
      purple: "#7c3aed",
      grid: "rgba(24, 42, 58, .12)",
      axis: "#4b5d6b",
      zero: "rgba(20, 32, 43, .28)",
      fillAlpha: 0.20,
      lineWidth: 2,
    },
    "carbon:dark": {
      cyan: "#33b1ff",
      amber: "#f1c21b",
      green: "#42be65",
      red: "#fa4d56",
      blue: "#78a9ff",
      purple: "#be95ff",
      grid: "rgba(244, 244, 244, .10)",
      axis: "#8d8d8d",
      zero: "rgba(244, 244, 244, .28)",
      fillAlpha: 0.14,
      lineWidth: 1.8,
    },
    "carbon:light": {
      cyan: "#0072c3",
      amber: "#b28600",
      green: "#198038",
      red: "#da1e28",
      blue: "#0f62fe",
      purple: "#6929c4",
      grid: "rgba(22, 22, 22, .10)",
      axis: "#6f6f6f",
      zero: "rgba(22, 22, 22, .30)",
      fillAlpha: 0.12,
      lineWidth: 1.8,
    },
    "solar:dark": {
      cyan: "#ffb340",
      amber: "#38bdf8",
      green: "#30d158",
      red: "#ff453a",
      blue: "#818cf8",
      purple: "#bf5af2",
      grid: "rgba(255, 255, 255, .08)",
      axis: "#6e6e73",
      zero: "rgba(245, 245, 247, .24)",
      fillAlpha: 0.20,
      lineWidth: 2.2,
    },
    "solar:light": {
      cyan: "#d97706",
      amber: "#0284c7",
      green: "#16a34a",
      red: "#dc2626",
      blue: "#4f46e5",
      purple: "#9333ea",
      grid: "rgba(0, 0, 0, .08)",
      axis: "#86868b",
      zero: "rgba(29, 29, 31, .26)",
      fillAlpha: 0.16,
      lineWidth: 2.2,
    },
  };

  const state = {
    range: "24h",
    period: "30m",
    outageRange: "7d",
    metric: "load_power_w",
    language: readLanguage(),
    style: readStyle(),
    mode: readMode(),
    current: null,
    health: null,
    history: null,
    historyRequest: 0,
    livePoints: [],
    summary: null,
    summaryRange: null,
    summaryRequest: 0,
    outages: null,
    refreshTimer: null,
    chartModels: new Map(),
    chartPointers: new Map(),
    activeChartId: null,
    controlStatus: null,
    controlCountdownTimer: null,
    onboardingOpenedOnce: false,
    controlFormPopulated: false,
    auditEntries: [],
    pendingModal: null,
    holdTimer: null,
    holdRaf: null,
  };

  const metricMeta = {
    load_power_w: { labelKey: "metric.load.label", unit: "W", colorKey: "amber", decimals: 0 },
    pv_power_w: { labelKey: "metric.pv.label", unit: "W", colorKey: "cyan", decimals: 0 },
    inverter_power_w: { labelKey: "metric.inverter.label", unit: "W", colorKey: "purple", decimals: 0 },
    grid_power_w: { labelKey: "metric.grid.label", unit: "W", colorKey: "blue", decimals: 0 },
    battery_power_w: { labelKey: "metric.battery.label", unit: "W", colorKey: "green", decimals: 0 },
    pv_voltage_v: { labelKey: "telemetry.pv_voltage", unit: "V", colorKey: "cyan", decimals: 1 },
    battery_voltage_v: { labelKey: "metric.battery.label", unit: "V", colorKey: "green", decimals: 2 },
    inverter_voltage_v: { labelKey: "telemetry.ac", unit: "V", colorKey: "blue", decimals: 1 },
    grid_voltage_v: { labelKey: "metric.grid.label", unit: "V", colorKey: "blue", decimals: 1 },
    bus_voltage_v: { labelKey: "telemetry.dc", unit: "V", colorKey: "purple", decimals: 1 },
    pv_current_a: { labelKey: "telemetry.pv_current", unit: "A", colorKey: "cyan", decimals: 1 },
    inverter_current_a: { labelKey: "telemetry.ac", unit: "A", colorKey: "blue", decimals: 1 },
    grid_current_a: { labelKey: "metric.grid.label", unit: "A", colorKey: "blue", decimals: 1 },
    load_current_a: { labelKey: "metric.load.label", unit: "A", colorKey: "amber", decimals: 1 },
    inverter_frequency_hz: { labelKey: "telemetry.frequency", unit: "Hz", colorKey: "purple", decimals: 2 },
    grid_frequency_hz: { labelKey: "telemetry.frequency", unit: "Hz", colorKey: "purple", decimals: 2 },
    load_percent: { labelKey: "metric.load.label", unit: "%", colorKey: "amber", decimals: 0 },
    ac_radiator_temperature_c: { labelKey: "telemetry.ac_radiator", unit: "°C", colorKey: "amber", decimals: 0 },
    transformer_temperature_c: { labelKey: "telemetry.transformer", unit: "°C", colorKey: "amber", decimals: 0 },
    dc_radiator_temperature_c: { labelKey: "telemetry.dc_radiator", unit: "°C", colorKey: "amber", decimals: 0 },
  };

  const operationalChartSpecs = [
    {
      canvasId: "powerChart",
      emptyId: "powerChartEmpty",
      unit: "W",
      decimals: 0,
      zeroLine: true,
      series: [
        { metric: "pv_power_w", labelKey: "operations.legend.pv", colorKey: "cyan" },
        { metric: "load_power_w", labelKey: "operations.legend.load", colorKey: "amber" },
        { metric: "inverter_power_w", labelKey: "operations.legend.inverter", colorKey: "purple" },
        { metric: "grid_power_w", labelKey: "operations.legend.grid", colorKey: "blue" },
        { metric: "battery_power_w", labelKey: "operations.legend.battery", colorKey: "green" },
      ],
    },
    {
      canvasId: "batteryChart",
      emptyId: "batteryChartEmpty",
      unit: "V",
      decimals: 2,
      references: "battery",
      series: [
        { metric: "battery_voltage_v", labelKey: "metric.battery.label", colorKey: "green" },
      ],
    },
    {
      canvasId: "thermalChart",
      emptyId: "thermalChartEmpty",
      unit: "°C",
      decimals: 0,
      series: [
        { metric: "ac_radiator_temperature_c", labelKey: "operations.legend.ac", colorKey: "amber" },
        { metric: "transformer_temperature_c", labelKey: "operations.legend.transformer", colorKey: "red" },
        { metric: "dc_radiator_temperature_c", labelKey: "operations.legend.dc", colorKey: "purple" },
      ],
    },
  ];

  const $ = (id) => document.getElementById(id);
  const setText = (id, value) => { const node = $(id); if (node) node.textContent = value; };
  const safeNumber = (value) => typeof value === "number" && Number.isFinite(value);

  function readLanguage() {
    try {
      return localStorage.getItem("must-power-desk-language") === "en" ? "en" : "uk";
    } catch (error) {
      return "uk";
    }
  }

  function readStyle() {
    try {
      const saved = localStorage.getItem("must-power-desk-style");
      if (VALID_STYLES.includes(saved)) return saved;
      return "classic";
    } catch (error) {
      return "classic";
    }
  }

  function readMode() {
    try {
      const saved = localStorage.getItem("must-power-desk-mode");
      if (VALID_MODES.includes(saved)) return saved;
      const legacy = localStorage.getItem("must-power-desk-theme");
      if (legacy === "light") return "light";
      return "dark";
    } catch (error) {
      return "dark";
    }
  }

  function isOnboardingDismissed() {
    try {
      return sessionStorage.getItem("must-power-desk-onboarding-dismissed") === "1";
    } catch (error) {
      return false;
    }
  }

  function dismissOnboarding() {
    try {
      sessionStorage.setItem("must-power-desk-onboarding-dismissed", "1");
    } catch (error) { /* ignore */ }
  }

  function syncOnboardingAppearanceButtons() {
    document.querySelectorAll("[data-onboarding-lang]").forEach((btn) => {
      const active = btn.dataset.onboardingLang === state.language;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll("[data-onboarding-style]").forEach((btn) => {
      const active = btn.dataset.onboardingStyle === state.style;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll("[data-onboarding-mode]").forEach((btn) => {
      const active = btn.dataset.onboardingMode === state.mode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function applyAppearance() {
    const style = VALID_STYLES.includes(state.style) ? state.style : "classic";
    const mode = VALID_MODES.includes(state.mode) ? state.mode : "dark";
    state.style = style;
    state.mode = mode;
    document.documentElement.dataset.style = style;
    document.documentElement.dataset.mode = mode;
    delete document.documentElement.dataset.theme;
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.content = THEME_META_COLORS[`${style}:${mode}`] || THEME_META_COLORS["classic:dark"];
    document.querySelectorAll("[data-style-choice]").forEach((button) => {
      const active = button.dataset.styleChoice === style;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll("[data-mode-choice]").forEach((button) => {
      const active = button.dataset.modeChoice === mode;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    syncOnboardingAppearanceButtons();
    renderChart();
    renderOperationalCharts();
    window.requestAnimationFrame(() => {
      renderChart();
      renderOperationalCharts();
    });
  }

  function t(key) {
    return translations[state.language][key] || translations.uk[key] || key;
  }

  function applyLanguage() {
    document.documentElement.lang = state.language === "en" ? "en" : "uk";
    document.title = t("page.title");
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = t("page.description");
    document.querySelectorAll("[data-i18n]").forEach((node) => { node.textContent = t(node.dataset.i18n); });
    document.querySelectorAll("[data-i18n-label]").forEach((node) => { node.label = t(node.dataset.i18nLabel); });
    document.querySelectorAll("[data-i18n-title]").forEach((node) => { node.title = t(node.dataset.i18nTitle); });
    document.querySelectorAll("[data-i18n-aria-label]").forEach((node) => { node.setAttribute("aria-label", t(node.dataset.i18nAriaLabel)); });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => { node.placeholder = t(node.dataset.i18nPlaceholder); });
    document.querySelectorAll("[data-lang]").forEach((button) => {
      const active = button.dataset.lang === state.language;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    syncOnboardingAppearanceButtons();
    if (state.health) renderHealth(state.health);
    if (state.current) renderCurrent(state.current);
    if (state.history) renderHistory(state.history);
    if (state.summary) renderSummary(state.summary);
    if (state.outages) renderOutages(state.outages);
    if (state.controlStatus) renderControlStatus(state.controlStatus);
    renderAuditList(state.auditEntries);
  }

  function locale() { return state.language === "en" ? "en-GB" : "uk-UA"; }

  function unitLabel(unit) {
    if (state.language === "en" || !unit) return unit;
    return {
      W: "Вт",
      kW: "кВт",
      kWh: "кВт·год",
      V: "В",
      A: "А",
      Ah: "А·год",
      Hz: "Гц",
      var: "вар",
      ms: "мс",
      s: "с",
      raw: "од.",
      "°C": "°C",
      "%": "%",
    }[unit] || unit;
  }

  function number(value, decimals = 0) {
    if (!safeNumber(value)) return "--";
    return new Intl.NumberFormat(locale(), { maximumFractionDigits: decimals, minimumFractionDigits: decimals }).format(value);
  }

  function power(value) {
    if (!safeNumber(value)) return "--";
    const absolute = Math.abs(value);
    return absolute >= 1000
      ? `${number(value / 1000, 2)} ${unitLabel("kW")}`
      : `${number(value, 0)} ${unitLabel("W")}`;
  }

  function valueWithUnit(value, unit, decimals = 1) {
    const localizedUnit = unitLabel(unit);
    return safeNumber(value) ? `${number(value, decimals)} ${localizedUnit}` : `-- ${localizedUnit}`;
  }

  function timeLabel(iso) {
    if (!iso) return t("common.waiting");
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "--";
    return new Intl.DateTimeFormat(locale(), { dateStyle: "short", timeStyle: "medium" }).format(date);
  }

  function shortTime(iso, period = state.period) {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "";
    if (period === "month" || period === "week" || period === "day") return new Intl.DateTimeFormat(locale(), { month: "short", day: "numeric" }).format(date);
    return new Intl.DateTimeFormat(locale(), { hour: "2-digit", minute: "2-digit" }).format(date);
  }

  function statusMeta(status) {
    return {
      online: [t("system.connected"), t("system.ok"), t("system.channel_ok")],
      degraded: [t("system.partial"), t("system.degraded"), t("system.partial_detail")],
      offline: [t("system.offline"), t("system.offline"), t("system.offline_detail")],
      starting: [t("system.starting"), t("system.waiting"), t("system.starting_detail")],
      stale: [t("system.stale"), t("system.stale"), t("system.stale_detail")],
    }[status] || [t("common.not_available"), t("common.not_available"), t("common.not_available")];
  }

  async function getJson(url) {
    const response = await fetch(url, {
      headers: { Accept: "application/json" },
      credentials: "same-origin",
      cache: "no-store",
    });
    const body = await response.json();
    if (!response.ok) {
      const error = new Error(body.error || `HTTP ${response.status}`);
      error.status = response.status;
      error.code = body.code || null;
      error.details = body;
      throw error;
    }
    return body;
  }

  async function postJson(url, payload = {}) {
    const headers = {
      Accept: "application/json",
      "Content-Type": "application/json",
      "X-Requested-With": "MUSTPowerDesk",
    };
    const response = await fetch(url, {
      method: "POST",
      headers,
      credentials: "same-origin",
      body: JSON.stringify(payload),
      cache: "no-store",
    });
    const body = await response.json();
    if (!response.ok) {
      const error = new Error(body.error || `HTTP ${response.status}`);
      error.status = response.status;
      error.code = body.code || null;
      error.details = body;
      throw error;
    }
    return body;
  }

  function formatCountdown(totalSeconds) {
    const s = Math.max(0, Math.floor(totalSeconds || 0));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    if (hrs > 0) return `${hrs}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function authErrorMessage(error) {
    const codeMap = {
      invalid_password: "auth.error_invalid_password",
      invalid_setup_token: "auth.error_invalid_setup_token",
      password_too_short: "auth.error_password_too_short",
      password_common: "auth.error_password_common",
      password_mismatch: "auth.error_password_mismatch",
      password_too_simple: "auth.error_password_too_simple",
      password_unchanged: "auth.error_password_unchanged",
    };
    if (error && error.code === "auth_locked") {
      const secs = (error.details && error.details.retry_after_seconds) || 0;
      const rec = Boolean(error.details && error.details.recidivism);
      const tpl = t(rec ? "control.banner_lockout_recidivism" : "control.banner_lockout");
      return tpl.replace("{time}", formatCountdown(secs));
    }
    if (error && error.code && codeMap[error.code]) return t(codeMap[error.code]);
    return (error && error.message) || t("common.error");
  }

  function formatMinutes(minutes) {
    if (!safeNumber(minutes)) return "--";
    const hrs = Math.floor(minutes / 60);
    const mins = Math.round(minutes % 60);
    if (state.language === "en") return hrs ? `~${hrs}h ${mins}m` : `~${mins}m`;
    return hrs ? `~${hrs}г ${mins}хв` : `~${mins}хв`;
  }

  function diagnosticBadgeLabel(status) {
    if (status === "online") return t("diagnostics.nominal");
    return {
      degraded: t("diagnostics.status_degraded"),
      offline: t("diagnostics.status_offline"),
      starting: t("diagnostics.status_starting"),
      stale: t("diagnostics.status_stale"),
    }[status] || String(status || "").toUpperCase();
  }

  function connectionStatusLabel(status) {
    if (state.language === "en") return status || t("common.not_available");
    return {
      online: "активний",
      degraded: "частковий",
      offline: "відсутній",
      starting: "запуск",
      stale: "застарілий",
    }[status] || status || t("common.not_available");
  }

  function sectionLabel(section) {
    if (state.language === "en") return section;
    return {
      identity: "дані пристрою",
      charger_status: "стан зарядного",
      inverter_status: "стан інвертора",
      charger_config: "налаштування зарядного",
      inverter_config: "налаштування інвертора",
    }[section] || section;
  }

  function renderHealth(health) {
    if (!health) return;
    state.health = health;
    const status = health.status || "starting";
    const [badge, title, detail] = statusMeta(status);
    const badgeNode = $("connectionBadge");
    const systemNode = $("systemState");
    if (badgeNode) badgeNode.dataset.state = status;
    if (systemNode) systemNode.dataset.state = status;
    document.querySelectorAll(".operational-live").forEach((node) => { node.dataset.state = status; });
    setText("connectionLabel", badge);
    setText("systemStateTitle", title);
    setText("systemStateText", detail);
    setText("pollLatency", safeNumber(health.latency_ms) ? `${number(health.latency_ms, 0)} ${unitLabel("ms")}` : "--");
    const error = health.last_error ? `${t("common.error")}: ${health.last_error}` : t("health.active");
    const staleAge = safeNumber(health.sample_age_seconds) ? ` · ${number(health.sample_age_seconds, 0)} ${unitLabel("s")}` : "";
    setText("healthMessage", status === "online" ? t("health.active") : status === "stale" ? `${t("health.stale_age")}${staleAge}` : error);
    const diagnostic = $("diagnosticBadge");
    if (diagnostic) {
      diagnostic.dataset.state = status;
      diagnostic.textContent = diagnosticBadgeLabel(status);
    }
  }

  function renderPowerFlowSchematic(snapshot) {
    const metrics = snapshot.metrics || {};
    const config = snapshot.configuration || {};
    const invCfg = config.inverter || {};
    const autonomy = snapshot.autonomy || {};

    const pvW = metrics.pv_power_w || 0;
    const gridW = metrics.grid_power_w || 0;
    const gridV = metrics.grid_voltage_v;
    const loadW = metrics.load_power_w || 0;
    const battW = metrics.battery_power_w || 0;
    const gridDown = safeNumber(gridV) && gridV < 50;

    setText("flowPvWatts", power(metrics.pv_power_w));
    setText("flowPvMeta", valueWithUnit(metrics.pv_voltage_v, "V", 1));
    setText("flowGridWatts", gridDown ? t("metric.grid.outage_badge") : power(metrics.grid_power_w));
    setText("flowGridMeta", valueWithUnit(metrics.grid_voltage_v, "V", 0));
    setText("flowLoadWatts", power(metrics.load_power_w));
    setText("flowLoadMeta", safeNumber(metrics.load_percent) ? `${number(metrics.load_percent, 0)}%` : "--%");
    setText("flowBattWatts", power(metrics.battery_power_w));
    setText("flowBattMeta", valueWithUnit(metrics.battery_voltage_v, "V", 2));

    const modeLabel = energyModeLabel(invCfg.energy_use_mode_code, invCfg.energy_use_mode_label);
    const modeShort = energyModeShortLabel(invCfg.energy_use_mode_code, invCfg.energy_use_mode_label);
    setText("flowInvMode", modeShort);
    setText("heroModeBadge", modeLabel);
    const invSub = autonomy.discharging && safeNumber(autonomy.estimated_minutes)
      ? formatMinutes(autonomy.estimated_minutes)
      : stateShortLabel(snapshot.status && snapshot.status.inverter && snapshot.status.inverter.work_state_code);
    setText("flowInvState", invSub);

    const setLineClass = (id, stateClass) => {
      const el = $(id);
      if (!el) return;
      el.classList.remove("is-forward", "is-reverse", "is-idle", "is-outage");
      el.classList.add(stateClass);
    };

    setLineClass("flowLinePv", pvW > 15 ? "is-forward" : "is-idle");
    setLineClass("flowLineLoad", loadW > 5 ? "is-forward" : "is-idle");
    if (gridDown) setLineClass("flowLineGrid", "is-outage");
    else if (gridW < -15) setLineClass("flowLineGrid", "is-forward");
    else if (gridW > 15) setLineClass("flowLineGrid", "is-reverse");
    else setLineClass("flowLineGrid", "is-idle");

    if (battW < -15) setLineClass("flowLineBatt", "is-forward");
    else if (battW > 15) setLineClass("flowLineBatt", "is-reverse");
    else setLineClass("flowLineBatt", "is-idle");

    const gridNode = $("flowGridNode");
    if (gridNode) gridNode.classList.toggle("is-outage", Boolean(gridDown));
  }

  function renderCurrent(snapshot) {
    if (!snapshot) return;
    state.current = snapshot;
    rememberLivePoint(snapshot);
    const metrics = snapshot.metrics || {};
    const identity = snapshot.identity || {};
    const inverter = (snapshot.status && snapshot.status.inverter) || {};
    const charger = (snapshot.status && snapshot.status.charger) || {};
    const autonomy = snapshot.autonomy || {};

    setText("lastUpdated", timeLabel(snapshot.captured_at));
    setText("sourcePort", snapshot.source ? `${snapshot.source.port} · ${t("hero.address")} ${snapshot.source.slave_id}` : t("common.source_usb"));
    setText("pvPower", power(metrics.pv_power_w));
    setText("pvVoltage", valueWithUnit(metrics.pv_voltage_v, "V", 1));
    setText("pvCurrent", valueWithUnit(metrics.pv_current_a, "A", 1));
    setText("loadPower", power(metrics.load_power_w));
    setText("loadPercent", `${number(metrics.load_percent, 0)}%`);
    setText("loadCurrent", valueWithUnit(metrics.load_current_a, "A", 1));

    const gridDown = safeNumber(metrics.grid_voltage_v) && metrics.grid_voltage_v < 50;
    const gridCard = $("gridMetricCard");
    if (gridCard) gridCard.classList.toggle("is-outage", Boolean(gridDown));
    const gridBadge = $("gridLiveBadge");
    if (gridBadge) {
      gridBadge.classList.toggle("is-outage", Boolean(gridDown));
      gridBadge.textContent = gridDown ? t("metric.grid.outage_badge") : t("metric.live");
    }
    setText("gridStatusText", gridDown ? t("metric.grid.outage") : t("metric.grid.unit"));
    setText("gridPower", power(metrics.grid_power_w));
    setText("gridVoltage", valueWithUnit(metrics.grid_voltage_v, "V", 1));
    setText("gridFrequency", valueWithUnit(metrics.grid_frequency_hz, "Hz", 2));

    setText("batteryVoltage", valueWithUnit(metrics.battery_voltage_v, "V", 2));
    setText("batteryPower", valueWithUnit(metrics.battery_power_w, "W", 0));
    setText("batteryState", `${t("common.state")} ${stateLabel(inverter.work_state_code)}`);

    let autonomyTxt = "--";
    if (autonomy.discharging && safeNumber(autonomy.estimated_minutes)) {
      autonomyTxt = `${formatMinutes(autonomy.estimated_minutes)}`;
    } else if (safeNumber(autonomy.remaining_percent_estimate)) {
      autonomyTxt = `${number(autonomy.remaining_percent_estimate, 0)}% ${t("outages.est_prefix")}`;
    }
    setText("batteryAutonomy", autonomyTxt);
    setText(
      "outageAutonomy",
      autonomy.discharging && safeNumber(autonomy.estimated_minutes)
        ? `${formatMinutes(autonomy.estimated_minutes)}`
        : safeNumber(autonomy.remaining_percent_estimate)
          ? `${number(autonomy.remaining_percent_estimate, 0)}%`
          : "--"
    );

    const loadBar = $("loadBar");
    if (loadBar) loadBar.style.width = `${Math.max(0, Math.min(100, metrics.load_percent || 0))}%`;
    const batteryBar = $("batteryBar");
    if (batteryBar) batteryBar.style.width = `${batteryVoltagePosition(metrics.battery_voltage_v, snapshot.configuration)}%`;

    setText("identityModel", identity.model || "PV1800");
    setText("ratedPower", safeNumber(metrics.rated_power_w) ? `${number(metrics.rated_power_w, 0)} ${unitLabel("W")}` : "--");
    setText("identitySerial", identity.serial_number || inverter.serial_number || "--");
    setText("identityFirmware", [identity.hardware_version, identity.software_version].filter(Boolean).join(" / ") || "--");
    setText("workState", inverter.work_state_code == null ? "--" : labelWithCode(stateLabel(inverter.work_state_code), inverter.work_state_code));
    setText("inverterVoltage", valueWithUnit(metrics.inverter_voltage_v, "V", 1));
    setText("inverterCurrent", valueWithUnit(metrics.inverter_current_a, "A", 1));
    setText("inverterFrequency", valueWithUnit(metrics.inverter_frequency_hz, "Hz", 2));
    setText("inverterReactive", valueWithUnit(inverter.inverter_reactive_power_var, "var", 0));
    setText("busVoltage", valueWithUnit(metrics.bus_voltage_v, "V", 1));
    setText("batteryCurrent", safeNumber(inverter.battery_current_raw) ? `${number(inverter.battery_current_raw, 0)} ${unitLabel("raw")}` : `-- ${unitLabel("raw")}`);
    setText("pvVoltageDetail", valueWithUnit(metrics.pv_voltage_v, "V", 1));
    setText("pvCurrentDetail", valueWithUnit(metrics.pv_current_a, "A", 1));
    setText("tempAc", valueWithUnit(metrics.ac_radiator_temperature_c, "°C", 0));
    setText("tempDc", valueWithUnit(metrics.dc_radiator_temperature_c, "°C", 0));
    setText("tempTransformer", valueWithUnit(metrics.transformer_temperature_c, "°C", 0));
    setText("tempCharger", valueWithUnit(charger.radiator_temperature_c, "°C", 0));
    setText("accumulatedLoad", energy(inverter.accumulated_load_power_wh));
    setText("accumulatedCharge", energy(inverter.accumulated_charger_power_wh));
    setText("accumulatedDischarge", energy(inverter.accumulated_discharger_power_wh));
    setText("chargerUptime", charger.accumulated_time || "--");

    renderPowerFlowSchematic(snapshot);
    renderConfiguration(snapshot.configuration);
    syncControlForm(snapshot.configuration, false);
    renderDiagnostics(snapshot);
    renderRaw(snapshot.raw);
    renderOperationalCharts();
  }

  function stateLabel(code) {
    if (code == null) return t("common.not_available");
    const labels = {
      0: state.language === "en" ? "PowerOn" : "Увімкнення",
      1: state.language === "en" ? "SelfTest" : "Самотест",
      2: state.language === "en" ? "OffGrid" : "Від АКБ",
      3: state.language === "en" ? "Grid-Tie" : "Мережевий",
      4: state.language === "en" ? "ByPass" : "Байпас (мережа)",
      5: state.language === "en" ? "Stop" : "Зупинено",
      6: state.language === "en" ? "Grid charging" : "Заряд від мережі",
    };
    return labels[code] || `${t("common.code")} ${code}`;
  }

  function stateShortLabel(code) {
    if (code == null) return t("common.not_available");
    if (state.language === "en") return stateLabel(code);
    return {
      0: "Старт",
      1: "Самотест",
      2: "Від АКБ",
      3: "Мережа",
      4: "Байпас",
      5: "Зупинено",
      6: "Заряд",
    }[code] || `${t("common.code")} ${code}`;
  }

  function energyModeLabel(code, fallback) {
    if (state.language === "en") return fallback || t("schematic.inverter_fallback");
    return {
      1: "Сонце–АКБ–Мережа",
      2: "Сонце–Мережа–АКБ",
      3: "Пріоритет мережі",
      4: "Лише сонце",
    }[code] || fallback || t("schematic.inverter_fallback");
  }

  function energyModeShortLabel(code, fallback) {
    if (state.language === "en") return fallback || t("schematic.inverter_fallback");
    return {
      1: "Сонце+АКБ",
      2: "Гібрид",
      3: "Мережа",
      4: "Сонце",
    }[code] || t("schematic.inverter_fallback");
  }

  function chargerPriorityLabel(code, fallback) {
    if (state.language === "en") return fallback;
    return {
      0: "Спочатку сонце",
      2: "Сонце + мережа",
      3: "Лише сонце",
    }[code] || fallback;
  }

  function gridStandardLabel(code, fallback) {
    if (state.language === "en") return fallback;
    return {
      0: "Стандарт (184–253 В)",
      1: "ДБЖ (170–280 В)",
      2: "Побутовий (90–280 В)",
      3: "Генератор",
    }[code] || fallback;
  }

  function batteryTypeLabel(code, fallback) {
    if (state.language === "en") return fallback;
    return {
      1: "Користувацька",
      2: "Літієва",
      3: "Герметична",
      4: "Абсорбована (АГМ)",
      5: "Гелева",
      6: "Заливна",
    }[code] || fallback;
  }

  function batteryVoltagePosition(voltage, configuration) {
    if (!safeNumber(voltage)) return 0;
    const inverter = configuration && configuration.inverter;
    const low = safeNumber(inverter && inverter.battery_low_voltage_v) ? inverter.battery_low_voltage_v : 24;
    const high = safeNumber(inverter && inverter.battery_high_voltage_v) ? inverter.battery_high_voltage_v : 30;
    return Math.max(0, Math.min(100, ((voltage - low) / Math.max(.1, high - low)) * 100));
  }

  function energy(wh) {
    const unit = unitLabel("kWh");
    return safeNumber(wh) ? `${number(wh / 1000, 2)} ${unit}` : `-- ${unit}`;
  }

  function energyKwh(value) {
    const unit = unitLabel("kWh");
    return safeNumber(value) ? `${number(value, 2)} ${unit}` : `-- ${unit}`;
  }

  function countWord(count, kind) {
    const forms = state.language === "en"
      ? { gaps: ["gap", "gaps"], intervals: ["interval", "intervals"], samples: ["sample", "samples"] }
      : { gaps: ["розрив", "розриви", "розривів"], intervals: ["інтервалі", "інтервали", "інтервалів"], samples: ["запис", "записи", "записів"] };
    if (state.language === "en") return count === 1 ? forms[kind][0] : forms[kind][1];
    const last = count % 10;
    const lastTwo = count % 100;
    if (last === 1 && lastTwo !== 11) return forms[kind][0];
    if (last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14)) return forms[kind][1];
    return forms[kind][2];
  }

  function duration(seconds) {
    if (!safeNumber(seconds)) return "--";
    let remaining = Math.max(0, Math.round(seconds));
    const days = Math.floor(remaining / 86400);
    remaining %= 86400;
    const hours = Math.floor(remaining / 3600);
    remaining %= 3600;
    const minutes = Math.floor(remaining / 60);
    if (state.language === "en") return days ? `${days}d ${hours}h ${minutes}m` : `${hours}h ${minutes}m`;
    return days ? `${days}д ${hours}г ${minutes}хв` : `${hours}г ${minutes}хв`;
  }

  function renderConfiguration(configuration) {
    const charger = configuration && configuration.charger;
    const inverter = configuration && configuration.inverter;
    const chargerRows = [
      [t("config.charger_work"), yesNo(charger && charger.charger_work_enabled)],
      [t("config.battery_type"), labelWithCode(batteryTypeLabel(charger && charger.battery_type_code, charger && charger.battery_type_label), charger && charger.battery_type_code)],
      [t("config.absorb_voltage"), valueWithUnit(charger && charger.absorption_voltage_v, "V", 1)],
      [t("config.float_voltage"), valueWithUnit(charger && charger.float_voltage_v, "V", 1)],
      [t("config.battery_low"), valueWithUnit(charger && charger.battery_low_voltage_v, "V", 1)],
      [t("config.battery_high"), valueWithUnit(charger && charger.battery_high_voltage_v, "V", 1)],
      [t("config.max_current"), valueWithUnit(charger && charger.max_charger_current_a, "A", 1)],
      [t("config.capacity"), valueWithUnit(charger && charger.battery_capacity_ah, "Ah", 0)],
      [t("config.equalization"), yesNo(charger && charger.equalization_enabled)],
    ];
    const inverterRows = [
      [t("config.offgrid"), yesNo(inverter && inverter.offgrid_work_enabled)],
      [t("config.output"), valueWithUnit(inverter && inverter.output_voltage_v, "V", 1)],
      [t("config.frequency"), valueWithUnit(inverter && inverter.output_frequency_hz, "Hz", 2)],
      [t("config.energy_mode"), labelWithCode(energyModeLabel(inverter && inverter.energy_use_mode_code, inverter && inverter.energy_use_mode_label), inverter && inverter.energy_use_mode_code)],
      [t("config.source_priority"), labelWithCode(chargerPriorityLabel(inverter && inverter.charger_source_priority_code, inverter && inverter.charger_source_priority_label), inverter && inverter.charger_source_priority_code)],
      [t("config.grid_standard"), labelWithCode(gridStandardLabel(inverter && inverter.grid_protect_standard_code, inverter && inverter.grid_protect_standard_label), inverter && inverter.grid_protect_standard_code)],
      [t("config.grid_charge"), valueWithUnit(inverter && inverter.grid_max_charger_current_a, "A", 1)],
      [t("config.max_combine_current"), valueWithUnit(inverter && inverter.max_combine_charger_current_a, "A", 1)],
      [t("config.max_discharge"), valueWithUnit(inverter && inverter.max_discharger_current_a, "A", 1)],
    ];
    renderKeyValues("chargerConfig", chargerRows);
    renderKeyValues("inverterConfig", inverterRows);
  }

  function labelWithCode(label, rawCode) {
    if (label && rawCode != null) return `${label} (${rawCode})`;
    if (label) return label;
    return code(rawCode);
  }

  function yesNo(value) {
    if (typeof value !== "boolean") return "--";
    return value ? (state.language === "en" ? "Yes" : "Так") : (state.language === "en" ? "No" : "Ні");
  }

  function code(value) { return value == null ? t("common.not_available") : `${t("common.code")} ${value}`; }

  function renderKeyValues(id, rows) {
    const root = $(id);
    if (!root) return;
    root.replaceChildren();
    rows.forEach(([label, value]) => {
      const row = document.createElement("div");
      row.className = "key-value";
      const name = document.createElement("span");
      const result = document.createElement("span");
      name.textContent = label;
      result.textContent = value;
      row.append(name, result);
      root.append(row);
    });
  }

  function flagText(flag) {
    const dict = flagLabels[state.language] || flagLabels.uk;
    return dict[flag.code] || flag.code;
  }

  function renderDiagnostics(snapshot) {
    const root = $("diagnosticsList");
    if (!root) return;
    const connection = snapshot.connection || {};
    const errors = connection.section_errors || {};
    const raw = snapshot.raw || {};
    const charger = (snapshot.status && snapshot.status.charger) || {};
    const inverter = (snapshot.status && snapshot.status.inverter) || {};
    const alerts = (state.health && state.health.alerts) || {};

    const chargerFlags = charger.error_flags || [];
    const chargerErrSummary = chargerFlags.length
      ? chargerFlags.map((f) => flagText(f)).join("; ")
      : code(charger.error_code);

    const chargerWarnFlags = charger.warning_flags || [];
    const chargerWarnSummary = chargerWarnFlags.length
      ? chargerWarnFlags.map((f) => flagText(f)).join("; ")
      : code(charger.warning_code);

    const telegramStatus = alerts.enabled
      ? (alerts.configured ? (alerts.last_error ? `${t("common.error")}: ${alerts.last_error}` : t("diagnostics.telegram_on")) : t("diagnostics.telegram_no_token"))
      : t("diagnostics.telegram_off");

    const rows = [
      [t("diagnostics.channel"), connectionStatusLabel(connection.status)],
      [t("diagnostics.latency"), valueWithUnit(connection.latency_ms, "ms", 0)],
      [t("diagnostics.charger_error"), chargerErrSummary],
      [t("diagnostics.charger_warning"), chargerWarnSummary],
      [t("diagnostics.telegram"), telegramStatus],
      [t("diagnostics.frames"), `${Object.keys(raw).length} / ${Object.keys(raw).length + Object.keys(errors).length}`],
      [t("diagnostics.section_errors"), Object.keys(errors).length ? Object.keys(errors).map(sectionLabel).join(", ") : t("common.none")],
    ];
    root.replaceChildren();
    rows.forEach(([label, value]) => {
      const row = document.createElement("div");
      const name = document.createElement("span");
      const result = document.createElement("strong");
      name.textContent = label;
      result.textContent = value;
      row.append(name, result);
      root.append(row);
    });

    const flagsRoot = $("diagnosticFlags");
    if (flagsRoot) {
      flagsRoot.replaceChildren();
      const allFlags = [
        ...(charger.error_flags || []),
        ...(charger.warning_flags || []),
        ...(inverter.error_flags || []),
        ...(inverter.warning_flags || []),
      ];
      allFlags.forEach((flag) => {
        const chip = document.createElement("span");
        chip.className = "diag-chip";
        chip.dataset.severity = flag.severity || "info";
        chip.textContent = flagText(flag);
        flagsRoot.append(chip);
      });
    }
  }

  function renderRaw(raw) {
    const root = $("rawRegisters");
    if (!root) return;
    root.replaceChildren();
    Object.entries(raw || {}).forEach(([section, registers]) => {
      const wrapper = document.createElement("div");
      wrapper.className = "raw-section";
      const title = document.createElement("h4");
      title.textContent = `${sectionLabel(section)} · ${registers.length} ${t("common.registers")}`;
      const table = document.createElement("table");
      table.className = "raw-table";
      const body = document.createElement("tbody");
      registers.forEach((register, index) => {
        const row = document.createElement("tr");
        const indexCell = document.createElement("td");
        const valueCell = document.createElement("td");
        indexCell.textContent = String(index);
        valueCell.textContent = `0x${Number(register).toString(16).padStart(4, "0").toUpperCase()} · ${register}`;
        row.append(indexCell, valueCell);
        body.append(row);
      });
      table.append(body);
      wrapper.append(title, table);
      root.append(wrapper);
    });
  }

  /* ── Safe Control UI ──────────────────────────────────────────── */

  function syncControlForm(configuration, force) {
    if (!configuration) return;
    const isUnlocked = Boolean(state.controlStatus && state.controlStatus.unlocked);
    if (!force && state.controlFormPopulated && isUnlocked) return;
    const inv = configuration.inverter || {};
    const chg = configuration.charger || {};
    const flags = inv.system_setting_flags || {};

    if ($("ctrlEnergyMode") && inv.energy_use_mode_code != null) $("ctrlEnergyMode").value = String(inv.energy_use_mode_code);
    if ($("ctrlChargerPriority") && inv.charger_source_priority_code != null) $("ctrlChargerPriority").value = String(inv.charger_source_priority_code);
    if ($("ctrlGridStandard") && inv.grid_protect_standard_code != null) $("ctrlGridStandard").value = String(inv.grid_protect_standard_code);
    if ($("ctrlGridChargeCurrent") && safeNumber(inv.grid_max_charger_current_a)) $("ctrlGridChargeCurrent").value = String(inv.grid_max_charger_current_a);
    if ($("ctrlCombineChargeCurrent") && safeNumber(inv.max_combine_charger_current_a)) $("ctrlCombineChargeCurrent").value = String(inv.max_combine_charger_current_a);

    if ($("flagBuzzEnabled")) $("flagBuzzEnabled").checked = !Boolean(flags.buzz_forbid);
    if ($("flagGridBuzz")) $("flagGridBuzz").checked = Boolean(flags.grid_buzz_enable);
    if ($("flagLcdLight")) $("flagLcdLight").checked = Boolean(flags.lcd_light_enable);
    if ($("flagOverloadRestart")) $("flagOverloadRestart").checked = !Boolean(flags.overload_restart_forbid);
    if ($("flagOvertempRestart")) $("flagOvertempRestart").checked = !Boolean(flags.overtemp_restart_forbid);
    if ($("flagOverloadBypass")) $("flagOverloadBypass").checked = !Boolean(flags.overload_bypass_forbid);
    if ($("flagAutoTurnPage")) $("flagAutoTurnPage").checked = !Boolean(flags.auto_turn_page_forbid);

    if ($("ctrlBattLowV") && safeNumber(inv.battery_low_voltage_v)) $("ctrlBattLowV").value = String(inv.battery_low_voltage_v);
    if ($("ctrlNormalV") && safeNumber(inv.normal_voltage_point_v)) $("ctrlNormalV").value = String(inv.normal_voltage_point_v);
    if ($("ctrlSellV") && safeNumber(inv.start_sell_voltage_point_v)) $("ctrlSellV").value = String(inv.start_sell_voltage_point_v);
    if ($("ctrlFloatV") && safeNumber(chg.float_voltage_v)) $("ctrlFloatV").value = String(chg.float_voltage_v);
    if ($("ctrlAbsorbV") && safeNumber(chg.absorption_voltage_v)) $("ctrlAbsorbV").value = String(chg.absorption_voltage_v);

    state.controlFormPopulated = true;
  }

  function ensureControlCountdownTimer() {
    const status = state.controlStatus;
    const needsTick = Boolean(
      status && (
        (status.unlocked && status.expires_in_seconds > 0)
        || (status.auth && status.auth.locked_out && status.auth.retry_after_seconds > 0)
      )
    );
    if (!needsTick) {
      if (state.controlCountdownTimer) {
        window.clearInterval(state.controlCountdownTimer);
        state.controlCountdownTimer = null;
      }
      return;
    }
    if (state.controlCountdownTimer) return;
    state.controlCountdownTimer = window.setInterval(() => {
      if (!state.controlStatus) return;
      let shouldRefresh = false;
      if (state.controlStatus.unlocked && state.controlStatus.expires_in_seconds > 0) {
        state.controlStatus.expires_in_seconds = Math.max(0, state.controlStatus.expires_in_seconds - 1);
        if (state.controlStatus.expires_in_seconds === 0) shouldRefresh = true;
      }
      if (state.controlStatus.auth && state.controlStatus.auth.locked_out && state.controlStatus.auth.retry_after_seconds > 0) {
        state.controlStatus.auth.retry_after_seconds = Math.max(0, state.controlStatus.auth.retry_after_seconds - 1);
        if (state.controlStatus.auth.retry_after_seconds === 0) shouldRefresh = true;
      }
      renderControlStatus(state.controlStatus);
      if (shouldRefresh) loadControlStatus();
    }, 1000);
  }

  function renderUnlockModalAuthState() {
    const auth = (state.controlStatus && state.controlStatus.auth) || {};
    const lockoutBox = $("unlockLockoutBox");
    const submitBtn = $("unlockSubmitBtn");
    const passwordInput = $("unlockPassword");
    const attemptsHint = $("unlockAttemptsHint");
    const lockedOut = Boolean(auth.locked_out && auth.retry_after_seconds > 0);
    if (lockoutBox) {
      lockoutBox.classList.toggle("hidden", !lockedOut);
      if (lockedOut) {
        setText(
          "unlockLockoutTitle",
          auth.recidivism ? t("auth.lockout_title_recidivism") : t("auth.lockout_title"),
        );
        setText(
          "unlockLockoutCountdown",
          t("auth.lockout_countdown").replace("{time}", formatCountdown(auth.retry_after_seconds)),
        );
      }
    }
    if (submitBtn) submitBtn.disabled = lockedOut;
    if (passwordInput) passwordInput.disabled = lockedOut;
    if (attemptsHint) {
      if (lockedOut) {
        attemptsHint.textContent = "";
      } else if (safeNumber(auth.attempts_remaining) && safeNumber(auth.max_attempts) && auth.attempts_remaining < auth.max_attempts) {
        attemptsHint.textContent = t("auth.attempts_left").replace("{count}", String(auth.attempts_remaining));
        attemptsHint.className = "password-hint is-warn";
      } else {
        attemptsHint.textContent = "";
        attemptsHint.className = "password-hint";
      }
    }
  }

  function renderControlStatus(status) {
    if (!status) return;
    state.controlStatus = status;
    const badge = $("controlModeBadge");
    const setupBtn = $("setupControlBtn");
    const unlockBtn = $("unlockControlBtn");
    const changeBtn = $("changePasswordBtn");
    const banner = $("controlInterlockBanner");
    const deck = $("controlDeck");
    const budget = $("controlBudgetNote");
    const auth = status.auth || {};

    const writeEnabled = Boolean(status.write_enabled);
    const setupRequired = Boolean(writeEnabled && auth.setup_required);
    const lockedOut = Boolean(writeEnabled && auth.locked_out && auth.retry_after_seconds > 0);
    const unlocked = Boolean(status.unlocked);
    const interlock = status.interlock_reason;
    const managedByEnv = Boolean(auth.managed_by_env);
    const ttlMinutes = Math.max(1, Math.round((status.unlock_ttl_seconds || 300) / 60));

    if (badge) {
      if (!writeEnabled) {
        badge.textContent = t("config.readonly");
        delete badge.dataset.mode;
      } else if (setupRequired) {
        badge.textContent = t("config.setup_required");
        badge.dataset.mode = "setup";
      } else if (lockedOut) {
        badge.textContent = `${t("config.locked_out")} · ${formatCountdown(auth.retry_after_seconds)}`;
        badge.dataset.mode = "lockout";
      } else if (unlocked) {
        badge.textContent = `${t("config.unlocked")} · ${formatCountdown(status.expires_in_seconds || 0)}`;
        badge.dataset.mode = "unlocked";
      } else {
        badge.textContent = t("config.locked");
        badge.dataset.mode = "locked";
      }
    }

    if (setupBtn) {
      setupBtn.classList.toggle("hidden", !setupRequired);
      setupBtn.disabled = !setupRequired || lockedOut;
    }

    if (unlockBtn) {
      unlockBtn.classList.toggle("hidden", !writeEnabled || setupRequired);
      const telemetryBlocked = Boolean(interlock && interlock !== "write_disabled" && interlock !== "password_not_configured");
      unlockBtn.disabled = !writeEnabled || setupRequired || (!unlocked && (telemetryBlocked || lockedOut));
      unlockBtn.textContent = unlocked ? t("control.lock") : t("control.unlock");
    }

    if (changeBtn) {
      changeBtn.classList.toggle("hidden", !writeEnabled || !unlocked || managedByEnv);
      changeBtn.disabled = !writeEnabled || !unlocked || managedByEnv;
    }

    if (banner) {
      banner.classList.remove("is-warn", "is-ok", "is-error");
      if (!writeEnabled) {
        banner.textContent = t("control.banner_readonly");
      } else if (setupRequired) {
        banner.textContent = t("control.banner_setup");
      } else if (lockedOut) {
        banner.classList.add("is-error");
        const tpl = auth.recidivism ? t("control.banner_lockout_recidivism") : t("control.banner_lockout");
        banner.textContent = tpl.replace("{time}", formatCountdown(auth.retry_after_seconds));
      } else if (interlock) {
        banner.classList.add("is-warn");
        banner.textContent = t("control.banner_interlock");
      } else if (unlocked) {
        banner.classList.add("is-ok");
        banner.textContent = t("control.banner_unlocked");
      } else {
        banner.classList.add("is-warn");
        banner.textContent = t("control.banner_locked").replace("{min}", String(ttlMinutes));
      }
    }

    const canEdit = writeEnabled && unlocked && !interlock;
    if (deck) {
      deck.classList.toggle("is-disabled", !canEdit);
      deck.querySelectorAll("input, select, button").forEach((el) => {
        el.disabled = !canEdit;
      });
    }

    if (budget) {
      budget.textContent = writeEnabled
        ? `${t("control.budget")}: ${status.writes_last_hour || 0}/${status.max_writes_per_hour || 30} ${t("control.per_hour")}`
        : "";
    }

    const setupTokenRow = $("onboardingSetupTokenRow");
    if (setupTokenRow) setupTokenRow.classList.toggle("hidden", !auth.requires_setup_token);

    renderUnlockModalAuthState();
    ensureControlCountdownTimer();

    if (setupRequired && !state.onboardingOpenedOnce && !isOnboardingDismissed()) {
      state.onboardingOpenedOnce = true;
      openOnboardingModal(1);
    }
  }

  function collectTier1Changes() {
    const cfg = (state.current && state.current.configuration) || {};
    const inv = cfg.inverter || {};
    const flags = inv.system_setting_flags || {};
    const candidate = {
      energy_use_mode: Number($("ctrlEnergyMode").value),
      charger_source_priority: Number($("ctrlChargerPriority").value),
      grid_protect_standard: Number($("ctrlGridStandard").value),
      grid_max_charger_current_a: Number($("ctrlGridChargeCurrent").value),
      max_combine_charger_current_a: Number($("ctrlCombineChargeCurrent").value),
      system_buzz_forbid: !$("flagBuzzEnabled").checked,
      system_grid_buzz_enable: $("flagGridBuzz").checked,
      system_lcd_light_enable: $("flagLcdLight").checked,
      system_overload_restart_forbid: !$("flagOverloadRestart").checked,
      system_overtemp_restart_forbid: !$("flagOvertempRestart").checked,
      system_overload_bypass_forbid: !$("flagOverloadBypass").checked,
      system_auto_turn_page_forbid: !$("flagAutoTurnPage").checked,
    };
    const current = {
      energy_use_mode: inv.energy_use_mode_code,
      charger_source_priority: inv.charger_source_priority_code,
      grid_protect_standard: inv.grid_protect_standard_code,
      grid_max_charger_current_a: inv.grid_max_charger_current_a,
      max_combine_charger_current_a: inv.max_combine_charger_current_a,
      system_buzz_forbid: Boolean(flags.buzz_forbid),
      system_grid_buzz_enable: Boolean(flags.grid_buzz_enable),
      system_lcd_light_enable: Boolean(flags.lcd_light_enable),
      system_overload_restart_forbid: Boolean(flags.overload_restart_forbid),
      system_overtemp_restart_forbid: Boolean(flags.overtemp_restart_forbid),
      system_overload_bypass_forbid: Boolean(flags.overload_bypass_forbid),
      system_auto_turn_page_forbid: Boolean(flags.auto_turn_page_forbid),
    };
    const diff = {};
    Object.entries(candidate).forEach(([k, v]) => {
      if (current[k] !== v) diff[k] = v;
    });
    return diff;
  }

  function collectTier2Changes() {
    const cfg = (state.current && state.current.configuration) || {};
    const inv = cfg.inverter || {};
    const chg = cfg.charger || {};
    const candidate = {
      battery_low_voltage_v: Number($("ctrlBattLowV").value),
      normal_voltage_point_v: Number($("ctrlNormalV").value),
      start_sell_voltage_point_v: Number($("ctrlSellV").value),
      float_voltage_v: Number($("ctrlFloatV").value),
      absorption_voltage_v: Number($("ctrlAbsorbV").value),
    };
    const current = {
      battery_low_voltage_v: inv.battery_low_voltage_v,
      normal_voltage_point_v: inv.normal_voltage_point_v,
      start_sell_voltage_point_v: inv.start_sell_voltage_point_v,
      float_voltage_v: chg.float_voltage_v,
      absorption_voltage_v: chg.absorption_voltage_v,
    };
    const diff = {};
    Object.entries(candidate).forEach(([k, v]) => {
      if (current[k] !== v) diff[k] = v;
    });
    return diff;
  }

  function paramLabel(key) {
    const map = {
      energy_use_mode: t("config.energy_mode"),
      charger_source_priority: t("config.source_priority"),
      grid_protect_standard: t("config.grid_standard"),
      grid_max_charger_current_a: t("config.grid_charge"),
      max_combine_charger_current_a: t("config.max_combine_current"),
      system_overload_restart_forbid: t("flag.overload_restart"),
      system_overtemp_restart_forbid: t("flag.overtemp_restart"),
      system_overload_bypass_forbid: t("flag.overload_bypass"),
      system_auto_turn_page_forbid: t("flag.auto_page"),
      system_grid_buzz_enable: t("flag.grid_buzz"),
      system_buzz_forbid: t("flag.buzz"),
      system_lcd_light_enable: t("flag.lcd_light"),
      battery_low_voltage_v: t("control.cutoff_v"),
      normal_voltage_point_v: t("control.back_to_grid_v"),
      start_sell_voltage_point_v: t("control.back_to_batt_v"),
      float_voltage_v: t("control.float_v"),
      absorption_voltage_v: t("control.bulk_v"),
    };
    return map[key] || key;
  }

  function localizedEnumValue(paramKey, val) {
    if (paramKey === "energy_use_mode") return energyModeLabel(Number(val), null);
    if (paramKey === "charger_source_priority") return chargerPriorityLabel(Number(val), null);
    if (paramKey === "grid_protect_standard") return gridStandardLabel(Number(val), null);
    if (paramKey === "battery_type") return batteryTypeLabel(Number(val), null);
    return null;
  }

  function auditReasonLabel(reason) {
    if (!reason) return t("common.not_available");
    if (state.language === "en") return reason;
    if (reason === "manual") return "вручну";
    if (reason.startsWith("preset:")) {
      const key = reason.slice("preset:".length);
      return `пресет: ${t(`preset.${key}`)}`;
    }
    if (reason.startsWith("rollback:")) {
      return `відкат №${reason.slice("rollback:".length)}`;
    }
    return reason;
  }

  function auditStatusLabel(status) {
    if (state.language === "en") return status;
    return {
      verified: "підтверджено",
      mismatch: "розбіжність",
      noop: "без змін",
      error: "помилка",
      written: "записано",
      unverified: "не перевірено",
    }[status] || status;
  }

  function formatAuditValue(paramKey, val) {
    if (val == null) return t("common.not_available");
    if (typeof val === "boolean") return yesNo(val);
    const paramMeta = state.controlStatus && state.controlStatus.parameters && state.controlStatus.parameters[paramKey];
    if (paramMeta && paramMeta.unit) return `${number(Number(val), paramMeta.unit === "V" ? 1 : 0)} ${unitLabel(paramMeta.unit)}`;
    const enumLabel = localizedEnumValue(paramKey, val);
    if (enumLabel) return `${enumLabel} (${val})`;
    if (paramMeta && paramMeta.enum && paramMeta.enum[String(val)]) {
      return `${paramMeta.enum[String(val)]} (${val})`;
    }
    return String(val);
  }

  function formatControlValue(item, val) {
    if (typeof val === "boolean") return yesNo(val);
    if (item.unit) return `${number(Number(val), item.unit === "V" ? 1 : 0)} ${unitLabel(item.unit)}`;
    const enumLabel = localizedEnumValue(item.param_key, val);
    if (enumLabel) return `${enumLabel} (${val})`;
    const paramMeta = state.controlStatus && state.controlStatus.parameters && state.controlStatus.parameters[item.param_key];
    if (paramMeta && paramMeta.enum && paramMeta.enum[String(val)]) {
      return `${paramMeta.enum[String(val)]} (${val})`;
    }
    return String(val);
  }

  async function openControlPreview(changes, { presetName = null, rollbackId = null } = {}) {
    if (!changes || !Object.keys(changes).length) {
      window.alert(t("control.no_changes"));
      return;
    }
    try {
      const preview = await postJson("/api/control/preview", { changes });
      if (!preview.has_changes) {
        window.alert(t("control.no_changes"));
        return;
      }
      state.pendingModal = { changes, presetName, rollbackId, preview };
      renderControlModal(preview);
    } catch (error) {
      window.alert(`${t("common.error")}: ${error.message}`);
    }
  }

  function renderControlModal(preview) {
    const modal = $("controlModal");
    const body = $("modalDiffBody");
    const warnings = $("modalWarnings");
    const tier2Row = $("tier2ConfirmRow");
    const tier2Check = $("tier2ConfirmCheck");
    const errNode = $("modalError");
    if (!modal || !body) return;

    body.replaceChildren();
    preview.items.filter((i) => !i.is_noop).forEach((item) => {
      const tr = document.createElement("tr");
      const nameTd = document.createElement("td");
      const beforeTd = document.createElement("td");
      const afterTd = document.createElement("td");
      nameTd.textContent = `${paramLabel(item.param_key)} (${t("control.reg_short")} ${item.address})`;
      beforeTd.textContent = formatControlValue(item, item.current_value);
      afterTd.textContent = formatControlValue(item, item.target_value);
      tr.append(nameTd, beforeTd, afterTd);
      body.append(tr);
    });

    if (warnings) {
      warnings.replaceChildren();
      (preview.warnings || []).forEach((w) => {
        const pill = document.createElement("div");
        pill.className = "modal-warning-pill";
        pill.textContent = w === "tier2_battery_thresholds" ? t("modal.warn_tier2") : t("modal.warn_mode");
        warnings.append(pill);
      });
    }

    if (tier2Row && tier2Check) {
      tier2Check.checked = false;
      tier2Row.classList.toggle("hidden", !preview.requires_tier2_confirm);
    }
    if (errNode) {
      errNode.textContent = "";
      errNode.classList.add("hidden");
    }
    resetHoldButton();
    modal.classList.remove("hidden");
  }

  function closeControlModal() {
    resetHoldButton();
    state.pendingModal = null;
    const modal = $("controlModal");
    if (modal) modal.classList.add("hidden");
  }

  function resetHoldButton() {
    if (state.holdRaf) cancelAnimationFrame(state.holdRaf);
    state.holdRaf = null;
    const fill = $("holdConfirmFill");
    if (fill) fill.style.width = "0%";
    setText("holdConfirmLabel", t("modal.hold"));
  }

  function startHoldConfirm() {
    if (!state.pendingModal || state.holdRaf) return;
    const preview = state.pendingModal.preview;
    const errNode = $("modalError");
    if (preview.requires_tier2_confirm && !$("tier2ConfirmCheck").checked) {
      if (errNode) {
        errNode.textContent = t("modal.tier2_check");
        errNode.classList.remove("hidden");
      }
      return;
    }
    if (errNode) errNode.classList.add("hidden");
    const holdMs = preview.requires_tier2_confirm ? 2500 : 1500;
    const started = performance.now();
    const fill = $("holdConfirmFill");
    setText("holdConfirmLabel", t("modal.hold_progress"));

    const tick = (now) => {
      const pct = Math.min(100, ((now - started) / holdMs) * 100);
      if (fill) fill.style.width = `${pct}%`;
      if (pct >= 100) {
        state.holdRaf = null;
        executePendingWrite();
        return;
      }
      state.holdRaf = requestAnimationFrame(tick);
    };
    state.holdRaf = requestAnimationFrame(tick);
  }

  async function executePendingWrite() {
    if (!state.pendingModal) return;
    const { changes, presetName, rollbackId, preview } = state.pendingModal;
    const confirmTier2 = Boolean(preview.requires_tier2_confirm && $("tier2ConfirmCheck").checked);
    const errNode = $("modalError");
    setText("holdConfirmLabel", t("modal.sending"));
    try {
      let resp;
      if (rollbackId != null) {
        resp = await postJson("/api/control/rollback", { audit_id: rollbackId, confirm_tier2: confirmTier2 });
      } else if (presetName) {
        resp = await postJson("/api/control/preset", { preset: presetName, confirm_tier2: confirmTier2 });
      } else {
        resp = await postJson("/api/control/write", { changes, confirm_tier2: confirmTier2 });
      }
      closeControlModal();
      if (resp.status) renderControlStatus(resp.status);
      if (resp.snapshot) {
        renderCurrent(resp.snapshot);
        syncControlForm(resp.snapshot.configuration, true);
      }
      loadControlAudit();
    } catch (error) {
      resetHoldButton();
      if (errNode) {
        errNode.textContent = error.message;
        errNode.classList.remove("hidden");
      }
    }
  }

  function setOnboardingStep(step) {
    const step1 = $("onboardingStep1");
    const form = $("onboardingForm");
    const pill1 = $("onboardingStepPill1");
    const pill2 = $("onboardingStepPill2");
    const showStep2 = step === 2;
    if (step1) step1.classList.toggle("hidden", showStep2);
    if (form) form.classList.toggle("hidden", !showStep2);
    if (pill1) pill1.classList.toggle("is-active", !showStep2);
    if (pill2) pill2.classList.toggle("is-active", showStep2);
    if (showStep2 && $("onboardingPassword")) $("onboardingPassword").focus();
  }

  function openOnboardingModal(step = 1) {
    const modal = $("onboardingModal");
    if (!modal) return;
    const err = $("onboardingError");
    if (err) { err.textContent = ""; err.classList.add("hidden"); }
    syncOnboardingAppearanceButtons();
    setOnboardingStep(step);
    const auth = (state.controlStatus && state.controlStatus.auth) || {};
    const setupTokenRow = $("onboardingSetupTokenRow");
    if (setupTokenRow) setupTokenRow.classList.toggle("hidden", !auth.requires_setup_token);
    modal.classList.remove("hidden");
  }

  function closeOnboardingModal({ rememberDismiss = false } = {}) {
    if (rememberDismiss) dismissOnboarding();
    const modal = $("onboardingModal");
    if (modal) modal.classList.add("hidden");
    ["onboardingPassword", "onboardingPasswordConfirm", "onboardingSetupToken"].forEach((id) => {
      const el = $(id);
      if (el) el.value = "";
    });
  }

  function updateOnboardingHint() {
    const hint = $("onboardingStrengthHint");
    const pw = ($("onboardingPassword") && $("onboardingPassword").value) || "";
    const confirm = ($("onboardingPasswordConfirm") && $("onboardingPasswordConfirm").value) || "";
    if (!hint) return;
    if (confirm && pw !== confirm) {
      hint.textContent = t("auth.hint_mismatch");
      hint.className = "password-hint is-warn";
      return;
    }
    if (!pw) {
      hint.textContent = t("auth.policy_hint");
      hint.className = "password-hint";
    } else if (pw.length < 8) {
      hint.textContent = t("auth.hint_length").replace("{len}", String(pw.length)).replace("{min}", "8");
      hint.className = "password-hint is-warn";
    } else {
      hint.textContent = t("auth.hint_strong").replace("{len}", String(pw.length));
      hint.className = "password-hint is-ok";
    }
  }

  async function submitOnboardingSetup(event) {
    event.preventDefault();
    const err = $("onboardingError");
    const submitBtn = $("onboardingSubmitBtn");
    const password = ($("onboardingPassword") && $("onboardingPassword").value) || "";
    const confirm = ($("onboardingPasswordConfirm") && $("onboardingPasswordConfirm").value) || "";
    const setupToken = ($("onboardingSetupToken") && $("onboardingSetupToken").value) || "";
    if (err) { err.textContent = ""; err.classList.add("hidden"); }
    if (password !== confirm) {
      if (err) { err.textContent = t("auth.error_password_mismatch"); err.classList.remove("hidden"); }
      return;
    }
    if (submitBtn) submitBtn.disabled = true;
    try {
      const resp = await postJson("/api/control/setup", {
        password,
        confirm_password: confirm,
        setup_token: setupToken,
      });
      closeOnboardingModal({ rememberDismiss: true });
      if (resp.status) renderControlStatus(resp.status);
      if (state.current && state.current.configuration) syncControlForm(state.current.configuration, true);
      renderAuditList(state.auditEntries);
    } catch (error) {
      if (error.code === "auth_locked" && state.controlStatus && state.controlStatus.auth) {
        Object.assign(state.controlStatus.auth, { locked_out: true, ...error.details });
        renderControlStatus(state.controlStatus);
      }
      if (err) {
        err.textContent = authErrorMessage(error);
        err.classList.remove("hidden");
      }
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  }

  function openUnlockModal() {
    const modal = $("unlockModal");
    if (!modal) return;
    const err = $("unlockError");
    if (err) { err.textContent = ""; err.classList.add("hidden"); }
    const input = $("unlockPassword");
    if (input) input.value = "";
    renderUnlockModalAuthState();
    modal.classList.remove("hidden");
    if (input && !input.disabled) input.focus();
  }

  function closeUnlockModal() {
    const modal = $("unlockModal");
    if (modal) modal.classList.add("hidden");
    const input = $("unlockPassword");
    if (input) input.value = "";
  }

  async function submitUnlockForm(event) {
    event.preventDefault();
    const err = $("unlockError");
    const submitBtn = $("unlockSubmitBtn");
    const input = $("unlockPassword");
    const password = (input && input.value) || "";
    if (err) { err.textContent = ""; err.classList.add("hidden"); }
    if (submitBtn) submitBtn.disabled = true;
    try {
      const resp = await postJson("/api/control/unlock", { password });
      closeUnlockModal();
      if (resp.status) renderControlStatus(resp.status);
      if (state.current && state.current.configuration) syncControlForm(state.current.configuration, true);
      renderAuditList(state.auditEntries);
    } catch (error) {
      if (input) input.value = "";
      if (state.controlStatus && state.controlStatus.auth) {
        if (error.code === "auth_locked") {
          Object.assign(state.controlStatus.auth, { locked_out: true, ...error.details });
        } else if (error.details && safeNumber(error.details.attempts_remaining)) {
          state.controlStatus.auth.attempts_remaining = error.details.attempts_remaining;
        }
        renderControlStatus(state.controlStatus);
      }
      if (err) {
        err.textContent = authErrorMessage(error);
        err.classList.remove("hidden");
      }
    } finally {
      renderUnlockModalAuthState();
    }
  }

  function openChangePasswordModal() {
    const modal = $("changePasswordModal");
    if (!modal) return;
    const err = $("changePasswordError");
    if (err) { err.textContent = ""; err.classList.add("hidden"); }
    ["currentPasswordInput", "newPasswordInput", "confirmNewPasswordInput"].forEach((id) => {
      const el = $(id);
      if (el) el.value = "";
    });
    modal.classList.remove("hidden");
    if ($("currentPasswordInput")) $("currentPasswordInput").focus();
  }

  function closeChangePasswordModal() {
    const modal = $("changePasswordModal");
    if (modal) modal.classList.add("hidden");
    ["currentPasswordInput", "newPasswordInput", "confirmNewPasswordInput"].forEach((id) => {
      const el = $(id);
      if (el) el.value = "";
    });
  }

  async function submitChangePasswordForm(event) {
    event.preventDefault();
    const err = $("changePasswordError");
    const submitBtn = $("changePasswordSubmitBtn");
    const currentPassword = ($("currentPasswordInput") && $("currentPasswordInput").value) || "";
    const newPassword = ($("newPasswordInput") && $("newPasswordInput").value) || "";
    const confirmPassword = ($("confirmNewPasswordInput") && $("confirmNewPasswordInput").value) || "";
    if (err) { err.textContent = ""; err.classList.add("hidden"); }
    if (newPassword !== confirmPassword) {
      if (err) { err.textContent = t("auth.error_password_mismatch"); err.classList.remove("hidden"); }
      return;
    }
    if (submitBtn) submitBtn.disabled = true;
    try {
      const resp = await postJson("/api/control/change-password", {
        current_password: currentPassword,
        new_password: newPassword,
        confirm_password: confirmPassword,
      });
      closeChangePasswordModal();
      if (resp.status) renderControlStatus(resp.status);
      window.alert(t("auth.password_updated"));
    } catch (error) {
      if (error.code === "auth_locked" && state.controlStatus && state.controlStatus.auth) {
        Object.assign(state.controlStatus.auth, { locked_out: true, ...error.details });
        renderControlStatus(state.controlStatus);
      }
      if (err) {
        err.textContent = authErrorMessage(error);
        err.classList.remove("hidden");
      }
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  }

  async function toggleUnlock() {
    if (!state.controlStatus) return;
    if (state.controlStatus.auth && state.controlStatus.auth.setup_required) {
      openOnboardingModal(2);
      return;
    }
    const unlocked = Boolean(state.controlStatus.unlocked);
    if (!unlocked) {
      openUnlockModal();
      return;
    }
    try {
      const resp = await postJson("/api/control/lock", {});
      if (resp.status) renderControlStatus(resp.status);
      renderAuditList(state.auditEntries);
    } catch (error) {
      window.alert(`${t("common.error")}: ${error.message}`);
    }
  }

  async function loadControlStatus() {
    try {
      const status = await getJson("/api/control/status");
      renderControlStatus(status);
      renderAuditList(state.auditEntries);
    } catch (error) { /* silent */ }
  }

  async function loadControlAudit() {
    try {
      const data = await getJson("/api/control/audit?limit=30");
      state.auditEntries = data.entries || [];
      renderAuditList(state.auditEntries);
    } catch (error) { /* silent */ }
  }

  function renderAuditList(entries) {
    const root = $("controlAuditList");
    if (!root) return;
    root.replaceChildren();
    if (!entries || !entries.length) {
      const empty = document.createElement("div");
      empty.className = "outage-empty";
      empty.textContent = t("control.audit_empty");
      root.append(empty);
      return;
    }
    const canEdit = Boolean(
      state.controlStatus && state.controlStatus.write_enabled && state.controlStatus.unlocked
      && !state.controlStatus.interlock_reason
    );
    entries.forEach((entry) => {
      const row = document.createElement("div");
      row.className = "audit-row";
      const main = document.createElement("div");
      main.className = "audit-main";
      const title = document.createElement("strong");
      title.textContent = `${paramLabel(entry.param_key)}: ${formatAuditValue(entry.param_key, entry.old_value)} → ${formatAuditValue(entry.param_key, entry.new_value)}`;
      const meta = document.createElement("span");
      meta.textContent = `${timeLabel(entry.created_at)} · ${t("control.reg_short")} ${entry.register_address} · ${auditReasonLabel(entry.reason)}`;
      main.append(title, meta);

      const actions = document.createElement("div");
      actions.className = "audit-actions";
      const st = document.createElement("span");
      st.className = "audit-status";
      st.dataset.status = entry.status;
      st.textContent = auditStatusLabel(entry.status);
      actions.append(st);

      if (entry.status === "verified" && entry.old_value != null) {
        const rb = document.createElement("button");
        rb.type = "button";
        rb.className = "btn-secondary audit-rollback-btn";
        rb.textContent = t("control.rollback");
        rb.disabled = !canEdit;
        rb.addEventListener("click", () => {
          openControlPreview({ [entry.param_key]: entry.old_value }, { rollbackId: entry.id });
        });
        actions.append(rb);
      }
      row.append(main, actions);
      root.append(row);
    });
  }

  /* ── Outages ──────────────────────────────────────────────────── */

  async function loadOutages() {
    try {
      const outages = await getJson(`/api/outages?range=${encodeURIComponent(state.outageRange)}`);
      state.outages = outages;
      renderOutages(outages);
    } catch (error) { /* silent */ }
  }

  function renderOutages(outages) {
    if (!outages) return;
    setText("outageCount", String(outages.total_outages || 0));
    setText("outageDuration", duration(outages.total_outage_seconds || 0));
    const root = $("outagesList");
    if (!root) return;
    root.replaceChildren();
    const events = outages.events || [];
    if (!events.length) {
      const empty = document.createElement("div");
      empty.className = "outage-empty";
      empty.textContent = t("outages.none");
      root.append(empty);
      return;
    }
    events.slice(0, 20).forEach((ev) => {
      const item = document.createElement("div");
      item.className = `outage-item${ev.ongoing ? " is-ongoing" : ""}`;
      const head = document.createElement("div");
      head.className = "outage-item-head";
      const span = document.createElement("span");
      span.textContent = ev.ongoing ? `${timeLabel(ev.started_at)} → ${t("outages.ongoing")}` : `${timeLabel(ev.started_at)} → ${shortTime(ev.ended_at, "minute")}`;
      const dur = document.createElement("span");
      dur.textContent = duration(ev.duration_seconds);
      head.append(span, dur);

      const meta = document.createElement("div");
      meta.className = "outage-item-meta";
      const minBatt = safeNumber(ev.min_battery_voltage_v) ? `${t("outages.min_batt")}: ${number(ev.min_battery_voltage_v, 1)} ${unitLabel("V")}` : "";
      const peakLoad = safeNumber(ev.max_load_power_w) ? `${t("outages.peak")}: ${power(ev.max_load_power_w)}` : "";
      meta.textContent = [minBatt, peakLoad].filter(Boolean).join(" · ");

      item.append(head, meta);
      root.append(item);
    });
  }

  /* ── Data loading & Charts ────────────────────────────────────── */

  async function loadCurrent() {
    try {
      const response = await getJson("/api/current");
      renderHealth(response.health);
      if (response.data) renderCurrent(response.data);
    } catch (error) {
      renderHealth({ status: "offline", last_error: error.message });
    }
  }

  async function loadSummary() {
    const requestId = ++state.summaryRequest;
    const range = state.range;
    state.summaryRange = range;
    state.summary = null;
    const quality = $("historyQuality");
    setText("historyQuality", "--");
    if (quality) delete quality.dataset.state;
    ["summaryLoadEnergy", "summaryGridImport", "summaryPeakLoad", "summaryBatteryRange"].forEach((id) => setText(id, "--"));
    setText("historyInsightNote", t("history.summary_waiting"));
    try {
      const summary = await getJson(`/api/summary?range=${encodeURIComponent(range)}`);
      if (requestId !== state.summaryRequest || range !== state.range) return;
      state.summary = summary;
      renderSummary(summary);
    } catch (error) {
      if (requestId !== state.summaryRequest || range !== state.range) return;
      state.summary = null;
      setText("historyQuality", "--");
      setText("historyInsightNote", `${t("common.error")}: ${error.message}`);
      ["summaryLoadEnergy", "summaryGridImport", "summaryPeakLoad", "summaryBatteryRange"].forEach((id) => setText(id, "--"));
    }
  }

  async function loadHistory({ refreshSummary = false } = {}) {
    if (refreshSummary || state.summaryRange !== state.range) loadSummary();
    const requestId = ++state.historyRequest;
    const url = `/api/history?range=${encodeURIComponent(state.range)}&period=${encodeURIComponent(state.period)}`;
    const exportUrl = `/api/export.csv?range=${encodeURIComponent(state.range)}&period=${encodeURIComponent(state.period)}`;
    const link = $("exportLink");
    if (link) link.href = exportUrl;
    try {
      const history = await getJson(url);
      if (requestId !== state.historyRequest) return;
      state.history = history;
      renderHistory(history);
    } catch (error) {
      if (requestId !== state.historyRequest) return;
      state.history = null;
      setText("historySummary", `${t("common.error")}: ${error.message}`);
      renderChart();
      renderOperationalCharts();
    }
  }

  function renderSummary(summary) {
    if (!summary || !summary.sample_count) {
      setText("historyQuality", "--");
      setText("historyInsightNote", t("history.summary_no_data"));
      ["summaryLoadEnergy", "summaryGridImport", "summaryPeakLoad", "summaryBatteryRange"].forEach((id) => setText(id, "--"));
      return;
    }
    const statistics = summary.statistics || {};
    const load = statistics.load_power_w || {};
    const battery = statistics.battery_voltage_v || {};
    const energySummary = summary.energy || {};
    const quality = $("historyQuality");
    const qualityParts = [
      `${number(summary.coverage_percent, 0)}%`,
      `${number(summary.gap_count || 0, 0)} ${countWord(summary.gap_count || 0, "gaps")}`,
    ];
    setText("historyQuality", qualityParts.join(" · "));
    if (quality) quality.dataset.state = summary.gap_count || summary.coverage_percent < 95 ? "warning" : "nominal";
    setText("summaryLoadEnergy", energyKwh(energySummary.load_kwh));
    setText("summaryGridImport", energyKwh(energySummary.grid_import_kwh));
    setText("summaryPeakLoad", power(load.max));
    setText(
      "summaryBatteryRange",
      safeNumber(battery.min) && safeNumber(battery.max)
        ? `${number(battery.min, 1)} - ${number(battery.max, 1)} ${unitLabel("V")}`
        : "--",
    );

    const notes = [`${number(summary.sample_count, 0)} ${countWord(summary.sample_count, "samples")}`];
    if (summary.gap_count) {
      notes.push(`${number(summary.gap_count, 0)} ${countWord(summary.gap_count, "gaps")} · ${t("history.longest_gap")} ${duration(summary.largest_gap_seconds)}`);
    }
    if (summary.pv_active_samples === 0) notes.push(t("history.no_pv"));
    if (summary.grid_unavailable_runs) {
      notes.push(`${t("history.grid_unavailable")} ${number(summary.grid_unavailable_runs, 0)} ${countWord(summary.grid_unavailable_runs, "intervals")}`);
    }
    if (summary.energy_coverage_percent < 95) notes.push(t("history.energy_estimate"));
    setText("historyInsightNote", notes.join(" · "));
  }

  function renderHistory(history) {
    const count = history.points ? history.points.length : 0;
    const suffix = history.truncated ? ` · ${t("history.shown_limit")}` : "";
    const pointWord = count === 1 ? t("history.points_one") : t("history.points_many");
    const periodLabel = t(`period.${history.period || state.period}`);
    setText("historySummary", `${count} ${pointWord} · ${periodLabel}${suffix}`);
    setText("legendLabel", t((metricMeta[state.metric] || metricMeta.load_power_w).labelKey));
    renderChart();
    renderOperationalCharts();
  }

  function chartGapThreshold(period) {
    return {
      raw: 180,
      minute: 180,
      "30m": 3600,
      hour: 7200,
      day: 172800,
      week: 1209600,
      month: 5356800,
    }[period] || 900;
  }

  function lineSegments(points, metric, x, y) {
    const threshold = chartGapThreshold(state.history && state.history.period);
    const segments = [];
    let segment = [];
    let previousTimestamp = null;
    points.forEach((point, index) => {
      const timestamp = Date.parse(point.captured_at);
      const value = point[metric];
      const hasGap = previousTimestamp !== null && Number.isFinite(timestamp)
        && timestamp - previousTimestamp > threshold * 1000;
      if (!safeNumber(value) || hasGap) {
        if (segment.length) segments.push(segment);
        segment = [];
      }
      if (safeNumber(value)) segment.push([x(index), y(value)]);
      previousTimestamp = Number.isFinite(timestamp) ? timestamp : null;
    });
    if (segment.length) segments.push(segment);
    return segments;
  }

  function chartPalette() {
    return THEME_PALETTES[`${state.style}:${state.mode}`] || THEME_PALETTES["classic:dark"];
  }

  function themeColor(colorKey) {
    const pal = chartPalette();
    return pal[colorKey] || pal.cyan;
  }

  function renderChart() {
    const canvas = $("historyChart");
    const empty = $("chartEmpty");
    if (!canvas) return;
    state.chartModels.delete(canvas.id);
    hideChartTooltip(canvas.id);
    const meta = metricMeta[state.metric] || metricMeta.load_power_w;
    const seriesColor = themeColor(meta.colorKey);
    const legendSwatch = document.querySelector(".chart-legend i");
    if (legendSwatch) legendSwatch.style.background = seriesColor;
    const points = (state.history && state.history.points) || [];
    if (!points.length) {
      if (empty) empty.classList.remove("is-hidden");
      const context = canvas.getContext("2d");
      context.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }
    if (empty) empty.classList.add("is-hidden");
    const rect = canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.max(1, Math.floor(rect.width * ratio));
    canvas.height = Math.max(1, Math.floor(rect.height * ratio));
    const ctx = canvas.getContext("2d");
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const width = rect.width;
    const height = rect.height;
    const padding = { top: 18, right: 12, bottom: 31, left: 46 };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;
    const values = points.map((point) => point[state.metric]).filter(safeNumber);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!values.length) {
      if (empty) empty.classList.remove("is-hidden");
      return;
    }
    let min = Math.min(...values);
    let max = Math.max(...values);
    if (min === max) { min -= 1; max += 1; }
    const pad = (max - min) * .14;
    min -= pad; max += pad;
    const x = (index) => padding.left + (points.length === 1 ? chartWidth / 2 : index / (points.length - 1) * chartWidth);
    const y = (value) => padding.top + chartHeight - ((value - min) / (max - min)) * chartHeight;
    const pal = chartPalette();
    ctx.clearRect(0, 0, width, height);
    ctx.font = "9px IBM Plex Mono, monospace";
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i += 1) {
      const lineY = padding.top + chartHeight * i / 4;
      ctx.strokeStyle = pal.grid;
      ctx.beginPath(); ctx.moveTo(padding.left, lineY); ctx.lineTo(width - padding.right, lineY); ctx.stroke();
      ctx.fillStyle = pal.axis;
      ctx.fillText(formatAxis(max - (max - min) * i / 4, meta), 4, lineY + 3);
    }
    const segments = lineSegments(points, state.metric, x, y);
    if (!segments.length) return;
    const gradient = ctx.createLinearGradient(0, padding.top, 0, height - padding.bottom);
    gradient.addColorStop(0, hexToRgba(seriesColor, pal.fillAlpha));
    gradient.addColorStop(1, hexToRgba(seriesColor, 0));
    segments.forEach((segment) => {
      ctx.beginPath();
      ctx.moveTo(segment[0][0], height - padding.bottom);
      segment.forEach(([pointX, pointY]) => ctx.lineTo(pointX, pointY));
      ctx.lineTo(segment[segment.length - 1][0], height - padding.bottom);
      ctx.closePath(); ctx.fillStyle = gradient; ctx.fill();
      ctx.beginPath();
      segment.forEach(([pointX, pointY], index) => index ? ctx.lineTo(pointX, pointY) : ctx.moveTo(pointX, pointY));
      ctx.strokeStyle = seriesColor; ctx.lineWidth = pal.lineWidth; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke();
    });
    ctx.fillStyle = pal.axis;
    const labels = Math.min(5, points.length);
    for (let i = 0; i < labels; i += 1) {
      const index = Math.round(i * (points.length - 1) / Math.max(1, labels - 1));
      ctx.fillText(shortTime(points[index].captured_at), x(index) - 18, height - 8);
    }
    state.chartModels.set(canvas.id, {
      canvasId: canvas.id,
      points,
      series: [{ metric: state.metric, label: t(meta.labelKey), unit: meta.unit, decimals: meta.decimals, color: seriesColor }],
      x,
      y,
      padding,
      chartWidth,
      chartHeight,
      width,
      height,
    });
    refreshChartTooltip(canvas.id);
  }

  function rememberLivePoint(snapshot) {
    if (!snapshot || !snapshot.captured_at) return;
    const point = { captured_at: snapshot.captured_at, ...(snapshot.metrics || {}) };
    const existing = state.livePoints.findIndex((item) => item.captured_at === point.captured_at);
    if (existing >= 0) state.livePoints[existing] = point;
    else state.livePoints.push(point);
    const cutoff = Date.now() - LIVE_BUFFER_MS;
    state.livePoints = state.livePoints.filter((item) => {
      const timestamp = Date.parse(item.captured_at);
      return Number.isFinite(timestamp) && timestamp >= cutoff;
    });
  }

  function operationalPoints() {
    const historyPoints = state.history && Array.isArray(state.history.points) ? state.history.points : [];
    const from = state.history && state.history.from ? Date.parse(state.history.from) : NaN;
    const points = new Map();
    [...historyPoints, ...state.livePoints].forEach((point) => {
      const timestamp = Date.parse(point.captured_at);
      if (!Number.isFinite(timestamp) || (Number.isFinite(from) && timestamp < from)) return;
      points.set(point.captured_at, point);
    });
    return limitOperationalPoints([...points.values()].sort((left, right) => (
      Date.parse(left.captured_at) - Date.parse(right.captured_at)
    )));
  }

  function limitOperationalPoints(points) {
    if (points.length <= MAX_OPERATIONAL_POINTS) return points;
    return Array.from({ length: MAX_OPERATIONAL_POINTS }, (_, index) => (
      points[Math.round(index * (points.length - 1) / (MAX_OPERATIONAL_POINTS - 1))]
    ));
  }

  function batteryReferenceLines() {
    const configuration = state.current && state.current.configuration;
    const charger = configuration && configuration.charger;
    const inverter = configuration && configuration.inverter;
    const low = safeNumber(inverter && inverter.battery_low_voltage_v)
      ? inverter.battery_low_voltage_v
      : charger && charger.battery_low_voltage_v;
    const high = safeNumber(inverter && inverter.battery_high_voltage_v)
      ? inverter.battery_high_voltage_v
      : charger && charger.battery_high_voltage_v;
    return [
      safeNumber(low) ? { value: low, label: t("operations.battery.low"), color: themeColor("red") } : null,
      safeNumber(high) ? { value: high, label: t("operations.battery.high"), color: themeColor("cyan") } : null,
    ].filter(Boolean);
  }

  function renderOperationalCharts() {
    const points = operationalPoints();
    operationalChartSpecs.forEach((spec) => drawOperationalChart(spec, points));
  }

  function drawOperationalChart(spec, points) {
    const canvas = $(spec.canvasId);
    const empty = $(spec.emptyId);
    if (!canvas) return;
    state.chartModels.delete(canvas.id);
    hideChartTooltip(canvas.id);
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(1, rect.width);
    const height = Math.max(1, rect.height);
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(width * ratio));
    canvas.height = Math.max(1, Math.floor(height * ratio));
    const ctx = canvas.getContext("2d");
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, width, height);
    if (!points.length) {
      if (empty) empty.classList.remove("is-hidden");
      return;
    }

    const padding = { top: 14, right: 12, bottom: 27, left: 48 };
    const chartWidth = Math.max(1, width - padding.left - padding.right);
    const chartHeight = Math.max(1, height - padding.top - padding.bottom);
    const references = spec.references === "battery" ? batteryReferenceLines() : [];
    const seriesValues = spec.series.flatMap((series) => points.map((point) => point[series.metric]).filter(safeNumber));
    if (!seriesValues.length) {
      if (empty) empty.classList.remove("is-hidden");
      return;
    }
    if (empty) empty.classList.add("is-hidden");
    const values = [...seriesValues, ...references.map((reference) => reference.value)];
    let min = Math.min(...values);
    let max = Math.max(...values);
    if (min === max) { min -= 1; max += 1; }
    const paddingValue = (max - min) * 0.12;
    min -= paddingValue;
    max += paddingValue;
    const x = (index) => padding.left + (points.length === 1
      ? chartWidth / 2
      : index / (points.length - 1) * chartWidth);
    const y = (value) => padding.top + chartHeight - ((value - min) / (max - min)) * chartHeight;
    const pal = chartPalette();

    ctx.font = "9px IBM Plex Mono, monospace";
    ctx.lineWidth = 1;
    for (let index = 0; index <= 3; index += 1) {
      const lineY = padding.top + chartHeight * index / 3;
      ctx.strokeStyle = pal.grid;
      ctx.beginPath();
      ctx.moveTo(padding.left, lineY);
      ctx.lineTo(width - padding.right, lineY);
      ctx.stroke();
      ctx.fillStyle = pal.axis;
      ctx.fillText(formatAxis(max - (max - min) * index / 3, spec), 4, lineY + 3);
    }

    if (spec.zeroLine && min < 0 && max > 0) {
      const zeroY = y(0);
      ctx.strokeStyle = pal.zero;
      ctx.beginPath();
      ctx.moveTo(padding.left, zeroY);
      ctx.lineTo(width - padding.right, zeroY);
      ctx.stroke();
    }

    references.forEach((reference) => {
      const lineY = y(reference.value);
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = reference.color;
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      ctx.moveTo(padding.left, lineY);
      ctx.lineTo(width - padding.right, lineY);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
      ctx.fillStyle = reference.color;
      ctx.fillText(`${reference.label} ${number(reference.value, spec.decimals)} ${unitLabel(spec.unit)}`, padding.left + 5, lineY - 4);
    });

    spec.series.forEach((series) => {
      const seriesColor = themeColor(series.colorKey);
      let lastPoint = null;
      lineSegments(points, series.metric, x, y).forEach((segment) => {
        ctx.beginPath();
        segment.forEach(([pointX, pointY], index) => index ? ctx.lineTo(pointX, pointY) : ctx.moveTo(pointX, pointY));
        ctx.strokeStyle = seriesColor;
        ctx.lineWidth = Math.max(1.7, pal.lineWidth - 0.2);
        ctx.lineJoin = "round";
        ctx.lineCap = "round";
        ctx.stroke();
        lastPoint = segment[segment.length - 1];
      });
      if (lastPoint) {
        ctx.fillStyle = seriesColor;
        ctx.beginPath();
        ctx.arc(lastPoint[0], lastPoint[1], 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    ctx.fillStyle = pal.axis;
    const labels = Math.min(4, points.length);
    for (let index = 0; index < labels; index += 1) {
      const pointIndex = Math.round(index * (points.length - 1) / Math.max(1, labels - 1));
      ctx.fillText(shortTime(points[pointIndex].captured_at), x(pointIndex) - 18, height - 7);
    }
    state.chartModels.set(canvas.id, {
      canvasId: canvas.id,
      points,
      series: spec.series.map((series) => ({
        metric: series.metric,
        label: t(series.labelKey),
        unit: spec.unit,
        decimals: spec.decimals,
        color: themeColor(series.colorKey),
      })),
      x,
      y,
      padding,
      chartWidth,
      chartHeight,
      width,
      height,
    });
    refreshChartTooltip(canvas.id);
  }

  function formatAxis(value, meta) {
    if (!safeNumber(value)) return "--";
    return `${number(value, meta.decimals)} ${unitLabel(meta.unit)}`;
  }

  function hexToRgba(hex, alpha) {
    const value = hex.replace("#", "");
    const bigint = parseInt(value, 16);
    return `rgba(${(bigint >> 16) & 255}, ${(bigint >> 8) & 255}, ${bigint & 255}, ${alpha})`;
  }

  function bindChartHover() {
    document.querySelectorAll("#historyChart, .operational-chart-wrap canvas").forEach((canvas) => {
      canvas.addEventListener("pointerdown", handleChartMove);
      canvas.addEventListener("pointermove", handleChartMove);
      const clearPointer = () => {
        state.chartPointers.delete(canvas.id);
        hideChartTooltip(canvas.id);
      };
      canvas.addEventListener("pointerleave", clearPointer);
      canvas.addEventListener("pointercancel", clearPointer);
    });
  }

  function handleChartMove(event) {
    const canvas = event.currentTarget;
    const model = state.chartModels.get(canvas.id);
    if (!model || !model.points.length) {
      hideChartTooltip(canvas.id);
      return;
    }
    const pointer = { clientX: event.clientX, clientY: event.clientY };
    state.chartPointers.set(canvas.id, pointer);
    const rect = canvas.getBoundingClientRect();
    const chartX = Math.max(0, Math.min(model.chartWidth, event.clientX - rect.left - model.padding.left));
    const position = model.points.length === 1 ? 0 : chartX / model.chartWidth * (model.points.length - 1);
    const index = Math.max(0, Math.min(model.points.length - 1, Math.round(position)));
    showChartTooltip(model, index, pointer.clientX, pointer.clientY);
  }

  function showChartTooltip(model, index, clientX, clientY) {
    const tooltip = $("chartTooltip");
    const time = $("chartTooltipTime");
    const values = $("chartTooltipValues");
    const point = model.points[index];
    if (!tooltip || !time || !values || !point) return;
    time.textContent = timeLabel(point.captured_at);
    values.replaceChildren();
    model.series.forEach((series) => {
      const row = document.createElement("div");
      row.className = "chart-tooltip-row";
      const label = document.createElement("span");
      const swatch = document.createElement("i");
      const result = document.createElement("span");
      swatch.style.background = series.color;
      label.append(swatch, document.createTextNode(series.label));
      result.textContent = safeNumber(point[series.metric])
        ? `${number(point[series.metric], series.decimals)} ${unitLabel(series.unit)}`
        : t("common.not_available");
      row.append(label, result);
      values.append(row);
    });
    state.activeChartId = model.canvasId;
    tooltip.setAttribute("aria-hidden", "false");
    tooltip.classList.add("is-visible");
    tooltip.style.left = `${clientX + 14}px`;
    tooltip.style.top = `${clientY + 14}px`;
    const bounds = tooltip.getBoundingClientRect();
    const margin = 8;
    const left = Math.max(margin, Math.min(clientX + 14, window.innerWidth - bounds.width - margin));
    const top = Math.max(margin, Math.min(clientY + 14, window.innerHeight - bounds.height - margin));
    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${top}px`;
  }

  function refreshChartTooltip(chartId) {
    const pointer = state.chartPointers.get(chartId);
    const model = state.chartModels.get(chartId);
    if (!pointer || !model) return;
    showChartTooltip(model, nearestChartIndex(model, pointer.clientX), pointer.clientX, pointer.clientY);
  }

  function nearestChartIndex(model, clientX) {
    const canvas = $(model.canvasId);
    if (!canvas) return 0;
    const rect = canvas.getBoundingClientRect();
    const chartX = Math.max(0, Math.min(model.chartWidth, clientX - rect.left - model.padding.left));
    const position = model.points.length === 1 ? 0 : chartX / model.chartWidth * (model.points.length - 1);
    return Math.max(0, Math.min(model.points.length - 1, Math.round(position)));
  }

  function hideChartTooltip(chartId = null) {
    if (chartId && state.activeChartId !== chartId) return;
    const tooltip = $("chartTooltip");
    if (tooltip) {
      tooltip.classList.remove("is-visible");
      tooltip.setAttribute("aria-hidden", "true");
    }
    state.activeChartId = null;
  }

  function connectEvents() {
    if (!("EventSource" in window)) return;
    const events = new EventSource("/api/events");
    events.addEventListener("snapshot", (event) => {
      try {
        const payload = JSON.parse(event.data);
        renderHealth(payload.health);
        renderCurrent(payload.data);
      } catch (error) { console.warn("Invalid snapshot event", error); }
    });
    events.addEventListener("health", (event) => {
      try { renderHealth(JSON.parse(event.data).health); } catch (error) { console.warn("Invalid health event", error); }
    });
    events.onerror = () => {
      if (!state.health || state.health.status === "online") renderHealth({ status: "offline", last_error: t("system.sse_lost") });
    };
  }

  function startRefreshLoop() {
    if (state.refreshTimer) window.clearInterval(state.refreshTimer);
    state.refreshTimer = window.setInterval(() => {
      loadCurrent();
      loadHistory();
      loadControlStatus();
    }, REFRESH_INTERVAL_MS);
  }

  function bindControls() {
    document.querySelectorAll("[data-lang]").forEach((button) => button.addEventListener("click", () => {
      state.language = button.dataset.lang === "en" ? "en" : "uk";
      try { localStorage.setItem("must-power-desk-language", state.language); } catch (error) { /* ignore */ }
      applyLanguage();
    }));

    document.querySelectorAll("[data-style-choice]").forEach((button) => button.addEventListener("click", () => {
      const choice = button.dataset.styleChoice;
      if (!VALID_STYLES.includes(choice)) return;
      state.style = choice;
      try { localStorage.setItem("must-power-desk-style", state.style); } catch (error) { /* ignore */ }
      applyAppearance();
    }));

    document.querySelectorAll("[data-mode-choice]").forEach((button) => button.addEventListener("click", () => {
      const choice = button.dataset.modeChoice;
      if (!VALID_MODES.includes(choice)) return;
      state.mode = choice;
      try { localStorage.setItem("must-power-desk-mode", state.mode); } catch (error) { /* ignore */ }
      applyAppearance();
    }));

    const defaultPeriods = { "1h": "minute", "6h": "minute", "24h": "30m", "7d": "day", "30d": "day", "1y": "month", all: "month" };
    document.querySelectorAll("[data-range]").forEach((button) => button.addEventListener("click", () => {
      document.querySelectorAll("[data-range]").forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");
      state.range = button.dataset.range;
      state.period = defaultPeriods[state.range] || state.period;
      $("periodSelect").value = state.period;
      loadHistory({ refreshSummary: true });
    }));

    document.querySelectorAll("[data-outage-range]").forEach((button) => button.addEventListener("click", () => {
      document.querySelectorAll("[data-outage-range]").forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");
      state.outageRange = button.dataset.outageRange;
      loadOutages();
    }));

    $("metricSelect").addEventListener("change", (event) => {
      state.metric = event.target.value;
      renderHistory(state.history || { points: [], period: state.period });
    });
    $("periodSelect").addEventListener("change", (event) => { state.period = event.target.value; loadHistory(); });
    $("refreshButton").addEventListener("click", () => {
      loadCurrent();
      loadHistory({ refreshSummary: true });
      loadOutages();
      loadControlStatus();
      loadControlAudit();
    });

    // Safe Control bindings
    const setupBtn = $("setupControlBtn");
    if (setupBtn) setupBtn.addEventListener("click", () => openOnboardingModal(1));

    const unlockBtn = $("unlockControlBtn");
    if (unlockBtn) unlockBtn.addEventListener("click", toggleUnlock);

    const changePwdBtn = $("changePasswordBtn");
    if (changePwdBtn) changePwdBtn.addEventListener("click", openChangePasswordModal);

    // Onboarding modal bindings
    document.querySelectorAll("[data-onboarding-lang]").forEach((btn) => btn.addEventListener("click", () => {
      state.language = btn.dataset.onboardingLang === "en" ? "en" : "uk";
      try { localStorage.setItem("must-power-desk-language", state.language); } catch (error) { /* ignore */ }
      applyLanguage();
    }));
    document.querySelectorAll("[data-onboarding-style]").forEach((btn) => btn.addEventListener("click", () => {
      const choice = btn.dataset.onboardingStyle;
      if (!VALID_STYLES.includes(choice)) return;
      state.style = choice;
      try { localStorage.setItem("must-power-desk-style", state.style); } catch (error) { /* ignore */ }
      applyAppearance();
    }));
    document.querySelectorAll("[data-onboarding-mode]").forEach((btn) => btn.addEventListener("click", () => {
      const choice = btn.dataset.onboardingMode;
      if (!VALID_MODES.includes(choice)) return;
      state.mode = choice;
      try { localStorage.setItem("must-power-desk-mode", state.mode); } catch (error) { /* ignore */ }
      applyAppearance();
    }));
    if ($("onboardingNextBtn")) $("onboardingNextBtn").addEventListener("click", () => setOnboardingStep(2));
    if ($("onboardingBackBtn")) $("onboardingBackBtn").addEventListener("click", () => setOnboardingStep(1));
    if ($("onboardingSkipBtn")) $("onboardingSkipBtn").addEventListener("click", () => closeOnboardingModal({ rememberDismiss: true }));
    if ($("onboardingCloseBtn")) $("onboardingCloseBtn").addEventListener("click", () => closeOnboardingModal({ rememberDismiss: true }));
    if ($("onboardingForm")) $("onboardingForm").addEventListener("submit", submitOnboardingSetup);
    if ($("onboardingPassword")) $("onboardingPassword").addEventListener("input", updateOnboardingHint);
    if ($("onboardingPasswordConfirm")) $("onboardingPasswordConfirm").addEventListener("input", updateOnboardingHint);

    // Unlock modal bindings
    if ($("unlockCloseBtn")) $("unlockCloseBtn").addEventListener("click", closeUnlockModal);
    if ($("unlockCancelBtn")) $("unlockCancelBtn").addEventListener("click", closeUnlockModal);
    if ($("unlockForm")) $("unlockForm").addEventListener("submit", submitUnlockForm);

    // Change password modal bindings
    if ($("changePasswordCloseBtn")) $("changePasswordCloseBtn").addEventListener("click", closeChangePasswordModal);
    if ($("changePasswordCancelBtn")) $("changePasswordCancelBtn").addEventListener("click", closeChangePasswordModal);
    if ($("changePasswordForm")) $("changePasswordForm").addEventListener("submit", submitChangePasswordForm);

    // Password show/hide toggles
    document.querySelectorAll("[data-toggle-password]").forEach((btn) => btn.addEventListener("click", () => {
      const target = $(btn.dataset.togglePassword);
      if (!target) return;
      const reveal = target.type === "password";
      target.type = reveal ? "text" : "password";
      btn.textContent = t(reveal ? "auth.hide" : "auth.show");
    }));

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      if ($("controlModal") && !$("controlModal").classList.contains("hidden")) closeControlModal();
      else if ($("unlockModal") && !$("unlockModal").classList.contains("hidden")) closeUnlockModal();
      else if ($("changePasswordModal") && !$("changePasswordModal").classList.contains("hidden")) closeChangePasswordModal();
      else if ($("onboardingModal") && !$("onboardingModal").classList.contains("hidden")) closeOnboardingModal({ rememberDismiss: true });
    });

    document.querySelectorAll("[data-preset]").forEach((button) => button.addEventListener("click", () => {
      const presetKey = button.dataset.preset;
      const presets = (state.controlStatus && state.controlStatus.presets) || {};
      if (presets[presetKey]) openControlPreview(presets[presetKey], { presetName: presetKey });
    }));

    const tier1Btn = $("previewTier1Btn");
    if (tier1Btn) tier1Btn.addEventListener("click", () => openControlPreview(collectTier1Changes()));

    const tier2Btn = $("previewTier2Btn");
    if (tier2Btn) tier2Btn.addEventListener("click", () => openControlPreview(collectTier2Changes()));

    const modalClose = $("modalCloseBtn");
    const modalCancel = $("modalCancelBtn");
    if (modalClose) modalClose.addEventListener("click", closeControlModal);
    if (modalCancel) modalCancel.addEventListener("click", closeControlModal);

    const holdBtn = $("holdConfirmBtn");
    if (holdBtn) {
      holdBtn.addEventListener("pointerdown", (e) => { e.preventDefault(); startHoldConfirm(); });
      holdBtn.addEventListener("pointerup", resetHoldButton);
      holdBtn.addEventListener("pointerleave", resetHoldButton);
      holdBtn.addEventListener("pointercancel", resetHoldButton);
      holdBtn.addEventListener("keydown", (e) => {
        if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); startHoldConfirm(); }
      });
      holdBtn.addEventListener("keyup", resetHoldButton);
    }

    bindChartHover();
    window.addEventListener("resize", () => { renderChart(); renderOperationalCharts(); });
    window.addEventListener("blur", () => { hideChartTooltip(); resetHoldButton(); });
  }

  async function boot() {
    applyAppearance();
    applyLanguage();
    bindControls();
    await Promise.all([
      loadCurrent(),
      loadHistory({ refreshSummary: true }),
      loadOutages(),
      loadControlStatus(),
      loadControlAudit(),
    ]);
    connectEvents();
    startRefreshLoop();
  }

  boot();
})();
