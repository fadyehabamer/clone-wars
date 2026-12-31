import type { Text } from '../i18n/lang'
import antiques from '../assets/photos/antiques.webp'
import balloons from '../assets/photos/balloons.webp'
import barber from '../assets/photos/barber.webp'
import icecream from '../assets/photos/icecream.webp'
import kiosk from '../assets/photos/kiosk.webp'
import microbus from '../assets/photos/microbus.webp'
import oranges from '../assets/photos/oranges.webp'

export const LINKS = {
  official: 'https://www.instapay.eg/',
  ios: 'https://apps.apple.com/eg/app/instapay-egypt/id1592108795',
  android: 'https://play.google.com/store/apps/details?id=com.egyptianbanks.instapay',
  code: 'https://github.com/fadyehabamer/clone-wars',
}

/** What the hero transfer can be for. */
export const reasons: { id: string; label: Text; to: Text; amount: number }[] = [
  { id: 'lunch', label: { ar: 'غدا', en: 'Lunch' }, to: { ar: 'نور', en: 'Nour' }, amount: 180 },
  { id: 'gameya', label: { ar: 'جمعية', en: "Gam'eya" }, to: { ar: 'طنط سهير', en: 'Tant Soheir' }, amount: 2000 },
  { id: 'eidiya', label: { ar: 'عيدية', en: 'Eidiya' }, to: { ar: 'يوسف', en: 'Youssef' }, amount: 500 },
  { id: 'rent', label: { ar: 'إيجار', en: 'Rent' }, to: { ar: 'صاحب البيت', en: 'The landlord' }, amount: 6500 },
]

/** The five destinations, with the steps published on instapay.eg. */
export const ways: { id: string; name: Text; sample: string; need: Text; steps: Text[] }[] = [
  {
    id: 'mobile',
    name: { ar: 'رقم موبايل', en: 'Mobile number' },
    sample: '010 0000 0000',
    need: { ar: 'رقمه المربوط بإنستاباي', en: 'Their number, if it is on InstaPay' },
    steps: [
      { ar: 'اختار إرسال نقود، وبعدها رقم الهاتف', en: 'Choose Send money, then Mobile number' },
      { ar: 'اختار علامة الحساب البنكي', en: 'Pick the account icon' },
      { ar: 'اكتب الرقم والمبلغ', en: 'Enter the number and the amount' },
      { ar: 'راجع البيانات وأكد بالـ IPN PIN', en: 'Check the details and confirm with your IPN PIN' },
    ],
  },
  {
    id: 'ipa',
    name: { ar: 'عنوان دفع', en: 'Payment address' },
    sample: 'nour@instapay',
    need: { ar: 'عنوان الدفع اللحظي بتاعه (IPA)', en: 'Their Instant Payment Address (IPA)' },
    steps: [
      { ar: 'اختار إرسال نقود، وبعدها عنوان الدفع', en: 'Choose Send money, then Payment address' },
      { ar: 'اكتب العنوان والمبلغ', en: 'Enter the address and the amount' },
      { ar: 'راجع البيانات وأكد بالـ IPN PIN', en: 'Check the details and confirm with your IPN PIN' },
    ],
  },
  {
    id: 'wallet',
    name: { ar: 'محفظة موبايل', en: 'Mobile wallet' },
    sample: '011 0000 0000',
    need: { ar: 'الرقم اللي عليه المحفظة', en: 'The number the wallet is on' },
    steps: [
      { ar: 'اختار إرسال نقود، وبعدها رقم الهاتف', en: 'Choose Send money, then Mobile number' },
      { ar: 'اختار علامة المحفظة', en: 'Pick the wallet icon' },
      { ar: 'اكتب الرقم والمبلغ', en: 'Enter the number and the amount' },
      { ar: 'راجع البيانات وأكد بالـ IPN PIN', en: 'Check the details and confirm with your IPN PIN' },
    ],
  },
  {
    id: 'account',
    name: { ar: 'حساب بنكي', en: 'Bank account' },
    sample: 'EG00 0000 0000 0000',
    need: { ar: 'البنك واسمه ورقم الحساب أو الـ IBAN', en: 'Their bank, name, and account number or IBAN' },
    steps: [
      { ar: 'اختار إرسال نقود، وبعدها حساب بنكي', en: 'Choose Send money, then Bank account' },
      { ar: 'اختار البنك، ورقم حساب أو IBAN', en: 'Pick the bank, then account number or IBAN' },
      { ar: 'اكتب الرقم واسم المستلم والمبلغ', en: "Enter the number, the receiver's name and the amount" },
      { ar: 'راجع البيانات وأكد بالـ IPN PIN', en: 'Check the details and confirm with your IPN PIN' },
    ],
  },
  {
    id: 'card',
    name: { ar: 'رقم كارت', en: 'Card number' },
    sample: '0000 0000 0000 0000',
    need: { ar: 'رقم الكارت والاسم اللي عليه', en: 'The card number and the name on it' },
    steps: [
      { ar: 'اختار إرسال نقود، وبعدها بطاقة', en: 'Choose Send money, then Any card' },
      { ar: 'اكتب رقم الكارت والاسم والمبلغ', en: 'Enter the card number, the name and the amount' },
      { ar: 'راجع البيانات وأكد بالـ IPN PIN', en: 'Check the details and confirm with your IPN PIN' },
    ],
  },
]

