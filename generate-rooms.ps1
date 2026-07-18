$rooms = @(
  @{N=1;Name="Habitación Individual";Folder="h1";Img="camah1.jpg";Extra=@("banoh1.jpg");Price='$85';Occ="1 persona";Desc1="Una habitación pensada para descansar y trabajar con tranquilidad. Iluminación cálida, espacio para equipaje y un ambiente silencioso ideal para estancias de negocios o escapadas en solitario.";Desc2="El espacio fue diseñado para que cada huésped se sienta en casa: colchón de alta calidad, ropa de cama fresca y una distribución que aprovecha cada rincón sin sacrificar comodidad.";Desc3="Incluye Wi-Fi de alta velocidad, aire acondicionado y acceso completo a las zonas comunes del hotel. Check-in 3:00 p.m. · Check-out 12:00 p.m.";Tags=@("Wi-Fi","Aire acondicionado","Escritorio","Libre de humo")},
  @{N=2;Name="Habitación Doble";Folder="h2";Img="camah2.jpg";Extra=@("banoh2.jpg");Price='$110';Occ="2 personas";Desc1="Amplia habitación doble con cama king size, diseñada para parejas o viajeros que buscan mayor comodidad. Acabados modernos y luz natural durante todo el día.";Desc2="Cuenta con baño privado completo, amenidades de cortesía y un ambiente relajado perfecto para desconectar después de explorar Medellín.";Desc3="Servicio de limpieza diaria, Smart TV con streaming y acceso a todas las zonas comunes del hotel.";Tags=@("Cama King","Baño privado","Smart TV","Wi-Fi")},
  @{N=3;Name="Suite";Folder="h3";Img="camah3.jpg";Extra=@("banoh3.jpg");Price='$140';Occ="2-3 personas";Desc1="Nuestra suite ofrece un espacio generoso con sala de estar separada, ideal para quienes buscan lujo y privacidad durante su estadía en Laureles.";Desc2="Minibar incluido, ropa de cama premium y vista panorámica que te conecta con la energía de Medellín desde la comodidad de tu habitación.";Desc3="Acceso prioritario a todas las instalaciones, servicio de recepción 24/7 y estacionamiento incluido.";Tags=@("Sala de estar","Minibar","Vista panorámica","Premium")},
  @{N=4;Name="Habitación Ejecutiva";Folder="h4";Img="camah4.jpg";Extra=@("banoh4.jpg");Price='$120';Occ="1-2 personas";Desc1="Diseñada para el viajero de negocios moderno. Zona de trabajo premium con escritorio ergonómico, iluminación regulable y Wi-Fi de alta velocidad.";Desc2="El espacio combina funcionalidad y confort: descansa en una cama de calidad hotelera y trabaja con toda la concentración que necesitas.";Desc3="Incluye servicio de café premium, impresora disponible en recepción y acceso a sala de reuniones bajo reserva.";Tags=@("Zona de trabajo","Wi-Fi prioritario","Café premium","Ergonómico")},
  @{N=5;Name="Suite Premium";Folder="h5";Img="camah5.jpg";Extra=@();Price='$160';Occ="2 personas";Desc1="La Suite Premium es nuestra joya: espacio amplio con jacuzzi privado, terraza personal y acabados de primera clase en cada detalle.";Desc2="Pensada para ocasiones especiales o estadías donde el confort es prioridad. Servicio a la habitación disponible y amenidades exclusivas.";Desc3="Terraza privada con vista, minibar premium incluido y acceso VIP a todas las instalaciones del hotel.";Tags=@("Jacuzzi","Terraza privada","Servicio habitación","VIP")},
  @{N=6;Name="Estudio Minimalista";Folder="h6";Img="camah6.jpg";Extra=@();Price='$95';Occ="1 persona";Desc1="Espacio compacto y funcional con diseño minimalista contemporáneo. Cada elemento fue elegido para maximizar el confort en un formato eficiente.";Desc2="Cocina compacta equipada, ideal para nómadas digitales y estadías medianas. Diseño que inspira productividad y calma.";Desc3="Wi-Fi de alta velocidad, aire acondicionado y acceso a lavandería. Perfecto para quienes valoran la simplicidad con estilo.";Tags=@("Cocina compacta","Diseño moderno","Wi-Fi","Funcional")},
  @{N=7;Name="Habitación Familiar";Folder="h7";Img="camah7.jpg";Extra=@();Price='$130';Occ="3-4 personas";Desc1="Espacio amplio pensado para familias, con capacidad para hasta 4 personas. Camas adicionales disponibles y zona dedicada para los más pequeños.";Desc2="Seguridad y comodidad en cada detalle: enchufes protegidos, espacio para cunas y un ambiente acogedor para toda la familia.";Desc3="Acceso a todas las zonas comunes, estacionamiento incluido y cercanía a parques y restaurantes familiares en Laureles.";Tags=@("Familiar","Camas extra","Zona infantil","Amplia")},
  @{N=8;Name="Loft Urbano";Folder="h8";Img="camah8.jpg";Extra=@();Price='$115';Occ="1-2 personas";Desc1="Un loft con carácter: techos de doble altura, diseño industrial y una atmósfera única que combina lo urbano con lo acogedor.";Desc2="Iluminación natural generosa, acabados en concreto y madera, y un espacio que respira creatividad en cada esquina.";Desc3="Perfecto para creativos, fotógrafos y viajeros que buscan un espacio con personalidad. Wi-Fi rápido y zona de trabajo incluida.";Tags=@("Doble altura","Industrial","Iluminación natural","Creativo")},
  @{N=9;Name="Penthouse Coliving";Folder="h9";Img="camah9.jpg";Extra=@();Price='$170';Occ="2-3 personas";Desc1="El penthouse del Hotel Coliving 78A: ubicado en el último piso con terraza panorámica y acceso exclusivo a espacios compartidos premium.";Desc2="Sala privada, cocina completa y un ambiente que fusiona el concepto coliving con el lujo de un penthouse urbano.";Desc3="Vista de 360° de Medellín, barbacoa en terraza y las mejores amenidades del hotel concentradas en un solo espacio.";Tags=@("Terraza 360°","Sala privada","Cocina completa","Exclusivo")},
  @{N=10;Name="Habitación Deluxe";Folder="h10";Img="camah10.jpg";Extra=@();Price='$125';Occ="2 personas";Desc1="Acabados premium en cada superficie: mármol, madera noble y textiles de alta gama definen esta habitación pensada para huéspedes exigentes.";Desc2="Baño de lujo con ducha lluvia, amenidades de cortesía premium y un minibar seleccionado con productos locales.";Desc3="Iluminación ambiental regulable, Smart TV 55 pulgadas y servicio de limpieza dos veces al día.";Tags=@("Acabados premium","Ducha lluvia","Minibar","Deluxe")},
  @{N=11;Name="Suite Presidencial";Folder="h11";Img="camah11.jpg";Extra=@();Price='$185';Occ="2-4 personas";Desc1="La experiencia más exclusiva del Hotel Coliving 78A. Sala, comedor y dormitorio en un espacio que redefine el lujo accesible en Medellín.";Desc2="Servicio VIP personalizado, check-in privado y amenidades exclusivas que hacen de tu estadía una experiencia memorable.";Desc3="Ideal para ejecutivos, celebraciones especiales o quienes simplemente merecen lo mejor. Incluye transfer aeropuerto.";Tags=@("La más exclusiva","Sala + comedor","Servicio VIP","Transfer")},
  @{N=12;Name="Apartaestudio";Folder="h12";Img="camah12.jpg";Extra=@();Price='$100';Occ="1-2 personas";Desc1="Tu propio apartaestudio en el corazón de Laureles: cocina equipada, zona de estar y todo lo necesario para estadías largas.";Desc2="Lavadora incluida, espacio de almacenamiento generoso y la independencia de un apartamento con los servicios de un hotel.";Desc3="Ideal para nómadas digitales, estudiantes y profesionales en estadías de semanas o meses. Tarifas especiales para larga estadía.";Tags=@("Cocina equipada","Lavadora","Larga estadía","Independiente")},
  @{N=13;Name="Habitación Superior";Folder="h13";Img="camah13.jpg";Extra=@();Price='$105';Occ="1-2 personas";Desc1="Una versión mejorada de nuestras habitaciones estándar: más espacio, balcón privado y closet doble para mayor comodidad.";Desc2="Acabados cuidados, iluminación cálida y un ambiente que invita al descanso profundo tras un día explorando la ciudad.";Desc3="Balcón con vista al barrio, Wi-Fi de alta velocidad y acceso a todas las zonas comunes y servicios del hotel.";Tags=@("Balcón privado","Closet doble","Amplia","Superior")},
  @{N=14;Name="Suite con Terraza";Folder="h14";Img="camah14.jpg";Extra=@();Price='$150';Occ="2-3 personas";Desc1="Suite espaciosa con terraza amoblada privada: el lugar perfecto para disfrutar del clima de Medellín con total privacidad.";Desc2="Mobiliario exterior de calidad, zona BBQ personal y una vista privilegiada de la ciudad que transforma cada atardecer en un espectáculo.";Desc3="Interior con acabados premium, baño completo con tina y todos los servicios de nuestras suites de alta gama.";Tags=@("Terraza amoblada","Vista ciudad","Zona BBQ","Tina")},
  @{N=15;Name="Habitación Twin";Folder="h15";Img="camah15.jpg";Extra=@();Price='$110';Occ="2 personas";Desc1="Dos camas individuales en un espacio bien distribuido: la opción ideal para amigos, colegas de trabajo o viajeros que prefieren camas separadas.";Desc2="Cada cama cuenta con su propia mesa de noche, lámpara de lectura y punto de carga USB. Privacidad dentro de un espacio compartido.";Desc3="Baño completo, aire acondicionado individual y acceso a todas las áreas comunes y servicios del hotel.";Tags=@("Dos camas","Ideal amigos","USB individual","Funcional")}
)

