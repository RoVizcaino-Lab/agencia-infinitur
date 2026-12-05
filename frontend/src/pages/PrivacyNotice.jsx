// Aviso de privacidad (texto fijo, tomado de "Aviso de privacidad INFINITUR.pdf", act. 4-dic-2026)

const EMAIL = "contacto@infinitur.com";
const PHONE_DISPLAY = "55 3654 2741";
const PHONE_TEL = "+525536542741";

const Mail = () => (
  <a href={`mailto:${EMAIL}`} className="text-green-700 font-semibold hover:underline">{EMAIL}</a>
);

const ENCARGADOS = [
  ["Meta Platforms, Inc. (WhatsApp, Messenger, Instagram)", "Recepción y envío de comunicaciones"],
  ["Google LLC (Gmail, Google Sheets, Google Drive)", "Correo electrónico y registro de titulares y reservaciones"],
  ["Anthropic, PBC (Claude)", "Generación de respuestas del asistente virtual"],
  ["Telegram Messenger Inc.", "Avisos internos al personal de Viajes Infinitur sobre solicitudes, reservaciones y pagos"],
  ["Proveedores de alojamiento web y automatización de procesos", "Operación del sitio web y de los sistemas de Viajes Infinitur"],
];

export default function PrivacyNotice() {
  return (
    <div data-testid="privacy-page" className="bg-white pb-20">
      {/* HERO */}
      <section className="pt-32 pb-10 text-center">
        <div className="max-w-3xl mx-auto px-5">
          <div className="text-xs uppercase tracking-[0.25em] text-orange-500 font-bold mb-4">Legal</div>
          <h1 className="font-display text-[44px] md:text-[55px] text-text-main leading-[1.05] tracking-tight mb-5">
            Aviso de privacidad
          </h1>
          <p className="text-text-sec text-lg md:text-[16px]">
            Cómo tratamos y protegemos tus datos personales.
          </p>
        </div>
      </section>

      <div className="max-w-[860px] mx-auto px-5"><hr className="border-[#E8E6E0]" /></div>

      <article className="max-w-[860px] mx-auto px-5 pt-10 space-y-12 text-[14px] leading-relaxed text-text-main/90">
        <Section n="I" title="Identidad">
          <p>
            El nombre comercial <strong className="text-text-main">Viajes Infinitur</strong>, razón social Marco Iván Rodríguez León,
            con domicilio para oír y recibir notificaciones en Calle Abasolo 193, int. 1, colonia Del Carmen, alcaldía Coyoacán,
            código postal 04100, Ciudad de México, es responsable del tratamiento de los datos personales proporcionados, los
            cuales serán protegidos de conformidad con la Ley Federal de Protección de Datos Personales en Posesión de los
            Particulares, su Reglamento y demás normatividad aplicable (en conjunto, la "Ley").
          </p>
          <p>
            Para cualquier asunto relacionado con el presente Aviso de Privacidad, el titular podrá dirigirse a Viajes Infinitur
            a través del correo electrónico <Mail /> o del número de teléfono{" "}
            <a href={`tel:${PHONE_TEL}`} className="text-green-700 font-semibold hover:underline whitespace-nowrap">{PHONE_DISPLAY}</a>.
          </p>
        </Section>

        <Section n="II" title="Datos personales sometidos a tratamiento">
          <p>
            Para el cumplimiento de las finalidades señaladas en el presente Aviso de Privacidad, Viajes Infinitur podrá recabar,
            de manera directa o a través de medios electrónicos, incluyendo WhatsApp, Facebook Messenger, Instagram, TikTok,
            correo electrónico y su sitio web, las siguientes categorías de datos personales:
          </p>
          <List items={[
            "Datos de identificación y contacto: nombre completo, número telefónico, correo electrónico y nombre de usuario en redes sociales.",
            "Fecha de nacimiento y edad de cada viajero, incluidos sus acompañantes, proporcionadas en el formulario de viaje o durante la conversación. Los datos de menores de edad deberán ser proporcionados por su madre, padre o tutor.",
            "Datos relativos a la contratación de servicios: salidas consultadas o reservadas, tipo de hospedaje, número de acompañantes, montos pagados y saldos pendientes.",
            "Contenido de las comunicaciones que el titular dirija a Viajes Infinitur, incluidos los comentarios públicos en sus publicaciones y la referencia del anuncio desde el cual el titular inicie una conversación.",
            "Datos contenidos en identificaciones oficiales o pasaporte, exclusivamente cuando el servicio contratado así lo requiera.",
          ]} />
          <p>
            Viajes Infinitur no recaba datos personales sensibles. Asimismo, no solicita, a través de sus canales de mensajería,
            datos de tarjetas bancarias, contraseñas ni claves de acceso del titular.
          </p>
        </Section>

        <Section n="III" title="Finalidades del tratamiento">
          <p>
            Los datos personales serán tratados para las siguientes finalidades primarias, las cuales son necesarias para la
            existencia, mantenimiento y cumplimiento de la relación jurídica entre el titular y Viajes Infinitur:
          </p>
          <List items={[
            "Atender las solicitudes de información y proporcionar cotizaciones de los servicios turísticos ofrecidos.",
            "Registrar, administrar y dar seguimiento a las reservaciones, pagos y saldos del titular.",
            "Coordinar la prestación del servicio contratado y comunicar al titular la información relativa al mismo, incluyendo horarios, puntos de encuentro, recordatorios y modificaciones.",
            "Conocer la edad de los viajeros para brindarles la atención y las condiciones adecuadas durante el viaje.",
            "Atender quejas, aclaraciones, solicitudes y requerimientos del titular.",
          ]} />
          <p>
            De manera adicional, y siempre que el titular no manifieste su negativa, los datos personales podrán ser tratados
            para las siguientes finalidades secundarias, las cuales no son necesarias para la prestación del servicio:
          </p>
          <List items={[
            "Envío de promociones, ofertas, descuentos y novedades sobre los servicios de Viajes Infinitur.",
            "Elaboración de estadísticas y análisis internos sobre la demanda de los servicios.",
          ]} />
          <p>
            En caso de que el titular no desee que sus datos personales sean tratados para las finalidades secundarias, podrá
            manifestar su negativa en cualquier momento mediante solicitud enviada al correo electrónico <Mail />, o bien
            mediante el envío del mensaje "No deseo promociones" a través de WhatsApp, Messenger o Instagram. La negativa para
            el uso de sus datos personales con dichas finalidades no podrá ser motivo para negarle los servicios contratados.
          </p>
          <p>
            Se entenderá que el titular consiente tácitamente el tratamiento de sus datos personales conforme al presente Aviso
            de Privacidad cuando, habiéndolo puesto a su disposición, no manifieste su oposición.
          </p>
        </Section>

        <Section n="IV" title="Uso de herramientas de inteligencia artificial, remisiones y transferencias">
          <p>
            El titular reconoce y acepta que una parte de la atención brindada a través de los canales de mensajería de Viajes
            Infinitur es proporcionada por un asistente virtual basado en inteligencia artificial, el cual opera bajo la
            supervisión de Viajes Infinitur. El titular podrá solicitar en cualquier momento ser atendido por una persona.
          </p>
          <p>
            Para la operación de dichos servicios, Viajes Infinitur podrá remitir los datos personales a los siguientes
            encargados, quienes los tratarán únicamente por cuenta de Viajes Infinitur y para el cumplimiento de las finalidades
            descritas en el presente Aviso de Privacidad:
          </p>
          <div className="rounded-2xl overflow-hidden border border-[#E8E6E0]" data-testid="privacy-encargados">
            <div className="hidden sm:grid grid-cols-2 bg-[#F2F0EB] text-xs uppercase tracking-[0.15em] font-bold text-text-sec">
              <div className="px-5 py-3">Encargado</div>
              <div className="px-5 py-3">Finalidad de la remisión</div>
            </div>
            {ENCARGADOS.map(([who, why]) => (
              <div key={who} className="grid sm:grid-cols-2 border-t border-[#E8E6E0] first:border-t-0 sm:first:border-t">
                <div className="px-5 pt-4 sm:py-4 font-semibold text-text-main">{who}</div>
                <div className="px-5 pb-4 pt-1 sm:py-4 text-text-sec sm:text-text-main/90">{why}</div>
              </div>
            ))}
          </div>
          <p>
            Algunos de los encargados referidos podrán tratar los datos personales fuera del territorio nacional. Viajes
            Infinitur no comercializa, vende ni arrienda datos personales a terceros, y no realiza transferencias que requieran
            el consentimiento del titular en términos de la Ley.
          </p>
        </Section>

        <Section n="V" title="Derechos ARCO y revocación del consentimiento">
          <p>
            El titular tiene derecho a conocer qué datos personales posee Viajes Infinitur y para qué los utiliza (Acceso); a
            solicitar la corrección de su información cuando esté desactualizada, sea inexacta o incompleta (Rectificación); a
            que sea eliminada de los registros de Viajes Infinitur cuando considere que no está siendo utilizada adecuadamente
            (Cancelación); y a oponerse al uso de sus datos personales para fines específicos (Oposición). Asimismo, el titular
            podrá revocar en cualquier momento el consentimiento otorgado para el tratamiento de sus datos personales, así como
            limitar su uso o divulgación.
          </p>
          <p>
            Para el ejercicio de cualquiera de los derechos antes mencionados, el titular o su representante legal deberá
            presentar una solicitud mediante correo electrónico dirigido a <Mail />, la cual deberá contener:
          </p>
          <List items={[
            "Nombre del titular y medio para comunicarle la respuesta.",
            "Documentos que acrediten la identidad del titular o, en su caso, la representación legal.",
            "Descripción clara y precisa de los datos personales respecto de los que se busca ejercer alguno de los derechos.",
            "Cualquier otro elemento que facilite la localización de los datos personales, como el número telefónico, correo electrónico o nombre de usuario con el que el titular se comunicó con Viajes Infinitur.",
          ]} />
          <p>
            Viajes Infinitur comunicará al titular la determinación adoptada en un plazo máximo de veinte días hábiles contados
            a partir de la fecha de recepción de la solicitud y, de resultar procedente, la hará efectiva dentro de los quince
            días hábiles siguientes a la fecha en que se comunique la respuesta. Lo anterior, sin perjuicio del derecho del
            titular de acudir ante la autoridad competente en materia de protección de datos personales.
          </p>
        </Section>

        <Section n="VI" title="Procedimiento para la eliminación de datos personales" id="eliminar-datos">
          <p>
            Sin perjuicio de lo establecido en el apartado anterior, el titular podrá solicitar la eliminación de la totalidad
            de sus datos personales mediante cualquiera de los siguientes medios:
          </p>
          <List items={[
            <>Envío del mensaje "Eliminar mis datos" a través de WhatsApp, Messenger o Instagram, desde el número telefónico o la cuenta con la que se comunicó con Viajes Infinitur.</>,
            <>Correo electrónico dirigido a <Mail /> con el asunto "Eliminar mis datos", señalando el número telefónico, correo electrónico o nombre de usuario con el que se comunicó con Viajes Infinitur.</>,
          ]} />
          <p>
            Una vez verificada la identidad del solicitante, Viajes Infinitur procederá a la eliminación de los datos personales
            de sus registros en un plazo máximo de veinte días hábiles, y notificará al titular la conclusión del procedimiento.
            Lo anterior, salvo aquellos datos cuya conservación sea obligatoria en términos de las disposiciones legales
            aplicables, los cuales serán conservados únicamente durante el plazo que dichas disposiciones establezcan.
          </p>
        </Section>

        <Section n="VII" title="Modificaciones al Aviso de Privacidad">
          <p>
            Viajes Infinitur se reserva el derecho de efectuar en cualquier momento modificaciones o actualizaciones al presente
            Aviso de Privacidad, derivadas de reformas legislativas, políticas internas o nuevos requerimientos para la
            prestación de sus servicios. Dichas modificaciones estarán disponibles para el titular en esta misma dirección
            electrónica, con indicación de su fecha de actualización.
          </p>
        </Section>

        <p className="text-sm text-text-sec border-t border-[#E8E6E0] pt-6" data-testid="privacy-updated">
          Fecha de última actualización: 4 de diciembre de 2026.
        </p>
      </article>
    </div>
  );
}

function Section({ n, title, id, children }) {
  return (
    <section id={id} className="space-y-4 scroll-mt-24">
      <div className="text-xs uppercase tracking-[0.25em] text-orange-500 font-bold">Apartado {n}</div>
      <h2 className="font-display text-[20px] md:text-[27px] text-text-main leading-tight">{title}</h2>
      {children}
    </section>
  );
}

function List({ items }) {
  return (
    <ol className="space-y-2 list-decimal pl-6 marker:text-orange-500 marker:font-bold">
      {items.map((it, i) => <li key={i} className="pl-1">{it}</li>)}
    </ol>
  );
}