/** Everyday payments. Amounts are examples. `wide` photos take two thirds of a row. */
export const scenes: { id: string; photo: string; wide?: boolean; label: Text; alt: Text; amount: number }[] = [
  {
    id: 'microbus',
    photo: microbus,
    wide: true,
    label: { ar: 'أجرة الميكروباص', en: 'The microbus fare' },
    alt: { ar: 'ميكروباص أبيض ماشي على شريط الترام في إسكندرية', en: 'A white microbus on the tram tracks in Alexandria' },
    amount: 10,
  },
  {
    id: 'kiosk',
    photo: kiosk,
    label: { ar: 'حاجات من الكشك', en: 'A few things from the kiosk' },
    alt: { ar: 'كشك في القاهرة رفوفه مليانة شرايط كاسيت', en: 'A Cairo kiosk with shelves full of cassette tapes' },
    amount: 85,
  },
  {
    id: 'icecream',
    photo: icecream,
    label: { ar: 'آيس كريم على البحر', en: 'Ice cream by the sea' },
    alt: { ar: 'راجل واقف جنب عربية آيس كريم زرقا على البحر', en: 'A man beside a bright blue ice cream cart at the seafront' },
    amount: 25,
  },
  {
    id: 'oranges',
    photo: oranges,
    label: { ar: 'اتنين كيلو برتقان', en: 'Two kilos of oranges' },
    alt: { ar: 'عربية خشب عليها هرمين برتقان بالليل', en: 'Two pyramids of oranges on a wooden cart at night' },
    amount: 60,
  },
  {
    id: 'barber',
    photo: barber,
    label: { ar: 'حلاقة', en: 'A haircut' },
    alt: { ar: 'محل حلاقة قديم، صورة أبيض وأسود', en: 'An old barber shop, in black and white' },
    amount: 150,
  },
  {
    id: 'balloons',
    photo: balloons,
    label: { ar: 'بلالين عيد الميلاد', en: 'Birthday balloons' },
    alt: { ar: 'بياع ماسك بلالين ملونة في الشارع', en: 'A street seller holding a bunch of coloured balloons' },
    amount: 120,
  },
  {
    id: 'antiques',
    photo: antiques,
    wide: true,
    label: { ar: 'تحفة من خان الخليلي', en: 'An antique from Khan el-Khalili' },
    alt: { ar: 'راجل بيزق عربية خشب قدام محل أنتيكات', en: 'A man pushing a wooden cart past an antiques shop' },
    amount: 4500,
  },
]

export const friends: Text[] = [
  { ar: 'نور', en: 'Nour' },
  { ar: 'عمر', en: 'Omar' },
  { ar: 'مريم', en: 'Mariam' },
  { ar: 'يوسف', en: 'Youssef' },
  { ar: 'سلمى', en: 'Salma' },
  { ar: 'حسن', en: 'Hassan' },
  { ar: 'فريدة', en: 'Farida' },
]

export const bills: { id: string; name: Text; amount: number }[] = [
  { id: 'power', name: { ar: 'الكهربا', en: 'Electricity' }, amount: 640 },
  { id: 'internet', name: { ar: 'النت', en: 'Internet' }, amount: 480 },
  { id: 'gas', name: { ar: 'الغاز', en: 'Gas' }, amount: 135 },
  { id: 'water', name: { ar: 'الميه', en: 'Water' }, amount: 170 },
  { id: 'mobile', name: { ar: 'الموبايل', en: 'Mobile' }, amount: 260 },
  { id: 'topup', name: { ar: 'شحن رصيد', en: 'Top-up' }, amount: 50 },
]

