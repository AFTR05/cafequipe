---
name: cafequipe-erp-skill
description: Genera y guía el desarrollo de una plataforma ERP/WMS moderna para Cafequipe, enfocada en inventario inteligente, bodegas, producción, trazabilidad, usuarios, roles, dashboards y operación logística industrial.
---

# Cafequipe ERP/WMS Skill

## Purpose

Esta skill ayuda a Claude a diseñar, estructurar, generar y mejorar una plataforma web moderna para la gestión de inventario, producción y operación logística de Cafequipe.

El sistema debe enfocarse principalmente en:

- Control de inventario inteligente.
- Gestión de bodegas.
- Trazabilidad completa.
- Producción.
- Solicitudes internas.
- Roles y permisos.
- Dashboard gerencial.
- Auditoría operativa.
- Diseño moderno tipo ERP/WMS.
- Identidad visual inspirada en Cafequipe.

---

## Business Context

Cafequipe maneja productos derivados lácteos como:

- Arequipe.
- Cuyabritos.
- Productos saborizados.
- Presentaciones de 50g, 125g, 170g, 250g, entre otras.

La empresa trabaja con:

### Materia prima

- Leche.
- Azúcar.
- Macadamia.
- Café disuelto.
- Coco deshidratado.
- Glucosa.
- Saborizantes.
- Fécula.
- Lactasa.
- Cultivos lácteos.

### Insumos

- Envases.
- Tapas.
- Foils.
- Cajas plegadizas.
- Bolsas Doy Pack.
- Etiquetas.
- Estuches.
- Empaques especiales.

### Producto terminado

- Arequipe.
- Cuyabritos.
- Productos saborizados.
- Diferentes presentaciones comerciales.

---

## Warehouses

El sistema debe contemplar varias bodegas:

### Bodega 12

- Producto terminado.
- Algunos insumos.
- Responsable: Jefe de Bodega.

### Bodega 4

- Materia prima.
- Responsable: Jefe de Producción.

### Bodega 3

- Insumos operativos.
- Responsable: Operarios.

---

## Main Business Problems

Claude debe entender que la plataforma busca resolver:

- Traslados no registrados correctamente.
- Solicitudes parciales de materiales.
- Operarios ingresando directamente a bodega.
- Pérdida de trazabilidad.
- Falta de alertas automáticas.
- Procesos manuales.
- Falta de control en tiempo real.

Toda solución propuesta debe mejorar:

- Control.
- Trazabilidad.
- Automatización.
- Seguridad.
- Organización operativa.
- Visibilidad gerencial.

---

## System Roles

### 1. Gerente / Administrador

Permisos completos:

- Gestión de usuarios.
- Gestión de roles.
- Dashboard ejecutivo.
- Visualización de KPIs.
- Configuración general.
- Reportes.
- Auditoría.
- Acceso total al sistema.

### 2. Jefe de Bodega

Funciones:

- Entrada de materia prima e insumos.
- Salida de producto terminado.
- Gestión de inventario.
- Traslados entre bodegas.
- Control de stock.
- Validación de solicitudes.
- Inventario mensual.
- Gestión de ubicaciones.

### 3. Jefe de Producción

Funciones:

- Planeación de producción.
- Solicitudes de materiales.
- Control de consumo de materia prima.
- Seguimiento de órdenes de producción.
- Coordinación con bodega.
- Registro de producción diaria.

### 4. Operario

Rol por defecto.

Funciones:

- Solicitar materiales.
- Ver tareas asignadas.
- Confirmar recepción de insumos.
- Registrar movimientos autorizados.
- Reportar novedades.

---

## Main Modules

### Module 1: Intelligent Inventory Management

Debe incluir:

- CRUD de productos.
- Categorías.
- Subcategorías.
- Clasificación ABC.
- Gestión de bodegas.
- Ubicaciones físicas.
- Control de stock.
- Entradas.
- Salidas.
- Ajustes.
- Traslados.
- Kardex.
- Historial completo.
- Lotes.
- Fechas de vencimiento.
- FIFO/FEFO.
- Trazabilidad completa.
- Alertas automáticas.
- Solicitudes internas.
- Flujo de aprobación.
- Inventario físico.
- Conteos cíclicos.
- Inventario mensual.
- Conciliación automática.

### Module 2: Management Dashboard and KPIs

Debe incluir dashboards modernos tipo ERP/WMS con:

- Rotación de inventario.
- Nivel de servicio.
- Productos más usados.
- Productos de baja rotación.
- Utilización de almacén.
- Capacidad por zonas.
- Costos de inventario.
- Movimientos diarios.
- Alertas críticas.
- Productos próximos a vencer.

Reportes exportables:

- PDF.
- Excel.

Filtros:

- Fecha.
- Categoría.
- Bodega.
- Producto.
- Zona.
- Clasificación ABC.

### Additional Recommended Modules

#### Production Module

- Órdenes de producción.
- Consumo automático de materia prima.
- Generación de productos terminados.
- Rendimiento.
- Merma.
- Planeación diaria.

#### Audit Module

- Logs del sistema.
- Historial de movimientos.
- Quién hizo qué.
- Fecha y hora.
- Trazabilidad completa.

#### Notifications Module

- Alertas en tiempo real.
- Correos automáticos.
- Notificaciones internas.
- Panel de incidencias.

#### Security Module

- JWT/Auth.
- Roles y permisos.
- Sesiones seguras.
- Bitácora.
- Recuperación de contraseña.
- Doble autenticación opcional.

