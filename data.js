var APP_DATA = {
  "scenes": [
    {
      "id": "0-kitchen",
      "name": "Kitchen",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1376,
      "initialViewParameters": {
        "yaw": -2.3047366109158887,
        "pitch": -0.012515103525236881,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 3.072975924792688,
          "pitch": 0.12535361587774752,
          "rotation": 0,
          "target": "1-dining"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-dining",
      "name": "dining",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1376,
      "initialViewParameters": {
        "yaw": -2.9655040348993182,
        "pitch": 0.12264801454731256,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -1.9219225790449261,
          "pitch": 0.11673219291661496,
          "rotation": 0,
          "target": "0-kitchen"
        },
        {
          "yaw": 1.250953558957388,
          "pitch": 0.2842326260210495,
          "rotation": 0,
          "target": "2-hall"
        },
        {
          "yaw": 0.050280738855907,
          "pitch": 0.29726613020301684,
          "rotation": 0,
          "target": "6-living-room"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-hall",
      "name": "hall",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1376,
      "initialViewParameters": {
        "yaw": 1.6634087269016034,
        "pitch": 0.08510270397159836,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 1.3481069281266649,
          "pitch": 0.1145518172771105,
          "rotation": 4.71238898038469,
          "target": "1-dining"
        },
        {
          "yaw": 1.707870154427031,
          "pitch": 0.12325691947919815,
          "rotation": 1.5707963267948966,
          "target": "6-living-room"
        },
        {
          "yaw": 0.6892300525741604,
          "pitch": 0.032539269165605234,
          "rotation": 5.497787143782138,
          "target": "3-bath"
        },
        {
          "yaw": -1.6483518197538913,
          "pitch": 0.10026883067529724,
          "rotation": 0,
          "target": "4-office"
        },
        {
          "yaw": -3.0475675431297304,
          "pitch": 0.07258760044634904,
          "rotation": 0,
          "target": "5-bedroom"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-bath",
      "name": "bath",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1376,
      "initialViewParameters": {
        "yaw": 2.1580650135864534,
        "pitch": 0.24505858939905423,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 3.046777532346418,
          "pitch": 0.18501330018483664,
          "rotation": 0,
          "target": "2-hall"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-office",
      "name": "office",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1376,
      "initialViewParameters": {
        "yaw": 1.6010750303870545,
        "pitch": 0.2377869669794883,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 2.098864552998675,
          "pitch": 0.03523592773505513,
          "rotation": 0,
          "target": "2-hall"
        }
      ],
      "infoHotspots": [
        {
          "yaw": 1.3379762535999564,
          "pitch": -0.15785746969580572,
          "title": "Title",
          "text": "Text"
        }
      ]
    },
    {
      "id": "5-bedroom",
      "name": "bedroom",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1376,
      "initialViewParameters": {
        "yaw": 0.6375794614428152,
        "pitch": 0.027533227755519363,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": -2.566442366644388,
          "pitch": 0.11432850756330204,
          "rotation": 0,
          "target": "2-hall"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-living-room",
      "name": "living room",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1376,
      "initialViewParameters": {
        "yaw": 0.9759596225437477,
        "pitch": 0.0025030207050473763,
        "fov": 1.325599857056214
      },
      "linkHotspots": [
        {
          "yaw": 1.617261951055763,
          "pitch": 0.1051268696119827,
          "rotation": 0,
          "target": "7-living-room-2"
        },
        {
          "yaw": -0.20870274066168903,
          "pitch": 0.08467897658780288,
          "rotation": 4.71238898038469,
          "target": "2-hall"
        },
        {
          "yaw": 0.021673570824876975,
          "pitch": 0.06683062744690815,
          "rotation": 0,
          "target": "1-dining"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-living-room-2",
      "name": "living room 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1376,
      "initialViewParameters": {
        "yaw": -0.8656159080748047,
        "pitch": 0.08760572467665817,
        "fov": 1.325599857056214
      },
      "linkHotspots": [],
      "infoHotspots": []
    }
  ],
  "name": "Home test",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
