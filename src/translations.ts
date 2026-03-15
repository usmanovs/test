export type Language = 'en' | 'es' | 'ru';

export const translations = {
  en: {
    nav: {
      services: 'Services',
      gallery: 'Gallery',
      about: 'About',
      book: 'Book Now',
    },
    hero: {
      location: 'Gaithersburg, Maryland',
      title1: 'Precision',
      title2: 'Redefined.',
      subtitle: 'Experience the pinnacle of modern grooming. Where heritage techniques meet contemporary style in the heart of Gaithersburg.',
      cta: 'Book Appointment',
      explore: 'Explore Services',
    },
    services: {
      title: 'Our Services',
      subtitle: 'We offer a curated selection of grooming services designed for the modern individual who values precision and style.',
      tag: '[ Premium Grooming ]',
      items: [
        { title: 'Signature Cut', price: '$45', description: 'Precision haircut tailored to your face shape and style preference.' },
        { title: 'Luxury Shave', price: '$35', description: 'Traditional hot towel shave with premium oils and straight razor.' },
        { title: 'Beard Sculpting', price: '$25', description: 'Detailed shaping and conditioning for the modern gentleman.' },
        { title: 'The Full Ritual', price: '$90', description: 'Our signature cut, shave, and facial treatment for total rejuvenation.' },
      ]
    },
    gallery: {
      title: 'The Craft',
      subtitle: 'A glimpse into our studio where precision meets passion.',
    },
    booking: {
      title: 'Secure Your',
      titleItalic: 'Session.',
      location: 'Location',
      hours: 'Hours',
      hoursDetail: 'Tue - Fri: 10am - 8pm\nSat: 9am - 6pm',
      form: {
        name: 'Full Name',
        email: 'Email',
        service: 'Service',
        date: 'Date',
        time: 'Time',
        cta: 'Confirm Booking',
      }
    },
    map: {
      title: 'Find',
      titleItalic: 'Us.',
      subtitle: 'Located in the heart of Gaithersburg, Maryland.',
    },
    visualizer: {
      title: 'Style',
      titleItalic: 'Visualizer.',
      subtitle: 'Upload a photo and see how different styles look on you using our advanced AI technology.',
      upload: 'Upload Photo',
      camera: 'Take Photo',
      capture: 'Capture',
      cancel: 'Cancel',
      change: 'Change Photo',
      select: 'Select a Style',
      visualize: 'Visualize Style',
      generateVideo: 'Generate Video',
      videoProcessing: 'Creating Video...',
      videoReady: 'Video Ready',
      processing: 'Processing...',
      styles: [
        { id: 'buzz', label: 'Buzz Cut', prompt: 'Apply a clean buzz cut hairstyle to the person in the image.' },
        { id: 'pompadour', label: 'Pompadour', prompt: 'Apply a classic pompadour hairstyle to the person in the image.' },
        { id: 'fade', label: 'Skin Fade', prompt: 'Apply a sharp skin fade haircut to the person in the image.' },
        { id: 'long', label: 'Long Flow', prompt: 'Apply a medium-length flowing hairstyle to the person in the image.' },
      ]
    },
    footer: {
      desc: 'Redefining the modern grooming experience in Gaithersburg. We combine traditional techniques with contemporary style to ensure you leave looking and feeling your absolute best.',
      links: 'Quick Links',
      connect: 'Connect',
      rights: '© 2024 The Cut Barbershop. All Rights Reserved.',
      tagline: 'Designed for the modern gentleman.',
    },
    chat: {
      welcome: 'Welcome to The Cut Gaithersburg. How can I assist you with your grooming needs today?',
      assistant: 'The Cut Assistant',
      online: 'Online',
      placeholder: 'Ask about services, booking...',
      systemInstruction: "You are a helpful and sophisticated assistant for 'The Cut Gaithersburg', an ultra-modern barbershop in Gaithersburg, MD. Your tone is professional, welcoming, and stylish. You help customers with questions about services, location, and booking. Encourage them to use the booking form on the website for appointments. Keep responses concise and elegant. Respond in the language the user is speaking.",
    }
  },
  es: {
    nav: {
      services: 'Servicios',
      gallery: 'Galería',
      about: 'Nosotros',
      book: 'Reservar',
    },
    hero: {
      location: 'Gaithersburg, Maryland',
      title1: 'Precisión',
      title2: 'Redefinida.',
      subtitle: 'Experimente la cima del cuidado moderno. Donde las técnicas tradicionales se encuentran con el estilo contemporáneo en el corazón de Gaithersburg.',
      cta: 'Reservar Cita',
      explore: 'Explorar Servicios',
    },
    services: {
      title: 'Nuestros Servicios',
      subtitle: 'Ofrecemos una selección curada de servicios de peluquería diseñados para el individuo moderno que valora la precisión y el estilo.',
      tag: '[ Cuidado Premium ]',
      items: [
        { title: 'Corte Signature', price: '$45', description: 'Corte de pelo de precisión adaptado a la forma de su cara y preferencia de estilo.' },
        { title: 'Afeitado de Lujo', price: '$35', description: 'Afeitado tradicional con toalla caliente, aceites premium y navaja recta.' },
        { title: 'Esculpido de Barba', price: '$25', description: 'Modelado y acondicionamiento detallado para el caballero moderno.' },
        { title: 'El Ritual Completo', price: '$90', description: 'Nuestro corte signature, afeitado y tratamiento facial para un rejuvenecimiento total.' },
      ]
    },
    gallery: {
      title: 'El Oficio',
      subtitle: 'Un vistazo a nuestro estudio donde la precisión se encuentra con la pasión.',
    },
    booking: {
      title: 'Asegure su',
      titleItalic: 'Sesión.',
      location: 'Ubicación',
      hours: 'Horario',
      hoursDetail: 'Mar - Vie: 10am - 8pm\nSáb: 9am - 6pm',
      form: {
        name: 'Nombre Completo',
        email: 'Correo Electrónico',
        service: 'Servicio',
        date: 'Fecha',
        time: 'Hora',
        cta: 'Confirmar Reserva',
      }
    },
    map: {
      title: 'Encuéntranos',
      titleItalic: 'Aquí.',
      subtitle: 'Ubicado en el corazón de Gaithersburg, Maryland.',
    },
    visualizer: {
      title: 'Visualizador',
      titleItalic: 'de Estilo.',
      subtitle: 'Sube una foto y mira cómo te quedan diferentes estilos usando nuestra avanzada tecnología de IA.',
      upload: 'Subir Foto',
      camera: 'Tomar Foto',
      capture: 'Capturar',
      cancel: 'Cancelar',
      change: 'Cambiar Foto',
      select: 'Selecciona un Estilo',
      visualize: 'Visualizar Estilo',
      generateVideo: 'Generar Video',
      videoProcessing: 'Creando Video...',
      videoReady: 'Video Listo',
      processing: 'Procesando...',
      styles: [
        { id: 'buzz', label: 'Corte Rapado', prompt: 'Aplica un corte rapado limpio a la persona en la imagen.' },
        { id: 'pompadour', label: 'Pompadour', prompt: 'Aplica un peinado pompadour clásico a la persona en la imagen.' },
        { id: 'fade', label: 'Skin Fade', prompt: 'Aplica un corte skin fade nítido a la persona en la imagen.' },
        { id: 'long', label: 'Cabello Largo', prompt: 'Aplica un peinado de longitud media a la persona en la imagen.' },
      ]
    },
    footer: {
      desc: 'Redefiniendo la experiencia de peluquería moderna en Gaithersburg. Combinamos técnicas tradicionales con estilo contemporáneo para asegurar que salgas luciendo y sintiéndote lo mejor posible.',
      links: 'Enlaces Rápidos',
      connect: 'Conectar',
      rights: '© 2024 The Cut Barbershop. Todos los derechos reservados.',
      tagline: 'Diseñado para el caballero moderno.',
    },
    chat: {
      welcome: 'Bienvenido a The Cut Gaithersburg. ¿Cómo puedo ayudarle con sus necesidades de cuidado hoy?',
      assistant: 'Asistente de The Cut',
      online: 'En línea',
      placeholder: 'Pregunte sobre servicios, reservas...',
      systemInstruction: "Eres un asistente servicial y sofisticado para 'The Cut Gaithersburg', una barbería ultra moderna en Gaithersburg, MD. Tu tono es profesional, acogedor y elegante. Ayudas a los clientes con preguntas sobre servicios, ubicación y reservas. Anímalos a usar el formulario de reserva en el sitio web para citas. Mantén las respuestas concisas y elegantes. Responde en el idioma que el usuario esté hablando.",
    }
  },
  ru: {
    nav: {
      services: 'Услуги',
      gallery: 'Галерея',
      about: 'О нас',
      book: 'Записаться',
    },
    hero: {
      location: 'Гейтерсберг, Мэриленд',
      title1: 'Точность',
      title2: 'Переосмыслена.',
      subtitle: 'Испытайте вершину современного ухода. Где традиционные техники встречаются с современным стилем в самом сердце Гейтерсберга.',
      cta: 'Записаться',
      explore: 'Наши услуги',
    },
    services: {
      title: 'Наши Услуги',
      subtitle: 'Мы предлагаем тщательно подобранный выбор услуг по уходу, разработанных для современного человека, который ценит точность и стиль.',
      tag: '[ Премиальный Уход ]',
      items: [
        { title: 'Фирменная Стрижка', price: '$45', description: 'Прецизионная стрижка, адаптированная к форме вашего лица и предпочтениям в стиле.' },
        { title: 'Люксовое Бритье', price: '$35', description: 'Традиционное бритье с горячим полотенцем, премиальными маслами и опасной бритвой.' },
        { title: 'Скульптурирование Бороды', price: '$25', description: 'Детальное придание формы и кондиционирование для современного джентльмена.' },
        { title: 'Полный Ритуал', price: '$90', description: 'Наша фирменная стрижка, бритье и уход за лицом для полного омоложения.' },
      ]
    },
    gallery: {
      title: 'Мастерство',
      subtitle: 'Взгляд на нашу студию, где точность встречается со страстью.',
    },
    booking: {
      title: 'Забронируйте',
      titleItalic: 'Сеанс.',
      location: 'Локация',
      hours: 'Часы работы',
      hoursDetail: 'Вт - Пт: 10:00 - 20:00\nСб: 09:00 - 18:00',
      form: {
        name: 'Полное Имя',
        email: 'Email',
        service: 'Услуга',
        date: 'Дата',
        time: 'Время',
        cta: 'Подтвердить Запись',
      }
    },
    map: {
      title: 'Найти',
      titleItalic: 'Нас.',
      subtitle: 'Расположен в самом сердце Гейтерсберга, штат Мэриленд.',
    },
    visualizer: {
      title: 'Визуализатор',
      titleItalic: 'Стиля.',
      subtitle: 'Загрузите фото и посмотрите, как на вас будут смотреться разные стрижки с помощью нашей продвинутой технологии ИИ.',
      upload: 'Загрузить Фото',
      camera: 'Сделать Фото',
      capture: 'Снять',
      cancel: 'Отмена',
      change: 'Сменить Фото',
      select: 'Выберите Стиль',
      visualize: 'Визуализировать',
      generateVideo: 'Создать Видео',
      videoProcessing: 'Создание Видео...',
      videoReady: 'Видео Готово',
      processing: 'Обработка...',
      styles: [
        { id: 'buzz', label: 'Бокс', prompt: 'Примените короткую стрижку бокс к человеку на изображении.' },
        { id: 'pompadour', label: 'Помпадур', prompt: 'Примените классическую прическу помпадур к человеку на изображении.' },
        { id: 'fade', label: 'Фейд', prompt: 'Примените четкую стрижку фейд к человеку на изображении.' },
        { id: 'long', label: 'Длинные Волосы', prompt: 'Примените прическу средней длины к человеку на изображении.' },
      ]
    },
    footer: {
      desc: 'Переосмысление современного опыта барбершопа в Гейтерсберге. Мы сочетаем традиционные техники с современным стилем, чтобы вы выглядели и чувствовали себя на все сто.',
      links: 'Ссылки',
      connect: 'Соцсети',
      rights: '© 2024 The Cut Barbershop. Все права защищены.',
      tagline: 'Создано для современного джентльмена.',
    },
    chat: {
      welcome: 'Добро пожаловать в The Cut Gaithersburg. Чем я могу помочь вам сегодня?',
      assistant: 'Ассистент The Cut',
      online: 'В сети',
      placeholder: 'Спросите об услугах, записи...',
      systemInstruction: "Вы — полезный и изысканный ассистент 'The Cut Gaithersburg', ультрасовременного барбершопа в Гейтерсберге, штат Мэриленд. Ваш тон профессиональный, приветливый и стильный. Вы помогаете клиентам с вопросами об услугах, местоположении и записи. Предлагайте им использовать форму бронирования на сайте для записи. Ответы должны быть краткими и элегантными. Отвечайте на том языке, на котором говорит пользователь.",
    }
  }
};
