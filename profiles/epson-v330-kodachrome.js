profiles.register({
  "formato": "reveladori-perfil",
  "version_formato": 1,
  "id": "epson-v330-kodachrome",
  "version": "1.0",
  "escaner": "Epson V330",
  "objetivo": "Kodachrome",
  "pelicula": "slide",
  "descripcion": "Diapositivas Kodachrome escaneadas en la Epson (positiva en color, gamma 2.2). Sin calibrar contra un original: es un aspecto, inspirado en cómo se describe el Kodachrome y las copias de los años 70.",
  "gamma_escaneo": 2.2,
  "color": {
    "texto": "Este perfil es para diapositivas: elige Película «Diapositiva»."
  },
  "slide": {
    "texto": "Kodachrome: contraste alto, negros profundos y un poco rojizos, rojos intensos, azules profundos y verdes algo contenidos. Quita parte de la dominante y del velo de las diapositivas antiguas; afina con Temperatura o «Gris o blanco».",
    "balance": 0.85,
    "negro": 1.0,
    "curva": [
      [0.0, 0.045, 0.0943, 0.1514, 0.2168, 0.2899, 0.3693, 0.4527, 0.5375, 0.6193, 0.697, 0.7672, 0.827, 0.8767, 0.9185, 0.9553, 0.991],
      [0.0, 0.039, 0.0862, 0.1421, 0.2067, 0.2794, 0.3587, 0.4423, 0.5275, 0.6107, 0.6898, 0.7615, 0.8227, 0.8738, 0.9166, 0.9545, 0.991],
      [0.0, 0.0329, 0.0765, 0.129, 0.1903, 0.2599, 0.3363, 0.4174, 0.5005, 0.5848, 0.6655, 0.7394, 0.8036, 0.8582, 0.9052, 0.9478, 0.991]
    ],
    "mat": [
      [1.15, -0.09, -0.06],
      [-0.04, 1.07, -0.03],
      [-0.03, -0.1, 1.13]
    ],
    "sat": 1.12,
    "sh": [0.008, 0.006, -0.012],
    "hi": [0.006, 0.004, -0.012]
  }
});
