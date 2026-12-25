const businessCheck = (() => {
  const copy = {
    ka: {
      link: 'უფასო შეფასება',
      tag: 'უფასო · 4 კითხვა',
      title: 'ბიზნესის ექსპრესშეფასება',
      intro:
        'უპასუხე ოთხ კითხვას და გაიგე, რა ცვლილება შეგიძლია გამოსცადო, როგორ დანერგო ის და რით გაზომო შედეგი.',
      note: 'პასუხები მხოლოდ ამ გვერდზე რჩება. შედეგის სანახავად რეგისტრაცია არ გჭირდება.',
      back: 'უკან',
      count: (n) => 'კითხვა ' + n + ' / 4',
      ready: 'შეფასება დასრულდა',
      result: 'შენი სამოქმედო გეგმა',
      share: 'შეტყობინებაში ჩემი ოთხი პასუხიც ჩასვი',
      chat: 'მომწერე WhatsApp-ზე',
      reset: 'შეფასების თავიდან დაწყება',
      message:
        'გამარჯობა, ლუკა! OMNIA-ზე ბიზნესის ექსპრესშეფასება გავიარე. მინდა, განვიხილოთ სამოქმედო გეგმა.',
      questions: [
        ['რას სთავაზობ კლიენტებს?', 'ფიზიკურ პროდუქტს', 'მომსახურებას', 'ციფრულ პროდუქტს ან გამოწერას'],
        [
          'სად იღებ ყველაზე მეტ შეკვეთას?',
          'სოციალურ ქსელებში ან ჩატში',
          'ვებსაიტზე ან აპლიკაციაში',
          'ტელეფონით ან ადგილზე',
        ],
        [
          'რა გიქმნის ყველაზე დიდ სირთულეს?',
          'ცოტა ადამიანი მიკავშირდება',
          'ბევრი ინტერესდება, ცოტა ყიდულობს',
          'შეკვეთების დამუშავებას დიდი დრო მიაქვს',
          'კლიენტები იშვიათად ბრუნდებიან',
        ],
        [
          'რა შედეგია ახლა შენთვის ყველაზე მნიშვნელოვანი?',
          'მეტი მყიდველი',
          'თითოეული გაყიდვიდან მეტი შემოსავალი',
          'შეკვეთაზე დახარჯული დროის შემცირება',
        ],
      ],
      labels: ['რა გამოსცადო', 'როგორ დანერგო', 'როგორ გაზომო შედეგი'],
      actions: [
        [
          'აირჩიე ერთი პროდუქტი და აჩვენე, როგორ გამოიყენებს მას მყიდველი. მიუთითე ფასი და შეკვეთის ერთი მარტივი გზა.',
          'შეკვეთის დადასტურებამდე აჩვენე მყიდველს სრული ფასი, მიწოდების ღირებულება და მიღების თარიღი.',
          'ზომა, ფერი, რაოდენობა და მიწოდების მეთოდი ერთ ფორმაში გააერთიანე, რომ დეტალების დაზუსტება რამდენჯერმე აღარ მოგიწიოს.',
          'ჰკითხე მყიდველს, სურს თუ არა შეხსენება, როცა პროდუქტი გაუთავდება ან შესაბამისი აქსესუარი გამოჩნდება.',
        ],
        [
          'აღწერე ერთი კონკრეტული პრობლემა და აჩვენე, როგორ გადაჭერი ის წინა პროექტში. მიუთითე კონსულტაციის დაჯავშნის გზა.',
          'შესთავაზე კლიენტს მკაფიო პაკეტი. პირველივე შეთავაზებაში მიუთითე ფასი, ვადა და რას მიიღებს ამ ფასად.',
          'გამოაჩინე თავისუფალი დროები და მიეცი კლიენტს შესაძლებლობა, თავად აირჩიოს ვიზიტის დრო და მიიღოს დასტური.',
          'მომსახურების დასრულებისას აუხსენი კლიენტს, როდის იქნება სასარგებლო შემდეგი კონსულტაცია და შესთავაზე წინასწარ დაჯავშნა.',
        ],
        [
          'აჩვენე პროდუქტის ერთი ყველაზე სასარგებლო ფუნქცია მოკლე ვიდეოში და დაურთე საცდელი ვერსიის ბმული.',
          'აჩვენე მომხმარებელს პროდუქტის რეალური მაგალითი და მკაფიოდ აუხსენი, რა დამატებით სარგებელს მიიღებს ფასიანი ვერსიით.',
          'ავტომატურად გაუგზავნე კლიენტს წვდომის ინსტრუქცია გადახდის დადასტურებისთანავე. ჯერ ერთი პროდუქტით დაიწყე.',
          'შესთავაზე მომხმარებელს ერთი სასარგებლო შემდეგი ნაბიჯი, მაგალითად, შენახულ პროექტზე დაბრუნება ერთი დაწკაპებით.',
        ],
      ],
      channels: [
        [
          'ერთი კვირით მიამაგრე ახალი პოსტი გვერდის თავში. აღრიცხე, რამდენი ადამიანი მოგწერს ამ პოსტის ნახვის შემდეგ.',
          'მოამზადე პირველი პასუხის მოკლე შაბლონი. ერთი კვირის განმავლობაში მონიშნე, რომელი მიმოწერა დასრულდა გაყიდვით.',
          'ჩატში გამოიყენე მზა პასუხი შესაბამისი ბმულით. პირველ ათ შეკვეთაზე ჩაინიშნე, როდის დაგჭირდა პროცესში ჩართვა.',
          'მიმოწერის ბოლოს კლიენტის თანხმობით ჩაინიშნე, როდის აჯობებს მასთან ხელახლა დაკავშირება.',
        ],
        [
          'გამოსცადე ცვლილება ყველაზე ხშირად მონახულებულ გვერდზე. დაითვალე, რამდენი ვიზიტორი დაგიკავშირდება ამ გვერდიდან.',
          'დაიწყე ერთი გვერდით. აღრიცხე, რამდენი ადამიანი ხედავს შეთავაზებას და რამდენი ასრულებს შეკვეთას.',
          'თავად გაიარე შეკვეთის პროცესი ტელეფონით. პირველ ათ შეკვეთაზე მონიშნე, სად გახდა საჭირო ხელით ჩარევა.',
          'შეკვეთის დასრულების გვერდზე დაამატე ერთი ღილაკი, რომლითაც კლიენტი შემდეგ ნაბიჯს აირჩევს.',
        ],
        [
          'მიუთითე ნომერი შეთავაზებაში და ზარის ან ვიზიტისას ჰკითხე კლიენტს, საიდან გაიგო შენ შესახებ.',
          'ერთი კვირის განმავლობაში გამოიყენე შეთავაზების ერთი და იგივე მოკლე ტექსტი. ცხრილში აღრიცხე მიმართვები და გაყიდვები.',
          'მომდევნო ათი შეკვეთისთვის გამოიყენე ერთიანი ფორმა და მონიშნე, რა ინფორმაციის დაზუსტება დაგჭირდა ხელახლა.',
          'ზარის ან ვიზიტის ბოლოს კლიენტთან შეათანხმე შემდეგი კონტაქტის დრო და სასურველი გზა.',
        ],
      ],
      metrics: [
        'შეადარე მყიდველების რაოდენობა ცვლილებამდე და შემდეგ. აიღე თანაბარი პერიოდები და თითოეულში ერთი და იგივე მყიდველი მხოლოდ ერთხელ დაითვალე.',
        'გაყავი გაყიდვებიდან მიღებული თანხა გადახდილი შეკვეთების რაოდენობაზე. შეადარე საშუალო თანხა ცვლილებამდე და შემდეგ.',
        'გაზომე, რამდენ წუთს ხარჯავ თითოეულ შეკვეთაზე. შეადარე მსგავსი შეკვეთების დამუშავების საშუალო დრო ცვლილებამდე და შემდეგ.',
      ],
    },
    en: {
      link: 'Free assessment',
      tag: 'Free · 4 questions',
      title: 'Business checkup',
      intro:
        'Answer four questions to find one change to test, a way to put it into practice and a metric to track.',
      note: 'Your answers stay on this page. No sign-up required.',
      back: 'Back',
      count: (n) => 'Question ' + n + ' / 4',
      ready: 'Assessment complete',
      result: 'Your action plan',
      share: 'Include my four answers in the message',
      chat: 'Discuss on WhatsApp',
      reset: 'Start over',
      message: 'Hi Luka! I took the business checkup on OMNIA and would like to discuss my action plan.',
      questions: [
        ['What do you sell?', 'Physical products', 'Services', 'Digital products or subscriptions'],
        [
          'Where do most orders come in?',
          'Social media or messaging',
          'Website or app',
          'By phone or in person',
        ],
        [
          'What is your biggest challenge?',
          'Too few inquiries',
          'Lots of interest, few sales',
          'Orders take too long to process',
          'Customers rarely return',
        ],
        [
          'Which result matters most right now?',
          'More paying customers',
          'More revenue per sale',
          'Less time spent on each order',
        ],
      ],
      labels: ['What to test', 'How to put it into practice', 'How to measure results'],
      actions: [
        [
          'Show one product in use, list its price and give buyers one clear way to order.',
          'Show the full price, shipping fee and delivery date before asking the buyer to confirm.',
          'Collect size, color, quantity and delivery preferences in one form to cut down on follow-up messages.',
          'Let buyers opt into a reminder when they may need a refill or a matching accessory becomes available.',
        ],
        [
          'Describe one problem you solved for a client, show the outcome and add a way to book a consultation.',
          'Offer one clear package. Show the price, timeline and what the client gets in your first proposal.',
          'Show available times and let clients choose a slot and receive a confirmation automatically.',
          'At the end of an appointment, explain when a follow-up would help and offer to schedule it.',
        ],
        [
          'Show one useful feature in a short video and include a link to try the product.',
          'Show a working example and spell out what users gain by upgrading to a paid version.',
          'Send access instructions automatically after payment is confirmed. Start with one product.',
          'Give users one useful next step, such as a shortcut to reopen a saved project.',
        ],
      ],
      channels: [
        [
          'Pin the new post for a week. Count how many people message you after seeing it.',
          'Save a short first reply. For a week, tag conversations that lead to a paid order.',
          'Use a saved reply with the relevant link. For the first ten orders, note where you still need to step in.',
          'At the end of the chat, ask permission to follow up and agree on a time.',
        ],
        [
          'Test the change on your most visited page. Count how many visitors contact you from that page.',
          'Start on one page. Track how many people see the offer and how many complete an order.',
          'Try ordering on your phone. For the first ten orders, note where manual work is still needed.',
          'Add one button to the order confirmation page that lets customers choose their next step.',
        ],
        [
          'Include your phone number in the offer. Ask callers and visitors how they found you.',
          'Use the same short script for a week. Record inquiries and completed sales in a simple table.',
          'Use one form for the next ten orders. Record which details still require a follow-up.',
          'At the end of the call or visit, agree on when and how the customer would like to hear from you.',
        ],
      ],
      metrics: [
        'Compare the number of distinct paying customers over equal periods before and after the change.',
        'Divide sales revenue by the number of paid orders. Compare this average before and after the change.',
        'Time each order in minutes. Compare the average processing time for similar orders before and after the change.',
      ],
    },
    ru: {
      link: 'Бесплатная оценка',
      tag: 'Бесплатно · 4 вопроса',
      title: 'Экспресс-оценка бизнеса',
      intro:
        'Ответьте на четыре вопроса и узнайте, какое изменение стоит проверить, как его внедрить и как измерить результат.',
      note: 'Ответы остаются на этой странице. Регистрация не нужна.',
      back: 'Назад',
      count: (n) => 'Вопрос ' + n + ' / 4',
      ready: 'Оценка завершена',
      result: 'Ваш план действий',
      share: 'Добавить мои четыре ответа в сообщение',
      chat: 'Обсудить в WhatsApp',
      reset: 'Начать заново',
      message:
        'Здравствуйте, Лука! После экспресс-оценки бизнеса на сайте OMNIA хочу обсудить план действий.',
      questions: [
        [
          'Что вы предлагаете клиентам?',
          'Физические товары',
          'Услуги',
          'Цифровые продукты или подписки',
        ],
        [
          'Где вы принимаете больше всего заказов?',
          'В соцсетях или мессенджерах',
          'На сайте или в приложении',
          'По телефону или лично',
        ],
        [
          'В чём основная трудность?',
          'Мало обращений',
          'Много обращений, мало покупок',
          'Обработка заказов занимает много времени',
          'Клиенты редко возвращаются',
        ],
        [
          'Какой результат сейчас важнее всего?',
          'Больше платящих клиентов',
          'Больше выручки с каждой продажи',
          'Меньше времени на обработку заказа',
        ],
      ],
      labels: ['Что попробовать', 'Как внедрить', 'Как измерить результат'],
      actions: [
        [
          'Покажите один товар в действии, укажите цену и предложите один простой способ оформить заказ.',
          'Покажите итоговую сумму, стоимость доставки и дату получения до подтверждения заказа.',
          'Соберите размер, цвет, количество и способ доставки в одной форме, чтобы сократить переписку.',
          'Предложите покупателям подписаться на напоминание, когда товар может закончиться или появится подходящий аксессуар.',
        ],
        [
          'Опишите одну задачу клиента, покажите, как вы её решили, и добавьте ссылку для записи на консультацию.',
          'Сформируйте один пакет услуг. Сразу укажите стоимость, сроки и то, что получит клиент.',
          'Покажите свободные часы и дайте клиентам возможность выбрать время с автоматическим подтверждением записи.',
          'В конце встречи объясните, когда будет полезна следующая консультация, и предложите записаться заранее.',
        ],
        [
          'Покажите одну полезную функцию в коротком видео и добавьте ссылку на пробную версию.',
          'Покажите продукт на конкретном примере и поясните, что пользователь получит при переходе на платную версию.',
          'Автоматически отправляйте инструкции для доступа после подтверждения оплаты. Начните с одного продукта.',
          'Предложите полезный следующий шаг, например возврат к сохранённому проекту в один клик.',
        ],
      ],
      channels: [
        [
          'Закрепите новую публикацию на неделю. Посчитайте, сколько людей напишут вам после просмотра.',
          'Подготовьте короткий шаблон первого ответа. В течение недели отмечайте диалоги, которые привели к оплате.',
          'Используйте шаблон ответа со ссылкой. На первых десяти заказах отметьте, где всё ещё требуется ваше участие.',
          'В конце переписки спросите разрешения связаться повторно и согласуйте время.',
        ],
        [
          'Проверьте изменение на самой посещаемой странице. Посчитайте, сколько посетителей обратятся к вам с неё.',
          'Начните с одной страницы. Отслеживайте, сколько человек увидели предложение и сколько оформили заказ.',
          'Пройдите весь путь заказа с телефона. На первых десяти заказах отметьте, где всё ещё нужна ручная работа.',
          'На странице подтверждения заказа добавьте одну кнопку для выбора следующего шага.',
        ],
        [
          'Укажите телефон в предложении. При звонке или визите спросите, откуда клиент узнал о вас.',
          'В течение недели используйте один короткий текст предложения. Записывайте обращения и продажи в таблицу.',
          'Для следующих десяти заказов используйте одну форму. Запишите, какие данные пришлось уточнять повторно.',
          'В конце звонка или встречи согласуйте удобное для клиента время и способ следующего контакта.',
        ],
      ],
      metrics: [
        'Сравните число уникальных платящих клиентов за равные периоды до и после изменения.',
        'Разделите выручку на количество оплаченных заказов. Сравните средний чек до и после изменения.',
        'Замерьте время обработки каждого заказа в минутах. Сравните среднее время для похожих заказов до и после изменения.',
      ],
    },
  };

  const card = document.querySelector('.check-card');
  const question = card.querySelector('#check-question');
  const options = card.querySelector('#check-options');
  const back = card.querySelector('#check-back');
  const plan = card.querySelector('#check-plan');
  const share = card.querySelector('#check-share');
  const chat = card.querySelector('#check-chat');
  const answers = [];
  let step = 0;
  let t;

  function updateChat() {
    const lines = [t.message];
    if (share.checked) {
      t.questions.forEach(([prompt, ...choices], i) => {
        lines.push(prompt + ' ' + choices[answers[i]]);
      });
    }
    chat.href = 'https://wa.me/995555903073?text=' + encodeURIComponent(lines.join('\n'));
  }

  function renderPlan() {
    const [business, channel, challenge, goal] = answers;
    const advice = [t.actions[business][challenge], t.channels[channel][challenge], t.metrics[goal]];
    const list = plan.querySelector('dl');
    list.replaceChildren();
    advice.forEach((description, i) => {
      const title = document.createElement('dt');
      title.textContent = t.labels[i];
      const text = document.createElement('dd');
      text.textContent = description;
      list.append(title, text);
    });
    updateChat();
  }

  function render() {
    const done = step === t.questions.length;
    card.querySelector('#check-count').textContent = done ? t.ready : t.count(step + 1);
    card.querySelectorAll('.check-meter i').forEach((bar, i) => bar.classList.toggle('lit', i <= step));
    back.hidden = step === 0;
    options.hidden = done;
    plan.hidden = !done;
    card.querySelector('#check-note').hidden = done;
    options.replaceChildren();
    if (done) {
      question.textContent = t.result;
      renderPlan();
      return;
    }
    const [prompt, ...choices] = t.questions[step];
    question.textContent = prompt;
    choices.forEach((label, i) => {
      const button = document.createElement('button');
      button.textContent = label;
      button.setAttribute('aria-pressed', answers[step] === i);
      button.addEventListener('click', () => {
        answers[step] = i;
        goTo(step + 1);
      });
      options.append(button);
    });
  }

  function goTo(nextStep) {
    step = nextStep;
    share.checked = false;
    chat.removeAttribute('href');
    render();
    question.focus({ preventScroll: true });
    card.scrollIntoView({ block: 'start', behavior: 'instant' });
  }

  back.addEventListener('click', () => goTo(step - 1));
  share.addEventListener('change', updateChat);
  card.querySelector('#check-reset').addEventListener('click', () => {
    answers.length = 0;
    goTo(0);
  });
  return {
    translate(lang) {
      t = copy[lang];
      document.querySelectorAll('[data-check]').forEach((el) => (el.textContent = t[el.dataset.check]));
      render();
    },
  };
})();
