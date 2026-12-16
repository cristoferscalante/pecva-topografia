---
title: "Modelo Geoidal GEOCOL en Colombia: Alturas Elipsoidales a NMM"
excerpt: "Entienda la fórmula H = h - N con el modelo geoidal GEOCOL del IGAC. Evite errores hidráulicos en sus levantamientos GNSS con Consorcio PECVA."
category: "Tecnología Avanzada"
author: "Equipo PECVA"
publishedAt: "2026-12-09"
readTime: "8 min"
image: "/images/blog/topografia-modelo-geoidal-geocol-altura-elipsoidal-ortometrica.webp"
seoDescription: "Modelo geoidal GEOCOL en Colombia: convierta alturas elipsoidales GNSS a nivel medio del mar (NMM) sin fallas en diseño hidráulico. Cotice con PECVA."
keywords:
  - modelo geoidal geocol colombia
  - altura elipsoidal vs ortometrica
  - ondulacion geoidal igac gnss
  - nivelacion satelite nivel medio mar
  - pecva topografia
relatedServiceSlugs:
  - georreferenciacion-magna-sirgas
  - levantamiento-planimetrico-altimetrico
---

Uno de los errores más frecuentes y costosos en la ingeniería civil colombiana ocurre cuando se entregan levantamientos GNSS (RTK, PPK o estático) usando la altura elipsoidal cruda (`h`) del satélite, confundiéndola con la cota sobre el Nivel Medio del Mar (`H`). Aunque ambas se expresan en metros, pertenecen a superficies distintas. En un país atravesado por tres cordilleras con fuertes anomalías gravimétricas, omitir esta diferencia provoca pendientes invertidas en alcantarillados, canales sin escorrentía y glosas de interventoría.

Para prevenir estos fallos, **Consorcio PECVA** aplica protocolos estrictos de transformación altimétrica basados en los modelos geoidales oficiales **GEOCOL** del IGAC y nivelación geométrica sobre placas **NP**, garantizando que cada cota respete el flujo físico del agua y la normativa colombiana.

---

## 1. Fundamento físico y normativo: la relación H = h - N en Colombia

Para entender por qué un receptor GNSS no mide "altura sobre el nivel del mar", conviene distinguir las tres superficies reguladas por la **Resolución 471 de 2020 del IGAC** (**MAGNA-SIRGAS** y **CTM12**), el reglamento **Resolución 0330 de 2017 (RAS)** y las especificaciones del **INVIAS**:

* **Elipsoide de Referencia (GRS80 / WGS84)**: Figura matemática regular que aproxima la Tierra. Los equipos GNSS calculan la **altura elipsoidal (`h`)** desde este elipsoide hasta la antena.
* **Geoide (Nivel Medio del Mar - NMM)**: Superficie equipotencial del campo gravitatorio coincidente con los océanos en reposo. En Colombia, el datum vertical parte del mareógrafo de Buenaventura y define la **altura ortométrica (`H`)**.
* **Ondulación Geoidal (`N`)**: Separación vertical entre el elipsoide y el geoide mediante la ecuación **`H = h - N`**. En Colombia, `N` oscila entre +5 m y +35 m según la región.

### Por qué las alturas elipsoidales crudas del GNSS arruinan diseños hidráulicos

El peligro en obra no radica solo en el desfase absoluto de varios metros, sino en la **pendiente cambiante del geoide**. En zonas andinas de Antioquia, Santander o Cundinamarca, `N` varía centímetros por kilómetro. Cuando un colector bajo **RAS 0330** exige pendientes de 0,30% a 0,50% (3 a 5 mm por metro), usar alturas elipsoidales `h` —o mezclarlas con nivelación geométrica— introduce gradientes falsos que invierten el flujo.

### GEOCOL2004 frente a GEOCOL2020 en territorio montañoso

El IGAC actualizó **GEOCOL2004** con **GEOCOL2020**, sumando mayor densidad gravimétrica terrestre y satelital. Aunque GEOCOL2020 logra exactitudes de pocos centímetros en zonas planas, en valles estrechos o alta montaña persisten desviaciones locales que exigen validación de campo para obras hidráulicas críticas.

---

## 2. Cuándo aplicar GEOCOL directo y cuándo calibrar con placas NP del IGAC

En **Consorcio PECVA**, la elección entre modelo directo o calibración local responde a las tolerancias del proyecto y al respaldo del **CPNT**, siguiendo tres fases.

### Fase 1: Diagnóstico altimétrico y localización de vértices NP del IGAC

El área geodésica evalúa la sensibilidad vertical. Un inventario predial rural admite **GEOCOL2020** directo, pero un acueducto, alcantarillado o distrito de riego exige amarre al datum físico. Se consultan las fichas del IGAC para ubicar placas **NP** cercanas y verificar su estabilidad en campo.

### Fase 2: Observación GNSS estática y nivelación geométrica de precisión

Se ocupan al menos tres o cuatro placas NP alrededor o a lo largo del trazado mediante **GNSS estático** posprocesado frente a estaciones MAGNA-ECO, complementado con **nivelación geométrica** con nivel digital. Comparando `h` ajustada con la cota oficial `H_NP`, se obtiene la ondulación local (`N_local = h - H_NP`) y su residuo (`ΔN = N_local - N_GEOCOL`).

