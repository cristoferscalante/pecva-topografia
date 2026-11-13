---
title: "Topografía para Estudios de Inundación y Modelación HEC-RAS"
excerpt: "Levantamientos topobatimétricos, secciones transversales de ríos y modelos digitales de terreno para estudios hidráulicos y de amenaza por inundación."
category: "Hidráulica"
author: "Equipo PECVA"
publishedAt: "2026-11-13"
readTime: "9 min"
image: "/images/blog/topografia-para-estudios-de-inundacion-y-modelacion-hidraulica-hec-ras.webp"
seoDescription: "Topografía y batimetría para estudios de inundación, socavación y modelación hidráulica 1D/2D en HEC-RAS e Iber en Colombia. Cotice con Consorcio PECVA."
keywords:
  - topografia para estudios de inundacion
  - secciones transversales rios hec ras
  - levantamiento topobatimetrico modelacion hidraulica
  - topografia rondas hidricas car corporaciones
  - batimetria y topografia de cauces colombia
  - pecva topografia
relatedServiceSlugs:
  - batimetria
  - fotogrametria-con-drones
  - levantamiento-planimetrico-altimetrico
---

En Colombia, la variabilidad climática asociada al fenómeno de La Niña y las intensas lluvias torrenciales en cuencas andinas y llanuras aluviales hacen que la gestión del riesgo hidrológico sea un requisito legal y técnico ineludible. Tanto el **Decreto 1807 de 2014** (compilado en el **Decreto 1077 de 2015**) para planes de ordenamiento territorial y licencias urbanísticas, como las exigencias de las Corporaciones Autónomas Regionales (**CAR, CVC, Cornare, Corantioquia, Cortolima, Cormacarena, CDMB**, entre otras) y la **ANLA**, obligan a desarrollar estudios detallados de amenaza y riesgo por inundación, acotamiento de rondas hídricas y diseños de obras de ocupación de cauce.

Sin embargo, ningún modelo matemático hidrodinámico en **HEC-RAS (1D/2D)**, **Iber** o **TUFLOW** puede predecir con fiabilidad hasta dónde llegará la lámina de agua para períodos de retorno de $T_r = 10, 25, 50\text{ o } 100\text{ años}$ si la geometría base del cauce y sus llanuras de inundación es imprecisa. En el **Consorcio PECVA** ejecutamos **levantamientos topobatimétricos integrados de alta resolución**, diseñados específicamente para alimentar modelos hidráulicos unidimensionales y bidimensionales sin errores de empalme ni vacíos de información bajo el agua.

---

## 1. ¿Por Qué la Topografía Convencional o los Modelos Satelitales Gratuitos No Sirven para HEC-RAS?

Un error frecuente en estudios preliminares es intentar modelar inundaciones utilizando modelos digitales de elevación satelitales globales (como SRTM de $30\text{ m}$ o ALOS PALSAR de $12.5\text{ m}$) o realizar únicamente fotogrametría con drones sin medición subacuática. Esto genera tres fallas críticas que llevan al rechazo inmediato del estudio por parte de la autoridad ambiental o la interventoría:

1. **Ceguera Bajo la Lámina de Agua**: Ni las cámaras fotogramétricas ni el LiDAR topográfico convencional (infrarrojo cercano de $905\text{ nm}$) penetran el agua turbia de los ríos colombianos. Si no se mide el fondo real del cauce (la cubeta hidráulica activa), el modelo asume que el espejo de agua es el fondo del río, subestimando la capacidad de transporte del canal principal y generando manchas de inundación irreales.
2. **Resolución Insuficiente en Diques, Jarillones y Obras de Arte**: Un jarillón de protección de $2.5\text{ metros}$ de corona o un muro de gaviones desaparece por completo en un modelo satelital de baja resolución, alterando drásticamente la dirección del desbordamiento en simulaciones 2D.
3. **Falta de Geometría de Puentes, Box-Culverts y Alcantarillas**: El remanso hidráulico causado por la obstrucción de estribos, pilas de puentes y cabezotes de alcantarillas es el principal detonante de inundaciones aguas arriba; su geometría interna (cota batea, clave, gálibo y luces libres) debe levantarse con **Estación Total**.

---

## 2. Metodología Topobatimétrica Integrada de Consorcio PECVA

Para entregar un **Modelo Digital del Terreno Continuo (Topobatimétrico)** listo para simulación hidrodinámica, en **Consorcio PECVA** integramos cuatro tecnologías complementarias amarradas a una misma red geodésica oficial **MAGNA-SIRGAS (CTM12)** y nivelación geométrica ortométrica.

