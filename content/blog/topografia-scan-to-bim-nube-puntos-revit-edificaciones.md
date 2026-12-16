---
title: "Flujo Scan-to-BIM en Colombia: De LiDAR a Revit LOD 300-400"
excerpt: "Convierte nubes de puntos LiDAR en modelos Revit LOD 300-400 (< 3 mm) para remodelaciones sin retrabajos en Colombia. ¡Cotiza con Consorcio PECVA!"
category: "Tecnología Avanzada"
author: "Equipo PECVA"
publishedAt: "2026-12-11"
readTime: "8 min"
image: "/images/blog/topografia-scan-to-bim-nube-puntos-revit-edificaciones.webp"
seoDescription: "Scan-to-BIM en Colombia con escáner láser 3D y modelado Revit LOD 300-400. Precisión < 3 mm para remodelaciones y detección MEP. ¡Cotiza con Consorcio PECVA!"
keywords:
  - scan to bim colombia
  - nube de puntos a revit lod 300
  - escaneo laser remodelaciones edificios
  - modelado as built bim topografia
  - pecva topografia
relatedServiceSlugs:
  - levantamiento-planimetrico-altimetrico
  - comisiones-topograficas
---

Intervenir una edificación existente en Colombia —ya sea una torre corporativa en Bogotá, un hotel patrimonial en Cartagena, una clínica en Medellín o una planta industrial en Cali— sin un levantamiento *As-Built* tridimensional confiable representa un alto riesgo financiero. Los planos originales en CAD raramente reflejan modificaciones ejecutadas durante años de operación: ductos reubicados, vigas con deflexiones, columnas desplazadas o muros fuera de plomo. Diseñar remodelaciones con base en mediciones manuales provoca interferencias críticas en obra que frenan frentes de trabajo y disparan sobrecostos.

Para eliminar esa incertidumbre, el flujo **Scan-to-BIM** integra topografía de precisión, escaneo láser terrestre (TLS) y modelado paramétrico en Autodesk Revit. En **Consorcio PECVA**, ejecutamos levantamientos LiDAR georreferenciados y modelado *As-Built* en niveles LOD 200, 300 y 400, entregando un gemelo digital fiel a la realidad física del inmueble con tolerancias inferiores a 3 mm.

---

## 1. Contexto técnico, normativo y escenarios en Colombia

La repotenciación de activos inmobiliarios en el país exige rigor geométrico y respaldo documental ante curadurías e interventorías, pues toda intervención convive con infraestructura en operación.

### Marco normativo colombiano aplicable

1. **Reglamento NSR-10:** Para reforzamiento estructural o cambio de uso, el Capítulo A.10 exige evaluar la geometría real de pórticos, losas y excentricidades existentes. Una nube de puntos revela desplomes y deformaciones imposibles de medir con cinta.
2. **Curadurías y Propiedad Horizontal:** El Decreto 1077 de 2015 y la Ley 675 de 2001 requieren planos *As-Built* exactos para tramitar licencias de modificación o actualización de áreas comunes sin afectar linderos inscritos.
3. **Normas sectoriales (RETIE y RAS 0330):** En hospitales e industrias, remodelar cuartos técnicos, bandejas portacables bajo RETIE o tuberías bajo Resolución 0330 de 2017 exige coordinación MEP previa antes de perforar placas.
4. **Georreferenciación IGAC y CPNT:** Los levantamientos vinculados al territorio deben amarrarse al sistema nacional **CTM12** (Resolución IGAC 471 y 529 de 2020) bajo dirección de un topógrafo con matrícula CPNT (Ley 70 de 1979).

### Escenarios reales de aplicación

* **Edificios corporativos:** Adecuación de pisos completos, verificación de alturas libres bajo losa y replanteo de fachadas flotantes.
* **Hoteles y patrimonio:** Captura sin contacto de bóvedas, molduras y escaleras históricas sin dañar acabados ni suspender la operación.
* **Hospitales y clínicas:** Levantamiento ágil y nocturno de salas de cirugía, UCI y cielos técnicos saturados de redes de gases medicinales.
* **Plantas industriales:** Modelado de racks de tubería, puentes grúa y tanques para fabricar estructuras metálicas que ensamblen a la primera.

---

## 2. Metodología Scan-to-BIM en tres fases

Confiar únicamente en registros automáticos entre nubes (*Cloud-to-Cloud*) en edificios de varios pisos acumula derivas angulares de varios centímetros. En **Consorcio PECVA** aplicamos un protocolo controlado en tres fases:

### Fase 1: Red de control con Estación Total Robotizada

Antes de escanear, establecemos la referencia exterior mediante receptores **GNSS RTK/Estático** en coordenadas **CTM12**, e ingresamos una poligonal cerrada con **Estación Total Robotizada de 1"** y **Nivel Digital**. Materializamos dianas de puntería (*targets* y esferas calibradas) en pasillos, escaleras y cuartos técnicos, cerrando la red con error inferior a 2 mm en planimetría y altimetría entre pisos.

### Fase 2: Captura masiva con Escáner Láser Terrestre (TLS)

