# Aportes: cómo activar las cuatro pasarelas

Las lecciones 1.01 a 1.10 son libres. Desde la 1.11 se necesita un aporte vigente:

| Plan        | Valor  | Clave interna |
|-------------|--------|---------------|
| Mensual     | 5 USD  | `mes`         |
| Tres meses  | 10 USD | `trimestre`   |
| Seis meses  | 18 USD | `semestre`    |
| Un año      | 30 USD | `anual`       |

**Lo más sencillo: configurarlas desde el panel.** Entra a `#/admin/integraciones` con una cuenta de
administración, pega las credenciales de cada pasarela, guarda y pulsa «Probar conexión». Los secretos
se guardan cifrados (AES-256-GCM con `CLAVE_CIFRADO`) y se aplican en menos de un minuto, sin volver a
desplegar. Ahí mismo está la dirección de avisos (webhook) de cada pasarela, con botón para copiarla.
Los valores en USD y en pesos, el nombre de cada plan, cuáles se ofrecen y cuántas lecciones son
libres se cambian en `#/admin/planes`.

También sirven las variables de entorno de Vercel (proyecto `guitarchallenge`, entornos Production y
Preview): lo guardado en el panel tiene prioridad, y si el panel está vacío se usa la variable. Con
variables hay que volver a desplegar después de cambiarlas.

Cada pasarela aparece en `#/aportes` **solo cuando está configurada**. Mientras no haya ninguna, la
página dice «Las formas de pago se están activando» y **toda la ruta sigue abierta**: el bloqueo desde
la 1.11 empieza solo cuando hay al menos una forma de pago activa.

El acceso nunca se decide con lo que diga el navegador: o el aviso llega firmado (Lemon Squeezy) o el
servidor consulta la pasarela con nuestras credenciales (PayPal, Mercado Pago, Wompi).

---

## 1. Lemon Squeezy (tarjeta, en USD, se renueva sola)

Lemon Squeezy es «merchant of record»: cobra, factura y paga impuestos internacionales por ti.

1. Crea la tienda en https://app.lemonsqueezy.com y completa la verificación de identidad y el pago (payouts).
2. Crea **un producto de suscripción con cuatro variantes** (o cuatro productos):
   - «Mensual» 5 USD cada 1 mes · «Tres meses» 10 USD cada 3 meses · «Seis meses» 18 USD cada 6 meses · «Un año» 30 USD cada 12 meses.
   - En cada variante, *Confirmation modal → Button link*: `https://www.guitarchallenge.org/?aporte=lemonsqueezy`
3. Copia el enlace de compra (*Share → Checkout link*) de cada variante.
4. *Settings → Webhooks → +*:
   - URL: `https://www.guitarchallenge.org/api/aportes/aviso?pasarela=lemonsqueezy`
   - Signing secret: una frase larga al azar (la misma va en `LEMONSQUEEZY_SECRETO_AVISOS`).
   - Eventos: `subscription_created`, `subscription_updated`, `subscription_cancelled`, `subscription_resumed`,
     `subscription_expired`, `subscription_paused`, `subscription_unpaused`, `subscription_payment_success`.
5. Variables:
   ```
   LEMONSQUEEZY_ENLACES = mes=https://…/checkout/buy/AAA,trimestre=https://…/buy/BBB,semestre=https://…/buy/CCC,anual=https://…/buy/DDD
   LEMONSQUEEZY_SECRETO_AVISOS = <el signing secret del webhook>
   ```
   Para probar, activa *Test mode* en Lemon Squeezy y usa los enlaces de prueba.

## 2. PayPal (en USD, se renueva sola)

1. Cuenta **PayPal Business** verificada.
2. https://developer.paypal.com → *Apps & Credentials* → *Create App* (modo Live; para pruebas, Sandbox).
   Copia *Client ID* y *Secret*.
3. Crea los planes (*PayPal → Pay & Get Paid → Subscriptions → Create plan*, o con la API):
   un producto «Guitar Challenge» y cuatro planes: 5 USD/1 mes, 10 USD/3 meses, 18 USD/6 meses, 30 USD/12 meses,
   sin periodo de prueba. Copia cada *Plan ID* (`P-…`).