/** The three states published on instapay.eg. */
export const states: { id: 'arrived' | 'pending' | 'rejected'; name: Text; body: Text }[] = [
  {
    id: 'arrived',
    name: { ar: 'ناجحة', en: 'Successful' },
    body: { ar: 'المبلغ نزل في حساب المستلم. خلاص كده.', en: 'The amount is in their account. You are done.' },
  },
  {
    id: 'pending',
    name: { ar: 'قيد التنفيذ', en: 'Pending' },
    body: {
      ar: 'التحويل عند بنك المستلم ولسه ما ردش. الحالة هتتحدث لناجحة أو مرفوضة، فاستنى قبل ما تبعت تاني.',
      en: 'Their bank has the transfer and has not answered yet. It will change to successful or rejected, so wait before sending again.',
    },
  },
  {
    id: 'rejected',
    name: { ar: 'مرفوضة', en: 'Rejected' },
    body: {
      ar: 'التحويل ما تمش والمبلغ بيرجع لحسابك لوحده. ممكن ياخد كام دقيقة.',
      en: 'It did not go through, and the amount returns to your account by itself. It can take a few minutes.',
    },
  },
]

export const messages: { from: Text; body: Text; scam: boolean; why: Text }[] = [
  {
    from: { ar: 'رقم غريب', en: 'Unknown number' },
    body: {
      ar: 'مبروك! ليك تحويل بـ 5,000 جنيه. ابعت الـ PIN عشان نضيفه لحسابك.',
      en: 'Congratulations! You have a transfer of EGP 5,000. Send your PIN so we can add it to your account.',
    },
    scam: true,
    why: {
      ar: 'الفلوس بتوصل لوحدها. أي حد يطلب الـ PIN عايز ياخد، مش يدّي.',
      en: 'Money arrives by itself. Anyone asking for your PIN wants to take, not give.',
    },
  },
  {
    from: { ar: 'زميلك في الشغل', en: 'A colleague' },
    body: {
      ar: 'ابعتلي عنوان الدفع بتاعك عشان أحولك نصيبي في الهدية.',
      en: 'Send me your payment address so I can pay you my share of the gift.',
    },
    scam: false,
    why: {
      ar: 'العنوان معمول عشان تديه للناس يبعتولك. مش بيسحب من حسابك حاجة.',
      en: 'The address exists to be shared so people can pay you. It cannot take money out.',
    },
  },
  {
    from: { ar: 'مشتري من النت', en: 'An online buyer' },
    body: {
      ar: 'حولتلك خلاص، دي صورة التحويل. ابعت الحاجة مع المندوب دلوقتي.',
      en: 'Paid already, here is a screenshot. Hand the item to the courier now.',
    },
    scam: true,
    why: {
      ar: 'الصورة سهل تتفبرك. افتح حسابك وشوف المبلغ نزل ولا لأ قبل ما تسلّم.',
      en: 'A screenshot is easy to fake. Open your account and see the money before you hand anything over.',
    },
  },
  {
    from: { ar: 'إشعار من التطبيق', en: 'A notification in the app' },
    body: {
      ar: 'نور طلبت منك 240 جنيه، نصيبك في عشا امبارح.',
      en: "Nour is asking you for EGP 240, your share of last night's dinner.",
    },
    scam: false,
    why: {
      ar: 'لو كنت معاهم فعلاً، أكد. بس افتكر إن التأكيد بيدفع، فأي طلب من حد ما تعرفوش ارفضه.',
      en: 'If you were there, confirm it. Remember that confirming pays, so reject a request from anyone you do not know.',
    },
  },
  {
    from: { ar: 'واحد بيقول إنه من البنك', en: 'Someone who says they are from your bank' },
    body: {
      ar: 'حسابك هيتوقف النهارده. قولي الكود اللي جالك في رسالة عشان نحدّث بياناتك.',
      en: 'Your account will be suspended today. Read me the code you just got by text so we can update your details.',
    },
    scam: true,
    why: {
      ar: 'البنك مش بيطلب الكود في التليفون. اقفل، وكلّم الرقم المكتوب على ضهر الكارت.',
      en: 'Your bank does not ask for codes over the phone. Hang up and call the number on the back of your card.',
    },
  },
]

