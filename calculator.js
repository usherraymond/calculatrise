
  const screen = document.getElementById('screen');
  const buttons = document.querySelectorAll('.buttons button');

  // Stocke l'expression courante affichée
  let expression = '';

  // Fonction pour mettre à jour l'écran
  function updateScreen() {
    screen.textContent = expression || '0';
  }

  // Fonction pour calculer l'expression en string
  function calculate(expr) {
    try {
      // Utilisation de eval pour les opérations de base
      return Function('"use strict";return (' + expr + ')')();
    } catch {
      return 'Erreur';
    }
  }

  // Fonction pour appliquer une fonction mathématique à la valeur actuelle
  function applyMathFunction(func) {
    try {
      let val = calculate(expression);
      let res;

      switch(func) {
        case 'sin': res = Math.sin(val); break;
        case 'cos': res = Math.cos(val); break;
        case 'tan': res = Math.tan(val); break;
        case 'square': res = val * val; break;
        case 'sqrt': res = Math.sqrt(val); break;
        case 'exp': res = Math.exp(val); break;
        default: res = val;
      }

      expression = res.toString();
      updateScreen();
    } catch {
      expression = 'Erreur';
      updateScreen();
    }
  }

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const val = button.textContent;

      if(val === '=') {
        // Calculer l'expression
        expression = calculate(expression).toString();
        updateScreen();
      } else if(val === 'C') {
        // Effacer tout
        expression = '';
        updateScreen();
      } else if(['sin','cos','tan','x²','√','exp'].includes(val)) {
        // Appliquer fonction math (à adapter si tu utilises id)
        switch(val) {
          case 'sin': applyMathFunction('sin'); break;
          case 'cos': applyMathFunction('cos'); break;
          case 'tan': applyMathFunction('tan'); break;
          case 'x²': applyMathFunction('square'); break;
          case '√': applyMathFunction('sqrt'); break;
          case 'exp': applyMathFunction('exp'); break;
        }
      } else {
        // Sinon, ajouter à l'expression
        expression += val;
        updateScreen();
      }
    });
  });


