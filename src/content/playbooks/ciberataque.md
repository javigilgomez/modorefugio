---
title: "Guía de supervivencia ante ciberataques en casa (0–72 h + PDF imprimible)"
nombre: Ciberataque
subtitle: "Qué falla primero y cómo aguantar 72 horas sin bancos, pagos ni nube"
description: "Guía práctica para hogares en España ante ciberataques y caídas masivas de pagos, banca o servicios: cronología 0–72 h, los 12 pasos de preparación, línea 017 de INCIBE y dossier PDF imprimible."
icon: shield-alert
photo: ciber
grupo: sociedad
orden: 4
resumen: "Si el ataque es contra ti: desconecta el equipo, cambia primero el correo desde otro dispositivo limpio, llama al banco por el teléfono de la tarjeta y pide ayuda gratis en el 017 (INCIBE). Si es una caída masiva: efectivo en billetes pequeños, radio FM y copias en papel."
escena:
  lugar: "Tu casa · Cualquier día laborable"
  hora: "08:31"
  texto: >-
    08:31. En la panadería el datáfono da error. En el súper de al lado, tampoco funciona Bizum y la app del banco no carga. En el móvil entra un SMS supuestamente de tu entidad pidiendo «verificar tu tarjeta» con un enlace. Diez minutos después las noticias hablan de un ciberataque sobre una infraestructura de pagos y las redes móviles empiezan a saturarse.
  gancho: >-
    No puedes impedir que ataquen a tu banco o a Redsys. Sí puedes estar preparado para pasar 72 horas sin depender de ellos.
senales:
  - "Servicios esenciales (Redsys, bancos, transporte, administraciones o telecos) fallan a la vez y los medios informan de un ciberataque o brecha masiva."
  - "Te llegan avisos de inicio de sesión o cargos que no reconoces, o te quedas bloqueado fuera de tu correo o banca online."
  - "Tu ordenador muestra un aviso de rescate (ransomware) o tus archivos aparecen cifrados con extensiones extrañas."
  - "Recibes SMS o llamadas urgentes «de tu banco», Hacienda o paquetería aprovechando una caída real."
primero:
  - "<strong>Desconecta</strong> de internet el dispositivo afectado (Wi-Fi y cable). No enchufes USB ni discos de copia; si hay ransomware, no lo apagues ni formatees antes de consultar."
  - "<strong>Cambia primero tu correo electrónico</strong> desde otro dispositivo limpio (es la llave para restablecer todas tus demás cuentas) y activa 2FA sin SMS."
  - "Llama a tu <strong>banco</strong> por el número impreso en el reverso de la tarjeta (nunca por un teléfono recibido por SMS) y pide número de incidencia."
  - "Pide orientación gratuita y confidencial en el <strong>017 (INCIBE)</strong> y no pagues ningún rescate ni dictes códigos OTP por teléfono."
fases:
  - titulo: Si el ataque es contra ti (equipo, cuenta o tarjeta)
    cuando: "Primeros 30 minutos"
    pasos:
      - { t: "Aísla el equipo afectado: desconecta Wi-Fi y cable de red. No conectes memorias USB ni discos de copia de seguridad.", critico: true }
      - { t: "Desde otro dispositivo limpio, cambia primero la contraseña de tu correo electrónico y luego la del banco y redes. Activa verificación en 2 pasos por app (TOTP) o llave física.", critico: true }
      - "Llama a tu banco por el teléfono oficial de la tarjeta para bloquear tarjetas afectadas, revisar movimientos y pedir número de reclamación."
      - "Guarda pruebas: haz capturas de pantalla de SMS, correos, remitentes, números de teléfono y cargos."
      - "Avisa a tus contactos si te han suplantado en WhatsApp o redes para evitar que caigan en peticiones de Bizum."
  - titulo: Si la caída es masiva (bancos, pagos, fibra o servicios)
    cuando: "Horas 0 a 72"
    pasos:
      - { t: "No reintentes pagos denegados en bucle en datáfonos o webs: anota hora, comercio e importe y pasa al efectivo en billetes pequeños (5, 10 y 20 €) o a tu segundo banco.", critico: true }
      - "Ignora cualquier SMS o llamada sobre la incidencia («renueva tu tarjeta aquí», «desbloquea tu cuenta»): las campañas de phishing arrancan en la primera hora."
      - "Si cae la fibra y se satura 4G/5G, usa radio FM a pilas (RNE y emisoras locales) para seguir avisos oficiales y envía SMS cortos en lugar de insistir con llamadas."
      - "Mantén cargados los móviles con baterías portátiles y ten a mano tu carpeta física con teléfonos, pólizas y extractos."
  - titulo: Recuperación y auditoría posterior
    cuando: "Días 2 a 7"
    pasos:
      - "Llama al 017 (INCIBE) si necesitas orientación técnica y denuncia ante Policía Nacional (091) o Guardia Civil (062) si hubo fraude o robo de datos."
      - "Audita los extractos de tus cuentas una vez al día durante al menos dos semanas desde la app oficial."
      - "Desconfía de la segunda ola de estafas «de verificación» o «devolución de cargos» cuando vuelvan los servicios."
      - "Restaura archivos solo desde copias de seguridad que permanecieran desconectadas durante el incidente."
