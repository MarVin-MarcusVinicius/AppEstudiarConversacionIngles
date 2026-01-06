// --- LISTA COMPLETA DE DIÁLOGOS ---
const dialogues = [
  { en: "Hello! Nice to meet you.", es: "¡Hola! Encantado de conocerte." },
  { en: "What’s your name?", es: "¿Cómo te llamas?" },
  { en: "My name is Marvin.", es: "Me llamo Marvin." },
  { en: "Where are you from?", es: "¿De dónde eres?" },
  { en: "I’m from Brazil.", es: "Soy de Brasil." },
  { en: "What do you do?", es: "¿A qué te dedicas?" },
  { en: "I work in technology.", es: "Trabajo en tecnología." },
  { en: "Is this your first time here?", es: "¿Es tu primera vez aquí?" },
  { en: "Yes, it’s my first conference.", es: "Sí, es mi primera conferencia." },
  { en: "Are you enjoying the event?", es: "¿Estás disfrutando el evento?" },
  { en: "Yes, it’s very interesting.", es: "Sí, es muy interesante." },
  { en: "Which talk did you like the most?", es: "¿Qué charla te gustó más?" },
  { en: "I liked the keynote speech.", es: "Me gustó la charla principal." },
  { en: "What brings you to this conference?", es: "¿Qué te trae a esta conferencia?" },
  { en: "I’m here to learn and meet people.", es: "Estoy aquí para aprender y conocer gente." },
  { en: "How long are you staying?", es: "¿Cuánto tiempo te quedas?" },
  { en: "I’m staying for three days.", es: "Me quedo tres días." },
  { en: "Have you been here before?", es: "¿Has estado aquí antes?" },
  { en: "No, this is my first time.", es: "No, es mi primera vez." },
  { en: "What do you think about the city?", es: "¿Qué opinas de la ciudad?" },
  { en: "I really like it.", es: "Me gusta mucho." },
  { en: "Would you like a coffee?", es: "¿Te apetece un café?" },
  { en: "Yes, that would be great.", es: "Sí, sería genial." },
  { en: "Could you repeat that, please?", es: "¿Podrías repetir eso, por favor?" },
  { en: "Sorry, my English is not perfect.", es: "Perdón, mi inglés no es perfecto." },
  { en: "No problem, I understand.", es: "No hay problema, entiendo." },
  { en: "It was nice talking to you.", es: "Fue un placer hablar contigo." },
  { en: "Let’s stay in touch.", es: "Mantengamos el contacto." },
  { en: "Here is my contact information.", es: "Aquí tienes mi contacto." },
  { en: "Enjoy the rest of the conference.", es: "Disfruta el resto de la conferencia." },
  { en: "See you later!", es: "¡Nos vemos luego!" },
  { en: "Hello! It's a pleasure to be here.", es: "¡Hola! Es un placer estar aquí." },
  { en: "Good morning, brothers and sisters.", es: "Buenos días, hermanos y hermanas." },
  { en: "My name is [Your Name], and I'm blessed to be here.", es: "Mi nombre es [Tu Nombre], y estoy bendecido de estar aquí." },
  { en: "Where are you joining us from?", es: "¿Desde dónde nos acompañas?" },
  { en: "I've come from [Your City/Country].", es: "Vengo de [Tu Ciudad/País]." },
  { en: "It's wonderful to see so many familiar faces.", es: "Es maravilloso ver tantas caras conocidas." },
  { en: "Welcome to this blessed gathering.", es: "Bienvenidos a esta bendita reunión." },
  { en: "What are your thoughts on this morning's sermon?", es: "¿Qué piensas del sermón de esta mañana?" },
  { en: "I found the message very inspiring.", es: "Encontré el mensaje muy inspirador." },
  { en: "Which passage of Scripture spoke to you the most?", es: "¿Qué pasaje de las Escrituras te habló más?" },
  { en: "I was particularly moved by the reading from Psalms.", es: "Me conmovió especialmente la lectura de los Salmos." },
  { en: "How has God been working in your life recently?", es: "¿Cómo ha estado obrando Dios en tu vida últimamente?" },
  { en: "I'd love to hear your testimony.", es: "Me encantaría escuchar tu testimonio." },
  { en: "Do you have a favorite Bible verse?", es: "¿Tienes un versículo bíblico favorito?" },
  { en: "Mine is John 3:16.", es: "El mío es Juan 3:16." },
  { en: "This conference has been a true blessing.", es: "Esta conferencia ha sido una verdadera bendición." },
  { en: "Are you part of a small group or ministry?", es: "¿Formas parte de un grupo pequeño o ministerio?" },
  { en: "Yes, I serve in the youth ministry.", es: "Sí, sirvo en el ministerio de jóvenes." },
  { en: "Let's pray together about this.", es: "Oremos juntos por esto." },
  { en: "May I pray for you?", es: "¿Puedo orar por ti?" },
  { en: "Thank you, I would appreciate that.", es: "Gracias, te lo agradecería." },
  { en: "The Holy Spirit is truly present here.", es: "El Espíritu Santo está verdaderamente presente aquí." },
  { en: "I feel a great sense of peace.", es: "Siento una gran sensación de paz." },
  { en: "What does faith mean to you?", es: "¿Qué significa la fe para ti?" },
  { en: "For me, faith is trusting in God's plan.", es: "Para mí, la fe es confiar en el plan de Dios." },
  { en: "How do you practice daily devotion?", es: "¿Cómo practicas tu devocional diario?" },
  { en: "I start my day with prayer and Bible reading.", es: "Comienzo mi día con oración y lectura de la Biblia." },
  { en: "The worship music was beautiful, wasn't it?", es: "La música de adoración fue hermosa, ¿verdad?" },
  { en: "Yes, it really lifted my spirit.", es: "Sí, realmente levantó mi espíritu." },
  { en: "This is a great opportunity for fellowship.", es: "Esta es una gran oportunidad para el compañerismo." },
  { en: "Which workshop are you attending next?", es: "¿A qué taller vas a asistir ahora?" },
  { en: "I'm going to the one on evangelism.", es: "Voy al de evangelismo." },
  { en: "The speaker is very knowledgeable.", es: "El orador tiene mucho conocimiento." },
  { en: "Could you explain that point further?", es: "¿Podrías explicar ese punto más a fondo?" },
  { en: "That's a very profound insight.", es: "Esa es una perspectiva muy profunda." },
  { en: "How can we apply this in our daily lives?", es: "¿Cómo podemos aplicar esto en nuestra vida diaria?" },
  { en: "I'm taking notes to share with my church.", es: "Estoy tomando notas para compartir con mi iglesia." },
  { en: "This session has given me a lot to think about.", es: "Esta sesión me ha dado mucho en qué pensar." },
  { en: "Let's discuss this over lunch.", es: "Discutamos esto durante el almuerzo." },
  { en: "I agree with what the speaker said about grace.", es: "Estoy de acuerdo con lo que dijo el orador sobre la gracia." },
  { en: "God bless you.", es: "Dios te bendiga." },
  { en: "I will keep you in my prayers.", es: "Te mantendré en mis oraciones." },
  { en: "Stay strong in your faith.", es: "Mantente fuerte en tu fe." },
  { en: "Remember that God is always with you.", es: "Recuerda que Dios está siempre contigo." },
  { en: "You are a blessing to this community.", es: "Eres una bendición para esta comunidad." },
  { en: "Let's encourage one another.", es: "Animémonos unos a otros." },
  { en: "Praise the Lord!", es: "¡Alabado sea el Señor!" },
  { en: "Amen!", es: "¡Amén!" },
  { en: "His mercy is everlasting.", es: "Su misericordia es eterna." },
  { en: "Trust in the Lord with all your heart.", es: "Confía en el Señor con todo tu corazón." },
  { en: "It was a blessing to meet you.", es: "Fue una bendición conocerte." },
  { en: "I hope to see you at the next event.", es: "Espero verte en el próximo evento." },
  { en: "Let's exchange contact information to stay in touch.", es: "Intercambiemos información de contacto para mantenernos en comunicación." },
  { en: "Safe travels back home.", es: "Que tengas un buen viaje de regreso a casa." },
  { en: "May God's peace be with you.", es: "Que la paz de Dios sea contigo." },
  { en: "Until we meet again.", es: "Hasta que nos volvamos a encontrar." },
  { en: "Thank you for the wonderful conversation.", es: "Gracias por la maravillosa conversación." },
  { en: "Enjoy the rest of the conference.", es: "Disfruta el resto de la conferencia." },
  { en: "Go in peace to love and serve the Lord.", es: "Ve en paz para amar y servir al Señor." },
  { en: "See you at the evening service.", es: "Nos vemos en el servicio de la noche." },
  { en: "What is your favorite book of the Bible?", es: "¿Cuál es tu libro favorito de la Biblia?" },
  { en: "I find great wisdom in Proverbs.", es: "Encuentro gran sabiduría en Proverbios." },
  { en: "The story of David is very inspiring.", es: "La historia de David es muy inspiradora." },
  { en: "Have you read any good Christian books lately?", es: "¿Has leído algún buen libro cristiano últimamente?" },
  { en: "I recommend 'The Purpose Driven Life'.", es: "Recomiendo 'Una Vida con Propósito'." },
  { en: "How can I serve the community better?", es: "¿Cómo puedo servir mejor a la comunidad?" },
  { en: "Volunteering is a great way to serve.", es: "El voluntariado es una gran forma de servir." },
  { en: "Let's reflect on today's message.", es: "Reflexionemos sobre el mensaje de hoy." },
  { en: "God's love is unconditional.", es: "El amor de Dios es incondicional." },
  { en: "We are all children of God.", es: "Todos somos hijos de Dios." },
  { en: "Forgiveness is a key part of our faith.", es: "El perdón es una parte clave de nuestra fe." },
  { en: "I'm grateful for this community of believers.", es: "Estoy agradecido por esta comunidad de creyentes." },
  { en: "The fellowship here is amazing.", es: "El compañerismo aquí es increíble." },
  { en: "Do you sing in the choir?", es: "¿Cantas en el coro?" },
  { en: "No, but I enjoy listening to them.", es: "No, pero disfruto escucharlos." },
  { en: "The sermon on hope was very timely for me.", es: "El sermón sobre la esperanza fue muy oportuno para mí." },
  { en: "I needed to hear that message.", es: "Necesitaba escuchar ese mensaje." },
  { en: "Let's give thanks for all our blessings.", es: "Demos gracias por todas nuestras bendiciones." },
  { en: "I'm praying for revival in our nation.", es: "Estoy orando por un avivamiento en nuestra nación." },
  { en: "Unity in the church is so important.", es: "La unidad en la iglesia es muy importante." },
  { en: "This conference is renewing my spirit.", es: "Esta conferencia está renovando mi espíritu." },
  { en: "I feel spiritually recharged.", es: "Me siento espiritualmente recargado." },
  { en: "What was your main takeaway from the session?", es: "¿Cuál fue tu principal conclusión de la sesión?" },
  { en: "To trust God more fully.", es: "Confiar en Dios más plenamente." },
  { en: "The testimony shared was very powerful.", es: "El testimonio que se compartió fue muy poderoso." },
  { en: "It's amazing to see God's work in people's lives.", es: "Es asombroso ver la obra de Dios en la vida de las personas." },
  { en: "Can we sit together during the next talk?", es: "¿Podemos sentarnos juntos durante la próxima charla?" },
  { en: "Of course, I'd like that.", es: "Por supuesto, me gustaría." },
  { en: "Let's hold fast to our convictions.", es: "Mantengámonos firmes en nuestras convicciones." },
  { en: "The Bible is our guide for life.", es: "La Biblia es nuestra guía para la vida." },
  { en: "I'm looking forward to the closing prayer.", es: "Espero con ansias la oración de clausura." },
  { en: "This has been a spiritually enriching experience.", es: "Esta ha sido una experiencia espiritualmente enriquecedora." },
  { en: "I'm so glad I decided to come.", es: "Estoy muy contento de haber decidido venir." },
  { en: "We are saved by grace through faith.", es: "Somos salvos por gracia a través de la fe." },
  { en: "Let's walk in the light of the Lord.", es: "Caminemos a la luz del Señor." },
  { en: "The joy of the Lord is my strength.", es: "El gozo del Señor es mi fortaleza." },
  { en: "I'm here to deepen my relationship with God.", es: "Estoy aquí para profundizar mi relación con Dios." },
  { en: "This is a safe place to share our struggles.", es: "Este es un lugar seguro para compartir nuestras luchas." },
  { en: "We are all imperfect, but loved by God.", es: "Todos somos imperfectos, pero amados por Dios." },
  { en: "Hallelujah!", es: "¡Aleluya!" },
  { en: "What ministry are you passionate about?", es: "¿Qué ministerio te apasiona?" },
  { en: "I'm passionate about missions and outreach.", es: "Me apasionan las misiones y el alcance comunitario." },
  { en: "The parable of the Good Samaritan is very meaningful.", es: "La parábola del Buen Samaritano es muy significativa." },
  { en: "It teaches us about compassion.", es: "Nos enseña sobre la compasión." },
  { en: "Do you have a prayer request?", es: "¿Tienes una petición de oración?" },
  { en: "Yes, please pray for my family.", es: "Sí, por favor ora por mi familia." },
  { en: "Of course, I will.", es: "Por supuesto que lo haré." },
  { en: "Let's be doers of the word, not just hearers.", es: "Seamos hacedores de la palabra, y no tan solamente oidores." },
  { en: "Faith without works is dead.", es: "La fe sin obras está muerta." },
  { en: "I'm trying to memorize more scripture.", es: "Estoy tratando de memorizar más escrituras." },
  { en: "That's a wonderful spiritual discipline.", es: "Esa es una disciplina espiritual maravillosa." },
  { en: "The presence of God is palpable.", es: "La presencia de Dios es palpable." },
  { en: "I feel so close to God right now.", es: "Me siento tan cerca de Dios en este momento." },
  { en: "Let's worship Him in spirit and in truth.", es: "Adorémosle en espíritu y en verdad." },
  { en: "The sermon on forgiveness really challenged me.", es: "El sermón sobre el perdón realmente me desafió." },
  { en: "It's hard to forgive sometimes, but it's necessary.", es: "A veces es difícil perdonar, pero es necesario." },
  { en: "God's grace is sufficient for us.", es: "La gracia de Dios nos es suficiente." },
  { en: "I'm thankful for the cross.", es: "Estoy agradecido por la cruz." },
  { en: "Jesus paid the ultimate price for our sins.", es: "Jesús pagó el precio máximo por nuestros pecados." },
  { en: "This conference has strengthened my faith.", es: "Esta conferencia ha fortalecido mi fe." },
  { en: "I've made some wonderful new friends here.", es: "He hecho nuevos amigos maravillosos aquí." },
  { en: "Brothers and sisters in Christ.", es: "Hermanos y hermanas en Cristo." },
  { en: "The theme of this conference is very relevant.", es: "El tema de esta conferencia es muy relevante." },
  { en: "Living a Christ-centered life.", es: "Vivir una vida centrada en Cristo." },
  { en: "I'm excited to apply what I've learned.", es: "Estoy emocionado por aplicar lo que he aprendido." },
  { en: "Let's continue to grow in our faith journey.", es: "Continuemos creciendo en nuestro viaje de fe." },
  { en: "Are you attending the baptism service?", es: "¿Asistirás al servicio de bautismo?" },
  { en: "Yes, it's always a joyous occasion.", es: "Sí, siempre es una ocasión gozosa." },
  { en: "To God be the glory.", es: "A Dios sea la gloria." },
  { en: "His plans are greater than our plans.", es: "Sus planes son más grandes que nuestros planes." },
  { en: "I'm praying for guidance and wisdom.", es: "Estoy orando por guía y sabiduría." },
  { en: "The Holy Spirit guides us.", es: "El Espíritu Santo nos guía." },
  { en: "What a powerful time of worship.", es: "Qué tiempo de adoración tan poderoso." },
  { en: "I felt the Spirit move.", es: "Sentí al Espíritu moverse." },
  { en: "We should always put God first.", es: "Siempre debemos poner a Dios primero." },
  { en: "This community is like a family.", es: "Esta comunidad es como una familia." },
  { en: "I feel so welcomed here.", es: "Me siento muy bienvenido aquí." },
  { en: "Let's share the good news with everyone.", es: "Compartamos las buenas nuevas con todos." },
  { en: "The Great Commission is our mission.", es: "La Gran Comisión es nuestra misión." },
  { en: "I'm filled with hope for the future.", es: "Estoy lleno de esperanza para el futuro." },
  { en: "God is in control.", es: "Dios tiene el control." },
  { en: "Let's break bread together.", es: "Partamos el pan juntos." },
  { en: "Communion is a special time of remembrance.", es: "La comunión es un tiempo especial de recordación." },
  { en: "This experience has been unforgettable.", es: "Esta experiencia ha sido inolvidable." },
  { en: "I will cherish these moments.", es: "Atesoraré estos momentos." },
  { en: "Thank you for your fellowship.", es: "Gracias por tu compañerismo." },
  { en: "May we all be a light in the darkness.", es: "Que todos seamos una luz en la oscuridad." },
  { en: "Let your light shine before others.", es: "Deja que tu luz brille ante los demás." },
  { en: "It was an honor to worship with you.", es: "Fue un honor adorar contigo." },
  { en: "God is good, all the time.", es: "Dios es bueno, todo el tiempo." }
];