export const steps: { title: Text; body: Text }[] = [
  {
    title: { ar: 'نزّل التطبيق', en: 'Get the app' },
    body: { ar: 'من App Store أو Google Play، ومن هناك بس.', en: 'From the App Store or Google Play, and nowhere else.' },
  },
  {
    title: { ar: 'سجّل برقمك', en: 'Register your number' },
    body: { ar: 'استخدم رقم الموبايل المسجّل عند بنكك.', en: 'Use the mobile number your bank has for you.' },
  },
  {
    title: { ar: 'ضيف حسابك', en: 'Add your account' },
    body: {
      ar: 'ولو عندك أكتر من بنك، ضيفهم كلهم واختار الحساب الأساسي للاستلام.',
      en: 'If you use more than one bank, add them all and pick the default for receiving.',
    },
  },
  {
    title: { ar: 'ابعت', en: 'Send' },
    body: { ar: 'راجع الاسم والمبلغ، وأكد بالـ IPN PIN.', en: 'Check the name and the amount, then confirm with your IPN PIN.' },
  },
]

export const questions: { q: Text; a: Text }[] = [
  {
    q: { ar: 'يعني إيه عنوان دفع لحظي (IPA)؟', en: 'What is an Instant Payment Address (IPA)?' },
    a: {
      ar: 'اسم مبسط لحسابك بالشكل ده: name@instapay. بتستلم عليه بدل ما تشارك رقم حسابك البنكي.',
      en: 'A simple name for your account, in the form name@instapay. You receive on it instead of sharing your account number.',
    },
  },
  {
    q: { ar: 'عندي أكتر من حساب، الفلوس هتنزل فين؟', en: 'I have several accounts. Where does money land?' },
    a: {
      ar: 'لو حد بعتلك على رقم موبايلك، المبلغ بينزل في الحساب الأساسي اللي اخترته من إدارة الحسابات.',
      en: 'When someone sends to your mobile number, it lands in the default account you chose in account management.',
    },
  },
  {
    q: { ar: 'ينفع أبعت بالليل أو في الإجازات؟', en: 'Can I send at night or on a holiday?' },
    a: { ar: 'أيوه. الخدمة شغالة 24 ساعة، 7 أيام في الأسبوع.', en: 'Yes. The service runs 24 hours a day, 7 days a week.' },
  },
  {
    q: { ar: 'اللي هبعتله لازم يكون عنده إنستاباي؟', en: 'Does the other person need InstaPay?' },
    a: {
      ar: 'لأ. تقدر تبعت لحساب بنكي أو محفظة أو كارت. بس لو هتبعت على عنوان دفع، أو على رقم موبايل لحساب بنكي، لازم يكون مسجّل.',
      en: 'No. You can send to a bank account, a wallet or a card. They do need it if you send to a payment address, or to a mobile number linked to a bank account.',
    },
  },
  {
    q: { ar: 'الاستلام عليه رسوم؟', en: 'Is there a fee to receive?' },
    a: { ar: 'لأ. الرسوم على اللي بيبعت بس.', en: 'No. Only the sender pays a fee.' },
  },
]

export const credits = [
  ['Ice cream and balloon seller in Egypt, 2017.jpg', 'Walaa shabeb', 'CC BY-SA 4.0'],
  ['Microbus driver alex.jpg', 'Wael.kenawey', 'CC BY-SA 4.0'],
  ['Cassettes at a Cairo Kiosk.jpg', 'Simongandrew', 'CC BY-SA 4.0'],
  ['01 Wiki loves Africa 2017 Egypt Metwally 08.jpg', 'Metwallyphotos', 'CC BY-SA 4.0'],
  ['Flickr - Gaspa - Cairo, piramidi di arance.jpg', 'Francesco Gasparetti', 'CC BY 2.0'],
  ['The barber shop.jpg', 'Mohamed Eldor', 'CC BY-SA 4.0'],
  ['Balloon boy.jpg', 'Hesham Ebaid', 'CC BY-SA 4.0'],
  ['DSC01001-1-2-1-2.jpg', 'Sherif Louis Kamel', 'CC BY-SA 4.0'],
].map(([file, author, licence]) => ({
  author,
  licence,
  source: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(' ', '_'))}`,
  licenceUrl: `https://creativecommons.org/licenses/${licence.includes('SA') ? 'by-sa' : 'by'}/${licence.slice(-3)}`,
}))