noHagas:
  - "No pagues rescates (ransomware): no garantiza recuperar tus archivos y te marca como objetivo rentable."
  - "No dictes códigos SMS ni autorices operaciones porque alguien te llame diciendo ser tu banco o la policía."
  - "No pulses enlaces en SMS o correos sobre una caída o brecha de seguridad; abre siempre la app oficial o teclea la dirección."
  - "No conectes tu disco de copias de seguridad a un ordenador sospechoso de estar infectado."
  - "No vacíes tu cuenta corriente por pánico: los depósitos están cubiertos por el FGD (hasta 100.000 € por titular y entidad); ten en casa solo el efectivo operativo para 72 h–1 semana."
despues:
  - "Renueva las tarjetas si tu entidad lo recomienda tras una brecha de pagos y baja los límites diarios de Bizum y transferencias."
  - "Activa verificación en 2 pasos sin SMS (app TOTP o llave física FIDO2) empezando por correo, banco y operadora."
  - "Usa un gestor de contraseñas con claves únicas de 16+ caracteres e imprime los códigos de recuperación en papel."
  - "Guarda una copia de tu certificado digital FNMT y documentos clave en un USB metálico cifrado que viva desconectado."
prepara:
  basico:
    - "Efectivo en billetes pequeños (5, 10 y 20 €): 70–100 € por adulto"
    - "Verificación en dos pasos (app TOTP) en correo y banco + códigos impresos"
    - "Alertas push activadas para cada movimiento bancario"
    - "Radio FM a pilas y batería portátil cargada"
  avanzado:
    - "Segunda cuenta bancaria y segunda red de tarjeta (Visa + Mastercard)"
    - "Llave de seguridad física FIDO2 (USB/NFC) para correo y cuentas críticas"
    - "USB metálico cifrado desconectado + carpeta ignífuga con extractos, DNI y pólizas"
    - "Palabra clave familiar contra estafas con voz clonada por IA y simulacro offline"
categorias: [documentos-y-dinero, comunicaciones]
faq:
  - q: "¿Qué hago si un ciberataque bloquea mi banco, Redsys o los pagos con tarjeta?"
    a: "No reintentes el pago en bucle para evitar cargos duplicados. Pasa a tu segundo banco o usa efectivo en billetes pequeños (5, 10 y 20 €): conviene tener en casa entre 70 y 100 euros por adulto como mínimo. Más detalle en <a href='/preparate/documentos-y-dinero/cuanto-efectivo-tener-en-casa/'>cuánto efectivo tener en casa</a>."
  - q: "¿Qué es el 017 y cuándo conviene llamar?"
    a: "Es la línea gratuita y confidencial de Tu Ayuda en Ciberseguridad del INCIBE (Instituto Nacional de Ciberseguridad). Atiende dudas sobre fraudes, phishing, robo de cuentas, brechas de datos o ransomware tanto por teléfono como por WhatsApp y Telegram oficiales."
  - q: "¿Quién paga si me roban dinero de la cuenta o la tarjeta tras un ciberataque?"
    a: "Según la Ley de Servicios de Pago (RD-ley 19/2018), en pagos no autorizados por robo o clonación tu responsabilidad máxima antes de avisar es de 50 € (y 0 € tras notificar al banco). En cambio, si caes en phishing o vishing y autorizas tú el código o Bizum, la entidad suele discutirlo: por eso las alertas inmediatas y no dictar nunca códigos por teléfono son clave."
  - q: "¿Debo apagar el ordenador si aparece un mensaje de ransomware?"
    a: "Lo prioritario es desconectarlo inmediatamente de internet (Wi-Fi y cable) y no enchufar ningún USB. Si vas a pedir ayuda técnica o denunciar, no lo apagues ni formatees hasta que te indiquen cómo proceder."
  - q: "¿Sirve de algo el Fondo de Garantía de Depósitos (FGD) frente a un ciberataque?"
    a: "El FGD cubre hasta 100.000 € por titular y entidad si quiebra el banco, no los robos por estafa ni las caídas temporales de servicio. Aun así, en una caída temporal tu saldo no desaparece: el problema práctico es quedarte sin acceso durante horas o días."
  - q: "¿Cómo protejo mi certificado digital FNMT y mis documentos frente al ransomware?"
    a: "Exporta una copia del certificado con contraseña robusta junto a tus pólizas, escrituras y extractos en un USB metálico cifrado que permanezca físicamente desconectado del ordenador, y guarda las copias clave en papel dentro de una carpeta ignífuga."
