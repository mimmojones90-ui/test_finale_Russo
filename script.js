// Immaginiamo di avere uno zainetto dove mettiamo tutte le spese
let zainettoSpese = [];

// Prendiamo gli elementi dalla pagina HTML per poterli usare
const form = document.getElementById('form-spesa');
const listaTabella = document.getElementById('lista-spese');
const visualizzaTotale = document.getElementById('totale-speso');
const visualizzaNumero = document.getElementById('numero-spese');

// 1. Funzione che aggiorna i calcoli (Riepilogo)
function aggiornaRiepilogo() {
    let totale = 0;
    zainettoSpese.forEach(spesa => {
        totale += parseFloat(spesa.importo);
    });
    
    visualizzaTotale.innerText = totale.toFixed(2);
    visualizzaNumero.innerText = zainettoSpese.length;
}

// 2. Funzione per disegnare la lista sullo schermo
function disegnaLista() {
    listaTabella.innerHTML = ""; // Svuotiamo la tabella prima di ridisegnarla

    zainettoSpese.forEach((spesa, indice) => {
        const riga = document.createElement('tr');
        
        riga.innerHTML = `
            <td>${spesa.data}</td>
            <td>${spesa.descrizione}</td>
            <td><span class="badge bg-info text-dark">${spesa.categoria}</span></td>
            <td>${spesa.importo} €</td>
            <td>
                <button class="btn btn-danger btn-sm" onclick="eliminaSpesa(${indice})">Elimina</button>
            </td>
        `;
        
        listaTabella.appendChild(riga);
    });
}

// 3. Cosa succede quando premiamo "Aggiungi"
form.addEventListener('submit', function(evento) {
    evento.preventDefault(); // Impedisce alla pagina di ricaricarsi

    // Creiamo l'oggetto della nuova spesa
    const nuovaSpesa = {
        descrizione: document.getElementById('descrizione').value,
        importo: document.getElementById('importo').value,
        categoria: document.getElementById('categoria').value,
        data: document.getElementById('data').value
    };

    // Mettiamo la spesa nello zainetto
    zainettoSpese.push(nuovaSpesa);

    // Puliamo il modulo
    form.reset();

    // Aggiorniamo tutto quello che vede l'utente
    disegnaLista();
    aggiornaRiepilogo();
});

// 4. Funzione per eliminare una spesa
function eliminaSpesa(posizione) {
    zainettoSpese.splice(posizione, 1); // Togliamo l'elemento dallo zainetto
    disegnaLista(); // Ridisegniamo la lista
    aggiornaRiepilogo(); // Ricalcoliamo il totale
}