Desplegamos el **Escáner Láser Terrestre (TLS)** de alta velocidad (hasta 1.000.000 puntos/segundo y fotografía HDR 360°), planificando estaciones con traslapes del 30 % al 40 %. Cada estacionamiento captura mínimo tres dianas medidas por la estación total, garantizando un registro híbrido con error cuadrático medio (RMS) inferior a 3 mm en toda la edificación.

### Fase 3: Limpieza, exportación .RCP/.E57 y modelado en Revit

En oficina ajustamos las nubes por mínimos cuadrados contra la poligonal, depuramos ruido ambiental (personas o reflejos) y exportamos en formatos **`.E57`** y **`.RCP`/`.RCS`**. Luego vinculamos la nube en **Autodesk Revit** para modelar arquitectura, estructura y MEP en **LOD 200, 300 o 400**, ejecutando auditorías de desviación nube-vs-modelo y detección temprana de interferencias (*Clash Detection*) antes de iniciar obra.

---

## 3. Estándares de tolerancia, niveles LOD y normativa

| Etapa / Nivel de Modelo | Tolerancia Planimétrica y Altimétrica | Instrumentación y Software | Alcance y Normativa |
| :--- | :--- | :--- | :--- |
| **Poligonal de Control** | Planimetría ≤ ±2 mm; Altimetría ≤ ±1,5 mm | Estación Total 1", Nivel Digital, GNSS | Amarre CTM12 (IGAC) y cierre vertical entre pisos |
| **Nube TLS (.RCP / .E57)** | Registro global < 3 mm; Densidad 3–6 mm | Escáner Láser TLS y dianas calibradas | Captura integral de estructura, fachadas y MEP |
| **Revit LOD 200** | Desviación nube-modelo ≤ ±10 mm | Autodesk Revit, ReCap Pro | Volumetrías, ejes reales y alturas (Decreto 1077) |
| **Revit LOD 300** | Desviación nube-modelo ≤ ±5 mm | Revit Architecture/MEP, Navisworks | Diseño ejecutivo, interferencias NSR-10 y RAS 0330 |
| **Revit LOD 400** | Desviación nube-modelo ≤ ±2 mm | Revit + módulos de prefabricación | Conexiones metálicas, soportes RETIE y montaje |

---

## 4. Entregables certificados y criterios de contratación

Una nube de puntos sin control topográfico o un modelo Revit genérico sin parámetros genera retrabajos en obra. En **Consorcio PECVA**, entregamos un paquete técnico auditable:

* **Nube de puntos georreferenciada:** Archivos **`.RCP`/`.RCS`** y **`.E57`** depurados, con recorrido virtual 360° para inspección remota.
* **Modelo BIM nativo (`.RVT`) e IFC:** Organizado por especialidades (Arquitectura, Estructura y MEP) con niveles, grillas reales y LOD certificado.
* **Planos 2D derivados:** Plantas, cortes y fachadas en **`.DWG`** y **`.PDF`** firmados con matrícula profesional **CPNT**.
* **Informe metrológico y carteras:** Reporte de cierre (< 3 mm), mapa de desviaciones, carteras **`.CSV`/`.XLSX`** y reporte inicial de interferencias MEP.

Al cotizar, considere el área en m², la densidad de redes vistas y los horarios de acceso si el inmueble opera 24/7.

---

## Preguntas Frecuentes

### ¿Cuál es la diferencia práctica entre un modelo Revit LOD 200, LOD 300 y LOD 400?
El **LOD 200** modela volúmenes aproximados útiles para factibilidad. El **LOD 300** representa dimensiones exactas, espesores y pendientes reales para ingeniería de detalle y detección de interferencias, siendo el estándar para remodelaciones de oficinas, hoteles y clínicas. El **LOD 400** incorpora detalles de fabricación, pernos y soportes para montajes industriales prefabricados.

### ¿Por qué combinar el escáner láser 3D con una estación total de 1"?
En edificios altos o sótanos sin señal GNSS, alinear escaneos solo por traslape genera deriva angular acumulativa. Al medir dianas con estación total robotizada de 1", restringimos toda la nube a una poligonal cerrada menor a 3 mm, asegurando coherencia exacta entre el primer piso y la cubierta.

### ¿Se puede escanear sin suspender la operación de un hospital, hotel u oficina?
Sí. El escáner láser opera sin contacto físico ni radiación ionizante, permitiendo jornadas nocturnas o por sectores sin afectar pacientes, huéspedes ni equipos médicos. Cada posicionamiento toma pocos minutos, reduciendo al mínimo cualquier interferencia operativa.

### ¿Qué formatos de nube de puntos y coordenadas entrega Consorcio PECVA?
Entregamos la nube limpia y registrada en **`.RCP`/`.RCS`** (nativo para Autodesk Revit y Civil 3D) y en formato abierto **`.E57`**. Si el proyecto requiere amarre oficial, georreferenciamos el modelo completo en coordenadas **CTM12** del IGAC.

---

## Asegure su remodelación con el flujo Scan-to-BIM de Consorcio PECVA

Evite demoliciones imprevistas y retrasos por falta de información *As-Built* confiable. Nuestro equipo de topógrafos y modeladores BIM le acompaña desde el escaneo láser hasta el modelo Revit listo para coordinar obra en toda Colombia.

👉 **[Solicite hoy mismo su cotización técnica por WhatsApp o en nuestra página de contacto](/contacto)**