fuentes:
  - { nombre: "INCIBE: Balance de Ciberseguridad 2025 (122.223 incidentes y línea 017)", url: "https://www.incibe.es/incibe/sala-de-prensa/incibe-detecto-mas-de-122000-incidentes-de-ciberseguridad-en-2025" }
  - { nombre: "INCIBE: Tu Ayuda en Ciberseguridad (017)", url: "https://www.incibe.es/linea-de-ayuda-en-ciberseguridad" }
  - { nombre: "RTVE Noticias: Redsys reconoce un ciberataque sobre 500.000 tarjetas (dic 2026)", url: "https://www.rtve.es/noticias/20261214/plataforma-pagos-redsys-reconoce-ciberataque-pasado-30-noviembre-pero-sin-danos-a-clientes/17357763.shtml" }
  - { nombre: "Europa Press: Oleada de ciberataques en España — Redsys, Renfe, Aena, AEAT, Red.es y GLS (dic 2026)", url: "https://www.europapress.es/economia/noticia-ciberataques-espana-empresas-organismos-sido-afectados-datos-filtrado-protegerse-20261221132117.html" }
  - { nombre: "Policía Nacional: denuncias y delitos tecnológicos", url: "https://www.policia.es/" }
actualizado: 2026-12-21
---

<div style="background:#0A1D19;color:#F4F1EA;border:2px solid #E59A2B;border-left:6px solid #E59A2B;padding:1.5rem 1.75rem;margin:0 0 2rem 0;">
  <p style="font-family:monospace;font-size:0.8rem;letter-spacing:0.1em;color:#E59A2B;margin:0 0 0.4rem 0;text-transform:uppercase;">DOSSIER IMPRIMIBLE A4 · 6 PÁGINAS · GRATIS Y SIN REGISTRO</p>
  <h2 style="color:#FFFFFF;margin:0 0 0.5rem 0;font-size:1.35rem;">Guía de Supervivencia ante Ciberataques en el Hogar (PDF)</h2>
  <p style="color:#D2DDD9;margin:0 0 1rem 0;font-size:0.96rem;">Incluye la cronología completa 0–72 h, matriz de pagos sin red, los 12 movimientos de preparación, hoja familiar para rellenar a bolígrafo y <strong>tarjeta recortable</strong> para cartera o nevera (112, 017 INCIBE, teléfonos de bloqueo y punto de encuentro).</p>
  <a href="/pdf/guia-ciberataque-hogar.pdf" download style="display:inline-block;background:#E59A2B;color:#081412;font-weight:700;padding:0.75rem 1.35rem;text-decoration:none;border-radius:3px;">Descargar Dossier PDF (A4 · 6 págs) ↓</a>
</div>

## Por qué importa ahora: lo que muestran los titulares recientes en España

En diciembre de 2026 los ciberataques han dejado de ser una noticia abstracta para convertirse en tema de sobremesa. En cuestión de días se han sucedido incidentes y brechas de seguridad en infraestructuras que usamos todos: **Redsys** reconoció un ataque el 30 de noviembre (Cyber Monday) que expuso los datos de unas **500.000 tarjetas bancarias** tecleadas manualmente en compras online (RTVE / El País), y Europa Press recogía el 21 de diciembre una oleada de incidentes en **Renfe, Aena, la Agencia Tributaria, Red.es y GLS**.

Los datos oficiales confirman la tendencia de fondo:

- **Brechas de datos multiplicadas por 2,5:** entre enero y octubre de 2026, la Agencia Española de Protección de Datos (AEPD) recibió **7.090 notificaciones de brechas de datos personales**, frente a las **2.765 de todo 2025**.
- **INCIBE en máximos:** en su último balance anual gestionó **122.223 incidentes** (+26 % anual) y la línea gratuita **017** superó las **142.000 consultas** (+45 %). En operadores esenciales (directiva NIS2), **Banca (34 %)**, **Transporte (14 %)** y **Energía (8 %)** concentraron la mayor parte de los incidentes.
- **El golpe real para una familia:** casi nunca eres el objetivo personal de un hacker sofisticado; eres el **daño colateral** cuando caen los datáfonos, se bloquea una plataforma, se filtra tu tarjeta o arranca una campaña de SMS falsos aprovechando la confusión.

## Cronología 0–72 h: qué falla primero en casa

| Ventana | Qué suele ocurrir | Qué te protege |
| :--- | :--- | :--- |
| **T+00:00 (0–30 min)** | Datáfonos deniegan tarjetas, Bizum o la app del banco no cargan. Quien reintenta el pago en bucle acaba con cargos duplicados. | Anotar hora e importe, no repetir el cobro y pasar a efectivo o segundo banco. |
| **T+00:30 (1–2 h)** | Se saturan 4G/5G y líneas de atención. Arranca la primera oleada de SMS y llamadas phishing suplantando bancos o paquetería. | Regla del enlace cero y teléfono oficial impreso en el reverso de la tarjeta. |
| **T+02:00 (2–12 h)** | Colas en cajeros; comercios y gasolineras pasan a «solo efectivo» y se quedan sin cambio para billetes grandes. | Reserva doméstica en billetes de **5, 10 y 20 €** + monedas. |
| **T+24:00 (Día 1–2)** | Retrasos en citas previas, portales públicos, envíos o nóminas. Todo lo que solo existía en la nube queda inaccesible. | Carpeta física con extractos, pólizas, DNI y teléfonos + USB cifrado desconectado. |
| **T+72:00 (Día 3+)** | Vuelta escalonada de servicios y segunda ola de estafas ofreciendo «desbloquear tu cuenta» o «devolver cargos». | Auditar extractos una vez al día desde la app oficial y consultar dudas en el **017**. |

## Matriz de supervivencia: qué sigue funcionando cuando algo cae

| Medio de pago | Tu banco caído | Redsys / TPV caído | Sin 4G ni fibra | Sin luz en tienda |
| :--- | :---: | :---: | :---: | :---: |
| **Efectivo (billetes pequeños)** | Funciona | Funciona | Funciona | Funciona |
| **Tarjeta de un 2.º banco** | Funciona | Parcial | No funciona | No funciona |
| **Otra red (mismo banco)** | No funciona | Parcial | No funciona | No funciona |
| **Bizum / Pago móvil** | No funciona | Parcial | No funciona | No funciona |

## Los 12 movimientos para preparar tu hogar en una tarde

### Bloque 1 · Dinero, banca y pagos sin red
1. **Efectivo en billetes pequeños:** guarda entre **70 y 100 € por adulto** como mínimo para 72 h (o una semana de compras básicas) en billetes de 5, 10 y 20 €. No vacíes tu cuenta corriente: el dinero en el banco está protegido por el FGD.
2. **Dos bancos, dos redes y pago tokenizado:** mantén una segunda cuenta con colchón para 1–2 semanas y combina Visa + Mastercard de entidades distintas. En compras web, usa **tarjeta virtual/prepago** o Apple/Google Pay en lugar de teclear tu tarjeta principal a mano.
3. **Comprobantes en papel:** imprime cada trimestre el resumen de tus cuentas, IBAN, teléfonos de bloqueo, pólizas (hogar/coche), contratos de suministros y fotocopias de DNI/NIE.
4. **Recibos y límites bajos:** apunta tus domiciliaciones con vía alternativa de pago, apaga tarjetas que no uses y fija límites diarios bajos en Bizum y transferencias inmediatas.

### Bloque 2 · Accesos, contraseñas y documentos fuera de la nube
5. **2FA sin SMS — empezando por el correo:** quien controla tu correo puede restablecer todas tus demás cuentas. Pasa correo, banco y operadora a **app autenticadora (TOTP)** o **llave física FIDO2**.
6. **Gestor de claves + códigos impresos:** usa contraseñas únicas de 16+ caracteres en cada servicio (Bitwarden, KeePassXC, 1Password) e imprime los códigos de recuperación en un sobre cerrado en casa.
7. **Cl@ve, DNIe, Certificado FNMT y USB cifrado:** exporta tu certificado digital y documentos críticos en un **USB metálico cifrado** que viva físicamente desconectado del ordenador (intocable para el ransomware).
8. **Blindaje contra SIM swap, phishing y voz clonada:** activa el PIN de la SIM, enciende alertas push de cada movimiento bancario y acuerda una **palabra clave familiar** para desactivar llamadas urgentes con voz clonada por IA.

