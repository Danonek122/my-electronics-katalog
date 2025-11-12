// Baza danych produktów z recenzjami i historią
const productData = {
    "NVIDIA GeForce RTX 5090": {
        history: "Seria RTX 5000 to kulminacja lat badań nad Ray Tracingiem i AI. 5090 został stworzony w 2025 roku jako odpowiedź na rosnące wymagania gier w rozdzielczości 8K. Jest to kamień milowy w architekturze Blackwell, oferujący niezrównaną moc obliczeniową dla najbardziej wymagających zadań.",
        whyChoose: "Jeśli szukasz bezkompromisowej wydajności do gamingu w 4K/8K, streamingu i profesjonalnej pracy (rendering, Deep Learning), RTX 5090 jest jedynym wyborem. To inwestycja na lata, która zapewni Ci przewagę technologiczną.",
        reviews: "Klienci chwalą: 'Poziom detali jest nieprawdopodobny! Nigdy nie widziałem tak płynnych tekstur.' Krytyka: 'Wymaga bardzo mocnego zasilacza i dużej obudowy z efektywnym chłodzeniem.'"
    },
    "MacBook Pro M4 16 cali": {
        history: "Wprowadzony na rynek w 2024, M4 kontynuuje rewolucję chipów Apple. Powstał, aby dostarczyć moc PC stacjonarnego w ultra-przenośnej formie, z naciskiem na energooszczędność i AI.",
        whyChoose: "Niezrównany czas pracy na baterii, cicha praca i optymalizacja dla profesjonalnego oprogramowania (Final Cut Pro, Logic Pro). Idealny dla twórców w podróży.",
        reviews: "Klienci chwalą: 'Najlepszy ekran, jaki kiedykolwiek widziałem w laptopie'. Krytyka: 'Wysoka cena zakupu oraz ograniczona możliwość rozbudowy po zakupie.'"
    },
    "Samsung Galaxy Z Fold6": {
        history: "Fold 6 to szósta generacja składanych telefonów Samsunga, która w końcu rozwiązuje problem zagięcia ekranu i zwiększa jego trwałość. Powstał jako futurystyczne połączenie smartfona i tabletu w jednym urządzeniu.",
        whyChoose: "Maksymalna produktywność w kieszeni. Pozwala na jednoczesną pracę na trzech aplikacjach i multitasking. Niezastąpiony dla biznesu i osób ceniących innowacje.",
        reviews: "Klienci chwalą: 'W końcu jest wytrzymały i wodoodporny, czuję się bezpieczniej używając go'. Krytyka: 'Wciąż jest trochę ciężki w porównaniu do standardowych smartfonów.'"
    },
    "LG InstaView Door-in-Door": {
        history: "Koncepcja 'InstaView' narodziła się z chęci minimalizacji utraty zimna. Wystarczy stuknąć dwa razy, by zobaczyć zawartość bez otwierania drzwi. LG postawiło na ekologię, wygodę i nowoczesny design.",
        whyChoose: "Oszczędność energii i czasu. Wbudowany ekran dotykowy pozwala na zarządzanie zapasami i sprawdzanie przepisów. Luksus i technologia w kuchni.",
        reviews: "Klienci chwalą: 'Świetnie wygląda w nowoczesnej kuchni i naprawdę oszczędza energię'. Krytyka: 'Funkcje smart wymagają stałego połączenia Wi-Fi.'"
    },
    "Intel Core i9-15900K": {
        history: "Wprowadzony, by utrzymać pozycję lidera w segmencie High-End PC. Posiada nową, ulepszoną architekturę hybrydową, która dzieli zadania na rdzenie P i E, zapewniając optymalną równowagę między mocą a efektywnością energetyczną.",
        whyChoose: "Jeśli budujesz stacjonarny PC do wszystkiego: granie w 4K, streaming i ciężka praca. To jest serce Twojej maszyny, które zapewni niezrównaną responsywność i moc obliczeniową.",
        reviews: "Klienci chwalą: 'Nie grzeje się tak bardzo jak poprzednicy, nawet pod dużym obciążeniem'. Krytyka: 'Do pełnego wykorzystania potencjału wymaga chłodzenia cieczą wysokiej klasy.'"
    },
    "ASUS ROG Maximus Z890": {
        history: "Linia ROG (Republic of Gamers) to sprzęt tworzony bez kompromisów, od 2006 roku. Ta płyta to flagowa platforma dla ekstremalnego podkręcania i najbardziej wymagających graczy.",
        whyChoose: "Dla kogoś, kto chce wycisnąć ostatnie soki z procesora i pamięci RAM. Najlepsza sekcja zasilania, zaawansowane opcje chłodzenia i design premium.",
        reviews: "Klienci chwalą: 'Proces instalacji pamięci RAM jest bardzo prosty'. Krytyka: 'Liczba portów i zaawansowanych funkcji jest wręcz przytłaczająca dla początkujących.'"
    },
    "PlayStation 6 (PS6)": {
        history: "PS6 to kulminacja lat doświadczeń Sony w tworzeniu konsol do gier. Powstała z myślą o natywnym 8K, hiper-szybkim dysku SSD i nowej generacji immersyjnego gamingu.",
        whyChoose: "Dostęp do ekskluzywnych, wysokobudżetowych gier (Exclusives) Sony. Bardzo prosty i intuicyjny interfejs oraz optymalizacja pod telewizory HDR.",
        reviews: "Klienci chwalą: 'Kontroler DualSense jest jeszcze lepszy, haptyka i adaptacyjne triggery to game changer!'. Krytyka: 'Dostępność w dniu premiery była bardzo ograniczona.'"
    },
    "Sony WH-1000XM6": {
        history: "Seria 1000X od lat dominuje w redukcji szumów. Model M6 wprowadza nowy chip AI, który precyzyjniej wygłusza mowę, jednocześnie przepuszczając komunikaty bezpieczeństwa.",
        whyChoose: "Najlepsza aktywna redukcja szumów na rynku, idealna do pracy w biurze, podróży samolotem lub pociągiem. Niezwykle długi czas pracy na baterii.",
        reviews: "Klienci chwalą: 'Nawet podczas startu samolotu panuje absolutna cisza w słuchawkach'. Krytyka: 'Cena jest wysoka, ale w pełni uzasadniona bezkonkurencyjną jakością dźwięku i ANC'."
    },
    "PC Gaming Custom Build": {
        history: "Ten zestaw powstał jako odpowiedź na rosnące zapotrzebowanie na gotowe, optymalnie skonfigurowane komputery gamingowe, które eliminują ryzyko niekompatybilności podzespołów.",
        whyChoose: "Optymalna konfiguracja, ręcznie selekcjonowane podzespoły, przetestowane pod kątem najnowszych gier. Bez ryzyka bottlenecku, gotowy do gry od razu.",
        reviews: "Klienci chwalą: 'Gotowy do gry od razu po podłączeniu! Wszystko działało idealnie, bez żadnych problemów'. Krytyka: 'Wymaga dużego monitora o wysokiej rozdzielczości i częstotliwości odświeżania, aby w pełni wykorzystać jego moc.'"
    },
    "Xiaomi Redmi Note 14": {
        history: "Model stworzony dla mas, kontynuujący tradycję Xiaomi w dostarczaniu najlepszych funkcji w segmencie budżetowym. Redmi Note 14 został zaprojektowany, aby demokratyzować dostęp do nowoczesnych technologii smartfonowych.",
        whyChoose: "Świetny aparat, pojemna bateria i płynne działanie w bardzo przystępnej cenie. Idealny na pierwszy smartfon, do codziennego użytku.",
        reviews: "Klienci chwalą: 'Bateria trzyma dwa dni! To niesamowite!'. Krytyka: 'Jakość wideo mogłaby być lepsza, szczególnie w trudniejszych warunkach oświetleniowych.'"
    }
};

