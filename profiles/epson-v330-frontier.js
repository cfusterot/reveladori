profiles.register({
  "formato": "reveladori-perfil",
  "version_formato": 1,
  "id": "epson-v330-frontier",
  "version": "1.0",
  "escaner": "Epson V330",
  "objetivo": "Frontier",
  "descripcion": "Escaneos TIFF de la V330 (Epson Scan, gamma 2.2) calibrados frente a escaneos Frontier. Sin tope de autoexposición ni levantado de medios.",
  "gamma_escaneo": 2.2,
  "auto": "tiff",
  "alias": ["v330"],
  "color": {
    "texto": "Calibrado con 6 escaneos tuyos de la V330 frente a sus versiones Frontier: ajusta la exposición de cada foto para proteger las altas luces.",
    "R": [0.633, 0.811, 1.124],
    "kx": [-0.3, 1.5],
    "ae": [1.8, 0.75, 0.03],
    "C": [
      [0.0045, 0.0102, 0.047, 0.0741, 0.1784, 0.3415, 0.5485, 0.7722, 0.8933, 0.9561, 1.0024, 1.0487, 1.095, 1.1231, 1.1513, 1.1794, 1.2075],
      [0.0028, 0.015, 0.0784, 0.0999, 0.1586, 0.3321, 0.4864, 0.6412, 0.7766, 0.8651, 0.9772, 1.0053, 1.0335, 1.0616, 1.0897, 1.1178, 1.146],
      [-0.0206, 0.0085, 0.0249, 0.1328, 0.1554, 0.3146, 0.4919, 0.6426, 0.7768, 0.8558, 0.9103, 0.9111, 0.9623, 0.9904, 1.0185, 1.0467, 1.0748]
    ],
    "mat": [
      [0.8875, 0.0237, 0.0646],
      [0.0568, 0.8276, 0.1081],
      [0.0005, 0.3251, 0.6896]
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