### Bloque 3 · Comunicaciones, energía y plan familiar
9. **Radio FM a pilas + mapas offline:** cuando caen la fibra y las antenas (como el 28 de abril de 2025), **RNE** y las emisoras locales son tu canal verificado. En congestión móvil, los **SMS** entran mejor que las llamadas.
10. **Energía de respaldo:** una batería portátil cargada por adulto, linterna LED con pilas, agua para 72 h y el depósito del coche por encima de la mitad.
11. **Plan familiar en papel:** acuerda dos puntos de encuentro (cerca de casa y fuera del barrio) y un contacto fuera de tu provincia escritos a mano.
12. **Simulacro de 3 horas offline:** apaga Wi-Fi y datos una tarde en casa para comprobar qué depende en secreto de una app o de la nube.

## Equipo práctico recomendado para un ciberataque o apagón digital

No necesitas comprar tecnología compleja: cinco piezas sencillas cubren comunicaciones sin internet, blindaje de cuentas, copias desconectadas, protección documental y energía básica.

- **Radio FM/AM a pilas (o dinamo) de emergencia** — Para seguir RNE y avisos oficiales sin fibra ni 4G: <a href="https://www.amazon.es/s?k=radio+emergencia+fm+pilas+dinamo&tag=modorefugio-21" rel="nofollow sponsored noopener" target="_blank">Ver radios FM a pilas en Amazon.es →</a>
- **Llave de seguridad física FIDO2 (USB-C / NFC, tipo YubiKey)** — Bloquea el phishing incluso ante webs clonadas en tu correo y cuentas críticas: <a href="https://www.amazon.es/s?k=llave+seguridad+fido2+yubikey+usb+c+nfc&tag=modorefugio-21" rel="nofollow sponsored noopener" target="_blank">Ver llaves de seguridad FIDO2 en Amazon.es →</a>
- **Memoria USB metálica resistente** — Para guardar cifrados y desconectados tu certificado digital FNMT, extractos y documentos: <a href="https://www.amazon.es/s?k=memoria+usb+metalica+resistente+64gb+128gb&tag=modorefugio-21" rel="nofollow sponsored noopener" target="_blank">Ver memorias USB metálicas en Amazon.es →</a>
- **Carpeta ignífuga e impermeable A4** — Para custodiar tu efectivo de reserva, copias de DNI, pólizas, códigos impresos y el dossier de esta guía: <a href="https://www.amazon.es/s?k=carpeta+ignifuga+impermeable+documentos+a4&tag=modorefugio-21" rel="nofollow sponsored noopener" target="_blank">Ver carpetas ignífugas en Amazon.es →</a>
- **Batería portátil (power bank) o estación de energía portátil** — Para mantener móviles y router 4G operativos durante cortes prolongados: <a href="https://www.amazon.es/s?k=power+bank+20000+mah+carga+rapida&tag=modorefugio-21" rel="nofollow sponsored noopener" target="_blank">Ver baterías portátiles en Amazon.es →</a> · <a href="/imprescindibles/estaciones-de-energia-portatiles/">Comparativa de estaciones de energía</a>.

<p style="font-size:0.82rem;color:var(--color-text-muted);border-top:1px solid var(--color-border);padding-top:0.75rem;margin-top:1rem;"><em>En calidad de Afiliado de Amazon, Modo Refugio obtiene ingresos por las compras adscritas que cumplen los requisitos aplicables, sin coste adicional para ti.</em></p>

## Enlaces relacionados en Modo Refugio

- Si el problema afecta solo a datáfonos, cajeros o Bizum: [Playbook de caída de Redsys, tarjetas y Bizum](/playbook/caida-pagos-banca-redsys/).
- Si el incidente viene acompañado de un corte eléctrico: [Playbook de apagón eléctrico](/playbook/apagon/).
- Si cae internet de forma generalizada: [Playbook de caída mundial de internet](/playbook/caida-mundial-de-internet/).
- Para calcular tu reserva de billetes pequeños: [Cuánto efectivo tener en casa](/preparate/documentos-y-dinero/cuanto-efectivo-tener-en-casa/).