### 1. Secciones Transversales Batimétricas y Vadeo del Cauce Mojado
Dependiendo del caudal, la profundidad y la velocidad de la corriente del río o quebrada, aplicamos dos métodos de captura subacuática:
* **Cauces Profundos o Navegables (Ríos Magdalena, Cauca, Meta, Sinú, Atrato, embalses y ciénagas)**: Empleamos **ecosondas hidrográficas monohaz o multihaz** montadas en embarcaciones o vehículos autónomos de superficie (**USV / drones acuáticos**), sincronizadas al milisegundo con receptores **GNSS RTK** para obtener cotas continuas del lecho fluvial con precisión de $\pm 2\text{ a } 5\text{ cm}$.
* **Quebradas de Montaña y Ríos Vadeables**: Ejecutamos el levantamiento directo de secciones transversales cada $10, 20\text{ o } 50\text{ metros}$ (según la sinuosidad y pendiente longitudinal del cauce) empleando **Estación Total Electrónica y bastones GNSS RTK con compensación de inclinación IMU**, capturando con detalle el **thalweg** (línea de máxima profundidad), barras de grava, pozas, controles hidráulicos de roca, pies de talud y bordes superiores de banca llena (*bankfull*).

### 2. Fotogrametría con Drones RTK / LiDAR en Llanuras de Inundación
En las terrazas aluviales y zonas urbanas o agrícolas adyacentes al cauce (donde el agua se desborda en crecientes de $50\text{ y } 100\text{ años}$), realizamos vuelos con **drones RTK o sensores LiDAR UAV**:
* Generamos un **Modelo Digital de Terreno (MDT)** depurado de vegetación y edificaciones con resolución espacial de $5\text{ a } 10\text{ cm/píxel}$, ideal para construir la malla computacional (*2D Flow Area Mesh*) en **HEC-RAS 2D** o **Iber**.
* Entregamos un **Ortomosaico RGB de alta resolución** ($2\text{ a } 5\text{ cm/píxel}$) que permite al ingeniero hidráulico fotointerpretar y zonificar con exactitud los **coeficientes de rugosidad de Manning ($n$)** según la cobertura real del suelo (pastos limpios, rastrojo alto, bosque de galería, zonas pavimentadas o lecho pedregoso).

### 3. Levantamiento Detallado de Estructuras Hidráulicas y Ocupaciones de Cauce
Toda estructura transversal o longitudinal dentro del tramo de estudio es medida minuciosamente con **Estación Total sin prisma y Nivel de Precisión**:
* **Puentes Vehiculares y Peatonales**: Cotas de rasante del tablero, cota inferior de vigas (gálibo libre), geometría y ancho de pilas/pilotes dentro del cauce, cotas de estribos y aletas.
* **Box-Culverts, Alcantarillas y Vertederos**: Diámetros, número de celdas, cotas de batea de entrada y salida, longitud del conducto y estado de sedimentación.
* **Obras de Protección Marginal**: Espolones, diques, jarillones, muros en concreto ciclópeo, gaviones y hexápodos.

---

## 3. Especificaciones Técnicas según el Tipo de Estudio Hidráulico

| Tipo de Estudio / Trámite en Colombia | Separación Típica de Secciones en Cauce | Franja de Llanura de Inundación (Dron/LiDAR) | Entregables Específicos PECVA |
| :--- | :--- | :--- | :--- |
| **Permiso de Ocupación de Cauce (Puentes, Descargas, Cruces)** | Cada $10\text{ a } 20\text{ m}$ ($200\text{ m}$ aguas arriba y abajo) | $100\text{ a } 200\text{ m}$ a cada margen | Secciones en `.DWG`, geometría de estructura y perfil del *thalweg* |
| **Acotamiento de Rondas Hídricas (Guía MinAmbiente / CAR)** | Cada $25\text{ a } 50\text{ m}$ en zonas rectas; $15\text{ m}$ en curvas | $200\text{ a } 500\text{ m}$ a cada margen | Superficie TIN fusionada (Topobatimetría), Ortofoto y GDB ANLA/IGAC |
| **Estudios de Riesgo por Inundación (Decreto 1807 / POT)** | Cada $20\text{ a } 30\text{ m}$ en cascos urbanos y periurbanos | Toda la planicie inundable ($T_r = 100\text{ años}$) | MDT `.TIFF` para malla 2D, levantamiento de paramentos y cotas de umbral |
| **Diseño de Jarillones, Dragados y Canalizaciones** | Cada $10\text{ a } 20\text{ m}$ | $50\text{ a } 150\text{ m}$ a cada margen | Volúmenes de dragado/protección, perfiles longitudinales y replanteo |

