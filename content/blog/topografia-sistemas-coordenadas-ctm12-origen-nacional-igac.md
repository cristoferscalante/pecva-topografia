---
title: "Proyección CTM12 (EPSG:9377) del IGAC: Guía de Migración"
excerpt: "Domine la proyección CTM12 (EPSG:9377) del IGAC según Resolución 471 de 2020. Migre planos sin errores de escala y cotice asesoría con PECVA."
category: "Tecnología Avanzada"
author: "Equipo PECVA"
publishedAt: "2026-12-10"
readTime: "8 min"
image: "/images/blog/topografia-sistemas-coordenadas-ctm12-origen-nacional-igac.webp"
seoDescription: "Proyección CTM12 EPSG:9377 del IGAC y Resolución 471 de 2020. Conozca parámetros, factor de escala y migración segura. ¡Solicite asesoría con PECVA!"
keywords:
  - proyeccion ctm12 epsg 9377 igac
  - origen nacional unico colombia
  - resolucion 471 2020 igac topografia
  - convertir gauss kruger a ctm12
  - pecva topografia
relatedServiceSlugs:
  - georreferenciacion-magna-sirgas
  - desenglobes-y-englobes
---

Durante décadas, la cartografía oficial colombiana estuvo dividida en cinco orígenes Gauss-Krüger que obligaban a carreteras, ductos y líneas eléctricas a cambiar de coordenadas al cruzar cada meridiano límite. Con la Resolución 471 de 2020 —modificada por la Resolución 529 de 2020—, el Instituto Geográfico Agustín Codazzi (IGAC) adoptó la proyección **Transversa de Mercator Origen Nacional**, conocida como **CTM12 (`EPSG:9377`)**, unificando el país en un sistema plano único. Migrar planos antiguos o replantear directamente en CTM12 sin considerar su factor de escala provoca errores graves entre el diseño y la medición real en campo.

Una mala conversión introduce diferencias de hasta 80 centímetros por kilómetro en corredores viales, altera áreas en desenglobes notariales o produce traslapes en curadurías. En **Consorcio PECVA** ejecutamos georreferenciación en MAGNA-SIRGAS y migraciones certificadas hacia CTM12, separando la cartografía oficial del plano de construcción.

---

## 1. Marco Normativo y Parámetros Oficiales de CTM12 (EPSG:9377)

La adopción del Origen Nacional Único respondió a la necesidad del Catastro Multipropósito y de la ICDE de eliminar discontinuidades cartográficas entre municipios vecinos.

### Qué establecieron las Resoluciones 471 y 529 de 2020 del IGAC

Colombia operaba antes con cinco orígenes Gauss-Krüger (`EPSG:3114` a `3118`), todos con falso norte y falso este de `1.000.000 m`, lo que causaba confusiones frecuentes sin metadatos. La Resolución 471 de 2020 —ajustada por la Resolución 529— ordenó entregar toda cartografía básica, catastro, licencia ambiental ANLA y obra pública en **MAGNA-SIRGAS / Origen Nacional (`EPSG:9377`)**, bajo estos parámetros oficiales:

1. **Sistema de Referencia:** MAGNA-SIRGAS sobre el elipsoide GRS80.
2. **Proyección:** Transversa de Mercator (TM).
3. **Latitud de Origen:** `4° 00′ 00″ N` (`4.0°`).
4. **Meridiano Central:** `73° 00′ 00″ W` (`-73.0°`).
5. **Factor de Escala (`k₀`):** `0.9992` en el meridiano central.
6. **Falso Este (`FE`) y Falso Norte (`FN`):** `5.000.000 m` y `2.000.000 m`, evitando cualquier cruce numérico con los antiguos orígenes.

### Impacto del factor de escala `k₀ = 0.9992` en obras civiles

Mientras Gauss-Krüger usaba factor `1.0000` en su meridiano central, CTM12 emplea un cilindro secante con `k₀ = 0.9992` en `73° W`. Por ello, en Bogotá, Boyacá o Santander, una distancia en CTM12 es `80 cm` menor por kilómetro que la distancia elipsoidal. Al sumar el factor de elevación en ciudades andinas como Bogotá (`2.600 m s. n. m.`), el factor combinado genera una diferencia cercana a `1.20 m/km` frente a la distancia horizontal medida con estación total, lo cual resulta crítico en puentes, túneles y naves industriales.

---

## 2. Metodología de Migración Segura y Control Topográfico en Campo

Transformar un proyecto antiguo a CTM12 o iniciar un levantamiento vigente exige rigor geodésico y control físico en campo.

### Fase 1: Auditoría de Origen y Prohibición de Traslaciones Simples

Un error frecuente en oficinas técnicas es intentar migrar un archivo `.DWG` sumando un desplazamiento fijo (`ΔN, ΔE`) tomado de un solo vértice. Como los orígenes antiguos poseen meridianos centrales distintos a `73° W` y factor `1.0000` frente a `0.9992`, la conversión exige rotación por convergencia de meridianos y escalamiento no lineal. Toda migración válida debe reproyectarse desde su código EPSG exacto (`3114`–`3118`) hacia `EPSG:9377`, aplicando transformación datum oficial cuando el plano proviene del sistema clásico Bogotá 1941.

### Fase 2: Georreferenciación GNSS y Uso del Plano Topográfico Local (PTL)

En obras civiles, **Consorcio PECVA** separa la cartografía legal del replanteo constructivo:

- **Receptores GNSS Doble Frecuencia (Estático / PPK / RTK):** Posicionamiento de mojones base amarrados a la red MAGNA-ECO del IGAC para certificar coordenadas en CTM12 (`EPSG:9377`).
- **Estación Total Robotizada de 1″:** Poligonales internas aplicando el factor combinado únicamente al exportar planos CTM12, y conservando escala real de terreno (`1.0000`) en un Plano Topográfico Local (PTL) para replanteo bajo NSR-10 e INVIAS.
- **Chequeo en Campo:** Medición de diagonales de control entre vértices GNSS para validar áreas jurídicas y dimensiones constructivas.

### Fase 3: Validación Topológica en CAD y SIG

Auditamos el cierre de polígonos, verificamos el empalme frente a la base predial del IGAC o catastros descentralizados y documentamos explícitamente en el rótulo si las medidas corresponden a CTM12 o a plano local PTL.

---

## 3. Cuadro Comparativo de Sistemas de Coordenadas en Colombia

La siguiente matriz resume los parámetros y riesgos operativos de cada sistema de coordenadas utilizado en Colombia:

| Sistema / Proyección | Código EPSG / Parámetros | Factor de Escala (`k₀`) | Uso Recomendado / Normativa | Riesgo Principal sin Control |
| :--- | :--- | :--- | :--- | :--- |
| MAGNA-SIRGAS / Origen Nacional (CTM12) | `EPSG:9377` (`4°N, 73°W`, `FE 5M, FN 2M`) | `0.9992` en meridiano central | Obligatorio en IGAC, ANLA, POT y obra pública (Res. 471/2020) | Diferencia de ~`80 cm/km` más efecto de altitud |
| MAGNA-SIRGAS / Colombia Bogotá | `EPSG:3116` (`4°35′N, 74°04′W`, `FE 1M`) | `1.0000` en meridiano central | Consulta y migración de archivos históricos centrales | Confusión de valores `1.000.000` con zonas vecinas |
| MAGNA-SIRGAS / Otros Orígenes | `EPSG:3114`, `3115`, `3117`, `3118` | `1.0000` en meridiano de zona | Reproyección histórica fuera de franja central | Saltos bruscos al cruzar franjas de `3°` |
| Plano Topográfico Local (PTL) | Sistema local derivado de CTM12 | Factor combinado compensado (`≈ 1.0000`) | Replanteo NSR-10, puentes y plantas industriales | Entregar PTL cuando exigen `EPSG:9377` oficial |

---

## 4. Entregables Técnicos Certificados y Criterios de Contratación

Una migración deficiente frena licencias ambientales, englobes y liquidaciones de obra. En **Consorcio PECVA** entregamos expedientes listos para aprobación oficial:

- **Planos `.DWG` y `.PDF` firmados:** Cartografía en CTM12 (`EPSG:9377`) con cuadro de coordenadas, áreas comparadas y matrícula profesional CPNT.
- **Capas SIG (`.SHP`, `.GPKG`, `.GDB`):** Vectoriales con archivo `.PRJ` oficial `MAGNA_SIRGAS_Origen_Nacional` listos para IGAC, ANLA o CAR.
- **Informe de georreferenciación:** Postproceso GNSS contra MAGNA-ECO, matriz de conversión histórica y cálculo del factor combinado.
- **Tabla dual de replanteo:** Coordenadas CTM12 y parámetros PTL para trabajo directo con estación total en campo.

El costo depende de si basta una reproyección digital auditada o si se requiere verificación GNSS en campo para reajustar linderos antiguos del datum Bogotá 1941.

---

## Preguntas Frecuentes

### ¿Es obligatorio usar CTM12 (EPSG:9377) para todos los trámites en Colombia?
Sí. Desde las Resoluciones 471 y 529 de 2020 del IGAC, toda información geográfica oficial, levantamientos catastrales, licencias ANLA, trámites ANT y contratos de infraestructura pública deben presentarse en Origen Nacional CTM12 (`EPSG:9377`) bajo MAGNA-SIRGAS.

### ¿Puedo convertir un plano de Gauss-Krüger Bogotá a CTM12 solo desplazándolo en AutoCAD?
No. Desplazar un dibujo en AutoCAD con un delta fijo introduce errores de rotación y escala porque CTM12 cambia el meridiano central y aplica `k₀ = 0.9992`. La conversión exige reproyección geodésica matemática en software especializado usando el código EPSG de origen exacto.

### ¿Por qué las distancias medidas con estación total no coinciden con las coordenadas CTM12?
Porque CTM12 proyecta sobre un cilindro secante con factor `0.9992` en el elipsoide, mientras la estación total mide distancias horizontales reales a la elevación del terreno. En Bogotá, ambos efectos generan una diferencia cercana a `1.20 metros` por kilómetro, exigiendo el factor combinado de escala.

### ¿Qué ocurre con los planos antiguos levantados en el datum Bogotá 1941?
Los planos anteriores a 2005 en datum clásico Bogotá presentan desfases de decenas o cientos de metros respecto a MAGNA-SIRGAS por el cambio de elipsoide. Antes de proyectar a CTM12, es indispensable aplicar transformación datum oficial o levantar puntos GNSS de control en campo.

---

## Migre sus Proyectos a CTM12 sin Errores con Consorcio PECVA

Cumplir la normativa del IGAC sin sacrificar la precisión constructiva exige criterio geodésico especializado. En **Consorcio PECVA** realizamos georreferenciación GNSS en CTM12, auditorías de transformación y planos duales para curadurías, catastro y obra civil en Colombia.

👉 **[Solicite hoy mismo su cotización técnica por WhatsApp o en nuestra página de contacto](/contacto)**
