# Informe Comparativo: NAS vs Nube para Almacenamiento de Video (10 TB / 3 años)

## Contexto

Se realizó una comparación entre soluciones de almacenamiento en la nube y una NAS física para un proyecto de almacenamiento de videos de sesiones psicológicas, considerando:

- 10 TB de almacenamiento
- Horizonte de 3 años
- NAS con valor base de COP $1.600.000
- Discos incluidos en el cálculo
- Uso potencial de AI y revisión frecuente de video

---

# Comparación General

| Opción | Inversión inicial | Mensual aprox | Costo total 3 años | Observaciones |
|---|---:|---:|---:|---|
| Cloudflare R2 | $0 | ~$65.000 COP | ~$2.3M COP | Muy barato, sin mantenimiento |
| Backblaze B2 | $0 | ~$280.000 COP | ~$10M COP | Bueno para backup y AI |
| NAS + discos | ~$3.8M–4.2M COP | ~$15k–30k luz | ~$4.5M–5.2M COP | Control total |

---

# Cálculo Real de la NAS

## Hardware base

| Componente | Valor aproximado |
|---|---:|
| NAS | COP $1.600.000 |
| 2 discos NAS 10TB | COP ~$2.2M–3M |
| Total inicial | COP ~$4M |

---

# Configuración recomendada de discos

Para tener 10 TB útiles y redundancia real, se recomienda:

| Configuración | Capacidad útil | Costo aprox |
|---|---:|---:|
| 2x discos 10TB RAID1 | 10 TB útiles | ~$2.2M–3M |
| 3x discos 6TB RAID5 | ~12 TB útiles | ~$2.5M–3M |

---

# Comparación Técnica

| Aspecto | Cloudflare R2 | Backblaze B2 | NAS |
|---|---|---|---|
| Pago inicial | Muy bajo | Muy bajo | Alto |
| Escalar a 50TB | Fácil | Fácil | Costoso |
| Velocidad local | Media | Media | Excelente |
| Riesgo físico | Bajo | Bajo | Medio/alto |
| Dependencia internet | Sí | Sí | Baja |
| Mantenimiento | Ninguno | Ninguno | Sí |
| AI local rápida | No ideal | No ideal | Excelente |
| Compartir videos | Muy fácil | Fácil | Más complejo |

---

# Conclusiones

## Para 10 TB

Cloudflare R2 resulta extremadamente económico frente a una NAS física.

Incluso considerando 3 años completos:
- R2 sigue siendo más barato que comprar hardware.
- No requiere mantenimiento.
- Escala fácilmente.

---

# Punto de equilibrio estimado

| Tiempo | Opción más económica |
|---|---|
| 1-3 años | Cloudflare R2 |
| 4-6 años | Muy parejo |
| 6+ años | NAS gana |

---

# Recomendación Estratégica

## Etapa inicial

Usar:
- Cloudflare R2 como almacenamiento principal

Ventajas:
- Costo muy bajo
- Escalable
- Sin inversión inicial fuerte

---

## Etapa de crecimiento

Migrar a:
- NAS local + Cloudflare R2 como backup

Ventajas:
- Procesamiento AI local más rápido
- Mejor velocidad de acceso
- Redundancia
- Menor dependencia de internet

---

# Recomendación Final

Para un proyecto de:
- almacenamiento masivo de video,
- análisis con AI,
- sesiones psicológicas,
- revisión futura de grabaciones,

la mejor arquitectura costo/beneficio inicialmente es:

## Cloudflare R2 + pequeña NAS local para cache y procesamiento

Esto permite:
- comenzar barato,
- escalar fácilmente,
- mantener redundancia,
- y preparar la infraestructura para crecimiento futuro.