---

## 4. Fusión Topobatimétrica y Formatos Listos para Ingeniería Hidráulica

Uno de los mayores dolores de cabeza de los especialistas en recursos hídricos es recibir por separado una cartera de batimetría y un plano de topografía que no coinciden en las orillas o tienen sistemas de referencia distintos. En el **Consorcio PECVA** entregamos la información **100% fusionada y validada hidrodinámicamente**:

* **Superficie Continua TIN y Raster (`.TIFF` / `.ASC` / `.LandXML`)**: Empalmamos sin costuras la nube de puntos terrestre/aérea con las secciones batimétricas del lecho húmedo mediante líneas de rotura (*breaklines*) a lo largo del eje del cauce (*thalweg*), bordes de agua y coronas de talud.
* **Geometría Nativa para Civil 3D y HEC-RAS**: Entregamos el alineamiento del eje del río (*Stream Centerline*), las líneas de banca (*Bank Lines*), las líneas de flujo (*Flow Paths*) y las secciones transversales georreferenciadas listas para exportar directamente en formato `.GEO` de HEC-RAS o importar como superficie `.TIFF` en el módulo **RAS Mapper**.
* **Marcas de Crecientes Históricas**: Durante el trabajo de campo con la comunidad ribereña, levantamos con **GNSS RTK** las cotas exactas de las huellas de inundaciones históricas en muros, árboles o viviendas, proporcionando puntos reales invaluables para la **calibración del modelo hidráulico**.

---

## Preguntas Frecuentes

### ¿Qué longitud de río se debe levantar para un permiso de ocupación de cauce o estudio de inundación?
Para un trámite de **Permiso de Ocupación de Cauce** ante una Corporación Autónoma Regional (CAR), generalmente se exige levantar entre $150\text{ y } 250\text{ metros}$ aguas arriba y aguas abajo del sitio de la obra proyectada (total $300\text{ a } 500\text{ m}$), con secciones transversales cada $10\text{ a } 20\text{ metros}$. Para estudios de inundación de predios urbanizables o planes parciales, la longitud debe cubrir todo el frente del predio más una transición aguas arriba y aguas abajo que garantice condiciones de contorno estables en **HEC-RAS**.

### ¿Cómo miden las secciones transversales cuando el río es caudaloso y peligroso para el personal?
En **Consorcio PECVA** priorizamos la seguridad industrial (SST). Cuando la profundidad o la velocidad del flujo impiden el vadeo seguro, utilizamos **embarcaciones hidrográficas no tripuladas (USV / drones acuáticos)** o botes equipados con ecosonda ultrasónica monohaz y receptor GNSS RTK en la vertical del transductor, complementando las márgenes secas y barrancos con Estación Total sin prisma y drones RTK.

### ¿Entregan la información en formato Geodatabase (GDB) para la ANLA o las CAR?
Sí. Además de los planos en **AutoCAD Civil 3D (`.DWG`)**, perfiles, secciones, ortomosaicos y superficies `.TIFF`/`.LandXML`, estructuramos la información geográfica dentro del modelo de almacenamiento **Geodatabase (GDB)** exigido por la **ANLA** y las autoridades ambientales regionales de Colombia.

### ¿En cuánto tiempo entregan un levantamiento topobatimétrico para modelación hidráulica?
Un tramo típico de $500\text{ metros a } 2\text{ kilómetros}$ de río se ejecuta en campo entre $2\text{ y } 4\text{ días}$, y el procesamiento integral con fusión topobatimétrica, dibujo de secciones transversales y entrega del informe técnico firmado se completa en $4\text{ a } 6\text{ días hábiles}$.

---

## Respalde sus Estudios Hidráulicos con la Topobatimetría de Consorcio PECVA

Garantice la aprobación ágil de sus estudios hidráulicos, permisos de ocupación de cauce y diseños de mitigación de inundaciones con datos topográficos y batimétricos de máxima fidelidad.

👉 **[Solicite hoy mismo una cotización para su proyecto hidráulico por WhatsApp o en nuestra página de contacto](/contacto)** y trabaje con especialistas en topobatimetría en toda Colombia.
