/* تصحيحات على أسئلة محددة — بتتطبق بعد ملف البيانات وقبل app.js */
(function () {
  var B = window.BOOK;
  if (!B || !B.items) return;
  var FIX = {
    /* تالتة إعدادي — امتحان ٢ سؤال ٢.٣: الضمير They */
    'fr-s02-q08': {
      question: "What does the underlined pronoun 'They' refer to?",
      answer: 'It refers to Basim and his friend, Ahmed.',
      answerText: 'It refers to Basim and his friend, Ahmed.',
      reason: 'الضمير They المسطر عليه هو اللي في «They always want to try new apps» بعد «Basim and his friend, Ahmed, spend a long time using their smart phones»، فبيرجع لباسم وصاحبه أحمد. وكل تكرارات They في القطعة بترجع لنفس الاتنين.',
      translation: 'الضمير They بيرجع لباسم وصاحبه أحمد، اللي بيقضوا وقت طويل على الموبايل ودايمًا عايزين يجربوا تطبيقات جديدة.',
      underFirst: true,
      needsReview: false,
      reviewWhy: ''
    },
    /* تالتة إعدادي — تدريبات: إجاباتها واضحة من الصيغة نفسها */
    'ex-s03-q17': { needsReview: false, reviewWhy: '' },
    'ex-s03-q18': { needsReview: false, reviewWhy: '' },
    'fr-s02-q05': { needsReview: false, reviewWhy: '' },
    'fr-s08-q31': { needsReview: false, reviewWhy: '' },
    'fr-s13-q01': { needsReview: false, reviewWhy: '' },
    'fr-s24-q19': { needsReview: false, reviewWhy: '' },
    'fr-s26-q21': { needsReview: false, reviewWhy: '' },
    'fr-s27-q19': { needsReview: false, reviewWhy: '' },
    'fr-s35-q21': { needsReview: false, reviewWhy: '' },
    /* أولى إعدادي — Sample Test 8 س 2.1: الكتاب مطبوع فيه a و c الاتنين support */
    'prep1-units-0258': {
      printNote: 'الاختيارين a و c مطبوعين «support» بالغلط؛ الصح b increase'
    }
  };
  var applied = 0;
  B.items.forEach(function (it) {
    if (!it || !it.id) return;
    var f = FIX[it.id];
    if (!f) return;
    for (var k in f) { if (Object.prototype.hasOwnProperty.call(f, k)) it[k] = f[k]; }
    applied++;
  });
  window.__BOOK_FIXES = applied;
})();
