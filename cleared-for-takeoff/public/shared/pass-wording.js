'use strict';
/* Wording for the keepsake's designs other than the passport. Keys are the English source strings, as in i18n.js.
   - access (PASS_STYLE=access, the default): the AI Generation Access Card. "Passport" and "boarding pass" become
     "AI Access Card" / «بطاقة دخول الذكاء الاصطناعي», and the travel words of this experience go too
     ("3D traveler" becomes "3D avatar", the smart gate and the "Agentic Trip" line on the big screen).
   - boarding (PASS_STYLE=boarding): the boarding pass, "boarding pass" for "passport".
   Real passports (the border demo) are not touched: only these strings change. English follows a rule. Arabic has its
   own table, because «بطاقة» is feminine and the words around it change (تُحفظ، المحفوظة، جاهزة، حذفها …); the
   access table is the boarding table with «دخول» for «صعود», plus the travel lines. */
(function () {
  function en(s) {
    return String(s)
      .replace(/PASSPORTS/g, 'BOARDING PASSES').replace(/PASSPORT/g, 'BOARDING PASS').replace(/Agentic AI Passport/g, 'Agentic AI Boarding Pass')
      .replace(/\bPassport(?= [a-z])/g, 'Boarding pass').replace(/\bPassports\b/g, 'Boarding Passes').replace(/\bPassport\b/g, 'Boarding Pass')
      .replace(/\bpassports\b/g, 'boarding passes').replace(/\bpassport\b/g, 'boarding pass');
  }
  const NAME = 'بطاقة صعود الذكاء الاصطناعي الوكيل';
  const AR = {
    // kiosk (i18n.js keys)
    'Build your journey in under 2 minutes and take home a personalised Agentic AI Passport.': `ابنِ رحلتك في أقل من دقيقتين واحصل على ${NAME} الخاصة بك.`,
    'PASSPORT TIP': 'نصيحة لبطاقة الصعود',
    'Open a session and tap “I attended this session” to add it to your Agentic AI Passport.': `افتح جلسة واضغط «حضرت هذه الجلسة» لإضافتها إلى ${NAME}.`,
    'Attended — added to passport': 'تم الحضور — أضيفت إلى بطاقة الصعود',
    'Scanning the passport QR code opens this page on the visitor’s phone, with links to every recommended course.': 'عند مسح رمز QR على بطاقة الصعود تُفتح هذه الصفحة على هاتف الزائر، مع روابط لكل دورة موصى بها.',
    'Hello and welcome to the GDRFA booth at GITEX! I can explain Agentic AI, show you today’s sessions and demos, recommend a learning track, or create your Agentic AI Passport.': `أهلاً وسهلاً بك في جناح إقامة دبي في جيتكس! يمكنني أن أشرح لك الذكاء الاصطناعي الوكيل، وأعرض عليك جلسات اليوم والعروض، وأقترح مسار تعلّم، أو أنشئ لك ${NAME}.`,
    'You’re welcome! Enjoy the booth — and don’t forget to collect your Agentic AI Passport before you leave.': `على الرحب والسعة! استمتع بزيارة الجناح، ولا تنسَ الحصول على ${NAME} قبل مغادرتك.`,
    'Create my passport': 'أنشئ بطاقة صعودي',
    'The Agentic AI Passport is a personalised digital pass created at the end of your AI Journey. It shows your name, your photo or avatar, your recommended learning track, your level — Explorer, Practitioner or Innovator — any session you attended, and a QR code that opens your course list on your phone.': `${NAME} بطاقة رقمية شخصية تُنشأ في نهاية رحلتك في الذكاء الاصطناعي. يظهر فيها اسمك وصورتك أو شخصيتك الرمزية ومسار التعلّم الموصى به ومستواك (مستكشف أو ممارس أو مبتكر) وأي جلسة حضرتها، ورمز QR يفتح قائمة دوراتك على هاتفك.`,
    'Your name and photo stay on this kiosk and are cleared on reset. It is a keepsake, not an official document.': 'يبقى اسمك وصورتك على هذا الجهاز ويُمسحان عند إعادة الضبط. البطاقة تذكار، وليست وثيقة رسمية.',
    'Your passport is saved with GDRFA for {d} days so the QR code opens it again on your phone, and you can delete it there at any time. It is a keepsake, not an official document.': 'تُحفظ بطاقة صعودك لدى إقامة دبي لمدة {d} يوماً ليفتحها رمز QR مرة أخرى على هاتفك، ويمكنك حذفها من هناك في أي وقت. البطاقة تذكار، وليست وثيقة رسمية.',
    'If you tick “Save my passport”, GDRFA keeps it for {d} days so the QR code opens it again on your phone, and you can delete it there at any time. Otherwise your name and photo stay on this kiosk and are cleared on reset. It is a keepsake, not an official document.': 'إذا اخترت «احفظ بطاقة صعودي»، تحتفظ بها إقامة دبي لمدة {d} يوماً ليفتحها رمز QR مرة أخرى على هاتفك، ويمكنك حذفها من هناك في أي وقت. وإلا يبقى اسمك وصورتك على هذا الجهاز ويُمسحان عند إعادة الضبط. البطاقة تذكار، وليست وثيقة رسمية.',
    'View my passport': 'عرض بطاقة صعودي',
    'After creating your passport, tap “Show on Big Screen” to see an 8-second welcome animation with your avatar, your name and your learning track. You will always be asked to confirm first, because it may be visible to people nearby.': 'بعد إنشاء بطاقة صعودك، اضغط «اعرض على الشاشة الكبيرة» لمشاهدة رسوم ترحيبية مدتها 8 ثوانٍ تتضمن شخصيتك الرمزية واسمك ومسار تعلّمك. سنطلب منك التأكيد أولاً دائماً، لأنها قد تكون مرئية لمن حولك.',
    'When you create your Agentic AI Passport, it is saved with GDRFA so its QR code keeps working': `عند إنشاء ${NAME}، تُحفظ لدى إقامة دبي ليبقى رمز QR الخاص بها فعّالاً`,
    'Your name, email and photo stay in this kiosk’s memory unless you tick “Save my passport” when you create it': 'يبقى اسمك وبريدك الإلكتروني وصورتك في ذاكرة هذا الجهاز ما لم تختر «احفظ بطاقة صعودي» عند إنشائها',
    'A saved passport (name, email, organization, passport image and learning journey) is kept by GDRFA for {d} days so its QR code keeps working; the GDRFA booth team can see it, and you can delete it at any time from your phone': 'تحتفظ إقامة دبي ببطاقة الصعود المحفوظة (الاسم والبريد الإلكتروني والجهة وصورة البطاقة ورحلة التعلّم) لمدة {d} يوماً ليبقى رمز QR فعّالاً، ويمكن لفريق جناح إقامة دبي الاطلاع عليها، ويمكنك حذفها في أي وقت من هاتفك',
    'Create your personalised AI Journey and Passport': 'إنشاء رحلتك الشخصية وبطاقة صعودك',
    'Passport': 'بطاقة الصعود',
    'Create My Agentic AI Passport': `أنشئ ${NAME}`,
    'Edit passport': 'تعديل بطاقة الصعود',
    'Create Your Agentic AI Passport': `أنشئ ${NAME}`,
    'Your passport is saved so its QR code keeps working': 'تُحفظ بطاقة صعودك ليبقى رمز QR الخاص بها فعّالاً',
    'Save my passport so I can open it again later': 'احفظ بطاقة صعودي لأتمكن من فتحها لاحقاً',
    'your passport is saved with GDRFA as described above, and this kiosk forgets you on reset.': 'تُحفظ بطاقة صعودك لدى إقامة دبي كما هو موضح أعلاه، وينسى هذا الجهاز بياناتك عند إعادة الضبط.',
    'unless you tick “Save my passport”, your name, email and photo stay in this kiosk’s memory only and are cleared on reset or after {s} seconds of inactivity.': 'ما لم تختر «احفظ بطاقة صعودي»، يبقى اسمك وبريدك الإلكتروني وصورتك في ذاكرة هذا الجهاز فقط وتُمسح عند إعادة الضبط أو بعد {s} ثانية من عدم النشاط.',
    'Your email is never printed on the passport or included in the QR code.': 'لا يُطبع بريدك الإلكتروني على بطاقة الصعود ولا يُضمَّن في رمز QR أبداً.',
    'Generate Passport': 'أنشئ بطاقة الصعود',
    'processed on this device; saved only as part of your passport, if you choose to save it': 'تُعالَج على هذا الجهاز، ولا تُحفظ إلا ضمن بطاقة صعودك إذا اخترت حفظها',
    'the image stays on this device unless you save your passport.': 'وتبقى الصورة على هذا الجهاز ما لم تحفظ بطاقة صعودك.',
    'Created by AI from your photo. Shown on your passport and, only if you confirm, on the big screen.': 'أنشأه الذكاء الاصطناعي من صورتك. يظهر على بطاقة صعودك، وعلى الشاشة الكبيرة فقط إذا أكدت ذلك.',
    'Shown on your passport and, only if you confirm, on the big screen.': 'تظهر على بطاقة صعودك، وعلى الشاشة الكبيرة فقط إذا أكدت ذلك.',
    'Issuing your digital passport…': 'نُصدر بطاقة صعودك الرقمية…',
    'Please agree to save your passport to create it.': 'يُرجى الموافقة على حفظ بطاقة صعودك لإنشائها.',
    'GDRFA keeps your name, email, organization, passport image (with your photo or avatar) and learning journey for {d} days, and the GDRFA booth team can see them. You can delete them at any time from your passport page on your phone.': 'تحتفظ إقامة دبي باسمك وبريدك الإلكتروني وجهتك وصورة بطاقة صعودك (مع صورتك أو شخصيتك الرمزية) ورحلة تعلّمك لمدة {d} يوماً، ويمكن لفريق جناح إقامة دبي الاطلاع عليها. ويمكنك حذفها في أي وقت من صفحة بطاقة صعودك على هاتفك.',
    'Your saved passport was deleted.': 'حُذفت بطاقة صعودك المحفوظة.',
    'Your passport couldn’t be saved. The QR code still opens your courses.': 'تعذّر حفظ بطاقة صعودك. ما زال رمز QR يفتح دوراتك.',
    'Your Agentic AI Passport: {n}, {t}, {l} level': `${NAME}: {n}، {t}، مستوى {l}`,
    'Scan to keep your passport': 'امسح الرمز للاحتفاظ ببطاقة صعودك',
    'Opens your saved passport and courses on your phone. Bookmark the page or save the image to come back any time.': 'يفتح بطاقة صعودك المحفوظة ودوراتك على هاتفك. احفظ الصفحة في المفضلة أو احفظ الصورة للعودة إليها في أي وقت.',
    'QR code that opens your saved passport': 'رمز QR يفتح بطاقة صعودك المحفوظة',
    'Your passport couldn’t be saved, but this code still opens your course list on your phone.': 'تعذّر حفظ بطاقة صعودك، لكن هذا الرمز ما زال يفتح قائمة دوراتك على هاتفك.',
    'Passport no. {n}': 'رقم بطاقة الصعود {n}',
    'Passport ready': 'بطاقة الصعود جاهزة',
    'Your Agentic AI Passport for {t} at {l} level. Download it, preview the QR destination or see yourself on the big screen.': `${NAME} الخاصة بك لمسار {t} بمستوى {l}. نزّلها، أو عاين وجهة رمز QR، أو شاهد نفسك على الشاشة الكبيرة.`,
    'Download Passport': 'نزّل بطاقة الصعود',
    'Passport saved as a PNG image.': 'حُفظت بطاقة الصعود كصورة PNG.',
    'Answer three quick questions about your role, experience and interests. Cleared for Takeoff will build a personalised roadmap — then create your Agentic AI Passport and see yourself on the big screen.': `أجب عن ثلاثة أسئلة سريعة عن دورك وخبرتك واهتماماتك. سيبني لك «جاهزون للإقلاع» خارطة طريق شخصية، ثم أنشئ ${NAME} وشاهد نفسك على الشاشة الكبيرة.`,
    'Add your name and a photo or avatar to get a downloadable passport with a personalised QR code.': 'أضف اسمك وصورة أو شخصية رمزية للحصول على بطاقة صعود قابلة للتنزيل برمز QR شخصي.',
    'Create Passport': 'أنشئ بطاقة الصعود',
    'Session added to your Agentic AI Passport.': `أضيفت الجلسة إلى ${NAME}.`,
    'Session removed from your passport.': 'أزيلت الجلسة من بطاقة صعودك.',
    'Thank you! Your passport is ready on your phone. Ready for the next visitor.': 'شكراً لك! بطاقة صعودك جاهزة على هاتفك. جاهزون للزائر التالي.',
    'Saving your passport…': 'نحفظ بطاقة صعودك…',
    'What is the Agentic AI Passport?': `ما هي ${NAME}؟`,
    'Your passport to the future of AI': 'بطاقة صعودك إلى مستقبل الذكاء الاصطناعي',
    'Your own Agentic AI Passport': `${NAME} الخاصة بك`,
    // strings that refer to the pass without naming it (the Arabic agrees with «بطاقة»)
    'You can download it as an image and see yourself welcomed on the big screen.': 'يمكنك تنزيلها كصورة ومشاهدة ترحيب خاص بك على الشاشة الكبيرة.',
    'saved until {d}': 'محفوظة حتى {d}',
    'Saved with GDRFA · scan the QR code to keep it on your phone · you can delete it there': 'محفوظة لدى إقامة دبي · امسح رمز QR للاحتفاظ بها على هاتفك · يمكنك حذفها من هناك',
    'Keepsake · kept in this kiosk’s memory only · cleared on reset': 'تذكار · محفوظة في ذاكرة هذا الجهاز فقط · تُمسح عند إعادة الضبط',
    // phone page (journey.js keys)
    'This journey link is incomplete. Scan the QR code on your passport again, or visit the GDRFA booth.': 'رابط الرحلة غير مكتمل. امسح رمز QR على بطاقة صعودك مرة أخرى، أو زُر جناح إقامة دبي.',
    'Opening your saved passport…': 'نفتح بطاقة صعودك المحفوظة…',
    'Your saved passport is no longer available (it was deleted or has expired). Your courses are below.': 'بطاقة صعودك المحفوظة لم تعد متاحة (حُذفت أو انتهت مدتها). دوراتك أدناه.',
    'This link doesn’t match a saved passport. Your courses are below.': 'هذا الرابط لا يطابق بطاقة صعود محفوظة. دوراتك أدناه.',
    'Your saved passport couldn’t be opened right now. Your courses are below; try again later.': 'تعذّر فتح بطاقة صعودك المحفوظة الآن. دوراتك أدناه، وحاول مرة أخرى لاحقاً.',
    'Agentic AI Passport · {r}': `${NAME} · {r}`,
    'Your passport and learning journey from the GDRFA booth at GITEX 2026.': 'بطاقة صعودك ورحلة تعلّمك من جناح إقامة دبي في جيتكس 2026.',
    'Agentic AI Passport for {n}: {t}, {l} level': `${NAME} لـ{n}: {t}، مستوى {l}`,
    'Save passport image': 'احفظ صورة بطاقة الصعود',
    'My Agentic AI Passport': `${NAME} الخاصة بي`,
    'The passport image couldn’t be loaded. Your journey is below.': 'تعذّر تحميل صورة بطاقة الصعود. رحلتك أدناه.',
    'bookmark it or add it to your home screen to open your passport any time until {d}.': 'احفظها في المفضلة أو أضفها إلى الشاشة الرئيسية لفتح بطاقة صعودك في أي وقت حتى {d}.',
    'GDRFA keeps your name, email, organization, passport image and learning journey until {d}, then deletes them automatically. You can delete them now instead.': 'تحتفظ إقامة دبي باسمك وبريدك الإلكتروني وجهتك وصورة بطاقة صعودك ورحلة تعلّمك حتى {d}، ثم تحذفها تلقائياً. ويمكنك حذفها الآن بدلاً من ذلك.',
    'Delete my saved passport': 'احذف بطاقة صعودي المحفوظة',
    'Delete your saved passport? Your name, email, organization, passport image and journey will be removed from GDRFA’s server. This can’t be undone.': 'هل تريد حذف بطاقة صعودك المحفوظة؟ سيُزال اسمك وبريدك الإلكتروني وجهتك وصورة بطاقة صعودك ورحلتك من خادم إقامة دبي، ولا يمكن التراجع عن ذلك.',
    'Your saved passport was deleted. Your course list stays available from this link.': 'حُذفت بطاقة صعودك المحفوظة. تبقى قائمة دوراتك متاحة من هذا الرابط.',
    'Only someone with your QR code or this link can open your saved passport — keep it to yourself.': 'لا يستطيع فتح بطاقة صعودك المحفوظة إلا من لديه رمز QR أو هذا الرابط، فاحتفظ به لنفسك.',
    '{n}’s Agentic AI Passport': `${NAME} — {n}`
  };
  /* booth content (content.js / content-ar.js): the strings about the keepsake, by their text in each language */
  const CONTENT_EN = [
    'Your passport is saved securely with GDRFA so its QR code keeps working, and the kiosk clears itself for the next visitor',
    'A take-home passport with a QR code to your courses',
    'Collect your Agentic AI Passport before you leave'
  ];
  const CONTENT_AR = {
    'يُحفظ جوازك بأمان لدى إقامة دبي ليبقى رمز QR الخاص به فعّالاً، ويمسح الجهاز بياناتك للزائر التالي': 'تُحفظ بطاقة صعودك بأمان لدى إقامة دبي ليبقى رمز QR الخاص بها فعّالاً، ويمسح الجهاز بياناتك للزائر التالي',
    'جواز تأخذه معك برمز QR يقودك إلى دوراتك': 'بطاقة صعود تأخذها معك برمز QR يقودك إلى دوراتك',
    'احصل على جواز الذكاء الاصطناعي الوكيل قبل مغادرتك': `احصل على ${NAME} قبل مغادرتك`
  };
  /* ---------- access card ---------- */
  const NAME_ACCESS = 'بطاقة دخول الذكاء الاصطناعي';
  const ACCESS_EXACT = { // English lines rewritten whole, not by rule
    'Opening the smart gate…': 'Activating your access card…',
    'Proudly Signed for My Agentic Trip with GDRFA': 'Proudly an AI Generation Member with GDRFA'
  };
  function enAccess(s) {
    const k = String(s);
    if (Object.prototype.hasOwnProperty.call(ACCESS_EXACT, k)) return ACCESS_EXACT[k];
    return k
      .replace(/Agentic AI Passport/g, 'AI Access Card').replace(/PASSPORTS/g, 'ACCESS CARDS').replace(/PASSPORT/g, 'ACCESS CARD')
      .replace(/\b([Aa]) (passport|Passport)\b/g, '$1n $2')
      .replace(/\bPassport(?= [a-z])/g, 'Access card').replace(/\bPassports\b/g, 'Access Cards').replace(/\bPassport\b/g, 'Access Card')
      .replace(/\bpassports\b/g, 'access cards').replace(/\bpassport\b/g, 'access card')
      .replace(/AI 3D Traveler avatar/g, 'AI 3D avatar').replace(/3D traveler of the future/g, '3D avatar')
      .replace(/3D Traveler/g, '3D Avatar').replace(/3D traveler/g, '3D avatar');
  }
  const toAccessAr = v => String(v).split(NAME).join(NAME_ACCESS).split('بطاقة صعود').join('بطاقة دخول').split('بطاقة الصعود').join('بطاقة الدخول');
  const AVATAR_AR = 'الشخصية الرمزية ثلاثية الأبعاد';
  const AR_ACCESS = {
    ...Object.fromEntries(Object.entries(AR).map(([k, v]) => [k, toAccessAr(v)])),
    // the AI avatar and the big screen, without the traveller, the smart gate and the trip
    'AI 3D Traveler': AVATAR_AR,
    'Your 3D traveler': 'شخصيتك ثلاثية الأبعاد',
    'Rendering your 3D traveler…': 'نُنشئ شخصيتك ثلاثية الأبعاد…',
    'Create my 3D traveler': 'أنشئ شخصيتي ثلاثية الأبعاد',
    'Opening the smart gate…': 'نفعّل بطاقة دخولك…',
    'Take a selfie and AI turns you into a 3D traveler of the future. Tap “Start camera”; your browser will ask for permission.': 'التقط صورة ذاتية ليحوّلك الذكاء الاصطناعي إلى شخصية رمزية ثلاثية الأبعاد. اضغط «شغّل الكاميرا»، وسيطلب منك المتصفح الإذن.',
    'If you choose the AI 3D Traveler avatar and tap “Create my 3D traveler”, your photo is sent to an external AI service to create it. Neither the service nor this kiosk keeps the photo': `إذا اخترت ${AVATAR_AR} وضغطت «أنشئ شخصيتي ثلاثية الأبعاد»، تُرسل صورتك إلى خدمة ذكاء اصطناعي خارجية لإنشائها، ولا تحتفظ الخدمة ولا هذا الجهاز بالصورة`,
    'If you choose the AI 3D Traveler, your photo is sent to an external AI service only when you tap “Create my 3D traveler”, and is not kept there.': `إذا اخترت ${AVATAR_AR}، لا تُرسل صورتك إلى خدمة الذكاء الاصطناعي الخارجية إلا عندما تضغط «أنشئ شخصيتي ثلاثية الأبعاد»، ولا تُحفظ هناك.`,
    'When you tap “Create my 3D traveler”, your photo is used only to create your 3D avatar. It is not kept by that service, and this kiosk clears it for the next visitor.': 'عندما تضغط «أنشئ شخصيتي ثلاثية الأبعاد»، تُستخدم صورتك فقط لإنشاء شخصيتك ثلاثية الأبعاد. لا تحتفظ بها تلك الخدمة، ويمسحها هذا الجهاز للزائر التالي.',
    'Your 3D traveler could not be created. Please try again.': 'تعذّر إنشاء شخصيتك ثلاثية الأبعاد. يُرجى المحاولة مرة أخرى.',
    'Your 3D traveler is ready.': 'شخصيتك ثلاثية الأبعاد جاهزة.',
    'Your 3D traveler is ready — open the AI 3D Traveler tab to use it.': `شخصيتك ثلاثية الأبعاد جاهزة، افتح تبويب «${AVATAR_AR}» لاستخدامها.`,
    'Proudly Signed for My Agentic Trip with GDRFA': 'بكل فخر، عضو في جيل الذكاء الاصطناعي مع إقامة دبي'
  };
  const CONTENT_AR_ACCESS = Object.fromEntries(Object.entries(CONTENT_AR).map(([k, v]) => [k, toAccessAr(v)]));

  const VARIANTS = {
    boarding: { en, AR, CONTENT_AR },
    access: { en: enAccess, AR: AR_ACCESS, CONTENT_AR: CONTENT_AR_ACCESS }
  };
  /* rewrite the keepsake's content strings in place (exact matches only, so the border demo's real passports stay as they are) */
  function patchContent(obj, lang, variant = 'boarding') {
    const v = VARIANTS[variant]; if (!v) return obj;
    const map = lang === 'ar' ? v.CONTENT_AR : Object.fromEntries(CONTENT_EN.map(x => [x, v.en(x)]));
    const walk = o => {
      if (Array.isArray(o)) o.forEach((val, i) => { if (typeof val === 'string') { if (map[val]) o[i] = map[val]; } else if (val && typeof val === 'object') walk(val); });
      else if (o && typeof o === 'object') Object.keys(o).forEach(k => { const val = o[k]; if (typeof val === 'string') { if (map[val]) o[k] = map[val]; } else if (val && typeof val === 'object') walk(val); });
    };
    walk(obj); return obj;
  }
  /* the text for an English key in a design: Arabic from its table (falling back to `translated`), English by its rule */
  function word(variant, key, lang, translated) {
    const v = VARIANTS[variant];
    if (!v) return translated;
    if (lang === 'ar') return Object.prototype.hasOwnProperty.call(v.AR, key) ? v.AR[key] : translated;
    return v.en(key);
  }
  const boarding = (key, lang, translated) => word('boarding', key, lang, translated);
  const PASS_WORDING = { en, enAccess, AR, AR_ACCESS, CONTENT_EN, CONTENT_AR, CONTENT_AR_ACCESS, VARIANTS, patchContent, word, boarding, NAME, NAME_ACCESS };
  if (typeof module === 'object' && module.exports) module.exports = PASS_WORDING;
  else {
    window.PASS_WORDING = PASS_WORDING;
    /* the kiosk: I18N.tr follows I18N.variant ('access' or 'boarding' switch the wording); app.js picks up I18N.tr after this file */
    const I18N = window.I18N;
    if (I18N && !I18N.variantReady) {
      I18N.variant = null; I18N.variantReady = true;
      I18N.tr = function (s, vars) {
        const key = String(s == null ? '' : s), ar = I18N.lang === 'ar' && Object.prototype.hasOwnProperty.call(I18N.AR, key) ? I18N.AR[key] : key;
        let out = I18N.variant && VARIANTS[I18N.variant] ? word(I18N.variant, key, I18N.lang, ar) : ar;
        if (vars) out = out.replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined && vars[k] !== null ? String(vars[k]) : m));
        return out;
      };
    }
  }
})();