### Fase 3: Ajuste del geoide local y validación en obra

Con los residuos sobre las placas NP se modela una superficie de corrección restringida al polígono de control, sin extrapolar hacia afuera. Esta grilla híbrida se carga en posproceso y colectoras RTK, validando cotas sobre bancos independientes antes del replanteo.

---

## 3. Comparativa de métodos altimétricos, tolerancias y normativa aplicable

La siguiente tabla compara las alternativas para control vertical en Colombia:

| Método Altimétrico | Error Típico Esperado | Superficie de Referencia | Uso Recomendado en Obra | Cumplimiento Normativo (Colombia) |
| :--- | :--- | :--- | :--- | :--- |
| **GNSS RTK/PPK con altura elipsoidal (`h`)** | Desfase de 5 m a 35 m + pendiente falsa | Elipsoide GRS80 (no física) | Solo cálculos internos; **prohibido** en diseños hidráulicos. | No cumple para cotas NMM ante IGAC ni RAS 0330. |
| **GNSS + GEOCOL2020 directo** | ±3 cm a ±12 cm (según relieve) | Geoide nacional (NMM aprox.) | Topografía preliminar, movimiento de tierras y fotogrametría. | Aceptable en escalas 1:1.000 o menores (Res. IGAC 471/2020). |
| **GNSS + Calibración Local sobre placas NP** | ±1,5 cm a ±3 cm | Datum Buenaventura (NMM ajustado) | Corredores viales medianos, urbanismo e hidrología general. | Cumple control altimétrico INVIAS e IGAC documentado. |
| **Nivelación Geométrica (Nivel Digital)** | ±2 mm a ±5 mm por km (cierre √k) | Datum Buenaventura (NMM físico) | Alcantarillados RAS 0330, acueductos, canales, pilotes y puentes. | Obligatoria para redes críticas a gravedad y NSR-10. |

---

## 4. Entregables certificados y criterios de contratación

Todo control vertical ejecutado por **Consorcio PECVA** se entrega documentado para interventoría:

* **Informe geodésico y de transformación**: Documento firmado con matrícula **CPNT** indicando coordenadas **CTM12**, alturas elipsoidales (`h`), ondulación `N` (GEOCOL2020), alturas ortométricas (`H`) y residuos en placas NP del IGAC.
* **Carteras y datos crudos**: Registros `.CSV`/`.XLSX` de nivelación con cálculo de cierre y archivos **RINEX** de sesiones estáticas.
* **Planos y bancos de nivel**: Planimetría, perfiles y cuadros de BM monumentados en `.DWG` y `.PDF`.

El presupuesto depende de la longitud del trazado, la cercanía y estado de las placas NP del IGAC, las pendientes exigidas y la cobertura vegetal.

---

## Preguntas Frecuentes

### ¿Por qué mi equipo GPS RTK marca una elevación diferente a la cota del plano de acueducto o alcantarillado?

Porque muchos receptores GNSS muestran la altura elipsoidal (`h`) respecto al elipsoide GRS80/WGS84, mientras los planos hidráulicos usan altura ortométrica (`H`) referida al Nivel Medio del Mar (Buenaventura). La diferencia corresponde a la ondulación geoidal (`N`), que en Colombia varía entre 5 y 35 metros, impidiendo compararlas sin aplicar GEOCOL.

### ¿Es suficiente usar el archivo GEOCOL2020 del IGAC sin hacer nivelación geométrica en campo?

Depende de la tolerancia de obra. Para levantamientos preliminares, drones o movimientos de tierras masivos, GEOCOL2020 brinda errores de pocos centímetros. En cambio, para alcantarillados bajo el RAS 0330, canales de baja pendiente, puentes o cimentaciones, el modelo nacional no reemplaza a la nivelación geométrica ni a la calibración local.

### ¿Cuántas placas NP del IGAC se necesitan para calibrar correctamente un modelo geoidal local?

Para corregir tanto el desplazamiento vertical como la inclinación local del geoide, se recomienda enlazar al menos tres o cuatro placas NP oficiales del IGAC distribuidas alrededor o a lo largo del proyecto. Usar una sola placa solo aplica un traslado constante y no corrige cambios de pendiente geoidal.

### ¿Qué pasa si se mezclan alturas elipsoidales y alturas ortométricas en una misma obra civil?

Mezclar cotas elipsoidales crudas con cotas ortométricas niveladas genera saltos de varios metros entre frentes de obra o introduce pendientes falsas en rasantes. Esto ocasiona excavaciones erróneas, empalmes desfasados que frenan el flujo por gravedad, demoliciones costosas y glosas durante el recibo ante interventoría.

---

## Garantice la precisión altimétrica de su proyecto con Consorcio PECVA

En **Consorcio PECVA** integramos geodesia MAGNA-SIRGAS, modelamiento **GEOCOL2020** y nivelación geométrica sobre placas NP del IGAC en toda Colombia, con respaldo certificado CPNT.

👉 **[Solicite hoy mismo su cotización técnica por WhatsApp o en nuestra página de contacto](/contacto)**