4. En la app del paso 2 → *Webhooks → Add webhook*:
   - URL: `https://www.guitarchallenge.org/api/aportes/aviso?pasarela=paypal`
   - Eventos: `BILLING.SUBSCRIPTION.*` (todos) y `PAYMENT.SALE.COMPLETED`.
5. Variables:
   ```
   PAYPAL_CLIENT_ID = …
   PAYPAL_CLIENT_SECRET = …
   PAYPAL_PLANES = mes=P-AAA,trimestre=P-BBB,semestre=P-CCC,anual=P-DDD
   PAYPAL_ENTORNO = sandbox        ← solo para pruebas; bórrala en producción
   ```

## 3. Mercado Pago (moneda local, se renueva sola)

1. Cuenta de Mercado Pago del país donde vas a cobrar (Colombia → COP).
2. https://www.mercadopago.com.co/developers/panel/app → *Crear aplicación* (producto: Suscripciones).
   Copia el **Access Token de producción** (`APP_USR-…`). Para pruebas usa el de prueba (`TEST-…`) y usuarios de prueba.
3. En la aplicación → *Webhooks → Configurar notificaciones*:
   - URL de producción: `https://www.guitarchallenge.org/api/aportes/aviso?pasarela=mercadopago`
   - Eventos: *Planes y suscripciones* (`subscription_preapproval`) y *Pagos autorizados de suscripción* (`subscription_authorized_payment`).
4. Variables:
   ```
   MP_ACCESS_TOKEN = APP_USR-…
   MP_MONEDA = COP                         ← opcional; COP por defecto
   PRECIOS_LOCALES = 20000,40000,72000,120000   ← mes, tres meses, seis meses, un año (también los usa Wompi)
   ```
   Ajusta `PRECIOS_LOCALES` al cambio que quieras (5, 10, 18 y 30 USD). Si no la pones, se usan esos valores.
   Mercado Pago exige que la persona pague con la cuenta de Mercado Pago del mismo correo que usa en Google;
   si no coincide, la pasarela le avisa.

## 4. Wompi (Colombia: PSE, Nequi, tarjeta; pago por periodo, sin renovación)

Wompi no ofrece cobro recurrente en su checkout, así que cada aporte cubre su periodo y al vencer la
persona vuelve a aportar.

1. Cuenta en https://comercios.wompi.co (Bancolombia), con los documentos del comercio.
2. *Desarrolladores*: copia la **llave pública** (`pub_prod_…`) y el **secreto de integridad** (`prod_integrity_…`).
   Con la llave `pub_test_…` y el secreto de pruebas todo funciona en sandbox.
3. *Desarrolladores → URL de eventos*: `https://www.guitarchallenge.org/api/aportes/aviso?pasarela=wompi`
4. Variables:
   ```
   WOMPI_LLAVE_PUBLICA = pub_prod_…
   WOMPI_SECRETO_INTEGRIDAD = prod_integrity_…
   ```

---

## Otras variables

```
SITIO_URL = https://www.guitarchallenge.org   ← opcional; a dónde vuelve la persona después de pagar
```

## Cómo se ve el flujo

1. La persona entra con Google, abre `#/aportes` (o una lección desde la 1.11) y elige plan y pasarela.
2. El servidor arma el pago (`POST /api/aportes`, acción `iniciar`) y la manda a la pasarela.
3. Al volver (`/?aporte=<pasarela>&…`) la app pide `confirmar`: el servidor consulta la pasarela y guarda el aporte.
4. Los avisos (`/api/aportes/aviso?pasarela=…`) mantienen al día renovaciones, cancelaciones y vencimientos.
5. La tabla `aportes` guarda pasarela, id externo, plan, estado, vigencia y enlace para administrar.
   Nunca datos de tarjeta.

## Límites que conviene saber

- El contenido de las lecciones vive en archivos estáticos del sitio. El bloqueo desde la 1.11 es de la
  interfaz, y el servidor no guarda avance de esas lecciones sin aporte. Alguien con conocimientos técnicos
  podría leer el texto de las lecciones en el código; para un proyecto sin ánimo de lucro es un equilibrio razonable.
- Borrar la cuenta no cancela una suscripción en la pasarela: la app lo advierte antes de borrar.