$waSvg = '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>'

foreach ($r in $rooms) {
    $n = $r.N
    $name = $r.Name
    $folder = $r.Folder
    $img = $r.Img
    $price = $r.Price
    $occ = $r.Occ
    $d1 = $r.Desc1
    $d2 = $r.Desc2
    $d3 = $r.Desc3

    $tagsHtml = ""
    foreach ($t in $r.Tags) { $tagsHtml += "<span class=`"room-tag`">$t</span>" }

    # Gallery images
    $galleryHtml = "<img src=`"images/habitaciones/$folder/$img`" alt=`"$name`" loading=`"lazy`" decoding=`"async`">"
    foreach ($ex in $r.Extra) {
        $galleryHtml += "`n            <img src=`"images/habitaciones/$folder/$ex`" alt=`"Baño de la $name`" loading=`"lazy`" decoding=`"async`">"
    }

    $waMsg = [uri]::EscapeDataString("Hola Hotel Coliving 78A, quiero reservar la $name. Pueden confirmar disponibilidad y tarifa?")

    $html = @"
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>$name — Hotel Coliving 78A</title>
  <meta name="description" content="$name del Hotel Coliving 78A en Laureles, Medellín. Reserva por WhatsApp.">
  <link rel="stylesheet" href="styles.css">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
</head>
<body>

<nav class="nav">
  <a href="index.html#inicio" class="nav-brand">Hotel Coliving 78A</a>
  <div class="nav-center">
    <a href="index.html#inicio">INICIO</a>
    <a href="index.html#habitaciones">HABITACIONES</a>
    <a href="index.html#servicios">SERVICIOS</a>
    <a href="index.html#contacto">CONTACTO</a>
  </div>
  <div class="nav-right">
    <a href="https://wa.me/573136346987" target="_blank" rel="noopener" class="btn-reserve">RESERVAR AHORA</a>
  </div>
  <button class="hamburger" aria-label="Menú" aria-expanded="false" onclick="var m=document.getElementById('mm');m.classList.toggle('active');this.setAttribute('aria-expanded',m.classList.contains('active'))">
    <span></span><span></span><span></span>
  </button>
</nav>
<div class="mobile-menu" id="mm">
  <a href="index.html#inicio" onclick="document.getElementById('mm').classList.remove('active')">INICIO</a>
  <a href="index.html#habitaciones" onclick="document.getElementById('mm').classList.remove('active')">HABITACIONES</a>
  <a href="index.html#servicios" onclick="document.getElementById('mm').classList.remove('active')">SERVICIOS</a>
  <a href="index.html#contacto" onclick="document.getElementById('mm').classList.remove('active')">CONTACTO</a>
</div>

<header class="room-hero">
  <div class="bg" style="background-image:url('images/habitaciones/$folder/$img');"></div>
  <div class="overlay"></div>
  <h1>$name</h1>
</header>

<main class="room-wrap">
  <a href="index.html#habitaciones" class="back-link">&#8592; Volver a habitaciones</a>
  <div class="room-grid-layout">
    <section>
      <p class="room-desc">$d1</p>
      <p class="room-desc">$d2</p>
      <p class="room-desc">$d3</p>
      <div class="room-gallery">
        $galleryHtml
      </div>
    </section>
    <aside>
      <div class="room-info-box">
        <div class="room-info-row">
          <p class="room-info-label">Tarifa desde</p>
          <p class="room-price">$price <span style="font-size:0.5em;color:var(--text-muted);">/ noche*</span></p>
        </div>
        <div class="room-info-row">
          <p class="room-info-label">Ocupación</p>
          <p>$occ</p>
        </div>
        <div class="room-info-row">
          <p class="room-info-label">Amenidades</p>
          <div class="room-tags">$tagsHtml</div>
        </div>
        <div class="room-info-row">
          <p class="room-note">*Precios orientativos. Confirma disponibilidad por WhatsApp o llamada.</p>
        </div>
        <div class="room-btn-row">
          <a class="btn btn-fill btn-block" href="https://wa.me/573136346987?text=$waMsg" target="_blank" rel="noopener">RESERVAR POR WHATSAPP</a>
          <a class="btn btn-outline btn-block" href="tel:+573136346987">LLAMAR</a>
        </div>
      </div>
    </aside>
  </div>
</main>

<footer class="footer">
  <span class="footer-brand">Hotel Coliving 78A</span>
  <div class="footer-links">
    <a href="index.html">PRIVACIDAD</a>
    <a href="index.html">TÉRMINOS</a>
    <a href="index.html">UBICACIÓN</a>
    <a href="https://wa.me/573136346987" target="_blank" rel="noopener">WHATSAPP</a>
  </div>
  <span class="footer-copy">© 2024 HOTEL COLIVING 78A · CRA. 78A # 34-47, MEDELLÍN</span>
</footer>

<a class="wa-float" href="https://wa.me/573136346987" target="_blank" rel="noopener" aria-label="WhatsApp">$waSvg</a>

</body>
</html>
"@

    $filePath = Join-Path $PSScriptRoot "habitacion-$n.html"
    [System.IO.File]::WriteAllText($filePath, $html, [System.Text.Encoding]::UTF8)
    Write-Host "Created: habitacion-$n.html"
}

Write-Host "`nAll 15 room pages generated successfully!"
