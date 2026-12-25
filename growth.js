const growthCalculator = (() => {
  const language = {
    ka: {
      jump: 'შედეგი',
      heading: 'როდის ამოიღებ ინვესტიციას?',
      intro:
        'ჩაწერე შენი მონაცემები და ნახე, რა შედეგი დაგჭირდება ხარჯის დასაფარად. საწყისი რიცხვები მხოლოდ მაგალითია.',
      goal: 'ბიზნესის მიზანი',
      sales: 'მეტი გაყიდვა',
      costs: 'ნაკლები ხარჯი',
      ideas: [
        'თუ შეკვეთები მიმოწერისას იკარგება, სცადე პირდაპირი დაჯავშნა. რამდენ დამატებით გადახდილ შეკვეთას ელოდები თვეში?',
        'თუ შეკვეთები ხელით გადაგაქვს ერთი სისტემიდან მეორეში, მათი დაკავშირება შეიძლება. რა ხარჯს აირიდებ ყოველთვიურად?',
      ],
      initial: 'პროექტის ფასი (₾)',
      monthly: 'ყოველთვიური ხარჯი (₾)',
      orders: 'დამატებითი შეკვეთები თვეში',
      margin: 'ერთი შეკვეთიდან დარჩენილი თანხა (₾)',
      saving: 'ხარჯის შემცირება თვეში (₾)',
      tips: [
        'შეკვეთის ფასს გამოაკელი თვითღირებულება, მიწოდება და სხვა ცვლადი ხარჯები. რეკლამა და მომსახურება ყოველთვიურ ხარჯში ჩათვალე.',
        'ჩაწერე მხოლოდ ის თანხა, რომელსაც აღარ გადაიხდი. დაზოგილი დრო დანაზოგად მხოლოდ მაშინ ჩათვალე, თუ ხარჯიც მცირდება. ყოველთვიურ ხარჯში მიუთითე ახალი სისტემის მომსახურება.',
      ],
      restore: 'მაგალითის აღდგენა',
      payback: 'ინვესტიციის ამოღების ვადა',
      months: (n) => n + ' თვე',
      never: 'ხარჯი ვერ იფარება',
      later: '12 თვეზე მეტი',
      start: 'დასაწყისი',
      end: '12 თვე',
      net: 'თვეში დარჩენილი თანხა',
      year: 'შედეგი 12 თვეში',
      roi: 'წლიური უკუგება (ROI)',
      minimum: (x, sales) =>
        sales
          ? `ერთ წელიწადში ხარჯის დასაფარად თვეში მინიმუმ ${x} დამატებითი შეკვეთა გჭირდება.`
          : `ერთ წელიწადში ხარჯის დასაფარად თვეში მინიმუმ ${x} უნდა დაზოგო.`,
      noMargin: 'თუ შეკვეთიდან თანხა არ გრჩება, დამატებითი გაყიდვებით ხარჯს ვერ დაფარავ.',
      invalid:
        'შეამოწმე მონიშნული ველები. პროექტის ფასი უნდა იყოს დადებითი. თანხა მიუთითე 9 999 999,99 ₾-მდე, შეკვეთები კი მთელი რიცხვით 0-დან 100 000-მდე.',
      method: 'როგორ ითვლება უკუგება?',
      formula:
        'დამატებითი შეკვეთების რაოდენობას ვამრავლებთ თითო შეკვეთიდან დარჩენილ თანხაზე ან ვიყენებთ შენს დანაზოგს. ვაკლებთ პროექტის ყოველთვიურ ხარჯს. მიღებულ თანხას ვამრავლებთ 12-ზე და ვაკლებთ პროექტის ფასს. წლიური უკუგებისთვის ამ შედეგს ვყოფთ პირველი წლის მთლიან ხარჯზე და ვამრავლებთ 100-ზე. გრაფიკი აჩვენებს დაგროვილ შედეგს. ვვარაუდობთ, რომ ყოველ თვე ერთნაირი შედეგი გაქვს. ვადას სრულ თვეებამდე ვამრგვალებთ ზემოთ.',
      privacy:
        'გამოთვლა შენს მოწყობილობაზე ხდება. WhatsApp-ის შეტყობინებაში შენ მიერ შეყვანილი რიცხვები არ გადავა.',
      discuss: 'განვიხილოთ WhatsApp-ში',
      messages: [
        'გამარჯობა, ლუკა! მინდა, მეტი ვიზიტორი გახდეს ჩემი კლიენტი. განვიხილოთ, რა ცვლილებით დავიწყოთ?',
        'გამარჯობა, ლუკა! მინდა, ავტომატიზაციით შევამცირო ხარჯები. განვიხილოთ, რა პროცესით დავიწყოთ?',
      ],
    },
    en: {
      jump: 'View result',
      heading: 'When will it pay off?',
      intro:
        'Enter your own numbers to see what it would take to break even. The starting figures are examples only.',
      goal: 'Business goal',
      sales: 'More sales',
      costs: 'Lower costs',
      ideas: [
        'If buyers drop out while waiting for a reply, try direct booking. How many extra paid orders could it bring each month?',
        'If you copy orders between systems by hand, consider connecting them. What expense would that eliminate each month?',
      ],
      initial: 'Project price (₾)',
      monthly: 'Monthly project costs (₾)',
      orders: 'Extra orders per month',
      margin: 'Amount kept per order (₾)',
      saving: 'Monthly expenses avoided (₾)',
      tips: [
        'Subtract the cost of goods, delivery and other variable costs from the order price. Include extra advertising and ongoing services in monthly project costs.',
        'Only count expenses you will actually stop paying. Count time savings only if they lower your bill. Include the cost of running the new system.',
      ],
      restore: 'Reset example',
      payback: 'Time to break even',
      months: (n) => (n === 1 ? '1 month' : n + ' months'),
      never: 'No payback',
      later: 'Over 12 months',
      start: 'Start',
      end: 'Month 12',
      net: 'Monthly net benefit',
      year: 'Net result after 12 months',
      roi: 'First-year ROI',
      minimum: (x, sales) =>
        sales
          ? `To break even in a year, you need at least ${x} extra paid ${x === '1' ? 'order' : 'orders'} per month.`
          : `To break even in a year, you need to save at least ${x} per month.`,
      noMargin: 'If nothing is left from each order, more sales cannot cover the project cost.',
      invalid:
        'Check the highlighted fields. Enter a positive project price, amounts up to ₾9,999,999.99 and whole orders from 0 to 100,000.',
      method: 'How is the return calculated?',
      formula:
        'Multiply extra orders by the amount kept per order, or use monthly savings. Subtract ongoing project costs. Multiply this monthly benefit by 12 and subtract the upfront price. Divide that result by total first-year project costs and multiply by 100 for ROI. The chart shows cumulative results with constant monthly inputs. Payback rounds up to whole months.',
      privacy: 'The calculation runs on your device. Your figures are left out of the WhatsApp message.',
      discuss: 'Discuss on WhatsApp',
      messages: [
        'Hi Luka! I want to turn more visitors into customers. Can we discuss what to try first?',
        'Hi Luka! I want to cut costs through automation. Can we discuss which process to start with?',
      ],
    },
    ru: {
      jump: 'Результат',
      heading: 'Когда окупится проект?',
      intro:
        'Введите свои данные и узнайте, какой результат нужен для окупаемости. Начальные цифры приведены для примера.',
      goal: 'Цель бизнеса',
      sales: 'Больше продаж',
      costs: 'Меньше затрат',
      ideas: [
        'Если клиенты уходят, пока ждут ответа, попробуйте онлайн-запись. Сколько дополнительных оплаченных заказов вы ожидаете в месяц?',
        'Если вы вручную переносите заказы из одной системы в другую, их можно связать. Какие расходы это позволит сократить каждый месяц?',
      ],
      initial: 'Цена проекта (₾)',
      monthly: 'Расходы на проект в месяц (₾)',
      orders: 'Дополнительные заказы в месяц',
      margin: 'Остаток с одного заказа (₾)',
      saving: 'Экономия в месяц (₾)',
      tips: [
        'Вычтите из цены заказа себестоимость, доставку и другие переменные затраты. В ежемесячных расходах учтите дополнительную рекламу и обслуживание.',
        'Учитывайте только реальные сокращения расходов. Сэкономленное время учитывайте, если оно снижает затраты. Включите расходы на обслуживание новой системы.',
      ],
      restore: 'Вернуть пример',
      payback: 'Срок окупаемости',
      months: (n) => (n === 1 ? '1 месяц' : n < 5 ? n + ' месяца' : n + ' месяцев'),
      never: 'Не окупается',
      later: 'Больше 12 месяцев',
      start: 'Старт',
      end: '12 месяцев',
      net: 'Чистый эффект за месяц',
      year: 'Итог за 12 месяцев',
      roi: 'Окупаемость за год (ROI)',
      minimum: (x, sales) =>
        sales
          ? `Для окупаемости за год минимальное число дополнительных заказов в месяц — ${x}.`
          : `Для окупаемости за год нужно экономить не менее ${x} в месяц.`,
      noMargin:
        'Если с каждого заказа ничего не остаётся, дополнительные продажи не покроют расходы на проект.',
      invalid:
        'Проверьте выделенные поля. Цена проекта должна быть положительной. Суммы до 9 999 999,99 ₾, число заказов от 0 до 100 000, без дробей.',
      method: 'Как рассчитывается отдача?',
      formula:
        'Умножаем дополнительные заказы на остаток с каждого заказа или берём ежемесячную экономию. Вычитаем расходы на проект за месяц. Умножаем результат на 12 и вычитаем цену проекта. Для расчёта ROI делим итог на все затраты на проект за первый год и умножаем на 100. График показывает накопленный результат при постоянных показателях. Срок округляем вверх до целого месяца.',
      privacy: 'Расчёт выполняется на вашем устройстве. Ваши цифры не попадут в сообщение WhatsApp.',
      discuss: 'Обсудить в WhatsApp',
      messages: [
        'Здравствуйте, Лука! Хочу, чтобы больше посетителей становились клиентами. Обсудим, с чего начать?',
        'Здравствуйте, Лука! Хочу сократить расходы с помощью автоматизации. Обсудим, с какого процесса начать?',
      ],
    },
  };
  const root = document.querySelector('#growth');
  const find = (selector) => root.querySelector(selector);
  const buttons = root.querySelectorAll('.goals button');
  const fields = [...root.querySelectorAll('input')];
  let mode = 0;
  let t, number, percent;

  // Keep currency in tetri until display. Orders must be whole numbers.
  function read(input) {
    const raw = input.value
      .trim()
      .replace(/[ \u00a0\u202f]/g, '')
      .replace(',', '.');
    const orders = input.id === 'orders';
    const value = orders ? Number(raw) : Math.round(Number(raw) * 100);
    const valid =
      (orders ? /^\d+$/.test(raw) : /^\d+(\.\d{1,2})?$/.test(raw)) &&
      value <= (orders ? 100000 : 999999999) &&
      (input.id !== 'investment' || value > 0);
    input.setAttribute('aria-invalid', !valid);
    input.setAttribute('aria-describedby', valid ? 'input-tip' : 'calc-error');
    return valid ? value : NaN;
  }

  function chart(start, end) {
    const low = Math.min(start, end);
    const high = Math.max(0, end);
    const y = (value) => 90 - (80 * (value - low)) / (high - low);
    const zero = y(0);
    const line = `M0 ${y(start)} L400 ${y(end)}`;
    find('.trend').setAttribute('d', line);
    find('.area').setAttribute('d', line + ' L400 100 H0 Z');
    find('.zero').setAttribute('d', `M0 ${zero} H400`);
    find('.zero-label').style.top = zero + '%';
    const dot = find('.crossing');
    dot.hidden = end < 0;
    if (!dot.hidden) {
      dot.style.top = zero + '%';
      dot.style.left = (100 * -start) / (end - start) + '%';
    }
  }

  function calculate() {
    const data = {};
    for (const field of fields) {
      if (!field.parentElement.hidden) data[field.id] = read(field);
    }
    const invalid = Object.values(data).some(Number.isNaN);
    find('#calc-error').hidden = !invalid;
    find('#output').hidden = invalid;
    if (invalid) return;
    const { investment, running, orders, contribution, saving } = data;
    const net = (mode === 0 ? orders * contribution : saving) - running;
    const annual = 12 * net - investment;
    const costs = investment + 12 * running;
    const roi = annual / costs;
    const money = (n) => number.format(n / 100) + ' ₾';
    const period = find('#period');
    period.textContent =
      net <= 0 ? t.never : annual < 0 ? t.later : t.months(Math.ceil(investment / net));
    period.classList.toggle('long', annual < 0);
    find('#net').textContent = money(net);
    find('#annual').textContent = money(annual);
    find('#roi').textContent =
      roi !== 0 && Math.abs(roi) < 0.0005
        ? roi < 0
          ? '−0.1% < ROI < 0%'
          : '0% < ROI < 0.1%'
        : percent.format(roi);
    find('#threshold').textContent =
      mode === 1
        ? t.minimum(money(Math.ceil(costs / 12)), false)
        : contribution === 0
          ? t.noMargin
          : t.minimum(number.format(Math.ceil(costs / (12 * contribution))), true);
    chart(-investment, annual);
  }

  function setMode(index) {
    mode = index;
    buttons.forEach((b, i) => b.setAttribute('aria-pressed', i === mode));
    find('#orders').parentElement.hidden = mode === 1;
    find('#contribution').parentElement.hidden = mode === 1;
    find('#saving').parentElement.hidden = mode === 0;
    find('.idea').textContent = t.ideas[mode];
    find('.input-tip').textContent = t.tips[mode];
    find('.growth-chat').href =
      'https://wa.me/995555903073?text=' + encodeURIComponent(t.messages[mode]);
    calculate();
  }
  buttons.forEach((button, index) => (button.onclick = () => setMode(index)));
  fields.forEach((field) => {
    field.addEventListener('input', calculate);
    field.addEventListener('focus', () => field.select());
  });
  find('.restore').onclick = () => {
    fields.forEach((field) => (field.value = field.defaultValue));
    calculate();
  };
  return {
    translate(locale) {
      t = language[locale];
      number = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
      percent = new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 1 });
      root.querySelectorAll('[data-calc]').forEach((el) => (el.textContent = t[el.dataset.calc]));
      find('.goals').setAttribute('aria-label', t.goal);
      find('#calc-error').textContent = t.invalid;
      setMode(mode);
    },
  };
})();
