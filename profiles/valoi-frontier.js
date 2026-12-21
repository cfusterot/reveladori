profiles.register({
  "formato": "reveladori-perfil",
  "version_formato": 1,
  "id": "valoi-frontier",
  "version": "1.0",
  "escaner": "Valoi",
  "objetivo": "Frontier",
  "descripcion": "RAW (RAF, lineal) del Valoi frente a sus escaneos Frontier. Sin levantado de medios.",
  "gamma_escaneo": 1,
  "auto": "raw",
  "alias": ["valoi"],
  "color": {
    "texto": "Calibrado con tus RAF del Valoi frente a sus escaneos Frontier: luminoso y limpio, como el laboratorio.",
    "R": [1.15, 1.35, 1.75],
    "kx": [-0.3, 1.5],
    "C": [
      [0.0637, 0.0845, 0.1013, 0.1073, 0.2848, 0.6428, 0.8393, 0.9426, 0.9867, 1.007, 1.0274, 1.0479, 1.0684, 1.089, 1.1095, 1.1301, 1.1506],
      [-0.0313, 0.0177, 0.0684, 0.122, 0.3183, 0.5975, 0.7599, 0.8924, 0.9607, 0.9927, 0.9986, 1.0008, 1.0039, 1.0072, 1.0105, 1.0139, 1.0173],
      [-0.0962, -0.0245, 0.0462, 0.115, 0.2994, 0.5082, 0.6862, 0.8405, 0.8789, 0.9121, 0.9262, 0.93, 0.93, 0.9345, 0.9345, 0.9345, 0.9345]
    ],
    "mat": [
      [1.0479, -0.021, -0.0407],
      [0.0617, 0.942, -0.0149],
      [-0.0314, 0.4091, 0.6524]
    ],
    "levantar_medios": false
  },
  "bw": {
    "texto": "Blanco y negro tipo Frontier: más contraste, negros profundos y blancos limpios.",
    "cLo": 0.9,
    "cHi": 0.55,
    "oLo": 0.015,
    "oHi": 0.985
  },
  "slide": {
    "texto": "Diapositiva: no se invierte. Se fija el punto blanco y se quita parte de la dominante; usa «Gris o blanco» sobre algo neutro para afinar."
  }
});