// --- LÓGICA DEL CHAT ---

const chat = document.getElementById('chat');
const userInput = document.getElementById('userInput');

let step = 0;

/* 1. Función para mostrar un mensaje en el chat */
function addMessage(enText, esText, type) {
  const div = document.createElement("div");
  div.classList.add("message", type); 
  div.innerHTML = `
    <strong>${enText}</strong>
    <div class="translation">${esText}</div>
  `;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

/* 2. Función para enviar un mensaje */
function sendMessage(textFromMic = null) {
  const text = textFromMic || userInput.value.trim();
  if (text === "") return;

  addMessage(text, "(Tu mensaje)", "user");
  userInput.value = "";

  setTimeout(() => {
    if (step < dialogues.length) {
      const reply = dialogues[step];
      addMessage(reply.en, reply.es, "bot");
      step = (step + 1) % dialogues.length;
    }
  }, 700);
}

/* 3. Función para activar el micrófono */
function startMic() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    alert("Tu navegador no soporta el reconocimiento de voz. Por favor, usa Google Chrome.");
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = "en-US";
  recognition.start();

  recognition.onstart = () => { userInput.placeholder = "Escuchando..."; };
  recognition.onend = () => { userInput.placeholder = "Escribe o habla en inglés"; };

  recognition.onresult = function(event) {
    const spokenText = event.results[0][0].transcript;
    userInput.value = spokenText;
    sendMessage(spokenText);
  };

  recognition.onerror = function(event) {
    alert("Error en el reconocimiento de voz: " + event.error);
    userInput.placeholder = "Escribe o habla en inglés";
  };
}

// --- EVENTOS ---

// Enviar mensajes con la tecla "Enter"
userInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Mensaje inicial cuando la página carga
document.addEventListener('DOMContentLoaded', () => {
  if (dialogues.length > 0) {
    setTimeout(() => {
      addMessage(dialogues[0].en, dialogues[0].es, "bot");
      step = 1;
    }, 500);
  }
});