// Funkcja pomocnicza do sprawdzania jasności koloru (dla czytelności tekstu)
function isColorDark(hex) {
    if (!hex) return false;
    const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
    hex = hex.replace(shorthandRegex, (m, r, g, b) => r + r + g + g + b + b);
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    
    if (!result) return false;

    const r = parseInt(result[1], 16);
    const g = parseInt(result[2], 16);
    const b = parseInt(result[3], 16);
    
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255; 
    return luminance < 0.55; 
}

// Funkcja do filtrowania produktów
function filterProducts(filterCategory) {
    const products = document.querySelectorAll('.product-card');
    
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    document.querySelector(`[data-filter="${filterCategory}"]`).classList.add('active');

    products.forEach(card => {
        const cardCategory = card.getAttribute('data-category');

        if (filterCategory === 'all' || cardCategory === filterCategory) {
            card.style.display = 'flex'; 
        } else {
            card.style.display = 'none';
        }
    });
}

// Funkcja odpowiedzialna za wyświetlanie szczegółów i zmianę tła
function showDetails(linkElement) {
    const productCard = linkElement.closest('.product-card');
    const accentColor = productCard.getAttribute('data-color');
    const productTitle = productCard.querySelector('h2').textContent;
    const productSummary = productCard.querySelector('.summary-text').textContent.replace(linkElement.textContent, '').trim();
    
    const details = productData[productTitle] || {
        history: 'Brak szczegółowej historii tego produktu.',
        whyChoose: 'Brak szczegółowej analizy, dlaczego warto wybrać ten produkt.',
        reviews: 'Brak opinii klientów dla tego produktu.'
    };

    const sidebar = document.getElementById('sidebar');
    const infoContainer = document.getElementById('additional-details');
    const body = document.body;

    // 1. Zmiana tła całej strony na jasno-niebieskie (Klasa CSS)
    body.classList.add('product-active'); 
    
    // 2. Zmiana koloru tła paska bocznego
    sidebar.style.backgroundColor = accentColor;
    
    // 3. Sprawdzenie jasności koloru i ustawienie kolorów tekstu w sidebarze
    const isDark = isColorDark(accentColor);
    
    if (isDark) {
         sidebar.style.color = 'white';
         sidebar.querySelector('h3').style.color = 'white';
    } else {
         sidebar.style.color = '#2c3e50';
         sidebar.querySelector('h3').style.color = '#2980b9';
    }

    // 4. Resetowanie animacji i ukrywanie treści przed nowym załadowaniem
    infoContainer.classList.remove('show');

    // 5. Uzupełnij pasek boczny o rozszerzoną treść z pogrubieniami
    infoContainer.innerHTML = `
        <p class="section-title" style="color: ${isDark ? 'white' : '#3498db'} !important; border-bottom: 1px dashed ${isDark ? 'rgba(255,255,255,0.4)' : '#aed6f1'};"><strong>${productTitle}</strong></p>
        <p style="color: ${isDark ? 'white' : '#444'};"><strong>Krótkie Podsumowanie:</strong> ${productSummary}</p>
        
        <p class="section-title" style="color: ${isDark ? 'white' : '#3498db'} !important; border-bottom: 1px dashed ${isDark ? 'rgba(255,255,255,0.4)' : '#aed6f1'};"><strong>💡 Historia Produktu: Jak Powstał?</strong></p>
        <p style="color: ${isDark ? 'white' : '#444'};">${details.history}</p>
        
        <p class="section-title" style="color: ${isDark ? 'white' : '#3498db'} !important; border-bottom: 1px dashed ${isDark ? 'rgba(255,255,255,0.4)' : '#aed6f1'};"><strong>✅ Dlaczego Warto Wybrać?</strong></p>
        <p style="color: ${isDark ? 'white' : '#444'};">${details.whyChoose}</p>

        <p class="section-title" style="color: ${isDark ? 'white' : '#3498db'} !important; border-bottom: 1px dashed ${isDark ? 'rgba(255,255,255,0.4)' : '#aed6f1'};"><strong>💬 Recenzje Klientów i Oceny</strong></p>
        <p style="color: ${isDark ? 'white' : '#444'};">${details.reviews}</p>
        
        <p style="margin-top: 25px; font-weight: bold; padding: 12px; border-radius: 8px; text-align: center; border: 2px solid ${isDark ? 'white' : '#3498db'}; background-color: ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(52, 152, 219, 0.1)'}; color: ${isDark ? 'white' : '#2c3e50'};">
            Tło paska bocznego dostosowane do produktu!
        </p>
    `;
    
    // 6. Aktywowanie animacji po krótkim opóźnieniu
    setTimeout(() => {
        infoContainer.classList.add('show');
    }, 100); 

    // Opcjonalnie: Przewiń do góry paska bocznego
    sidebar.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// GŁÓWNA INICJALIZACJA ZDARZEŃ (NAPRAWIONE KLIKANIE)
document.addEventListener('DOMContentLoaded', () => {
    
    // --- Inicjalizacja filtrowania (Zakładki) ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            filterProducts(filter);
            
            // RESETOWANIE STYLI I SIDEBARA
            document.body.classList.remove('product-active');
            document.getElementById('sidebar').style.backgroundColor = '#ffffff'; 
            document.getElementById('sidebar').style.color = '#2c3e50';
            document.getElementById('sidebar').querySelector('h3').style.color = '#2980b9';
            document.getElementById('additional-details').innerHTML = '<p>Wybierz jeden z produktów, aby zobaczyć jego pełny opis, historię powstania oraz porady, dlaczego to dobry wybór!</p>';
            document.getElementById('additional-details').classList.remove('show'); 
        });
    });

    // --- PRAWIDŁOWA INICJALIZACJA PRZYCISKÓW "CZYTAJ WIĘCEJ" ---
    // Słuchamy kliknięć na wszystkich elementach z atrybutem data-action="details"
    const detailLinks = document.querySelectorAll('.read-more[data-action="details"]');

    detailLinks.forEach(link => {
        link.addEventListener('click', function() {
            // W tym miejscu wywołujemy główną funkcję
            showDetails(this); 
        });
    });

    // Domyślne wyświetlenie wszystkich produktów
    filterProducts('all');
});