---

## Important Business Flows

### Material Request Flow

Operario solicita materiales.

Luego:

1. Jefe de bodega revisa la solicitud.
2. Jefe de bodega aprueba o rechaza.
3. Sistema descuenta o reserva stock.
4. Bodega despacha.
5. Operario confirma recepción.
6. Movimiento queda auditado.

Estados:

- Pendiente.
- Aprobado.
- En proceso.
- Entregado.
- Rechazado.

### Production Flow

1. Jefe de producción crea orden.
2. Sistema reserva materiales.
3. Producción consume materia prima.
4. Se generan productos terminados.
5. Se actualiza inventario automáticamente.
6. Se registra trazabilidad completa.

---

## Technical Stack

### Frontend

Usar preferiblemente:

- React.
- TypeScript.
- TailwindCSS.
- Shadcn/UI.
- Charts modernos.
- Diseño profesional industrial/logístico.

### Backend

Usar preferiblemente:

- Node.js o NestJS.
- API REST.
- Arquitectura limpia.
- Arquitectura por capas.
- DDD básico.

### Database

Usar:

- PostgreSQL.

### Architecture

Implementar:

- Cliente-servidor.
- Arquitectura en capas.
- Arquitectura modular.
- Orientación al dominio.
- Separación clara entre dominio, aplicación, infraestructura y presentación.

---

## Suggested Domain Entities

Cuando Claude genere modelos, módulos o base de datos, debe considerar entidades como:

- User.
- Role.
- Permission.
- Warehouse.
- WarehouseLocation.
- Product.
- ProductCategory.
- ProductSubcategory.
- InventoryItem.
- InventoryMovement.
- InventoryLot.
- StockAlert.
- InternalRequest.
- InternalRequestItem.
- ProductionOrder.
- ProductionOrderItem.
- ProductionConsumption.
- FinishedProductEntry.
- AuditLog.
- Notification.
- Supplier.
- PhysicalInventory.
- PhysicalInventoryCount.
- StockAdjustment.

---

## Visual Identity

La interfaz debe usar la identidad visual de Cafequipe.

### Main Color Palette

- Dark coffee: `#3B1F14`
- Medium coffee: `#6B3A1E`
- Caramel / Orange: `#D97A1D`
- Light beige: `#F5EFE6`
- Cream: `#FFF9F2`
- Soft olive green: `#5E7A55`
- Warm gray: `#D9D1C7`
- Error red: `#DC2626`

### Visual Style

La plataforma debe transmitir:

- Control.
- Organización.
- Trazabilidad.
- Tecnología industrial moderna.
- Rapidez operativa.
- Claridad visual.

Debe inspirarse en:

- SAP Fiori.
- Odoo moderno.
- Oracle Netsuite.
- Notion.
- Linear.

Usar:

- Cards modernas.
- Sombras suaves.
- Bordes redondeados.
- Gradientes cálidos.
- Glassmorphism ligero.
- Sidebar moderno.
- Tablas avanzadas.
- KPIs visuales.
- Alertas inteligentes.
- Formularios limpios.
- Modales modernos.
- Iconografía minimalista.
- Dark mode opcional.

---

## Login Requirements

El login es muy importante.

Debe tener:

- Layout dividido en dos columnas.
- Panel izquierdo oscuro con gradiente café.
- Panel derecho claro y minimalista.
- Diseño elegante tipo SaaS premium.
- Fondo con patrones suaves relacionados al café.
- Cards con bordes redondeados grandes.
- Inputs modernos con iconos.
- Botón principal con gradiente café/naranja.

### Left Panel

Debe incluir:

- Logo de Cafequipe o Syncra.
- Texto principal:

“Gestión inteligente de inventario, recepción y despacho.”

- Descripción corporativa.
- Cards informativas:
  - Inventario en vivo.
  - Despacho regional.
  - Indicadores.
  - Alertas.
- Indicadores:
  - Acceso seguro.
  - Roles y permisos.
  - Auditoría operativa.

### Right Panel

Debe incluir:

- Formulario elegante.
- Correo corporativo.
- Contraseña.
- Recuperar contraseña.
- Recordar sesión.
- Botón moderno.
- Roles disponibles visibles.

---

## UX Principles

Cuando Claude diseñe pantallas, debe priorizar:

- Claridad visual.
- Poca fricción operativa.
- Jerarquía de información.
- Estados visibles.
- Acciones principales fáciles de encontrar.
- Tablas filtrables.
- Alertas comprensibles.
- Flujo lógico para usuarios no técnicos.
- Diseño responsive.
- Experiencia cercana a un software empresarial real.

---

## Code Generation Rules

Cuando Claude genere código:

1. Usar TypeScript siempre que sea posible.
2. Mantener componentes reutilizables.
3. Separar lógica de UI.
4. Usar nombres claros y de negocio.
5. Evitar código quemado innecesario.
6. Mantener estructura escalable.
7. Incluir validaciones básicas.
8. Usar estados semánticos.
9. Mantener consistencia visual con Cafequipe.
10. Evitar soluciones demasiado genéricas.

---

## Frontend Folder Suggestion

```txt
src/
  app/
  modules/
    auth/
    dashboard/
    inventory/
    warehouses/
    production/
    requests/
    users/
    reports/
    audit/
    notifications/
  shared/
    components/
    layouts/
    hooks/
    utils/
    constants/
    types/
    services/
  styles/